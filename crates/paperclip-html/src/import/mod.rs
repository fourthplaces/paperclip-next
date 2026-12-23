//! Deterministic HTML / JSX + Tailwind CSS + CSS -> Canonical Paperclip (`.pc`) translator.
//!
//! Pure and zero-I/O (Dotwork-agnostic, lives in `paperclip-html`):
//! - Parses constrained HTML/JSX fragments, `<style>` blocks, inline `style="..."`, and
//!   Tailwind utility classes (`class` / `className`).
//! - Snaps colors (semantic names + perceptual RGB/OKLab distance), spacing, radii, font sizes,
//!   and opacities onto the workspace's canonical `tokens.pc` token catalog.
//! - Lifts `hover:`, `active:`, `focus:`, `focus-within:`, `disabled:`, `checked:`, `open:`,
//!   `dark:`, `light:`, `rtl:`, and declared custom variants (`data-variant-<group>="a | b"`)
//!   into native Paperclip `style variant <name>` blocks.
//! - Supports emitting `target html`, `target swiftui`, and `target compose` `.pc` files from
//!   the exact same familiar HTML+Tailwind input.
//! - Also converts CSS `:root` / `@theme` custom properties into canonical `tokens.pc`.

use std::collections::{BTreeMap, BTreeSet};

use paperclip::{parse_document, Expr};
use serde::{Deserialize, Serialize};

mod emit;
mod html_css;
mod keyframes;
mod mixins;
mod tailwind;
#[cfg(test)]
mod tests;

pub(crate) use html_css::{
    LensHtmlElement, LensHtmlNode, decode_element_styles_for_lens, default_for_prop_for_lens,
    parse_html_nodes_for_lens, parse_prop_interpolation_for_lens, to_camel_case_for_lens,
};
use emit::{emit_ir_html, emit_ir_native};
use html_css::{
    CssRuleBlock, HtmlAstNode, HtmlElement, extract_style_blocks, find_effective_root_element,
    match_css_rule, parse_css_declarations, parse_css_rules, parse_html_nodes, unwrap_jsx_return,
};
use keyframes::{emit_blend_time_blocks, parse_css_keyframes, synthesize_portable_blends};
use mixins::{apply_external_style_mixins, css_initial_reset, extract_local_dry_mixins};
use tailwind::{apply_tailwind_class, snap_css_value};

/// Output Paperclip target for translated `.pc` files.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum ImportTarget {
    #[default]
    Html,
    SwiftUi,
    Compose,
}

impl ImportTarget {
    pub fn parse(raw: &str) -> Result<Self, String> {
        match raw.trim().to_ascii_lowercase().as_str() {
            "html" | "web" | "react" => Ok(Self::Html),
            "swiftui" | "ios" | "apple" => Ok(Self::SwiftUi),
            "compose" | "android" | "kotlin" => Ok(Self::Compose),
            other => Err(format!(
                "Unknown import target \"{other}\". Expected html, swiftui, or compose."
            )),
        }
    }

    pub fn directive(self) -> &'static str {
        match self {
            Self::Html => "html",
            Self::SwiftUi => "swiftui",
            Self::Compose => "compose",
        }
    }
}

/// Semantic category of a token in `tokens.pc` used for accurate snapping.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub enum TokenKind {
    Color,
    Spacing,
    Radius,
    FontSize,
    Opacity,
    Width,
    Other,
}

/// Single token entry extracted from an existing `tokens.pc`.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TokenEntry {
    pub name: String,
    pub raw_value: String,
    pub kind: TokenKind,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub rgb: Option<[u8; 3]>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub px: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub number: Option<f64>,
}

/// Token catalog parsed from a workspace's single `tokens.pc`.
#[derive(Debug, Clone, Default, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TokenCatalog {
    pub entries: Vec<TokenEntry>,
}

impl TokenCatalog {
    /// Parse a `tokens.pc` file's public tokens into a snapping catalog.
    pub fn from_tokens_pc(source: &str) -> Self {
        let mut entries = Vec::new();
        let Ok(doc) = parse_document(source, "tokens.pc") else {
            return Self::default();
        };
        // First pass: capture raw name -> expr for resolving alias tokens (e.g. dangerInk = accentInk).
        let mut expr_map: BTreeMap<String, Expr> = BTreeMap::new();
        for tok in &doc.tokens {
            expr_map.insert(tok.name.clone(), tok.value.clone());
        }
        for tok in &doc.tokens {
            let resolved = resolve_token_expr(&tok.value, &expr_map, 0);
            let raw_value = format_expr_compact(&resolved);
            let rgb = parse_color_rgb(&raw_value);
            let (px, number) = match &resolved {
                Expr::Measurement { value, unit } => {
                    if unit == "px" {
                        (Some(*value), Some(*value))
                    } else if unit == "rem" {
                        (Some(*value * 16.0), Some(*value))
                    } else {
                        (None, Some(*value))
                    }
                }
                Expr::Number(n) => (None, Some(*n)),
                _ => (None, None),
            };
            let kind = classify_token_kind(&tok.name, rgb.is_some(), px, number);
            entries.push(TokenEntry {
                name: tok.name.clone(),
                raw_value,
                kind,
                rgb,
                px,
                number,
            });
        }
        Self { entries }
    }

    pub fn is_empty(&self) -> bool {
        self.entries.is_empty()
    }

    /// Look up a token by exact, camelCase, or kebab-case alias.
    pub fn find_by_name(&self, query: &str) -> Option<&TokenEntry> {
        let norm = normalize_ident_key(query);
        self.entries
            .iter()
            .find(|e| normalize_ident_key(&e.name) == norm)
            .or_else(|| {
                // Common semantic & shadcn/ui aliases (e.g. `muted-foreground` -> `inkMuted`, `primary-foreground` -> `accentInk`)
                let aliases: &[&str] = match norm.as_str() {
                    "muted" | "mutedforeground" | "textmuted" | "secondaryink" | "textsecondary" => {
                        &["inkmuted", "textsecondary", "muted"]
                    }
                    "primary" | "brand" => &["accent", "accentprimary", "primary"],
                    "onaccent" | "primaryink" | "primaryforeground" | "accentforeground" => {
                        &["accentink", "onaccent"]
                    }
                    "destructive" | "error" => &["danger", "error", "destructive"],
                    "ondanger" | "destructiveink" | "destructiveforeground" => {
                        &["dangerink", "ondanger", "accentink"]
                    }
                    "card" | "background" | "bg" => &["surface", "bgcard", "ground"],
                    "surface2" | "subtle" | "secondary" | "cardalt" => {
                        &["surfacealt", "bgcardalt", "fill", "well"]
                    }
                    "foreground" | "fg" | "text" | "cardforeground" | "secondaryforeground" => {
                        &["ink", "textprimary", "foreground"]
                    }
                    "ring" | "focus" => &["accent", "focus"],
                    _ => &[],
                };
                for alias in aliases {
                    if let Some(found) = self
                        .entries
                        .iter()
                        .find(|e| normalize_ident_key(&e.name) == *alias)
                    {
                        return Some(found);
                    }
                }
                None
            })
    }

    /// Snap an RGB color to the closest color token in the catalog.
    /// Returns `(entry, perceptual_distance)` where distance is in ~[0, 100].
    pub fn snap_color(&self, rgb: [u8; 3], role_hint: ColorRoleHint) -> Option<(&TokenEntry, f64)> {
        let mut best: Option<(&TokenEntry, f64)> = None;
        for entry in &self.entries {
            let Some(er) = entry.rgb else {
                continue;
            };
            let mut dist = perceptual_color_distance(rgb, er);
            // Never cross-wire physical backgrounds onto adaptive foreground `ink`/`text` tokens
            // (which would flip a pitch-black OLED or dark panel to white in dark theme!),
            // and never snap text onto `canvas`/`surface` background tokens.
            let lower = entry.name.to_ascii_lowercase();
            if role_hint == ColorRoleHint::Background
                && (lower == "ink" || lower.starts_with("ink") || lower.starts_with("text"))
            {
                continue;
            }
            if role_hint == ColorRoleHint::Text
                && (lower == "bg" || lower == "canvas" || lower == "surface" || lower == "surfacealt")
            {
                continue;
            }
            // Tiny role bias so e.g. text-white prefers `ink` over `surface` if close in shade.
            let role_bonus = match role_hint {
                ColorRoleHint::Text => {
                    if lower.contains("ink") || lower.contains("text") {
                        -2.5
                    } else if lower.contains("surface") || lower.contains("bg") {
                        3.5
                    } else {
                        0.0
                    }
                }
                ColorRoleHint::Background => {
                    if lower.contains("surface")
                        || lower.contains("bg")
                        || lower.contains("accent")
                        || lower.contains("danger")
                    {
                        -2.0
                    } else {
                        0.0
                    }
                }
                ColorRoleHint::Border => {
                    if lower.contains("border") || lower.contains("accent") || lower.contains("danger") {
                        -3.0
                    } else {
                        0.0
                    }
                }
            };
            let score = (dist + role_bonus).max(0.0);
            if best.map(|(_, b)| score < b).unwrap_or(true) {
                dist = perceptual_color_distance(rgb, er);
                best = Some((entry, dist));
            }
        }
        best
    }

    /// Snap a pixel measurement to the nearest token of the requested kind.
    pub fn snap_px(&self, px: f64, kind: TokenKind) -> Option<(&TokenEntry, f64)> {
        let mut best: Option<(&TokenEntry, f64)> = None;
        for entry in &self.entries {
            if entry.kind != kind {
                continue;
            }
            let Some(epx) = entry.px else {
                continue;
            };
            let diff = (epx - px).abs();
            if best.map(|(_, b)| diff < b).unwrap_or(true) {
                best = Some((entry, diff));
            }
        }
        best
    }

