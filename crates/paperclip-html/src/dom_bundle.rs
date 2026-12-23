//! Single-call multi-file Direct-DOM (`pc-dom`) graph compiler + content-addressed dep cache.
//!
//! Compiles an entire [`PcGraph`] (entry `.pc` + all transitive `@kit/*` / sibling `.pc` imports)
//! in ONE call into:
//! - Flat, import-rewritten zero-React ES modules (`dep_0.pc.dom.mjs`, ..., `app.pc.dom.mjs`)
//! - Concatenated (and optionally live-sanitized) CSS sheet
//! - Canonical `ui.manifest.v1` JSON with SHA-256 provenance
//! - Deterministic `structural_fingerprint` (byte-exact over all emitted `.mjs` modules) & `style_hash`
//! - Component metadata (`root_component`, `signals`, `entry_components`) and lowered `entry_html_css`
//!
//! Pure `paperclip-html` module: ZERO React, ZERO `oxc`, ZERO `dotwork-*` dependencies.

use std::collections::{BTreeMap, BTreeSet, HashMap};

use paperclip::ast::{ChildNode, ElementNode, VariantKind};
use paperclip::live::content_hash_hex;
use paperclip::semantic::normalize_path;
use paperclip::{emit_ui_manifest_json, FileLoader, PcGraph};
use serde::{Deserialize, Serialize};

use crate::css::{lower_html_css, render_output_css, HtmlCssOutput};
use crate::dom::{emit_dom_js, DomCodegenOptions};
use crate::live::sanitize_live_css;

/// Options controlling multi-file Direct-DOM graph compilation.
#[derive(Debug, Clone)]
pub struct DomBundleOptions {
    /// Logical display path for the entry `.pc` file in `ui.manifest.v1` (default: `"app.pc"`).
    pub entry_rel_path: String,
    /// Runtime module specifier imported by emitted `.pc.dom.mjs` files (default: `"./pc-dom.mjs"`).
    pub runtime_import: String,
    /// Extension appended to emitted sibling `.pc` module filenames (default: `".pc.dom.mjs"`).
    pub import_ext: String,
    /// Flat output filename for the entry `.pc` module inside `dom_modules` (default: `"app.pc.dom.mjs"`).
    pub entry_module_name: String,
    /// Optional expected root component name; falls back to first `public component` or first component.
    pub expected_root_component: Option<String>,
    /// When `true`, runs [`sanitize_live_css`] over the concatenated CSS sheet.
    pub sanitize_css: bool,
}

impl Default for DomBundleOptions {
    fn default() -> Self {
        Self {
            entry_rel_path: "app.pc".to_string(),
            runtime_import: "./pc-dom.mjs".to_string(),
            import_ext: ".pc.dom.mjs".to_string(),
            entry_module_name: "app.pc.dom.mjs".to_string(),
            expected_root_component: None,
            sanitize_css: false,
        }
    }
}

impl DomBundleOptions {
    pub fn new() -> Self {
        Self::default()
    }

    pub fn with_entry_rel_path(mut self, path: impl Into<String>) -> Self {
        self.entry_rel_path = path.into();
        self
    }

    pub fn with_runtime_import(mut self, spec: impl Into<String>) -> Self {
        self.runtime_import = spec.into();
        self
    }

    pub fn with_import_ext(mut self, ext: impl Into<String>) -> Self {
        self.import_ext = ext.into();
        self
    }

    pub fn with_entry_module_name(mut self, name: impl Into<String>) -> Self {
        self.entry_module_name = name.into();
        self
    }

    pub fn with_expected_root_component(mut self, name: impl Into<String>) -> Self {
        self.expected_root_component = Some(name.into());
        self
    }

    pub fn with_sanitize_css(mut self, sanitize: bool) -> Self {
        self.sanitize_css = sanitize;
        self
    }
}

/// Public component interface summary extracted from the entry `.pc` document.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CompiledComponentInfo {
    pub name: String,
    pub is_public: bool,
    pub props: Vec<String>,
    pub variants: Vec<String>,
    pub slots: Vec<String>,
    pub signals: Vec<String>,
}

