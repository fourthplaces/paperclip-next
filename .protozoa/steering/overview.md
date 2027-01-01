# Paperclip Next — Project Steering

## What This Is
- Target-agnostic Paperclip (`.pc`) language toolchain in Rust: parser, serializer, AST mutator, `PcGraph`, and live sessions.
- Multi-target compilers: Direct-DOM (`pc-dom`), React, SwiftUI (Swift 6), and Jetpack Compose (Material 3), plus HTML/Tailwind import and lens.
- Mount Binder (`.pcm`) compiler emitting `binding.evidence.v1`, `.pc` LSP server, and zero-dependency `pc-dom` runtime embedded in `paperclip-html`.

## What This Is Not
- Not the legacy `fourthplaces/paperclip` prototype (shares no code or format compatibility shims).
- Not coupled to any host app, Studio, or Dotwork product: zero AI SDKs or LLM calls anywhere in the workspace.
- Not a Node.js toolchain for Rust consumers: Node is only used to build/test `packages/pc-dom`.
- Not a published crates.io package set (`publish = false`); consumed via git/path dependency.

## Core Principle — Target-Agnostic Core
Every renderer plugs into `crates/paperclip` through `TargetSchema` and sibling crates; renderer logic never flows back into core.
- Never add HTML, CSS, React, Swift, or Compose branches inside `crates/paperclip`.
- Keep `crates/paperclip`, `crates/paperclip-html`, and `crates/paperclip-mount` free of unnecessary third-party dependencies beyond `serde` / `serde_json`.