    /// Snap an opacity value `[0.0..=1.0]` to an opacity token.
    pub fn snap_opacity(&self, opacity: f64) -> Option<(&TokenEntry, f64)> {
        let mut best: Option<(&TokenEntry, f64)> = None;
        for entry in &self.entries {
            if entry.kind != TokenKind::Opacity {
                continue;
            }
            let Some(n) = entry.number else {
                continue;
            };
            let diff = (n - opacity).abs();
            if best.map(|(_, b)| diff < b).unwrap_or(true) {
                best = Some((entry, diff));
            }
        }
        best
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ColorRoleHint {
    Background,
    Text,
    Border,
}

/// Workspace component available for PascalCase `<ComponentName prop="val" />` composition.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ComponentImportEntry {
    pub component_name: String,
    pub namespace: String,
    pub import_path: String,
}

/// Reusable `public style` mixin parsed from a workspace `styles.pc` for automatic `style extends`.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct StyleMixinEntry {
    pub name: String,
    pub namespace: String,
    pub import_path: String,
    pub declarations: BTreeMap<String, String>,
}

/// Catalog of workspace `public style` mixins used to eliminate `prefer-mixin` duplication automatically.
#[derive(Debug, Clone, Default, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct StyleMixinCatalog {
    pub entries: Vec<StyleMixinEntry>,
}

impl StyleMixinCatalog {
    /// Parse all top-level `public style` blocks from a `.pc` stylesheet into a mixin catalog.
    pub fn from_styles_pc(source: &str, namespace: &str, import_path: &str) -> Self {
        let mut entries = Vec::new();
        let Ok(doc) = parse_document(source, "styles.pc") else {
            return Self::default();
        };
        for st in &doc.styles {
            if !st.is_public || !st.is_base() {
                continue;
            }
            let Some(ref name) = st.name else {
                continue;
            };
            let mut decls = BTreeMap::new();
            for d in &st.declarations {
                let val = format_expr_compact(&d.value);
                if !val.is_empty() {
                    decls.insert(d.name.clone(), val);
                }
            }
            if decls.len() >= 3 {
                entries.push(StyleMixinEntry {
                    name: name.clone(),
                    namespace: namespace.to_string(),
                    import_path: import_path.to_string(),
                    declarations: decls,
                });
            }
        }
        Self { entries }
    }

    pub fn is_empty(&self) -> bool {
        self.entries.is_empty()
    }
}

/// Contract binding parsed from `contracts.pc` / `manifest.json` so `flash_lite` workers
/// hit 100% Attempt-1 `implements api.<Contract>` accuracy with zero regex post-patching.
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ContractBinding {
    pub import_path: String,
    pub namespace: String,
    pub contract_name: String,
    /// Required string props (`name -> default_value`) guaranteed to exist on the component.
    #[serde(default)]
    pub required_props: BTreeMap<String, String>,
    /// Canonical exclusive/boolean variants (`group -> arms`) overriding partial worker attrs.
    #[serde(default)]
    pub variants: BTreeMap<String, Vec<String>>,
}

/// Options controlling HTML/JSX + Tailwind + CSS -> `.pc` translation.
#[derive(Debug, Clone)]
pub struct ImportOptions {
    pub target: ImportTarget,
    pub component_name: Option<String>,
    pub token_import: Option<String>,
    pub token_alias: String,
    pub tokens: TokenCatalog,
    /// Workspace public components available for `<MetricTile ... />` composition.
    pub components: BTreeMap<String, ComponentImportEntry>,
    /// Workspace `public style` mixins (`styles.pc`) for automatic `style extends s.<mixin>`.
    pub style_mixins: StyleMixinCatalog,
    /// Optional shared `contracts.pc` binding (`implements api.<Slice>Props` + canonical variants/props).
    pub contract: Option<ContractBinding>,
    /// Optional Studio canvas frame (`(x, y, width, height)`) stamped as `@frame(...)`.
    pub frame: Option<(i32, i32, u32, u32)>,
    /// When true, raw literals that cannot be snapped emit strict warnings/errors.
    pub strict_tokens: bool,
    /// When true (e.g. `UiPolicy::TokenLocked`), always snap colors to the nearest role-matched
    /// kit token even when perceptual distance `ΔE > 22.0`, instead of emitting raw `#hex`.
    pub force_token_snap: bool,
    /// Ensure interactive buttons satisfy 44px touch-target & focus ring defaults when missing.
    pub auto_a11y: bool,
    /// Automatically extract local DRY `style <name>Base` mixins when 2+ nodes share >= 4 decls.
    pub auto_dedupe: bool,
}

impl Default for ImportOptions {
    fn default() -> Self {
        Self {
            target: ImportTarget::Html,
            component_name: None,
            token_import: None,
            token_alias: "t".to_string(),
            tokens: TokenCatalog::default(),
            components: BTreeMap::new(),
            style_mixins: StyleMixinCatalog::default(),
            contract: None,
            frame: None,
            strict_tokens: false,
            force_token_snap: false,
            auto_a11y: true,
            auto_dedupe: true,
        }
    }
}

impl ImportOptions {
    pub fn new() -> Self {
        Self::default()
    }

    pub fn with_component_name(mut self, name: impl Into<String>) -> Self {
        self.component_name = Some(name.into());
        self
    }

    pub fn with_target(mut self, target: ImportTarget) -> Self {
        self.target = target;
        self
    }

    pub fn with_strict_tokens(mut self, strict: bool) -> Self {
        self.strict_tokens = strict;
        self
    }

    pub fn with_force_token_snap(mut self, force: bool) -> Self {
        self.force_token_snap = force;
        self
    }

    pub fn with_auto_a11y(mut self, enabled: bool) -> Self {
        self.auto_a11y = enabled;
        self
    }

    pub fn with_auto_dedupe(mut self, enabled: bool) -> Self {
        self.auto_dedupe = enabled;
        self
    }
}

/// Reusable kit-aware context for translating HTML/JSX + Tailwind into canonical `.pc` (and
/// applying bidirectional HTML+Tailwind Lens edits) snapped onto a host's external pure-`.pc`
/// Component Kit (`tokens.pc`, `kit.pc`, `styles.pc`, etc.).
#[derive(Debug, Clone, Default, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct KitImportContext {
    pub token_import: Option<String>,
    pub token_alias: String,
    pub tokens: TokenCatalog,
    pub components: BTreeMap<String, ComponentImportEntry>,
    pub style_mixins: StyleMixinCatalog,
}

impl KitImportContext {
    /// Build a [`KitImportContext`] purely in memory from `(rel_file_name, pc_source)` pairs
    /// (zero filesystem I/O!). `alias_prefix` is typically `"@kit"` or `"."`.
    pub fn from_documents(docs: &[(String, String)], alias_prefix: &str) -> Self {
        let prefix = alias_prefix.trim_end_matches('/');
        let mut token_import: Option<String> = None;
        let mut tokens = TokenCatalog::default();
        let mut components: BTreeMap<String, ComponentImportEntry> = BTreeMap::new();
        let mut style_mixins = StyleMixinCatalog::default();

        for (rel_name, src) in docs {
            let import_path = if prefix.is_empty() {
                rel_name.clone()
            } else {
                format!("{prefix}/{rel_name}")
            };
            let stem = rel_name
                .trim_end_matches(".pc")
                .rsplit('/')
                .next()
                .unwrap_or("kit");
            let ns: String = stem
                .chars()
                .map(|c| if c.is_ascii_alphanumeric() || c == '_' { c } else { '_' })
                .collect();

            if let Ok(doc) = parse_document(src, rel_name) {
                if !doc.tokens.is_empty() {
                    let parsed_tokens = TokenCatalog::from_tokens_pc(src);
                    if !parsed_tokens.is_empty() {
                        if token_import.is_none() || rel_name.ends_with("tokens.pc") {
                            token_import = Some(import_path.clone());
                        }
                        for entry in parsed_tokens.entries {
                            if !tokens.entries.iter().any(|e| e.name == entry.name) {
                                tokens.entries.push(entry);
                            }
                        }
                    }
                }
                for comp in &doc.components {
                    if comp.is_public {
                        components.entry(comp.name.clone()).or_insert_with(|| {
                            ComponentImportEntry {
                                component_name: comp.name.clone(),
                                namespace: if ns.is_empty() { "kit".to_string() } else { ns.clone() },
                                import_path: import_path.clone(),
                            }
                        });
                    }
                }
                if !doc.styles.is_empty() {
                    let parsed_mixins = StyleMixinCatalog::from_styles_pc(
                        src,
                        if ns.is_empty() { "s" } else { &ns },
                        &import_path,
                    );
                    for entry in parsed_mixins.entries {
                        if !style_mixins.entries.iter().any(|e| e.name == entry.name) {
                            style_mixins.entries.push(entry);
                        }
                    }
                }
            }
        }

        Self {
            token_import,
            token_alias: "t".to_string(),
            tokens,
            components,
            style_mixins,
        }
    }

    /// Scan a pure-`.pc` Component Kit directory (`tokens.pc`, `kit.pc`, `styles.pc`, etc.) into
    /// a ready-to-use [`KitImportContext`] with logical `alias_prefix` imports (e.g. `"@kit"`).
    pub fn from_kit_dir(kit_dir: &std::path::Path, alias_prefix: &str) -> Result<Self, String> {
        let mut docs: Vec<(String, String)> = Vec::new();
        let entries = std::fs::read_dir(kit_dir)
            .map_err(|e| format!("failed to read kit dir '{}': {e}", kit_dir.display()))?;
        let mut paths: Vec<std::path::PathBuf> = entries
            .flatten()
            .map(|e| e.path())
            .filter(|p| p.is_file() && p.extension().and_then(|s| s.to_str()) == Some("pc"))
            .collect();
        paths.sort();
        for p in paths {
            let fname = p
                .file_name()
                .and_then(|s| s.to_str())
                .unwrap_or("kit.pc")
                .to_string();
            let src = std::fs::read_to_string(&p)
                .map_err(|e| format!("failed to read '{}': {e}", p.display()))?;
            docs.push((fname, src));
        }
        Ok(Self::from_documents(&docs, alias_prefix))
    }

    /// Build ready-to-use [`ImportOptions`] pre-wired with this kit's tokens, components, and mixins.
    pub fn import_options(&self, component_name: impl Into<String>) -> ImportOptions {
        ImportOptions {
            target: ImportTarget::Html,
            component_name: Some(component_name.into()),
            token_import: self.token_import.clone(),
            token_alias: if self.token_alias.is_empty() {
                "t".to_string()
            } else {
                self.token_alias.clone()
            },
            tokens: self.tokens.clone(),
            components: self.components.clone(),
            style_mixins: self.style_mixins.clone(),
            ..ImportOptions::default()
        }
    }
}