/// Complete output of [`compile_dom_graph`] for a multi-file `.pc` graph.
#[derive(Debug, Clone)]
pub struct CompiledDomGraph {
    /// Resolved root component name in the entry document.
    pub root_component: String,
    /// Whether `root_component` was actually found in the entry document (false only when
    /// `expected_root_component` was explicitly specified but missing from `entry`).
    pub root_component_found: bool,
    /// Declared signal names on `root_component` (if found).
    pub signals: Vec<String>,
    /// All components declared in the entry document.
    pub entry_components: Vec<CompiledComponentInfo>,
    /// Canonical pretty-printed `ui.manifest.v1` JSON with SHA-256 provenance.
    pub ui_manifest_json: String,
    /// Concatenated CSS for all dependency modules + entry module (sanitized if requested).
    pub css: String,
    /// Flat, import-rewritten Direct-DOM ES modules (`"dep_0.pc.dom.mjs"`, ..., `entry_module_name`).
    pub dom_modules: BTreeMap<String, String>,
    /// Deterministic 128-bit fingerprint over all emitted `dom_modules` bytes.
    /// `PatchTier::StyleOnly` is guaranteed sound iff this fingerprint is unchanged.
    pub structural_fingerprint: String,
    /// Deterministic 128-bit fingerprint over `css`.
    pub style_hash: String,
    /// Lowered [`HtmlCssOutput`] for the entry document (ready for [`crate::diff_html`]).
    pub entry_html_css: HtmlCssOutput,
}

#[derive(Clone)]
struct CachedLoweredDep {
    has_components: bool,
    css: String,
    dom_js: String,
    imports: Vec<(String, bool)>,
}

/// Content-addressed cache of lowered dependency `.pc` modules (`@kit/*`, shared `ui/*.pc`).
///
/// Keyed by `(dep_path, deps_content_fingerprint, runtime_import, import_ext)` so unchanged
/// kit/dependency modules are lowered once across rapid `app.pc` iterations while remaining
/// 100% sound if any dependency token or component file changes.
#[derive(Default)]
pub struct DomGraphCache {
    entries: HashMap<(String, String, String, String), CachedLoweredDep>,
    max_entries: usize,
    hits: usize,
    misses: usize,
}

impl DomGraphCache {
    pub fn new() -> Self {
        Self {
            entries: HashMap::new(),
            max_entries: 512,
            hits: 0,
            misses: 0,
        }
    }

    pub fn with_capacity_limit(mut self, max_entries: usize) -> Self {
        self.max_entries = max_entries.max(16);
        self
    }

    pub fn clear(&mut self) {
        self.entries.clear();
    }

    pub fn hits(&self) -> usize {
        self.hits
    }

    pub fn misses(&self) -> usize {
        self.misses
    }
}

fn collect_element_slots(el: &ElementNode, out: &mut BTreeSet<String>) {
    for child in &el.children {
        match child {
            ChildNode::Element(sub) => collect_element_slots(sub, out),
            ChildNode::Slot { name, children, .. } => {
                out.insert(name.clone());
                for sub in children {
                    if let ChildNode::Element(e) = sub {
                        collect_element_slots(e, out);
                    }
                }
            }
            ChildNode::Insert { children, .. } => {
                for sub in children {
                    if let ChildNode::Element(e) = sub {
                        collect_element_slots(e, out);
                    }
                }
            }
            ChildNode::Text { .. } => {}
        }
    }
}

fn dep_sources_fingerprint(
    dep_paths: &[String],
    sources: &BTreeMap<String, String>,
) -> String {
    let mut hash: u64 = 0xcbf29ce484222325;
    for dep in dep_paths {
        for b in dep.as_bytes() {
            hash ^= *b as u64;
            hash = hash.wrapping_mul(0x100000001b3);
        }
        hash ^= 0xff;
        hash = hash.wrapping_mul(0x100000001b3);
        if let Some(src) = sources.get(dep) {
            for b in src.as_bytes() {
                hash ^= *b as u64;
                hash = hash.wrapping_mul(0x100000001b3);
            }
        }
        hash ^= 0xfe;
        hash = hash.wrapping_mul(0x100000001b3);
    }
    format!("{hash:016x}")
}

