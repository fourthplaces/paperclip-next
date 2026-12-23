//! Stateful realtime Direct-DOM vibe-coding session (`RealtimeDomSession`).
//!
//! Unites Paperclip's entire realtime pipeline into one ergonomic, zero-boilerplate engine:
//! - Hot AST caching (`ParsedDocCache`) + content-addressed dependency lowering cache (`DomGraphCache`)
//! - Streaming `.pc` compilation (`push_pc_stream` via `parse_document_streaming` + zero-reserialize overlays)
//! - Streaming HTML + Tailwind compilation (`push_tailwind_stream` via `import_html_to_pc_streaming` + `KitImportContext`)
//! - Bidirectional Tailwind Lens (`project_tailwind_lens` / `apply_tailwind_lens`)
//! - Byte-identical `PatchTier::{NoOp, StyleOnly, Structural}` classification + granular [`HtmlPatch`] diffs
//! - Last-known-good recovery on mid-stream syntax errors (`ok: false` never wipes live pixels)
//!
//! Pure `paperclip-html` module: ZERO React, ZERO `oxc`, ZERO host coupling.

use std::collections::BTreeMap;

use paperclip::live::PatchTier;
use paperclip::semantic::normalize_path;
use paperclip::{
    parse_document, parse_document_streaming, Document, FileLoader, ParsedDocCache, PcGraph,
};

use crate::css::HtmlCssOutput;
use crate::diff::{diff_html, HtmlPatch};
use crate::dom_bundle::{compile_dom_graph, CompiledDomGraph, DomBundleOptions, DomGraphCache};
use crate::import::{
    import_html_to_pc, import_html_to_pc_streaming, ImportDiagnostic, ImportOptions,
    KitImportContext, SnappedToken,
};
use crate::lens::{apply_html_lens_to_pc, project_pc_to_html_lens, LensApplyResult, LensProjection};

/// Output of a single realtime frame push on [`RealtimeDomSession`].
#[derive(Debug, Clone)]
pub struct RealtimeFrame {
    /// `true` if this frame compiled cleanly; `false` means the host should keep its last-known-good view.
    pub ok: bool,
    /// Monotonic revision number (only increments on `StyleOnly` or `Structural` frames).
    pub rev: u64,
    /// Sound patch tier (`NoOp`, `StyleOnly` for `<0.2ms` CSS-only swap, `Structural` for DOM update).
    pub tier: PatchTier,
    /// `true` when streaming auto-repair closed incomplete delimiters/tags to paint mid-stream.
    pub repaired_stream: bool,
    /// Canonical `.pc` source produced (or pushed) for this frame.
    pub pc_source: Option<String>,
    /// Complete sanitized/compiled CSS sheet (present on `StyleOnly` and `Structural` frames).
    pub css: Option<String>,
    /// Granular DOM/CSSOM diff patches against the previous good frame (when a prior frame exists).
    pub html_patches: Vec<HtmlPatch>,
    /// Full compiled multi-file Direct-DOM graph (present on `Structural` frames).
    pub compiled: Option<CompiledDomGraph>,
    /// Tokens snapped during Tailwind -> `.pc` translation (empty for direct `.pc` pushes).
    pub snapped_tokens: Vec<SnappedToken>,
    /// Unmapped Tailwind classes reported during translation.
    pub unmapped_classes: Vec<String>,
    /// Diagnostics emitted during Tailwind -> `.pc` translation.
    pub import_diagnostics: Vec<ImportDiagnostic>,
    /// Error message when `ok == false`.
    pub error: Option<String>,
}

impl RealtimeFrame {
    fn err(rev: u64, error: impl Into<String>) -> Self {
        Self {
            ok: false,
            rev,
            tier: PatchTier::NoOp,
            repaired_stream: false,
            pc_source: None,
            css: None,
            html_patches: Vec::new(),
            compiled: None,
            snapped_tokens: Vec::new(),
            unmapped_classes: Vec::new(),
            import_diagnostics: Vec::new(),
            error: Some(error.into()),
        }
    }
}

/// Stateful, hot in-memory realtime vibe-coding session for Direct-DOM (`pc-dom`) hosts.
pub struct RealtimeDomSession {
    entry_path: String,
    opts: DomBundleOptions,
    parse_cache: ParsedDocCache,
    dom_cache: DomGraphCache,
    kit_context: Option<KitImportContext>,
    rev: u64,
    last_structural_fingerprint: Option<String>,
    last_style_hash: Option<String>,
    last_html_css: Option<HtmlCssOutput>,
    last_good_pc: Option<String>,
    last_good_compiled: Option<CompiledDomGraph>,
}