/// Tolerant streaming HTML/JSX + Tailwind -> canonical `.pc` translator for live LLM token streams.
///
/// Auto-strips incomplete trailing open-tag fragments, closes unclosed quotes, and closes any
/// still-open HTML/JSX tag stack before invoking [`import_html_to_pc`], so hosts can paint live
/// pixels mid-stream before the model finishes generating the full component.
pub fn import_html_to_pc_streaming(partial_source: &str, options: &ImportOptions) -> ImportResult {
    let repaired = close_streaming_html(partial_source);
    import_html_to_pc(&repaired, options)
}

fn close_streaming_html(partial: &str) -> String {
    let trimmed = partial.trim_end();
    if trimmed.is_empty() {
        return "<div></div>".to_string();
    }

    // Track tag stack & whether we are currently inside an unclosed `<tag ...` header.
    let bytes = trimmed.as_bytes();
    let mut stack: Vec<String> = Vec::new();
    let mut i = 0usize;
    let mut last_complete_end = trimmed.len();
    const VOID_TAGS: &[&str] = &[
        "area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param",
        "source", "track", "wbr",
    ];

    while i < bytes.len() {
        if bytes[i] == b'<' {
            let tag_start = i;
            if trimmed[i..].starts_with("<!--") {
                if let Some(end_rel) = trimmed[i + 4..].find("-->") {
                    i += 4 + end_rel + 3;
                    continue;
                } else {
                    last_complete_end = tag_start;
                    break;
                }
            }
            // Scan to matching `>` respecting quoted attribute values.
            let mut j = i + 1;
            let mut quote: Option<u8> = None;
            let mut closed = false;
            while j < bytes.len() {
                let b = bytes[j];
                if let Some(q) = quote {
                    if b == b'\\' && j + 1 < bytes.len() {
                        j += 2;
                        continue;
                    }
                    if b == q {
                        quote = None;
                    }
                } else if b == b'"' || b == b'\'' {
                    quote = Some(b);
                } else if b == b'>' {
                    closed = true;
                    break;
                }
                j += 1;
            }
            if !closed {
                // Mid-stream inside an incomplete `<div class="...` tag: drop only that partial tag.
                last_complete_end = tag_start;
                break;
            }
            let inner = trimmed[i + 1..j].trim();
            let is_closing = inner.starts_with('/');
            let is_self_closing = inner.ends_with('/');
            let name_part = inner
                .trim_start_matches('/')
                .trim_end_matches('/')
                .split(|c: char| c.is_whitespace() || c == '/')
                .next()
                .unwrap_or("");
            if !name_part.is_empty() && !name_part.starts_with('!') {
                if is_closing {
                    if let Some(pos) = stack.iter().rposition(|t| t == name_part) {
                        stack.truncate(pos);
                    }
                } else if !is_self_closing
                    && !VOID_TAGS.contains(&name_part.to_ascii_lowercase().as_str())
                {
                    stack.push(name_part.to_string());
                }
            }
            i = j + 1;
        } else {
            i += 1;
        }
    }

    let mut out = trimmed[..last_complete_end].to_string();
    if out.trim().is_empty() {
        return "<div></div>".to_string();
    }
    for tag in stack.into_iter().rev() {
        out.push_str("</");
        out.push_str(&tag);
        out.push('>');
    }
    out
}

/// Record of a literal or Tailwind utility snapped to a workspace token.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SnappedToken {
    pub source: String,
    pub property: String,
    pub token: String,
    pub strategy: String,
}

/// Translation diagnostic (unsupported syntax, rejected imperative logic, unmapped class, etc.).
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ImportDiagnostic {
    pub severity: String,
    pub code: String,
    pub message: String,
}

/// Suggested new semantic token when an incoming raw color has no close match in `tokens.pc`.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ProposedToken {
    pub suggested_name: String,
    pub value: String,
    pub source_class: String,
    pub nearest_existing: String,
}

/// Result of translating HTML / JSX + Tailwind / CSS into canonical `.pc`.
#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ImportResult {
    pub component_name: String,
    pub target: String,
    pub pc_source: String,
    pub props: Vec<String>,
    pub variants: Vec<String>,
    pub slots: Vec<String>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub signals: Vec<String>,
    pub snapped_tokens: Vec<SnappedToken>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub proposed_tokens: Vec<ProposedToken>,
    pub unmapped_classes: Vec<String>,
    pub diagnostics: Vec<ImportDiagnostic>,
    pub has_errors: bool,
}

// ---------------------------------------------------------------------------
// Public entrypoints
// ---------------------------------------------------------------------------