fn rewrite_dom_imports(
    dom_js: &mut String,
    from_file: &str,
    imports: &[(String, bool)],
    loader: &dyn FileLoader,
    canonical_to_flat: &BTreeMap<String, String>,
    import_ext: &str,
) {
    for (imp_path, has_html_components) in imports {
        if !has_html_components {
            continue;
        }
        let resolved = loader.resolve_import(from_file, imp_path);
        let norm = normalize_path(&resolved);
        let flat_opt = canonical_to_flat
            .get(&resolved)
            .or_else(|| canonical_to_flat.get(&norm));
        if let Some(flat_name) = flat_opt {
            let emitted_spec = format!("{}{import_ext}", imp_path.trim_end_matches(".pc"));
            let replacement = format!("./{flat_name}");
            *dom_js = dom_js
                .replace(&format!("\"{emitted_spec}\""), &format!("\"{replacement}\""))
                .replace(&format!("'{emitted_spec}'"), &format!("'{replacement}'"));
        }
    }
}

fn compute_structural_fingerprint(dom_modules: &BTreeMap<String, String>) -> String {
    let mut buf = Vec::new();
    for (name, src) in dom_modules {
        buf.extend_from_slice(name.as_bytes());
        buf.push(0);
        buf.extend_from_slice(src.as_bytes());
        buf.push(0xff);
    }
    content_hash_hex(&buf)
}