impl RealtimeDomSession {
    /// Create a new realtime session targeting `entry_path` (e.g. `"app.pc"` or canonical path).
    pub fn new(entry_path: impl Into<String>, opts: DomBundleOptions) -> Self {
        Self {
            entry_path: normalize_path(&entry_path.into()),
            opts,
            parse_cache: ParsedDocCache::new(),
            dom_cache: DomGraphCache::new(),
            kit_context: None,
            rev: 0,
            last_structural_fingerprint: None,
            last_style_hash: None,
            last_html_css: None,
            last_good_pc: None,
            last_good_compiled: None,
        }
    }

    /// Attach a [`KitImportContext`] so `push_tailwind*` and `apply_tailwind_lens` automatically
    /// snap to kit tokens, emit kit component instances, and reuse kit style mixins.
    pub fn with_kit_context(mut self, kit: KitImportContext) -> Self {
        self.kit_context = Some(kit);
        self
    }

    pub fn set_kit_context(&mut self, kit: Option<KitImportContext>) {
        self.kit_context = kit;
    }

    pub fn kit_context(&self) -> Option<&KitImportContext> {
        self.kit_context.as_ref()
    }

    pub fn rev(&self) -> u64 {
        self.rev
    }

    pub fn last_good_pc(&self) -> Option<&str> {
        self.last_good_pc.as_deref()
    }

    pub fn last_good_compiled(&self) -> Option<&CompiledDomGraph> {
        self.last_good_compiled.as_ref()
    }

    pub fn dom_cache(&self) -> &DomGraphCache {
        &self.dom_cache
    }

    pub fn parse_cache(&self) -> &ParsedDocCache {
        &self.parse_cache
    }

    fn import_options_for(&self, component_name: Option<&str>) -> ImportOptions {
        let name = component_name
            .map(str::to_string)
            .or_else(|| self.opts.expected_root_component.clone())
            .or_else(|| self.last_good_compiled.as_ref().map(|c| c.root_component.clone()))
            .unwrap_or_else(|| "App".to_string());
        if let Some(kit) = &self.kit_context {
            kit.import_options(name)
        } else {
            ImportOptions::new().with_component_name(name)
        }
    }

    fn compile_parsed_entry(
        &mut self,
        doc: Document,
        pc_source: String,
        repaired_stream: bool,
        loader: &dyn FileLoader,
    ) -> RealtimeFrame {
        let mut overlays = BTreeMap::new();
        overlays.insert(self.entry_path.clone(), doc);

        let graph = match PcGraph::load_cached_with_overlays(
            &self.entry_path,
            loader,
            &mut self.parse_cache,
            &overlays,
        ) {
            Ok(g) => g,
            Err(e) => return RealtimeFrame::err(self.rev, e),
        };

        let mut sources = BTreeMap::new();
        sources.insert(self.entry_path.clone(), pc_source.clone());

        let compiled = match compile_dom_graph(
            &graph,
            loader,
            &sources,
            &self.opts,
            Some(&mut self.dom_cache),
        ) {
            Ok(c) => c,
            Err(e) => return RealtimeFrame::err(self.rev, e),
        };

        let tier = match (
            self.last_structural_fingerprint.as_deref(),
            self.last_style_hash.as_deref(),
        ) {
            (Some(prev_struct), Some(prev_style))
                if prev_struct == compiled.structural_fingerprint
                    && prev_style == compiled.style_hash =>
            {
                PatchTier::NoOp
            }
            (Some(prev_struct), _) if prev_struct == compiled.structural_fingerprint => {
                PatchTier::StyleOnly
            }
            _ => PatchTier::Structural,
        };

        let html_patches = if tier != PatchTier::NoOp {
            self.last_html_css
                .as_ref()
                .map(|prev| diff_html(prev, &compiled.entry_html_css))
                .unwrap_or_default()
        } else {
            Vec::new()
        };

        if tier != PatchTier::NoOp {
            self.rev += 1;
        }

        let css_out = match tier {
            PatchTier::NoOp => None,
            PatchTier::StyleOnly | PatchTier::Structural => Some(compiled.css.clone()),
        };

        self.last_structural_fingerprint = Some(compiled.structural_fingerprint.clone());
        self.last_style_hash = Some(compiled.style_hash.clone());
        self.last_html_css = Some(compiled.entry_html_css.clone());
        self.last_good_pc = Some(pc_source.clone());

        let compiled_out = if tier == PatchTier::Structural {
            Some(compiled.clone())
        } else {
            None
        };
        self.last_good_compiled = Some(compiled);

        RealtimeFrame {
            ok: true,
            rev: self.rev,
            tier,
            repaired_stream,
            pc_source: Some(pc_source),
            css: css_out,
            html_patches,
            compiled: compiled_out,
            snapped_tokens: Vec::new(),
            unmapped_classes: Vec::new(),
            import_diagnostics: Vec::new(),
            error: None,
        }
    }