/// Translate constrained HTML/JSX + Tailwind + `<style>` CSS into canonical `.pc` source.
pub fn import_html_to_pc(source: &str, options: &ImportOptions) -> ImportResult {
    let mut diagnostics = Vec::new();

    // Reject imperative JS / React hooks early with actionable guidance.
    if source.contains("<script") || source.contains("</script>") {
        diagnostics.push(ImportDiagnostic {
            severity: "error".into(),
            code: "imperative-script-disallowed".into(),
            message: "Paperclip components are pure declarative UI: remove `<script>` tags and keep behavior in a host controller.".into(),
        });
    }
    for hook in ["useState(", "useEffect(", "useRef(", "useMemo(", "useCallback("] {
        if source.contains(hook) {
            diagnostics.push(ImportDiagnostic {
                severity: "error".into(),
                code: "imperative-hook-disallowed".into(),
                message: format!(
                    "Found React hook `{hook}`: keep interactive state in a host controller and pass only declarative props/variants into Paperclip."
                ),
            });
        }
    }

    // Extract any `<style>...</style>` blocks and parse simple CSS rules.
    let (cleaned_html, css_blocks) = extract_style_blocks(source);
    let css_rules = parse_css_rules(&css_blocks);
    let css_keyframes = parse_css_keyframes(&css_blocks);

    // Strip wrapping React component shell if user pasted `export function Foo({ title }) { return ( ... ); }`.
    let (inferred_fn_name, markup) = unwrap_jsx_return(&cleaned_html);

    let mut nodes = parse_html_nodes(&markup, &mut diagnostics);
    // Drop pure whitespace text nodes and `<!doctype ...>` declarations at root.
    nodes.retain(|n| !matches!(n, HtmlAstNode::Text(t) if t.trim().is_empty()));

    let root_elem = match find_effective_root_element(nodes) {
        Some(el) => el,
        None => {
            diagnostics.push(ImportDiagnostic {
                severity: "error".into(),
                code: "empty-markup".into(),
                message: "No root HTML/JSX element found to translate into a Paperclip component.".into(),
            });
            return ImportResult {
                component_name: options
                    .component_name
                    .clone()
                    .or(inferred_fn_name)
                    .unwrap_or_else(|| "ImportedComponent".into()),
                target: options.target.directive().into(),
                pc_source: String::new(),
                props: Vec::new(),
                variants: Vec::new(),
                slots: Vec::new(),
                signals: Vec::new(),
                snapped_tokens: Vec::new(),
                proposed_tokens: Vec::new(),
                unmapped_classes: Vec::new(),
                diagnostics,
                has_errors: true,
            };
        }
    };

    // Determine component name from `data-component`, CLI override, JSX function name, or default.
    let component_name = options
        .component_name
        .clone()
        .or_else(|| root_elem.attr("data-component").map(str::to_string))
        .or(inferred_fn_name)
        .map(|s| to_pascal_case(&s))
        .filter(|s| !s.is_empty())
        .unwrap_or_else(|| "ImportedComponent".into());

    // Discover declared variants from ContractBinding (highest authority) + root `data-variant-*`.
    let mut variant_decls: Vec<VariantDecl> = Vec::new();
    let mut variant_arm_lookup: BTreeMap<String, String> = BTreeMap::new(); // prefix -> arm name
    let mut seen_variant_groups: BTreeSet<String> = BTreeSet::new();

    if let Some(ref cb) = options.contract {
        for (raw_group, raw_arms) in &cb.variants {
            let group = to_camel_case(raw_group);
            if group.is_empty() {
                continue;
            }
            seen_variant_groups.insert(group.clone());
            let arms: Vec<String> = raw_arms
                .iter()
                .map(|s| to_camel_case(s.trim()))
                .filter(|s| !s.is_empty())
                .collect();
            if arms.len() >= 2 {
                let initial_arm = &arms[0];
                let default_key = format!("__default__{group}");
                variant_arm_lookup.insert(format!("{group}-{initial_arm}"), default_key.clone());
                variant_arm_lookup.insert(format!("{raw_group}-{initial_arm}"), default_key.clone());
                variant_arm_lookup.insert(initial_arm.clone(), default_key);
                for arm in &arms[1..] {
                    variant_arm_lookup.insert(format!("{group}-{arm}"), arm.clone());
                    variant_arm_lookup.insert(format!("{raw_group}-{arm}"), arm.clone());
                    variant_arm_lookup.insert(arm.clone(), arm.clone());
                }
                variant_decls.push(VariantDecl::Exclusive { group, arms });
            } else {
                variant_arm_lookup.insert(group.clone(), group.clone());
                variant_arm_lookup.insert(raw_group.clone(), group.clone());
                variant_decls.push(VariantDecl::Boolean(group));
            }
        }
    }

    for (k, v) in &root_elem.attrs {
        if let Some(rest) = k.strip_prefix("data-variant-") {
            let group = to_camel_case(rest);
            if group.is_empty() || seen_variant_groups.contains(&group) {
                continue;
            }
            seen_variant_groups.insert(group.clone());
            let arms: Vec<String> = v
                .split('|')
                .map(|s| to_camel_case(s.trim()))
                .filter(|s| !s.is_empty() && s != "bool" && s != "boolean" && s != "true")
                .collect();
            if arms.len() >= 2 {
                // First arm is the initial/default state: tagged `__default__<group>` so it wins over
                // base utility defaults AND cleanly resets in non-default exclusive arms!
                let initial_arm = &arms[0];
                let default_key = format!("__default__{group}");
                variant_arm_lookup.insert(format!("{group}-{initial_arm}"), default_key.clone());
                variant_arm_lookup.insert(format!("{rest}-{initial_arm}"), default_key.clone());
                variant_arm_lookup.insert(initial_arm.clone(), default_key);
                for arm in &arms[1..] {
                    variant_arm_lookup.insert(format!("{group}-{arm}"), arm.clone());
                    variant_arm_lookup.insert(format!("{rest}-{arm}"), arm.clone());
                    variant_arm_lookup.insert(arm.clone(), arm.clone());
                }
                variant_decls.push(VariantDecl::Exclusive { group, arms });
            } else {
                variant_arm_lookup.insert(group.clone(), group.clone());
                variant_arm_lookup.insert(rest.to_string(), group.clone());
                variant_decls.push(VariantDecl::Boolean(group));
            }
        }
    }

    // Collect props (`{propName}` or `data-prop-<name>="default"`), slots, and style lowering.
    let mut props: BTreeMap<String, String> = BTreeMap::new();
    for (k, v) in &root_elem.attrs {
        if let Some(rest) = k.strip_prefix("data-prop-") {
            let prop_name = to_camel_case(rest);
            if !prop_name.is_empty() {
                props.insert(prop_name, v.clone());
            }
        }
    }

    let mut ctx = LowerCtx {
        options,
        css_rules: &css_rules,
        variant_decls: &variant_decls,
        variant_arm_lookup: &variant_arm_lookup,
        props: &mut props,
        slots: BTreeSet::new(),
        signals: BTreeMap::new(),
        used_tokens: false,
        used_component_imports: BTreeMap::new(),
        used_triggers: BTreeSet::new(),
        snapped_tokens: Vec::new(),
        proposed_tokens: Vec::new(),
        unmapped_classes: BTreeSet::new(),
        diagnostics: &mut diagnostics,
        node_counter: 0,
    };

    let mut ir_root = lower_element(&root_elem, true, &mut ctx);
    let mut blend_blocks = Vec::new();
    let mut blend_variants = Vec::new();
    synthesize_portable_blends(
        &mut ir_root,
        &css_keyframes,
        &mut blend_variants,
        &mut blend_blocks,
        &mut ctx,
    );
    let mut used_tokens = ctx.used_tokens;
    let used_component_imports = ctx.used_component_imports;
    let used_triggers = ctx.used_triggers;
    let slots: Vec<String> = ctx.slots.into_iter().collect();
    let signals_map = ctx.signals;
    let signals: Vec<String> = signals_map.keys().cloned().collect();
    let snapped_tokens = ctx.snapped_tokens;
    let proposed_tokens = ctx.proposed_tokens;
    let unmapped_classes: Vec<String> = ctx.unmapped_classes.into_iter().collect();
    variant_decls.extend(blend_variants);

    // Ensure every contract-required prop exists (so `implements api.<Contract>` passes Turn 1!).
    if let Some(ref cb) = options.contract {
        for (req_prop, req_default) in &cb.required_props {
            props
                .entry(req_prop.clone())
                .or_insert_with(|| req_default.clone());
        }
    }

    // Pass 1: Match workspace `styles.pc` mixins (`style extends s.<mixin>`) on HTML target.
    let mut used_style_imports: BTreeMap<String, String> = BTreeMap::new();
    let mut local_mixins: Vec<(String, BTreeMap<String, String>)> = Vec::new();
    if options.target == ImportTarget::Html {
        if !options.style_mixins.is_empty() {
            apply_external_style_mixins(&mut ir_root, &options.style_mixins, &mut used_style_imports);
        }
        // Pass 2: Intra-file auto-DRY mixin extraction (eliminates `pc.lint.extract-mixin` warnings!).
        if options.auto_dedupe {
            extract_local_dry_mixins(&mut ir_root, &mut local_mixins);
            if !local_mixins.is_empty()
                && local_mixins.iter().any(|(_, m)| {
                    m.values()
                        .any(|v| v.starts_with(&format!("{}.", options.token_alias)))
                })
            {
                used_tokens = true;
            }
        }
    }

    // Emit Paperclip source.
    let mut out = String::new();
    out.push_str(&format!("target {}\n\n", options.target.directive()));
    let mut emitted_imports = false;
    if used_tokens {
        if let Some(tok_path) = options.token_import.as_deref() {
            out.push_str(&format!("import \"{tok_path}\" as {}\n", options.token_alias));
            emitted_imports = true;
        }
    }
    if let Some(ref cb) = options.contract {
        if !cb.import_path.is_empty() && !cb.contract_name.is_empty() {
            out.push_str(&format!("import \"{}\" as {}\n", cb.import_path, cb.namespace));
            emitted_imports = true;
        }
    }
    for (ns, path) in &used_style_imports {
        out.push_str(&format!("import \"{path}\" as {ns}\n"));
        emitted_imports = true;
    }
    for (ns, path) in &used_component_imports {
        out.push_str(&format!("import \"{path}\" as {ns}\n"));
        emitted_imports = true;
    }
    if emitted_imports {
        out.push('\n');
    }
    for trig in &used_triggers {
        match trig.as_str() {
            "sm" => out.push_str("trigger sm { \"@media (min-width: 640px)\" }\n"),
            "md" => out.push_str("trigger md { \"@media (min-width: 768px)\" }\n"),
            "lg" => out.push_str("trigger lg { \"@media (min-width: 1024px)\" }\n"),
            _ => {}
        }
    }
    if !used_triggers.is_empty() {
        out.push('\n');
    }

    for (mixin_name, decls) in &local_mixins {
        out.push_str(&format!("style {mixin_name} {{\n"));
        for (k, v) in decls {
            out.push_str(&format!("  {k}: {v}\n"));
        }
        out.push_str("}\n\n");
    }

    if let Some((fx, fy, fw, fh)) = options.frame {
        out.push_str(&format!(
            "/**\n * @frame(x: {fx}, y: {fy}, width: {fw}, height: {fh})\n */\n"
        ));
    }

    let implements_clause = options
        .contract
        .as_ref()
        .filter(|cb| !cb.contract_name.is_empty())
        .map(|cb| format!(" implements {}.{}", cb.namespace, cb.contract_name))
        .unwrap_or_default();
    out.push_str(&format!("public component {component_name}{implements_clause} {{\n"));

    // SwiftUI reserved prop guard (mirroring Paperclip SwiftUI rules).
    let mut prop_list = Vec::new();
    let mut prop_renames: BTreeMap<String, String> = BTreeMap::new();
    for (name, default_val) in &props {
        let emitted = if options.target == ImportTarget::SwiftUi
            && matches!(name.as_str(), "body" | "id" | "self" | "Self" | "Type" | "Protocol")
        {
            let renamed = format!("{name}Text");
            prop_renames.insert(name.clone(), renamed.clone());
            renamed
        } else {
            name.clone()
        };
        prop_list.push(emitted.clone());
        out.push_str(&format!(
            "  prop {emitted}: string = \"{}\"\n",
            escape_pc_string(default_val)
        ));
    }

    let mut variant_names = Vec::new();
    for vd in &variant_decls {
        match vd {
            VariantDecl::Exclusive { group, arms } => {
                variant_names.push(format!("{group} = {}", arms.join(" | ")));
                out.push_str(&format!("  variant {group} = {}\n", arms.join(" | ")));
            }
            VariantDecl::Boolean(name) => {
                variant_names.push(name.clone());
                out.push_str(&format!("  variant {name}\n"));
            }
        }
    }

    for (sig, sig_params) in &signals_map {
        if sig_params.is_empty() {
            out.push_str(&format!("  signal {sig}\n"));
        } else {
            let joined: Vec<String> = sig_params
                .iter()
                .map(|(pname, pty)| format!("{pname}: {pty}"))
                .collect();
            out.push_str(&format!("  signal {sig}({})\n", joined.join(", ")));
        }
    }

    if !prop_list.is_empty() || !variant_names.is_empty() || !signals.is_empty() {
        out.push('\n');
    }
    if !blend_blocks.is_empty() {
        emit_blend_time_blocks(&blend_blocks, &mut out);
    }

    match options.target {
        ImportTarget::Html => emit_ir_html(&ir_root, true, 1, &prop_renames, &mut out),
        ImportTarget::SwiftUi => emit_ir_native(&ir_root, true, 1, ImportTarget::SwiftUi, &prop_renames, &mut out),
        ImportTarget::Compose => emit_ir_native(&ir_root, true, 1, ImportTarget::Compose, &prop_renames, &mut out),
    }

    out.push_str("}\n");

    let has_errors = diagnostics.iter().any(|d| d.severity == "error");

    ImportResult {
        component_name,
        target: options.target.directive().into(),
        pc_source: out,
        props: prop_list,
        variants: variant_names,
        slots,
        signals,
        snapped_tokens,
        proposed_tokens,
        unmapped_classes,
        diagnostics,
        has_errors,
    }
}

/// Convert CSS custom properties (`:root { --foo: ... }`, `@theme { --color-accent: ... }`,
/// and `[data-theme="light"]` / `.light` / `.dark` overrides) into canonical `tokens.pc`.
pub fn import_css_tokens_to_pc(css: &str) -> String {
    let mut base_tokens: BTreeMap<String, String> = BTreeMap::new();
    let mut variants: BTreeMap<String, BTreeMap<String, String>> = BTreeMap::new();

    for rule in parse_css_rules(css) {
        let sel = rule.selector.trim();
        let target_variant = if let Some(media) = rule.media_variant.as_deref() {
            Some(media.to_string())
        } else if sel == ":root" || sel == "@theme" || sel == "html" || sel == ":host" {
            None
        } else if sel.contains("light") {
            Some("light".to_string())
        } else if sel.contains("dark") {
            Some("dark".to_string())
        } else {
            continue;
        };

        for (k, v) in rule.decls {
            let Some(stripped) = k.strip_prefix("--") else {
                continue;
            };
            let cleaned_name = stripped
                .strip_prefix("dw-")
                .or_else(|| stripped.strip_prefix("color-"))
                .unwrap_or(stripped);
            let name = to_camel_case(cleaned_name);
            if name.is_empty() {
                continue;
            }
            let val = v.trim().to_string();
            if val.is_empty() {
                continue;
            }
            if let Some(ref var_name) = target_variant {
                variants
                    .entry(var_name.clone())
                    .or_default()
                    .insert(name, val);
            } else {
                base_tokens.insert(name, val);
            }
        }
    }

    let mut out = String::from("// Imported canonical Paperclip tokens from CSS custom properties.\n\n");
    for (name, val) in &base_tokens {
        out.push_str(&format!("public token {name} = {val}\n"));
    }
    for (var_name, overrides) in &variants {
        if overrides.is_empty() {
            continue;
        }
        out.push_str(&format!("\npublic variant {var_name}\ntoken variant {var_name} {{\n"));
        for (name, val) in overrides {
            if base_tokens.contains_key(name) {
                out.push_str(&format!("  {name}: {val}\n"));
            }
        }
        out.push_str("}\n");
    }
    out
}