/// Compile a full multi-file [`PcGraph`] into Direct-DOM ES modules, CSS, `ui.manifest.v1`,
/// structural/style fingerprints, and lowered entry HTML/CSS in a single call.
pub fn compile_dom_graph(
    graph: &PcGraph,
    loader: &dyn FileLoader,
    loaded_sources: &BTreeMap<String, String>,
    opts: &DomBundleOptions,
    mut cache: Option<&mut DomGraphCache>,
) -> Result<CompiledDomGraph, String> {
    // Ensure we have source texts for provenance hashing & dep cache fingerprinting even if
    // caller passed an empty `loaded_sources` (e.g. MemoryFileLoader).
    let mut owned_sources: Option<BTreeMap<String, String>> = None;
    let missing_any = graph
        .documents
        .keys()
        .any(|k| !loaded_sources.contains_key(k));
    if missing_any {
        let mut merged = loaded_sources.clone();
        for doc_path in graph.documents.keys() {
            if !merged.contains_key(doc_path) {
                if let Ok(src) = loader.load_source(doc_path) {
                    merged.insert(doc_path.clone(), src);
                }
            }
        }
        owned_sources = Some(merged);
    }
    let effective_sources = owned_sources.as_ref().unwrap_or(loaded_sources);

    let ui_manifest_json = emit_ui_manifest_json(graph, &opts.entry_rel_path, effective_sources);

    // Extract entry component summaries & resolve root component.
    let entry_doc = graph.documents.get(&graph.entry);
    let mut entry_components = Vec::new();
    if let Some(doc) = entry_doc {
        for comp in &doc.components {
            let props = comp
                .all_props()
                .into_iter()
                .map(|(_, p)| p.name.clone())
                .collect();
            let variants = comp
                .variants
                .iter()
                .map(|v| match &v.kind {
                    VariantKind::Boolean { name, .. } => name.clone(),
                    VariantKind::Exclusive { group, .. } => group.clone(),
                })
                .collect();
            let mut slot_set = BTreeSet::new();
            if let Some(root) = &comp.render {
                collect_element_slots(root, &mut slot_set);
            }
            let signals = comp.signals.iter().map(|s| s.name.clone()).collect();
            entry_components.push(CompiledComponentInfo {
                name: comp.name.clone(),
                is_public: comp.is_public,
                props,
                variants,
                slots: slot_set.into_iter().collect(),
                signals,
            });
        }
    }

    let resolved_comp = if let Some(req_root) = opts.expected_root_component.as_deref() {
        entry_components.iter().find(|c| c.name == req_root)
    } else {
        entry_components
            .iter()
            .find(|c| c.is_public)
            .or_else(|| entry_components.first())
    };

    let (root_component, root_component_found, signals) =
        match (opts.expected_root_component.as_deref(), resolved_comp) {
            (Some(req_root), Some(c)) => (req_root.to_string(), true, c.signals.clone()),
            (Some(req_root), None) => (req_root.to_string(), false, Vec::new()),
            (None, Some(c)) => (c.name.clone(), true, c.signals.clone()),
            (None, None) => {
                return Err(format!(
                    "{} does not declare any component to render",
                    opts.entry_rel_path
                ));
            }
        };

    // Build flat module names for all non-entry dependencies.
    let mut dep_paths: Vec<String> = graph
        .documents
        .keys()
        .filter(|k| *k != &graph.entry)
        .cloned()
        .collect();
    dep_paths.sort();

    let mut canonical_to_flat: BTreeMap<String, String> = BTreeMap::new();
    for (idx, dep_path) in dep_paths.iter().enumerate() {
        let flat = format!("dep_{idx}{}", opts.import_ext);
        canonical_to_flat.insert(dep_path.clone(), flat.clone());
        canonical_to_flat.insert(normalize_path(dep_path), flat);
    }

    let mut css_parts: Vec<String> = Vec::new();
    let mut dom_modules: BTreeMap<String, String> = BTreeMap::new();
    let deps_fp = dep_sources_fingerprint(&dep_paths, effective_sources);

    let codegen_opts = DomCodegenOptions {
        css_import_path: None,
        runtime_import: opts.runtime_import.clone(),
        emit_types: false,
        import_ext: opts.import_ext.clone(),
    };

    // Lower each dependency module via zero-clone `graph.with_entry(dep_path)`.
    for dep_path in &dep_paths {
        let flat_name = canonical_to_flat
            .get(dep_path)
            .expect("dep path registered in canonical_to_flat");
        let cache_key = (
            dep_path.clone(),
            deps_fp.clone(),
            opts.runtime_import.clone(),
            opts.import_ext.clone(),
        );

        let cached_hit = cache.as_deref_mut().and_then(|c| {
            if let Some(hit) = c.entries.get(&cache_key).cloned() {
                c.hits += 1;
                Some(hit)
            } else {
                c.misses += 1;
                None
            }
        });

        let lowered_dep = if let Some(hit) = cached_hit {
            hit
        } else {
            let sub_graph = graph.with_entry(dep_path.as_str());
            let sub_html = lower_html_css(&sub_graph)
                .map_err(|e| format!("{dep_path}: {e}"))?;
            let has_components = !sub_html.components.is_empty();
            let sub_css = if has_components {
                let c = render_output_css(&sub_html);
                if c.trim().is_empty() {
                    String::new()
                } else {
                    c
                }
            } else {
                String::new()
            };
            let raw_dom = if has_components {
                emit_dom_js(&sub_html, &codegen_opts)
            } else {
                String::new()
            };
            let raw_imports: Vec<(String, bool)> = sub_html
                .imports
                .iter()
                .map(|i| (i.path.clone(), i.has_html_components))
                .collect();

            let entry = CachedLoweredDep {
                has_components,
                css: sub_css,
                dom_js: raw_dom,
                imports: raw_imports,
            };

            if let Some(c) = cache.as_deref_mut() {
                if c.entries.len() >= c.max_entries {
                    c.entries.clear();
                }
                c.entries.insert(cache_key, entry.clone());
            }
            entry
        };

        if lowered_dep.has_components {
            if !lowered_dep.css.is_empty() {
                css_parts.push(lowered_dep.css);
            }
            let mut sub_dom = lowered_dep.dom_js;
            rewrite_dom_imports(
                &mut sub_dom,
                dep_path,
                &lowered_dep.imports,
                loader,
                &canonical_to_flat,
                &opts.import_ext,
            );
            dom_modules.insert(flat_name.clone(), sub_dom);
        }
    }

    // Lower the entry document.
    let entry_html_css = lower_html_css(graph)?;
    let entry_css = render_output_css(&entry_html_css);
    if !entry_css.trim().is_empty() {
        css_parts.push(entry_css);
    }

    let mut entry_dom = emit_dom_js(&entry_html_css, &codegen_opts);
    let entry_imports: Vec<(String, bool)> = entry_html_css
        .imports
        .iter()
        .map(|i| (i.path.clone(), i.has_html_components))
        .collect();
    rewrite_dom_imports(
        &mut entry_dom,
        &graph.entry,
        &entry_imports,
        loader,
        &canonical_to_flat,
        &opts.import_ext,
    );
    dom_modules.insert(opts.entry_module_name.clone(), entry_dom);

    let raw_css = css_parts.join("\n");
    let css = if opts.sanitize_css {
        sanitize_live_css(&raw_css)
    } else {
        raw_css
    };

    let structural_fingerprint = compute_structural_fingerprint(&dom_modules);
    let style_hash = content_hash_hex(css.as_bytes());

    Ok(CompiledDomGraph {
        root_component,
        root_component_found,
        signals,
        entry_components,
        ui_manifest_json,
        css,
        dom_modules,
        structural_fingerprint,
        style_hash,
        entry_html_css,
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use paperclip::MemoryFileLoader;

    #[test]
    fn compile_dom_graph_compiles_multi_file_kit_and_hits_dep_cache() {
        let tokens = r#"target any
public token {
  surface: #121216
  accent: #6095ff
}
"#;
        let kit = r#"target html
import "./tokens.pc" as t
public component PrimaryButton {
  prop label: string = "Click"
  signal pressed
  render button root {
    on press -> pressed
    style { background: t.accent; padding: 8px 14px; }
    text label
  }
}
"#;
        let app_v1 = r#"target html
import "./tokens.pc" as t
import "./kit.pc" as kit
public component CounterApp {
  prop count: string = "0"
  signal increment
  render div root {
    style { background: t.surface; padding: 16px; }
    span readout { text count }
    kit.PrimaryButton btn(label: "+1") {
      on pressed -> increment
    }
  }
}
"#;

        let loader = MemoryFileLoader::default()
            .with_file("tokens.pc", tokens)
            .with_file("kit.pc", kit)
            .with_file("app.pc", app_v1);
        let graph1 = PcGraph::load("app.pc", &loader).unwrap();
        let mut cache = DomGraphCache::new();
        let opts = DomBundleOptions::new().with_sanitize_css(true);

        let out1 = compile_dom_graph(&graph1, &loader, &BTreeMap::new(), &opts, Some(&mut cache))
            .unwrap();
        assert_eq!(out1.root_component, "CounterApp");
        assert!(out1.root_component_found);
        assert_eq!(out1.signals, vec!["increment"]);
        assert!(out1.dom_modules.contains_key("app.pc.dom.mjs"));
        assert!(out1.dom_modules.len() == 2, "kit.pc + app.pc (tokens.pc has no components)");
        assert!(out1.css.contains("--accent: #6095ff"));
        assert!(out1.ui_manifest_json.contains("\"schema\": \"ui.manifest.v1\""));
        let misses_after_first = cache.misses();
        assert!(misses_after_first >= 2);

        // Style-only edit on app.pc -> dep cache hits + identical structural_fingerprint!
        let app_v2 = app_v1.replace("padding: 16px;", "padding: 24px;");
        let loader2 = MemoryFileLoader::default()
            .with_file("tokens.pc", tokens)
            .with_file("kit.pc", kit)
            .with_file("app.pc", &app_v2);
        let graph2 = PcGraph::load("app.pc", &loader2).unwrap();
        let out2 = compile_dom_graph(&graph2, &loader2, &BTreeMap::new(), &opts, Some(&mut cache))
            .unwrap();
        assert!(cache.hits() >= 2, "dep cache should hit on unchanged kit/tokens");
        assert_eq!(
            out1.structural_fingerprint, out2.structural_fingerprint,
            "CSS-only edit must keep structural_fingerprint byte-identical"
        );
        assert_ne!(out1.style_hash, out2.style_hash);
    }
}