    /// Push a complete `.pc` buffer and classify as `NoOp` / `StyleOnly` / `Structural`.
    /// On syntax or compile error, returns `ok: false` and preserves last-known-good state.
    pub fn push_pc(&mut self, pc_source: &str, loader: &dyn FileLoader) -> RealtimeFrame {
        let module_id = loader.module_id(&self.entry_path);
        match parse_document(pc_source, &module_id) {
            Ok(doc) => self.compile_parsed_entry(doc, pc_source.to_string(), false, loader),
            Err(e) => RealtimeFrame::err(self.rev, e.to_string()),
        }
    }

    /// Push a potentially incomplete streaming `.pc` buffer (e.g. mid-LLM-generation).
    /// Auto-closes unclosed braces/strings via [`parse_document_streaming`] and compiles in-memory
    /// with zero re-serialization.
    pub fn push_pc_stream(&mut self, partial_pc: &str, loader: &dyn FileLoader) -> RealtimeFrame {
        let module_id = loader.module_id(&self.entry_path);
        match parse_document_streaming(partial_pc, &module_id) {
            Ok((doc, repaired)) => {
                self.compile_parsed_entry(doc, partial_pc.to_string(), repaired, loader)
            }
            Err(e) => RealtimeFrame::err(self.rev, e.to_string()),
        }
    }

    /// Translate complete HTML/JSX + Tailwind into canonical `.pc` (snapping to any attached
    /// [`KitImportContext`]) and compile a live Direct-DOM frame.
    pub fn push_tailwind(
        &mut self,
        html_tw: &str,
        component_name: Option<&str>,
        loader: &dyn FileLoader,
    ) -> RealtimeFrame {
        let import_opts = self.import_options_for(component_name);
        let imported = import_html_to_pc(html_tw, &import_opts);
        if imported.has_errors || imported.pc_source.trim().is_empty() {
            let msg = imported
                .diagnostics
                .iter()
                .map(|d| format!("[{}] {}", d.code, d.message))
                .collect::<Vec<_>>()
                .join("; ");
            let mut frame = RealtimeFrame::err(
                self.rev,
                if msg.is_empty() {
                    "Tailwind import failed".to_string()
                } else {
                    msg
                },
            );
            frame.import_diagnostics = imported.diagnostics;
            frame.unmapped_classes = imported.unmapped_classes;
            return frame;
        }
        let mut frame = self.push_pc(&imported.pc_source, loader);
        frame.snapped_tokens = imported.snapped_tokens;
        frame.unmapped_classes = imported.unmapped_classes;
        frame.import_diagnostics = imported.diagnostics;
        frame
    }

    /// Translate a potentially incomplete streaming HTML/JSX + Tailwind buffer mid-LLM-generation
    /// into canonical `.pc` and paint a live Direct-DOM frame.
    pub fn push_tailwind_stream(
        &mut self,
        partial_html_tw: &str,
        component_name: Option<&str>,
        loader: &dyn FileLoader,
    ) -> RealtimeFrame {
        let import_opts = self.import_options_for(component_name);
        let imported = import_html_to_pc_streaming(partial_html_tw, &import_opts);
        if imported.has_errors || imported.pc_source.trim().is_empty() {
            let msg = imported
                .diagnostics
                .iter()
                .map(|d| format!("[{}] {}", d.code, d.message))
                .collect::<Vec<_>>()
                .join("; ");
            let mut frame = RealtimeFrame::err(
                self.rev,
                if msg.is_empty() {
                    "streaming Tailwind import incomplete".to_string()
                } else {
                    msg
                },
            );
            frame.repaired_stream = true;
            frame.import_diagnostics = imported.diagnostics;
            frame.unmapped_classes = imported.unmapped_classes;
            return frame;
        }
        let mut frame = self.push_pc_stream(&imported.pc_source, loader);
        frame.repaired_stream = true;
        frame.snapped_tokens = imported.snapped_tokens;
        frame.unmapped_classes = imported.unmapped_classes;
        frame.import_diagnostics = imported.diagnostics;
        frame
    }