// ---------------------------------------------------------------------------
// Internal IR + Lowering
// ---------------------------------------------------------------------------

pub(super) enum VariantDecl {
    Exclusive { group: String, arms: Vec<String> },
    Boolean(String),
}

pub(super) struct IrNode {
    pub(super) tag: String,
    /// When `Some((namespace, ComponentName))`, renders a composed Paperclip child component instance.
    pub(super) component_ref: Option<(String, String)>,
    pub(super) name: String,
    pub(super) attrs: BTreeMap<String, String>,
    /// Declarative Paperclip signal forwards (`(event, target_signal)` -> `on <event> -> <target_signal>`).
    pub(super) signals: Vec<(String, String)>,
    /// Optional `style extends <ref>` bound from `styles.pc` or intra-file auto-DRY extraction.
    pub(super) extends_styles: Vec<String>,
    pub(super) base_styles: BTreeMap<String, String>,
    pub(super) variant_styles: BTreeMap<String, BTreeMap<String, String>>,
    pub(super) children: Vec<IrChild>,
}

pub(super) enum IrChild {
    Element(IrNode),
    TextLiteral(String),
    TextProp(String),
    Slot { name: String, fallback: Vec<IrChild> },
}

pub(in crate::import) struct LowerCtx<'a> {
    pub(super) options: &'a ImportOptions,
    pub(super) css_rules: &'a [CssRuleBlock],
    pub(super) variant_decls: &'a [VariantDecl],
    pub(super) variant_arm_lookup: &'a BTreeMap<String, String>,
    pub(super) props: &'a mut BTreeMap<String, String>,
    pub(super) slots: BTreeSet<String>,
    /// Declared component signals mapped to their typed parameter lists (`name -> [(param, type)]`).
    pub(super) signals: BTreeMap<String, Vec<(String, String)>>,
    pub(super) used_tokens: bool,
    pub(super) used_component_imports: BTreeMap<String, String>,
    pub(super) used_triggers: BTreeSet<String>,
    pub(super) snapped_tokens: Vec<SnappedToken>,
    pub(super) proposed_tokens: Vec<ProposedToken>,
    pub(super) unmapped_classes: BTreeSet<String>,
    pub(super) diagnostics: &'a mut Vec<ImportDiagnostic>,
    pub(super) node_counter: usize,
}

fn infer_semantic_node_name(el: &HtmlElement, tag_lower: &str, counter: usize) -> String {
    if let Some(id) = el.attr("data-name").or_else(|| el.attr("id")) {
        let c = to_camel_case(id);
        if !c.is_empty() {
            return c;
        }
    }
    // Infer from first `{propName}` text interpolation inside this element.
    for ch in &el.children {
        if let HtmlAstNode::Text(t) = ch {
            if let Some(open) = t.find('{') {
                if let Some(close_rel) = t[open + 1..].find('}') {
                    if let Some((prop, _)) =
                        parse_prop_interpolation(t[open + 1..open + 1 + close_rel].trim())
                    {
                        let suffix = match tag_lower {
                            "button" => "Btn",
                            "h1" | "h2" | "h3" | "h4" => "Heading",
                            "p" | "span" | "label" => "Text",
                            _ => "Node",
                        };
                        return format!("{prop}{suffix}");
                    }
                }
            }
        }
    }
    let cls = el
        .attr("class")
        .or_else(|| el.attr("className"))
        .unwrap_or("");
    if tag_lower == "span" && cls.contains("rounded-full") {
        return format!("badgePill{counter}");
    }
    if tag_lower == "header" {
        return format!("headerRow{counter}");
    }
    if tag_lower == "footer" {
        return format!("footerRow{counter}");
    }
    format!("{tag_lower}{counter}")
}

