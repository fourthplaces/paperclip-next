# Paperclip Next

Pure-Rust, target-agnostic UI language frontend (`.pc`), HTML/CSS/Direct-DOM & Tailwind compiler (`paperclip-html`), verified UI-to-state mount compiler (`paperclip-mount`), Native SwiftUI/Jetpack Compose target (`paperclip-native`), Language Server (`paperclip-lsp`), and zero-React Direct-DOM runtime (`packages/pc-dom`).

## Crates

| Crate | Role | Dependencies |
|---|---|---|
| `crates/paperclip` | Target-agnostic `.pc` AST, strict & streaming parser, multi-file semantic graph, collaborative mutations, serializer, and `LiveSession` tiered HMR engine | `serde`, `serde_json` |
| `crates/paperclip-html` | `target html` CSS/Direct-DOM (`pc-dom`)/React codegen, VDOM/CSSOM `HtmlPatch` differ, HTML+Tailwind→`.pc` translator, and bidirectional `.pc` ↔ HTML+Tailwind Lens | `paperclip`, `serde`, `serde_json` |
| `crates/paperclip-mount` | Standalone `.pcm` mount compiler emitting React/Direct-DOM bindings and canonical `binding.evidence.v1` provenance | `serde`, `serde_json` |
| `crates/paperclip-native` | First-party Apple SwiftUI (Swift 6) and Android Jetpack Compose (Kotlin) target schemas and codegen | `paperclip`, `serde_json` |
| `crates/paperclip-lsp` | Pure, target-agnostic Language Server (`pc-lsp`) with WebSocket Studio bridge | `paperclip`, `serde`, `tokio` |

## Packages

- `packages/pc-dom` — Zero-React Direct-DOM runtime (`@dotwork/pc-dom`) compiled for Paperclip Metal Layer 1.

## Quick Verification

```sh
cargo test --workspace
```