    /// Project the current last-known-good `.pc` component into an editable HTML + Tailwind Lens
    /// with `data-pc-id` anchors (preserving `.pc`-only signals, mixins, motion, and sibling decls).
    pub fn project_tailwind_lens(
        &self,
        component_name: Option<&str>,
    ) -> Result<LensProjection, String> {
        let base_pc = self
            .last_good_pc
            .as_deref()
            .ok_or_else(|| "no compiled `.pc` document in session yet".to_string())?;
        project_pc_to_html_lens(base_pc, component_name)
    }

    /// Reconcile an edited HTML + Tailwind Lens back onto the last-known-good `.pc` AST, then
    /// compile and return both the [`LensApplyResult`] and the live [`RealtimeFrame`].
    pub fn apply_tailwind_lens(
        &mut self,
        edited_html: &str,
        component_name: Option<&str>,
        loader: &dyn FileLoader,
    ) -> Result<(LensApplyResult, RealtimeFrame), String> {
        let base_pc = self
            .last_good_pc
            .clone()
            .ok_or_else(|| "no compiled `.pc` document in session yet".to_string())?;
        let import_opts = self.import_options_for(component_name);
        let applied = apply_html_lens_to_pc(&base_pc, edited_html, component_name, &import_opts)?;
        let mut frame = self.push_pc(&applied.pc_source, loader);
        frame.snapped_tokens = applied.snapped_tokens.clone();
        frame.unmapped_classes = applied.unmapped_classes.clone();
        frame.import_diagnostics = applied.diagnostics.clone();
        Ok((applied, frame))
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use paperclip::MemoryFileLoader;

    const TOKENS_PC: &str = r#"target any
public token {
  surface: #121216
  ink: #f3f2ed
  accent: #6095ff
  space4: 16px
  space6: 24px
  radiusMd: 12px
}
"#;

    const KIT_PC: &str = r#"target html
import "@kit/tokens.pc" as t
public component PrimaryButton {
  prop label: string = "Go"
  signal pressed
  render button root {
    on press -> pressed
    style { background: t.accent; color: t.ink; padding: t.space4; borderRadius: t.radiusMd; }
    text label
  }
}
"#;

    struct KitMemLoader {
        files: BTreeMap<String, String>,
    }

    impl FileLoader for KitMemLoader {
        fn load_source(&self, canonical_path: &str) -> Result<String, String> {
            self.files
                .get(canonical_path)
                .or_else(|| self.files.get(&normalize_path(canonical_path)))
                .cloned()
                .ok_or_else(|| format!("missing `{canonical_path}`"))
        }

        fn resolve_import(&self, _from_file: &str, import_path: &str) -> String {
            import_path.to_string()
        }
    }

    fn kit_loader() -> (KitMemLoader, KitImportContext) {
        let mut files = BTreeMap::new();
        files.insert("@kit/tokens.pc".to_string(), TOKENS_PC.to_string());
        files.insert("@kit/kit.pc".to_string(), KIT_PC.to_string());
        let ctx = KitImportContext::from_documents(
            &[
                ("tokens.pc".to_string(), TOKENS_PC.to_string()),
                ("kit.pc".to_string(), KIT_PC.to_string()),
            ],
            "@kit",
        );
        (KitMemLoader { files }, ctx)
    }

    #[test]
    fn realtime_session_streams_tailwind_then_patches_css_and_recovers_from_errors() {
        let (loader, kit) = kit_loader();
        let mut session = RealtimeDomSession::new(
            "app.pc",
            DomBundleOptions::new().with_sanitize_css(true),
        )
        .with_kit_context(kit);

        // 1. Mid-stream partial Tailwind + kit component + declarative signal!
        let partial = r#"<div class="bg-[#121216] p-4 rounded-xl">
  <h1 class="text-[#f3f2ed] text-xl">Counter</h1>
  <PrimaryButton label="+1" onPressed="increment" />
  <span class="text-sm"#;
        let f1 = session.push_tailwind_stream(partial, Some("CounterApp"), &loader);
        assert!(f1.ok, "mid-stream tailwind should compile: {:?}", f1.error);
        assert!(f1.repaired_stream);
        assert_eq!(f1.tier, PatchTier::Structural);
        assert_eq!(f1.rev, 1);
        let compiled1 = f1.compiled.as_ref().expect("structural frame has compiled graph");
        assert_eq!(compiled1.root_component, "CounterApp");
        assert!(
            compiled1.signals.contains(&"increment".to_string()),
            "expected lifted signal `increment`, got {:?}",
            compiled1.signals
        );
        let pc1 = f1.pc_source.as_ref().unwrap();
        assert!(pc1.contains("import \"@kit/kit.pc\" as kit"), "{pc1}");
        assert!(pc1.contains("kit.PrimaryButton"), "{pc1}");

        // 2. Identical push -> PatchTier::NoOp (rev unchanged!)
        let f_noop = session.push_pc(pc1, &loader);
        assert!(f_noop.ok);
        assert_eq!(f_noop.tier, PatchTier::NoOp);
        assert_eq!(f_noop.rev, 1);

        // 3. Pure style edit via Lens -> PatchTier::StyleOnly + HtmlPatch!
        // Note: `p-4` was snapped to `t.space4`, so adding `gap-6` or replacing `t.space4`
        // modifies CSS without altering DOM structure.
        let lens = session.project_tailwind_lens(Some("CounterApp")).unwrap();
        let edited_lens = if lens.html.contains("space4") {
            lens.html.replace("space4", "space6")
        } else {
            lens.html.replacen("class=\"", "class=\"gap-6 ", 1)
        };
        assert_ne!(
            edited_lens, lens.html,
            "test must actually mutate projected lens HTML: {}",
            lens.html
        );
        let (applied, f_style) = session
            .apply_tailwind_lens(&edited_lens, Some("CounterApp"), &loader)
            .unwrap();
        assert!(!applied.has_errors);
        assert!(f_style.ok, "lens apply failed: {:?}", f_style.error);
        assert_eq!(
            f_style.tier,
            PatchTier::StyleOnly,
            "padding change should classify as zero-teardown StyleOnly"
        );
        assert_eq!(f_style.rev, 2);
        assert!(f_style.css.is_some());
        assert!(f_style.compiled.is_none(), "StyleOnly skips full compiled payload");
        assert!(
            !f_style.html_patches.is_empty(),
            "StyleOnly should emit granular CSSOM HtmlPatches"
        );
        // Signals preserved across Lens round-trip!
        assert!(
            applied.pc_source.contains("signal increment"),
            "Lens must preserve signals: {}",
            applied.pc_source
        );

        // 4. Mid-edit broken syntax -> ok: false, last-known-good preserved!
        let f_bad = session.push_pc("target html\npublic component ??? {{{", &loader);
        assert!(!f_bad.ok);
        assert_eq!(f_bad.rev, 2);
        assert!(session.last_good_pc().is_some());
        assert_eq!(
            session.last_good_compiled().unwrap().root_component,
            "CounterApp"
        );

        // 5. Partial streaming `.pc` with unclosed braces -> repairs and renders!
        let partial_pc = r#"target html
import "@kit/tokens.pc" as t
public component CounterApp {
  prop count: string = "42"
  render div root {
    style { background: t.surface; padding: t.space6; }
    span readout { text count
"#;
        let f_stream_pc = session.push_pc_stream(partial_pc, &loader);
        assert!(
            f_stream_pc.ok,
            "streaming partial .pc should auto-close and compile: {:?}",
            f_stream_pc.error
        );
        assert!(f_stream_pc.repaired_stream);
        assert_eq!(f_stream_pc.tier, PatchTier::Structural);
        assert_eq!(f_stream_pc.rev, 3);
    }

    #[test]
    fn push_pc_works_with_plain_memory_loader() {
        let loader = MemoryFileLoader::default();
        let mut session = RealtimeDomSession::new("app.pc", DomBundleOptions::new());
        let src = "target html\npublic component Hello { render div root { text \"Hi\" } }\n";
        let f = session.push_pc(src, &loader);
        assert!(f.ok, "{:?}", f.error);
        assert_eq!(f.tier, PatchTier::Structural);
        assert_eq!(f.compiled.unwrap().root_component, "Hello");
    }
}