fn lower_element(el: &HtmlElement, is_root: bool, ctx: &mut LowerCtx<'_>) -> IrNode {
    ctx.node_counter += 1;
    let raw_tag = el.tag.strip_prefix("pc:").unwrap_or(&el.tag);
    let raw_tag_lower = raw_tag.to_ascii_lowercase();

    // Declarative cross-target mount tag (`<pc-mount src="./currents.pc" component="Currents" ... />`
    // or `<dotwork-canvas src="./groove-bot.pc" ... />`) -> canonical Paperclip `ns.Component(...)` mount!
    if !is_root && matches!(raw_tag_lower.as_str(), "pc-mount" | "dotwork-canvas") {
        if let Some(src_path) = el.attr("src").map(str::trim).filter(|s| !s.is_empty()) {
            let stem = std::path::Path::new(src_path)
                .file_stem()
                .and_then(|s| s.to_str())
                .unwrap_or("mount");
            let ns = {
                let c = to_camel_case(stem);
                if c.is_empty() { "mount".to_string() } else { c }
            };
            let comp_name = el
                .attr("component")
                .or_else(|| el.attr("data-component"))
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .map(str::to_string)
                .unwrap_or_else(|| to_pascal_case(stem));
            let inst_name = el
                .attr("data-name")
                .or_else(|| el.attr("name"))
                .map(to_camel_case)
                .filter(|s| !s.is_empty())
                .unwrap_or_else(|| format!("{}{}", to_camel_case(&comp_name), ctx.node_counter));

            ctx.used_component_imports
                .insert(ns.clone(), src_path.to_string());

            let mut attrs = BTreeMap::new();
            for (k, v) in &el.attrs {
                if matches!(
                    k.as_str(),
                    "src" | "component" | "data-component" | "data-name" | "name" | "class" | "className" | "style" | "data-pc-id"
                ) || (k.starts_with("on") && k.len() > 2)
                {
                    continue;
                }
                attrs.insert(k.clone(), v.clone());
            }

            let mut base_styles = BTreeMap::new();
            let mut variant_styles = BTreeMap::new();
            let class_list: Vec<String> = el
                .attr("class")
                .or_else(|| el.attr("className"))
                .unwrap_or("")
                .split_whitespace()
                .map(str::to_string)
                .collect();
            for raw_cls in &class_list {
                apply_tailwind_class(raw_cls, &mut base_styles, &mut variant_styles, ctx);
            }
            if let Some(inline_style) = el.attr("style") {
                for (prop, val) in parse_css_declarations(inline_style) {
                    if prop.starts_with("--") || prop.starts_with("-webkit-") || prop.starts_with("-moz-") {
                        continue;
                    }
                    let pc_prop = to_camel_case(&prop);
                    let snapped = snap_css_value(&pc_prop, &val, &prop, ctx);
                    base_styles.insert(pc_prop, snapped);
                }
            }
            if base_styles.is_empty() {
                base_styles.insert("width".into(), "100%".into());
                base_styles.insert("height".into(), "100%".into());
            }

            return IrNode {
                tag: comp_name.clone(),
                component_ref: Some((ns, comp_name)),
                name: inst_name,
                attrs,
                signals: Vec::new(),
                extends_styles: Vec::new(),
                base_styles,
                variant_styles,
                children: Vec::new(),
            };
        }
    }

    let component_entry = if raw_tag
        .chars()
        .next()
        .is_some_and(|c| c.is_ascii_uppercase())
    {
        ctx.options.components.get(raw_tag).cloned()
    } else {
        None
    };

    if let Some(entry) = component_entry {
        ctx.used_component_imports
            .insert(entry.namespace.clone(), entry.import_path.clone());
        let inst_name = el
            .attr("data-name")
            .map(to_camel_case)
            .filter(|s| !s.is_empty())
            .unwrap_or_else(|| format!("{}{}", to_camel_case(&entry.component_name), ctx.node_counter));

        let mut attrs = BTreeMap::new();
        let mut node_signals: Vec<(String, String)> = Vec::new();
        for (k, v) in &el.attrs {
            if matches!(
                k.as_str(),
                "class" | "className" | "style" | "data-name" | "data-pc-id" | "data-component"
            ) || k.starts_with("data-variant-")
                || k.starts_with("data-prop-")
            {
                continue;
            }
            if let Some((ev, sig, explicit_params)) =
                parse_declarative_signal_attr(k, v, true, None, None)
            {
                let entry_params = ctx.signals.entry(sig.clone()).or_default();
                if entry_params.is_empty() && !explicit_params.is_empty() {
                    *entry_params = explicit_params;
                }
                node_signals.push((ev, sig));
                continue;
            }
            if k.starts_with("on") && k.len() > 2 {
                continue;
            }
            let trimmed_v = v.trim();
            if trimmed_v.starts_with('{') && trimmed_v.ends_with('}') {
                let inner = trimmed_v[1..trimmed_v.len() - 1].trim();
                if inner == "true" || inner == "false" || inner.parse::<f64>().is_ok() {
                    attrs.insert(k.clone(), inner.to_string());
                } else if let Some((prop_name, default_val)) = parse_prop_interpolation(inner) {
                    ctx.props
                        .entry(prop_name.clone())
                        .or_insert_with(|| default_val.unwrap_or_default());
                    attrs.insert(k.clone(), format!("__pc_prop__:{prop_name}"));
                } else {
                    attrs.insert(k.clone(), v.clone());
                }
            } else {
                attrs.insert(k.clone(), v.clone());
            }
        }

        let mut base_styles = BTreeMap::new();
        let mut variant_styles = BTreeMap::new();
        let class_list: Vec<String> = el
            .attr("class")
            .or_else(|| el.attr("className"))
            .unwrap_or("")
            .split_whitespace()
            .map(str::to_string)
            .collect();
        for raw_cls in &class_list {
            apply_tailwind_class(raw_cls, &mut base_styles, &mut variant_styles, ctx);
        }
        if let Some(inline_style) = el.attr("style") {
            for (prop, val) in parse_css_declarations(inline_style) {
                if prop.starts_with("--") || prop.starts_with("-webkit-") || prop.starts_with("-moz-") {
                    continue;
                }
                let pc_prop = to_camel_case(&prop);
                let snapped = snap_css_value(&pc_prop, &val, &prop, ctx);
                base_styles.insert(pc_prop, snapped);
            }
        }

        let children = lower_children(&el.children, ctx);

        return IrNode {
            tag: entry.component_name.clone(),
            component_ref: Some((entry.namespace, entry.component_name)),
            name: inst_name,
            attrs,
            signals: node_signals,
            extends_styles: Vec::new(),
            base_styles,
            variant_styles,
            children,
        };
    }

    let tag_lower = el.tag.to_ascii_lowercase();
    let node_name = if is_root {
        "root".to_string()
    } else {
        infer_semantic_node_name(el, &tag_lower, ctx.node_counter)
    };

    let mut base_styles: BTreeMap<String, String> = BTreeMap::new();
    let mut variant_styles: BTreeMap<String, BTreeMap<String, String>> = BTreeMap::new();
    let mut attrs: BTreeMap<String, String> = BTreeMap::new();
    let mut node_signals: Vec<(String, String)> = Vec::new();

    let input_type_attr = el.attr("type").map(|s| s.to_ascii_lowercase());
    // Copy safe HTML attributes, lifting declarative signals (`data-signal` / `onClick="sig"` /
    // `onPress="sig"` / `onInput="setQuery"` / `onChange="setFilter"`) into native Paperclip
    // `signal` (with inferred typed params on form controls!) + `on <event> -> <sig>`.
    for (k, v) in &el.attrs {
        if matches!(k.as_str(), "class" | "className" | "style" | "data-component" | "data-name")
            || k.starts_with("data-variant-")
            || k.starts_with("data-prop-")
        {
            continue;
        }
        if let Some((ev, sig, inferred_params)) = parse_declarative_signal_attr(
            k,
            v,
            false,
            Some(tag_lower.as_str()),
            input_type_attr.as_deref(),
        ) {
            let entry_params = ctx.signals.entry(sig.clone()).or_default();
            if entry_params.is_empty() && !inferred_params.is_empty() {
                *entry_params = inferred_params;
            }
            node_signals.push((ev, sig));
            continue;
        }
        if k.starts_with("on") && k.len() > 2 {
            ctx.diagnostics.push(ImportDiagnostic {
                severity: "warning".into(),
                code: "event-handler-stripped".into(),
                message: format!(
                    "Stripped imperative event handler `{k}` on `<{tag_lower}>`: pass a declarative signal identifier (e.g. `data-signal=\"clicked\"` or `{k}=\"clicked\"`)."
                ),
            });
            continue;
        }
        let pc_attr = match k.as_str() {
            "htmlFor" => "for",
            "readOnly" => "readonly",
            "tabIndex" => "tabindex",
            other => other,
        };
        let trimmed_v = v.trim();
        if trimmed_v.starts_with('{') && trimmed_v.ends_with('}') {
            let inner = trimmed_v[1..trimmed_v.len() - 1].trim();
            if let Some((prop_name, default_val)) = parse_prop_interpolation(inner) {
                ctx.props
                    .entry(prop_name.clone())
                    .or_insert_with(|| default_val.unwrap_or_default());
                attrs.insert(pc_attr.to_string(), format!("__pc_prop__:{prop_name}"));
                continue;
            }
        }
        attrs.insert(pc_attr.to_string(), v.clone());
    }

    // Apply matching `<style>` rules first (lowest precedence).
    let class_list: Vec<String> = el
        .attr("class")
        .or_else(|| el.attr("className"))
        .unwrap_or("")
        .split_whitespace()
        .map(str::to_string)
        .collect();
    let id_attr = el.attr("id");

    for rule in ctx.css_rules {
        if let Some(matched_variant) = match_css_rule(rule, &tag_lower, id_attr, &class_list, ctx.variant_arm_lookup) {
            for (prop, val) in &rule.decls {
                if prop.starts_with("--") || prop.starts_with("-webkit-") || prop.starts_with("-moz-") {
                    continue;
                }
                let pc_prop = to_camel_case(prop);
                let snapped = snap_css_value(&pc_prop, val, prop, ctx);
                if let Some(ref var_name) = matched_variant {
                    variant_styles
                        .entry(var_name.clone())
                        .or_default()
                        .insert(pc_prop, snapped);
                } else {
                    base_styles.insert(pc_prop, snapped);
                }
            }
        }
    }

    // Apply Tailwind utility classes.
    for raw_cls in &class_list {
        apply_tailwind_class(raw_cls, &mut base_styles, &mut variant_styles, ctx);
    }

    // Apply inline `style="..."` (highest precedence).
    if let Some(inline_style) = el.attr("style") {
        for (prop, val) in parse_css_declarations(inline_style) {
            if prop.starts_with("--") || prop.starts_with("-webkit-") || prop.starts_with("-moz-") {
                continue;
            }
            let pc_prop = to_camel_case(&prop);
            let snapped = snap_css_value(&pc_prop, &val, &prop, ctx);
            base_styles.insert(pc_prop, snapped);
        }
    }

    // Resolve default exclusive variant arm overrides (`__default__<group>`):
    // Apply them on top of `base_styles` (so e.g. `mode-synth:text-orange` wins over base `text-gray`)
    // AND restore the non-default base value in every sibling arm (`drum`, `tape`) so the default arm
    // cleanly deactivates when switching variants!
    let default_keys: Vec<String> = variant_styles
        .keys()
        .filter(|k| k.starts_with("__default__"))
        .cloned()
        .collect();
    for dk in default_keys {
        if let Some(decls) = variant_styles.remove(&dk) {
            let group_name = dk.strip_prefix("__default__").unwrap_or("");
            let sibling_arms: Vec<String> = ctx
                .variant_decls
                .iter()
                .find_map(|vd| match vd {
                    VariantDecl::Exclusive { group, arms } if group == group_name => {
                        Some(arms.iter().skip(1).cloned().collect())
                    }
                    _ => None,
                })
                .unwrap_or_default();
            for (k, v) in decls {
                let prev_base = base_styles.insert(k.clone(), v);
                for sib in &sibling_arms {
                    let sib_map = variant_styles.entry(sib.clone()).or_default();
                    if !sib_map.contains_key(&k) {
                        let fallback = prev_base
                            .clone()
                            .or_else(|| css_initial_reset(&k).map(str::to_string))
                            .unwrap_or_else(|| "transparent".into());
                        sib_map.insert(k.clone(), fallback);
                    }
                }
            }
        }
    }

    // Normalize fast/lite model CSS slips deterministically:
    // 1. Sized inline tags (`span`/`a`/`label` with `width`/`height` and no explicit `display`) get `inline-block`.
    if matches!(tag_lower.as_str(), "span" | "a" | "label")
        && !base_styles.contains_key("display")
        && (base_styles.contains_key("width") || base_styles.contains_key("height"))
    {
        base_styles.insert("display".into(), "inline-block".into());
    }
    // 2. Hoist flex/grid container props off `display: none` base into variant arms that activate `flex`/`grid`.
    if base_styles.get("display").map(String::as_str) == Some("none") {
        let mut hoisted: Vec<(String, String)> = Vec::new();
        for prop in [
            "flexDirection",
            "alignItems",
            "justifyContent",
            "gap",
            "rowGap",
            "columnGap",
            "flexWrap",
            "gridTemplateColumns",
            "gridTemplateRows",
        ] {
            if let Some(val) = base_styles.remove(prop) {
                hoisted.push((prop.to_string(), val));
            }
        }
        if !hoisted.is_empty() {
            for v_decls in variant_styles.values_mut() {
                let activates_layout = matches!(
                    v_decls.get("display").map(String::as_str),
                    Some("flex" | "inline-flex" | "grid" | "inline-grid")
                );
                if activates_layout {
                    for (k, v) in &hoisted {
                        v_decls.entry(k.clone()).or_insert_with(|| v.clone());
                    }
                }
            }
        }
    }

    // Tailwind Preflight-equivalent `box-sizing: border-box` whenever width/height + padding/border coexist
    // so `w-[390px] p-4` never silently overflows by +32px!
    if (base_styles.contains_key("width") || base_styles.contains_key("height") || is_root)
        && (base_styles.contains_key("padding")
            || base_styles.contains_key("paddingInline")
            || base_styles.contains_key("paddingBlock")
            || base_styles.contains_key("paddingLeft")
            || base_styles.contains_key("paddingRight")
            || base_styles.contains_key("borderWidth"))
        && !base_styles.contains_key("boxSizing")
    {
        base_styles.insert("boxSizing".into(), "border-box".into());
    }

    // Tailwind Preflight-equivalent `<button>` UA reset so unstyled dark-mode buttons
    // never render with Chrome's white `#efefef` UA ButtonFace background!
    if tag_lower == "button" {
        if !base_styles.contains_key("background") && !base_styles.contains_key("backgroundColor") {
            base_styles.insert("background".into(), "transparent".into());
        }
        if !base_styles.contains_key("borderWidth") && !base_styles.contains_key("border") {
            base_styles.insert("borderWidth".into(), "0px".into());
        }
        if !base_styles.contains_key("color") {
            base_styles.insert("color".into(), "inherit".into());
        }
    }

    // Strict-lint ergonomics & a11y defaults for HTML target.
    if ctx.options.auto_a11y {
        if tag_lower == "button" {
            attrs.entry("type".into()).or_insert_with(|| "button".into());
            // Respect explicit compact desktop controls (`h-6`, `h-7`, `py-1`, `p-1`) rather than
            // blowing up dense IDE toolbars & hardware switches to 44px!
            let is_compact_button = base_styles.contains_key("height")
                || base_styles.contains_key("minHeight")
                || class_list.iter().any(|c| {
                    matches!(
                        c.as_str(),
                        "py-0" | "py-0.5" | "py-1" | "py-1.5" | "p-0" | "p-0.5" | "p-1" | "p-1.5"
                    )
                });
            if !is_compact_button {
                base_styles.insert("minHeight".into(), "44px".into());
                if !base_styles.contains_key("minWidth") && !base_styles.contains_key("width") {
                    base_styles.insert("minWidth".into(), "44px".into());
                }
            }
            if !variant_styles.contains_key("focus") {
                let focus_w = ctx
                    .options
                    .tokens
                    .find_by_name("focusWidth")
                    .map(|e| format!("{}.{}", ctx.options.token_alias, e.name));
                let focus_c = ctx
                    .options
                    .tokens
                    .find_by_name("accent")
                    .map(|e| format!("{}.{}", ctx.options.token_alias, e.name));
                if let (Some(fw), Some(fc)) = (focus_w, focus_c) {
                    ctx.used_tokens = true;
                    let f = variant_styles.entry("focus".into()).or_default();
                    f.insert("outlineWidth".into(), fw.clone());
                    f.insert("outlineStyle".into(), "solid".into());
                    f.insert("outlineColor".into(), fc);
                    f.insert("outlineOffset".into(), fw);
                }
            }
        }
        if matches!(tag_lower.as_str(), "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p")
            && !base_styles.contains_key("margin")
            && !base_styles.contains_key("marginTop")
            && !base_styles.contains_key("marginBottom")
        {
            base_styles.insert("margin".into(), "0px".into());
        }
    }

    // Prune redundant variant overrides whose resolved value matches base_styles (avoids redundant-variant-decl).
    for decls in variant_styles.values_mut() {
        decls.retain(|k, v| {
            let Some(base_v) = base_styles.get(k) else {
                return true;
            };
            if base_v == v {
                return false;
            }
            let prefix = format!("{}.", ctx.options.token_alias);
            let resolve = |s: &str| -> Option<&str> {
                let name = s.strip_prefix(&prefix)?;
                ctx.options
                    .tokens
                    .entries
                    .iter()
                    .find(|e| e.name == name)
                    .map(|e| e.raw_value.as_str())
            };
            match (resolve(base_v), resolve(v)) {
                (Some(a), Some(b)) if a == b => false,
                _ => true,
            }
        });
    }
    variant_styles.retain(|_, decls| !decls.is_empty());

    // Lower children (shared helper ensures `<slot name="...">` works inside both HTML and kit components!).
    let children = lower_children(&el.children, ctx);

    IrNode {
        tag: tag_lower,
        component_ref: None,
        name: node_name,
        attrs,
        signals: node_signals,
        extends_styles: Vec::new(),
        base_styles,
        variant_styles,
        children,
    }
}

