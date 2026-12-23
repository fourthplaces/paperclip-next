# Paperclip (`paperclip-next`)

Standalone, 100% target-agnostic Paperclip (`.pc`) language frontend, Direct-DOM (`pc-dom`) & React compiler, bidirectional HTML + Tailwind translator/lens, SwiftUI / Jetpack Compose native compilers, Mount Binder (`.pcm`), and LSP server.

Zero host coupling, zero AI SDKs, zero Node.js required in Rust consumers.

## Workspace Crates

| Crate | Purpose | Dependencies |
|---|---|---|
| [`paperclip`](crates/paperclip) | Pure `.pc` AST, streaming parser (`parse_document_streaming`), serializer, algebraic AST mutator, `PcGraph`, `AliasFileLoader`, `ParsedDocCache`, `LiveSession`, canonical `ui.manifest.v1` emitter | `serde`, `serde_json` only |
| [`paperclip-html`](crates/paperclip-html) | Direct-DOM (`pc-dom`) & React compiler, `compile_dom_graph`, `RealtimeDomSession`, `DomLiveTarget`, HTML/JSX + Tailwind → `.pc` (`KitImportContext`, `import_html_to_pc_streaming`), bidirectional Tailwind Lens, VDOM/CSSOM differ (`diff_html`), embedded pre-stripped `PC_DOM_RUNTIME_JS` | `paperclip`, `serde`, `serde_json` |
| [`paperclip-mount`](crates/paperclip-mount) | Verified `.pcm` binding compiler + Air Rail `binding.evidence.v1` emitter | `serde`, `serde_json` only |
| [`paperclip-native`](crates/paperclip-native) | First-party SwiftUI (Swift 6) and Jetpack Compose (Material 3) compilers + CLI binaries (`pc-swift`, `pc-compose`) | `paperclip`, `serde`, `serde_json` |
| [`paperclip-lsp`](crates/paperclip-lsp) | Language Server Protocol implementation for `.pc` | `paperclip`, `paperclip-html`, `paperclip-native` |

## Runtime Package

- [`packages/pc-dom`](packages/pc-dom): Zero-React, zero-dependency Direct-DOM runtime (`tpl`, comment-anchor slots, `reconcileKeyed`, `reconcileVirtual`, `pcmCreateScrollport`, `createPcmDomRuntime`).
- Pre-stripped single-file bundle embedded in `paperclip-html` as `paperclip_html::PC_DOM_RUNTIME_JS` ([`crates/paperclip-html/runtime/pc-dom.mjs`](crates/paperclip-html/runtime/pc-dom.mjs)). Regenerate with:
  ```sh
  npm --prefix packages/pc-dom run build:runtime
  ```

## Quick Start for Rust Hosts

Add as a path or git dependency:

```toml
[dependencies]
paperclip = { git = "https://github.com/fourthplaces/paperclip-next.git" }
paperclip-html = { git = "https://github.com/fourthplaces/paperclip-next.git" }
paperclip-mount = { git = "https://github.com/fourthplaces/paperclip-next.git" }
```

### 1. Single-call multi-file Direct-DOM compilation (`compile_dom_graph`)

```rust
use paperclip::{AliasFileLoader, ParsedDocCache, PcGraph};
use paperclip_html::{compile_dom_graph, DomBundleOptions, DomGraphCache, PC_DOM_RUNTIME_JS};

let loader = AliasFileLoader::new().with_alias("@kit", kit_dir);
let mut parse_cache = ParsedDocCache::new();
let mut dom_cache = DomGraphCache::new();

let graph = PcGraph::load_cached("app.pc", &loader, &mut parse_cache)?;
let out = compile_dom_graph(
    &graph,
    &loader,
    &loader.loaded_sources(),
    &DomBundleOptions::new().with_runtime_import("./pc-dom.mjs"),
    Some(&mut dom_cache),
)?;
// out.dom_modules["app.pc.dom.mjs"], out.css, out.ui_manifest_json,
// out.structural_fingerprint, out.style_hash, PC_DOM_RUNTIME_JS
```

### 2. Realtime vibe-coding session (`RealtimeDomSession`)

Unites streaming `.pc`, streaming HTML/JSX + Tailwind with `@kit/*` snapping and signal lifting, bidirectional Tailwind Lens, byte-identity `PatchTier::{NoOp, StyleOnly, Structural}`, granular `HtmlPatch` diffs, and last-known-good error recovery:

```rust
use paperclip::{AliasFileLoader, live::PatchTier};
use paperclip_html::{DomBundleOptions, KitImportContext, RealtimeDomSession};

let kit = KitImportContext::from_kit_dir(kit_dir, "@kit")?;
let loader = AliasFileLoader::new().with_alias("@kit", kit_dir);
let mut session = RealtimeDomSession::new("app.pc", DomBundleOptions::new().with_sanitize_css(true))
    .with_kit_context(kit);

// Paint mid-stream HTML + Tailwind + kit components + declarative signals:
let frame = session.push_tailwind_stream(
    r#"<SurfaceCard heading="{title}"><ActionButton label="+1" onPressed="increment" />"#,
    Some("CounterApp"),
    &loader,
);

// Surgical Tailwind Lens edit -> PatchTier::StyleOnly (<0.2ms CSS-only swap, zero DOM remount):
let lens = session.project_tailwind_lens(Some("CounterApp"))?;
let (_applied, patch) = session.apply_tailwind_lens(&edited_html, Some("CounterApp"), &loader)?;
if patch.tier == PatchTier::StyleOnly {
    // Push patch.css directly into the live stylesheet with zero teardown
}
```

## Verification

```sh
cargo test --release --workspace
npm --prefix packages/pc-dom test
```