fn lower_children(raw_children: &[HtmlAstNode], ctx: &mut LowerCtx<'_>) -> Vec<IrChild> {
    let mut children = Vec::new();
    for child in raw_children {
        match child {
            HtmlAstNode::Text(raw_text) => {
                let trimmed = raw_text.trim();
                if trimmed.is_empty() {
                    continue;
                }
                lower_text_segments(trimmed, &mut children, ctx);
            }
            HtmlAstNode::Element(child_el) => {
                let ctag = child_el.tag.to_ascii_lowercase();
                if ctag == "slot" {
                    let slot_name = child_el
                        .attr("name")
                        .map(to_camel_case)
                        .filter(|s| !s.is_empty())
                        .unwrap_or_else(|| "children".into());
                    ctx.slots.insert(slot_name.clone());
                    let fallback = lower_children(&child_el.children, ctx);
                    children.push(IrChild::Slot {
                        name: slot_name,
                        fallback,
                    });
                } else {
                    children.push(IrChild::Element(lower_element(child_el, false, ctx)));
                }
            }
        }
    }
    children
}

fn is_valid_pc_ident(s: &str) -> bool {
    !s.is_empty()
        && s.chars()
            .next()
            .is_some_and(|c| c.is_ascii_alphabetic() || c == '_')
        && s.chars()
            .all(|c| c.is_ascii_alphanumeric() || c == '_')
}

/// Extract a declarative Paperclip signal forward `(event, signal_name, typed_params)` from an
/// HTML/JSX attribute like `data-signal="increment"`, `onPressed="increment"`,
/// `onInput="setQuery"` (auto-infers `(value: string)` on `<input>`/`<textarea>`/`<select>`, or
/// `(checked: boolean)` on checkbox), or explicit `onSelect="picked(id: string)"`.
/// Imperative JS closures like `onClick={() => foo()}` return `None`.
fn parse_declarative_signal_attr(
    attr_name: &str,
    raw_val: &str,
    is_component: bool,
    tag_lower: Option<&str>,
    input_type: Option<&str>,
) -> Option<(String, String, Vec<(String, String)>)> {
    let trimmed = raw_val
        .trim()
        .trim_start_matches('{')
        .trim_end_matches('}')
        .trim()
        .trim_matches('"')
        .trim_matches('\'');

    // Support both `sigName` and explicit `sigName(value: string, id: number)`.
    let (sig_name, mut params) = if let Some((head, rest)) = trimmed.split_once('(') {
        let head = head.trim();
        let inner = rest.strip_suffix(')')?.trim();
        if !is_valid_pc_ident(head) {
            return None;
        }
        let mut parsed_params = Vec::new();
        if !inner.is_empty() {
            for part in inner.split(',') {
                let (pname, pty) = part.split_once(':')?;
                let pname = pname.trim();
                let pty = pty.trim();
                if !is_valid_pc_ident(pname) || !is_valid_pc_ident(pty) {
                    return None;
                }
                parsed_params.push((pname.to_string(), pty.to_string()));
            }
        }
        (head.to_string(), parsed_params)
    } else {
        if !is_valid_pc_ident(trimmed) {
            return None;
        }
        (trimmed.to_string(), Vec::new())
    };

    let event = if attr_name == "data-signal" {
        "press".to_string()
    } else if let Some(ev_rest) = attr_name.strip_prefix("data-signal-") {
        let ev = to_camel_case(ev_rest);
        if ev.is_empty() {
            return None;
        }
        ev
    } else if let Some(rest) = attr_name.strip_prefix("on") {
        if rest.is_empty() || !rest.chars().next().is_some_and(|c| c.is_ascii_uppercase()) {
            return None;
        }
        if is_component {
            let mut chars = rest.chars();
            let first = chars.next().unwrap().to_ascii_lowercase();
            let mut ev = String::with_capacity(rest.len());
            ev.push(first);
            ev.push_str(chars.as_str());
            ev
        } else {
            match rest {
                "Click" | "Press" | "Pressed" => "press".to_string(),
                "Change" => "change".to_string(),
                "Input" => "input".to_string(),
                "Commit" => "commit".to_string(),
                "Submit" => "submit".to_string(),
                _ => return None,
            }
        }
    } else {
        return None;
    };

    // Infer canonical typed payload for form control `input` / `change` / `commit` signals when
    // no explicit parameter list was specified.
    if params.is_empty() && !is_component {
        if matches!(tag_lower, Some("input" | "textarea" | "select"))
            && matches!(event.as_str(), "input" | "change" | "commit")
        {
            if tag_lower == Some("input") && matches!(input_type, Some("checkbox" | "radio")) {
                params.push(("checked".to_string(), "boolean".to_string()));
            } else {
                params.push(("value".to_string(), "string".to_string()));
            }
        }
    }

    Some((event, sig_name, params))
}

pub(super) fn decode_html_entities(s: &str) -> String {
    if !s.contains('&') {
        return s.to_string();
    }
    s.replace("&amp;", "&")
        .replace("&lt;", "<")
        .replace("&gt;", ">")
        .replace("&quot;", "\"")
        .replace("&#39;", "'")
        .replace("&apos;", "'")
        .replace("&nbsp;", "\u{00a0}")
        .replace("&middot;", "·")
        .replace("&times;", "×")
        .replace("&mdash;", "—")
        .replace("&ndash;", "–")
        .replace("&deg;", "°")
}

fn lower_text_segments(text: &str, out: &mut Vec<IrChild>, ctx: &mut LowerCtx<'_>) {
    // Handle `{children}` as a slot, `{propName}` or `{propName ?? "Default"}` as a prop.
    // Decode HTML entities (`&amp;` -> `&`) and preserve single boundary spaces around `{prop}`!
    let decoded = decode_html_entities(text);
    let mut rest = decoded.as_str();
    let mut is_first = true;
    while !rest.is_empty() {
        if let Some(open) = rest.find('{') {
            let raw_before = &rest[..open];
            let before = if is_first {
                raw_before.trim_start()
            } else {
                raw_before
            };
            // Collapse internal runs of whitespace while keeping a trailing space before `{prop}`!
            if !before.trim().is_empty() {
                let trailing_ws = before.ends_with(char::is_whitespace);
                let leading_ws = !is_first && before.starts_with(char::is_whitespace);
                let mut lit = before.trim().to_string();
                if leading_ws {
                    lit.insert(0, ' ');
                }
                if trailing_ws {
                    lit.push(' ');
                }
                out.push(IrChild::TextLiteral(lit));
            } else if !is_first && !before.is_empty() {
                out.push(IrChild::TextLiteral(" ".into()));
            }
            if let Some(close_rel) = rest[open + 1..].find('}') {
                let expr = rest[open + 1..open + 1 + close_rel].trim();
                rest = &rest[open + 1 + close_rel + 1..];
                is_first = false;
                if expr == "children" {
                    ctx.slots.insert("children".into());
                    out.push(IrChild::Slot {
                        name: "children".into(),
                        fallback: Vec::new(),
                    });
                } else if let Some((prop_name, default_val)) = parse_prop_interpolation(expr) {
                    ctx.props
                        .entry(prop_name.clone())
                        .or_insert_with(|| default_val.unwrap_or_else(|| default_for_prop(&prop_name)));
                    out.push(IrChild::TextProp(prop_name));
                } else if !expr.is_empty() {
                    out.push(IrChild::TextLiteral(format!("{{{expr}}}")));
                }
                continue;
            }
        }
        let tail = if is_first {
            rest.trim()
        } else {
            rest.trim_end()
        };
        if !tail.trim().is_empty() {
            let leading_ws = !is_first && tail.starts_with(char::is_whitespace);
            let mut lit = tail.trim().to_string();
            if leading_ws {
                lit.insert(0, ' ');
            }
            out.push(IrChild::TextLiteral(lit));
        }
        break;
    }
}

pub(super) fn parse_prop_interpolation(expr: &str) -> Option<(String, Option<String>)> {
    let (lhs, rhs) = if let Some((a, b)) = expr.split_once("??") {
        (a.trim(), Some(b.trim()))
    } else if let Some((a, b)) = expr.split_once("||") {
        (a.trim(), Some(b.trim()))
    } else {
        (expr.trim(), None)
    };
    let clean = lhs.strip_prefix("props.").unwrap_or(lhs).trim();
    if clean.is_empty()
        || !clean
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || c == '_')
        || clean.chars().next().map(|c| c.is_ascii_digit()).unwrap_or(true)
    {
        return None;
    }
    let default = rhs.and_then(|s| {
        let s = s.trim();
        if (s.starts_with('"') && s.ends_with('"')) || (s.starts_with('\'') && s.ends_with('\'')) {
            Some(s[1..s.len() - 1].to_string())
        } else {
            None
        }
    });
    Some((clean.to_string(), default))
}

pub(super) fn default_for_prop(name: &str) -> String {
    let lower = name.to_ascii_lowercase();
    if lower.contains("title") || lower.contains("heading") {
        "Overview".into()
    } else if lower.contains("subtitle") || lower.contains("desc") || lower.contains("summary") {
        "Supporting details for this component.".into()
    } else if lower.contains("price") || lower.contains("amount") {
        "$29".into()
    } else if lower.contains("badge") || lower.contains("status") || lower.contains("tag") {
        "Popular".into()
    } else if lower.contains("cta") || lower.contains("action") || lower.contains("label") {
        "Continue".into()
    } else if lower.contains("time") || lower.contains("date") {
        "2m ago".into()
    } else {
        to_title_case(name)
    }
}


// ---------------------------------------------------------------------------
// Color, Measurement & Naming Utilities
// ---------------------------------------------------------------------------

fn resolve_token_expr(expr: &Expr, map: &BTreeMap<String, Expr>, depth: usize) -> Expr {
    if depth >= 6 {
        return expr.clone();
    }
    match expr {
        Expr::Reference(rp) | Expr::Var(rp) => {
            if let Some(first) = rp.segments.last() {
                if let Some(target) = map.get(first) {
                    return resolve_token_expr(target, map, depth + 1);
                }
            }
            expr.clone()
        }
        Expr::Keyword(k) => {
            if let Some(target) = map.get(k) {
                return resolve_token_expr(target, map, depth + 1);
            }
            expr.clone()
        }
        _ => expr.clone(),
    }
}

pub(crate) fn format_expr_compact(expr: &Expr) -> String {
    match expr {
        Expr::HexColor(h) => h.clone(),
        Expr::Measurement { value, unit } => format!("{}{unit}", format_num(*value)),
        Expr::Number(n) => format_num(*n),
        Expr::Keyword(k) | Expr::Str(k) | Expr::Raw(k) => k.clone(),
        Expr::Reference(rp) | Expr::Var(rp) => rp.display(),
        Expr::FunctionCall { name, args } => {
            let a: Vec<String> = args.iter().map(|arg| format_expr_compact(&arg.value)).collect();
            format!("{name}({})", a.join(", "))
        }
        Expr::Spaced(items) => items
            .iter()
            .map(format_expr_compact)
            .collect::<Vec<_>>()
            .join(" "),
        Expr::Comma(items) => items
            .iter()
            .map(format_expr_compact)
            .collect::<Vec<_>>()
            .join(", "),
        _ => String::new(),
    }
}

fn classify_token_kind(name: &str, is_color: bool, px: Option<f64>, number: Option<f64>) -> TokenKind {
    if is_color {
        return TokenKind::Color;
    }
    let lower = name.to_ascii_lowercase();
    if lower.contains("opacity") || lower.contains("alpha") {
        return TokenKind::Opacity;
    }
    // Recognize `radius`, `corner`, `rad*`, and camelCase `r<Upper>` (`rCard`, `rBtn`, `rRow`, `rPill`).
    let is_short_radius = name
        .strip_prefix('r')
        .and_then(|rest| rest.chars().next())
        .is_some_and(|c| c.is_ascii_uppercase());
    if lower.contains("radius")
        || lower.contains("corner")
        || is_short_radius
        || lower.starts_with("rad")
    {
        return TokenKind::Radius;
    }
    if lower.contains("font") || lower.contains("text") || lower.contains("size") {
        if !lower.contains("space") && !lower.contains("width") {
            return TokenKind::FontSize;
        }
    }
    // Recognize `space`, `gap`, `pad`, `s1..s9`, and camelCase `sp<Upper>` (`spXs`, `spSm`, `spMd`, `spLg`).
    let is_short_spacing = name
        .strip_prefix("sp")
        .and_then(|rest| rest.chars().next())
        .is_some_and(|c| c.is_ascii_uppercase());
    if lower.contains("space")
        || lower.contains("gap")
        || lower.contains("pad")
        || is_short_spacing
        || lower.starts_with("s1")
        || lower.starts_with("s2")
        || lower.starts_with("s4")
        || lower.starts_with("s6")
    {
        return TokenKind::Spacing;
    }
    if lower.contains("width") || lower.contains("ring") || lower.contains("focus") {
        return TokenKind::Width;
    }
    if number.map(|n| (0.0..=1.0).contains(&n)).unwrap_or(false) && px.is_none() {
        return TokenKind::Opacity;
    }
    TokenKind::Other
}

pub(super) fn parse_color_rgb(raw: &str) -> Option<[u8; 3]> {
    let s = raw.trim();
    if let Some(hex) = s.strip_prefix('#') {
        if hex.len() == 3 {
            let r = u8::from_str_radix(&hex[0..1], 16).ok()? * 17;
            let g = u8::from_str_radix(&hex[1..2], 16).ok()? * 17;
            let b = u8::from_str_radix(&hex[2..3], 16).ok()? * 17;
            return Some([r, g, b]);
        }
        if hex.len() == 6 || hex.len() == 8 {
            let r = u8::from_str_radix(&hex[0..2], 16).ok()?;
            let g = u8::from_str_radix(&hex[2..4], 16).ok()?;
            let b = u8::from_str_radix(&hex[4..6], 16).ok()?;
            return Some([r, g, b]);
        }
    }
    if let Some(inner) = s
        .strip_prefix("rgb(")
        .or_else(|| s.strip_prefix("rgba("))
        .and_then(|x| x.strip_suffix(')'))
    {
        let nums: Vec<u8> = inner
            .split(|c: char| c == ',' || c.is_ascii_whitespace())
            .filter(|p| !p.is_empty())
            .take(3)
            .filter_map(|p| p.parse::<f64>().ok().map(|n| n.clamp(0.0, 255.0) as u8))
            .collect();
        if nums.len() == 3 {
            return Some([nums[0], nums[1], nums[2]]);
        }
    }
    match s.to_ascii_lowercase().as_str() {
        "white" => Some([255, 255, 255]),
        "black" => Some([0, 0, 0]),
        _ => None,
    }
}

/// Redmean perceptual RGB distance scaled to ~0..100.
pub(super) fn perceptual_color_distance(a: [u8; 3], b: [u8; 3]) -> f64 {
    let rmean = (a[0] as f64 + b[0] as f64) * 0.5;
    let dr = a[0] as f64 - b[0] as f64;
    let dg = a[1] as f64 - b[1] as f64;
    let db = a[2] as f64 - b[2] as f64;
    let raw = ((2.0 + rmean / 256.0) * dr * dr
        + 4.0 * dg * dg
        + (2.0 + (255.0 - rmean) / 256.0) * db * db)
        .sqrt();
    raw / 7.65
}


pub(super) fn parse_px_or_rem(val: &str) -> Option<f64> {
    let s = val.trim();
    if s == "0" {
        return Some(0.0);
    }
    if let Some(n) = s.strip_suffix("px") {
        return n.trim().parse::<f64>().ok();
    }
    if let Some(n) = s.strip_suffix("rem") {
        return n.trim().parse::<f64>().ok().map(|v| v * 16.0);
    }
    None
}

pub(super) fn format_px(px: f64) -> String {
    format!("{}px", format_num(px))
}

pub(super) fn format_num(n: f64) -> String {
    if (n - n.round()).abs() < 1e-6 {
        format!("{}", n.round() as i64)
    } else {
        let s = format!("{n:.3}");
        s.trim_end_matches('0').trim_end_matches('.').to_string()
    }
}

fn normalize_ident_key(s: &str) -> String {
    s.chars()
        .filter(|c| c.is_ascii_alphanumeric())
        .map(|c| c.to_ascii_lowercase())
        .collect()
}

pub(super) fn to_camel_case(s: &str) -> String {
    let mut out = String::new();
    let mut cap_next = false;
    for ch in s.chars() {
        if !ch.is_ascii_alphanumeric() {
            if !out.is_empty() {
                cap_next = true;
            }
            continue;
        }
        if out.is_empty() {
            out.push(ch.to_ascii_lowercase());
        } else if cap_next {
            out.push(ch.to_ascii_uppercase());
            cap_next = false;
        } else {
            out.push(ch);
        }
    }
    out
}

pub(super) fn to_pascal_case(s: &str) -> String {
    let mut out = String::new();
    let mut cap_next = true;
    for ch in s.chars() {
        if !ch.is_ascii_alphanumeric() {
            cap_next = true;
            continue;
        }
        if cap_next {
            out.push(ch.to_ascii_uppercase());
            cap_next = false;
        } else {
            out.push(ch);
        }
    }
    out
}

fn to_title_case(s: &str) -> String {
    let mut out = String::new();
    for (idx, ch) in s.chars().enumerate() {
        if idx == 0 {
            out.push(ch.to_ascii_uppercase());
        } else if ch.is_ascii_uppercase() {
            out.push(' ');
            out.push(ch);
        } else {
            out.push(ch);
        }
    }
    if out.is_empty() { "Text".into() } else { out }
}

pub(super) fn escape_pc_string(s: &str) -> String {
    s.replace('\\', "\\\\")
        .replace('"', "\\\"")
        .replace('\n', "\\n")
}

