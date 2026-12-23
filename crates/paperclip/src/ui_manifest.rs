//! Canonical `ui.manifest.v1` emitter for Paperclip (`.pc`) graphs.
//!
//! Pure, target-agnostic, and zero-dependency (`serde` + `serde_json` + built-in FIPS 180-4
//! SHA-256). Emits every component's public `ports` (`prop` | `variant` | `slot` | `signal`)
//! along with deterministic `source_digest` and SHA-256 `provenance.inputs` for downstream
//! mount compilers (`paperclip-mount`) and boundary checkers (Air Rail).

use std::collections::{BTreeMap, BTreeSet};

use serde_json::{json, Value};

use crate::ast::{ChildNode, ElementNode, VariantKind};
use crate::semantic::PcGraph;

const SHA256_K: [u32; 64] = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

/// Pure, zero-dependency FIPS 180-4 SHA-256 hex digest.
pub fn sha256_hex(data: &[u8]) -> String {
    let mut h: [u32; 8] = [
        0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab,
        0x5be0cd19,
    ];
    let bit_len = (data.len() as u64).wrapping_mul(8);
    let mut msg = Vec::with_capacity(data.len() + 72);
    msg.extend_from_slice(data);
    msg.push(0x80);
    while (msg.len() % 64) != 56 {
        msg.push(0);
    }
    msg.extend_from_slice(&bit_len.to_be_bytes());

    for block in msg.chunks_exact(64) {
        let mut w = [0u32; 64];
        for i in 0..16 {
            w[i] = u32::from_be_bytes([
                block[i * 4],
                block[i * 4 + 1],
                block[i * 4 + 2],
                block[i * 4 + 3],
            ]);
        }
        for i in 16..64 {
            let s0 = w[i - 15].rotate_right(7) ^ w[i - 15].rotate_right(18) ^ (w[i - 15] >> 3);
            let s1 = w[i - 2].rotate_right(17) ^ w[i - 2].rotate_right(19) ^ (w[i - 2] >> 10);
            w[i] = w[i - 16]
                .wrapping_add(s0)
                .wrapping_add(w[i - 7])
                .wrapping_add(s1);
        }
        let [mut a, mut b, mut c, mut d, mut e, mut f, mut g, mut hh] = h;
        for i in 0..64 {
            let s1 = e.rotate_right(6) ^ e.rotate_right(11) ^ e.rotate_right(25);
            let ch = (e & f) ^ ((!e) & g);
            let t1 = hh
                .wrapping_add(s1)
                .wrapping_add(ch)
                .wrapping_add(SHA256_K[i])
                .wrapping_add(w[i]);
            let s0 = a.rotate_right(2) ^ a.rotate_right(13) ^ a.rotate_right(22);
            let maj = (a & b) ^ (a & c) ^ (b & c);
            let t2 = s0.wrapping_add(maj);
            hh = g;
            g = f;
            f = e;
            e = d.wrapping_add(t1);
            d = c;
            c = b;
            b = a;
            a = t1.wrapping_add(t2);
        }
        for (slot, delta) in h.iter_mut().zip([a, b, c, d, e, f, g, hh]) {
            *slot = slot.wrapping_add(delta);
        }
    }
    let mut out = String::with_capacity(64);
    for word in h {
        use std::fmt::Write as _;
        let _ = write!(out, "{word:08x}");
    }
    out
}

fn walk_element(
    el: &ElementNode,
    slots: &mut BTreeSet<String>,
    signal_events: &mut BTreeMap<String, String>,
) {
    for fwd in &el.signals {
        signal_events
            .entry(fwd.target.clone())
            .or_insert_with(|| fwd.event.clone());
    }
    for child in &el.children {
        match child {
            ChildNode::Element(sub) => walk_element(sub, slots, signal_events),
            ChildNode::Slot { name, children, .. } => {
                slots.insert(name.clone());
                for sub in children {
                    if let ChildNode::Element(e) = sub {
                        walk_element(e, slots, signal_events);
                    }
                }
            }
            ChildNode::Insert { children, .. } => {
                for sub in children {
                    if let ChildNode::Element(e) = sub {
                        walk_element(e, slots, signal_events);
                    }
                }
            }
            ChildNode::Text { .. } => {}
        }
    }
}

/// Emit canonical `ui.manifest.v1` JSON from a loaded [`PcGraph`], reading provenance bytes from
/// disk when not supplied. Prefer [`emit_ui_manifest_with_sources`] to avoid redundant disk reads.
pub fn emit_ui_manifest(graph: &PcGraph, entry_rel_path: &str) -> Value {
    emit_ui_manifest_with_sources(graph, entry_rel_path, &BTreeMap::new())
}

/// Emit canonical `ui.manifest.v1` JSON from a loaded [`PcGraph`], reusing already-loaded source
/// texts (`loaded_sources`) for SHA-256 `provenance.inputs` with zero redundant filesystem I/O.
pub fn emit_ui_manifest_with_sources(
    graph: &PcGraph,
    entry_rel_path: &str,
    loaded_sources: &BTreeMap<String, String>,
) -> Value {
    let mut components = serde_json::Map::new();
    let mut digest_acc: u64 = 0xcbf29ce484222325;
    let mut provenance_inputs = Vec::new();
    let mut seen_files: BTreeSet<String> = BTreeSet::new();

    // Imported documents first, entry document last so entry components win on name collisions.
    let mut ordered_docs: Vec<(&String, &crate::ast::Document)> = graph
        .documents
        .iter()
        .filter(|(k, _)| *k != &graph.entry)
        .map(|(k, d)| (k, d.as_ref()))
        .collect();
    if let Some(entry_doc) = graph.documents.get(&graph.entry) {
        ordered_docs.push((&graph.entry, entry_doc.as_ref()));
    }

    for (doc_path, doc) in ordered_docs {
        let is_entry = doc_path == &graph.entry;
        let display_source = if is_entry {
            entry_rel_path.to_string()
        } else {
            doc_path.clone()
        };
        if seen_files.insert(doc_path.clone()) {
            let owned_bytes;
            let bytes_opt: Option<&[u8]> = if let Some(s) = loaded_sources.get(doc_path) {
                Some(s.as_bytes())
            } else if let Ok(b) = std::fs::read(doc_path) {
                owned_bytes = b;
                Some(&owned_bytes)
            } else {
                None
            };
            if let Some(bytes) = bytes_opt {
                for b in bytes {
                    digest_acc ^= *b as u64;
                    digest_acc = digest_acc.wrapping_mul(0x100000001b3);
                }
                provenance_inputs.push(json!({
                    "path": display_source,
                    "sha256": sha256_hex(bytes),
                }));
            }
        }
        for comp in &doc.components {
            if !is_entry && !comp.is_public {
                continue;
            }
            let mut ports = serde_json::Map::new();

            for v in &comp.variants {
                match &v.kind {
                    VariantKind::Boolean { name, .. } => {
                        ports.insert(
                            name.clone(),
                            json!({ "kind": "variant", "states": ["false", "true"] }),
                        );
                    }
                    VariantKind::Exclusive { group, states, .. } => {
                        ports.insert(
                            group.clone(),
                            json!({ "kind": "variant", "states": states }),
                        );
                    }
                }
            }
            for (_, p) in comp.all_props() {
                ports
                    .entry(p.name.clone())
                    .or_insert_with(|| json!({ "kind": "prop" }));
            }

            let mut slots = BTreeSet::new();
            let mut signal_events = BTreeMap::new();
            if let Some(root) = &comp.render {
                walk_element(root, &mut slots, &mut signal_events);
            }
            for s in slots {
                ports.entry(s).or_insert_with(|| json!({ "kind": "slot" }));
            }
            for sig in &comp.signals {
                let mut params_obj = serde_json::Map::new();
                let mut param_order: Vec<String> = Vec::with_capacity(sig.params.len());
                for p in &sig.params {
                    let ty_str = p
                        .type_expr
                        .as_ref()
                        .map(|t| t.format_inline())
                        .unwrap_or_else(|| "any".to_string());
                    params_obj.insert(p.name.clone(), json!(ty_str));
                    param_order.push(p.name.clone());
                }
                let ev = signal_events
                    .get(&sig.name)
                    .cloned()
                    .unwrap_or_else(|| "press".to_string());
                ports.insert(
                    sig.name.clone(),
                    json!({
                        "kind": "signal",
                        "event": ev,
                        "params": params_obj,
                        "param_order": param_order,
                        "required": true,
                    }),
                );
            }

            components.insert(
                comp.name.clone(),
                json!({
                    "public": comp.is_public,
                    "source": display_source,
                    "ports": ports,
                }),
            );
        }
    }

    json!({
        "schema": "ui.manifest.v1",
        "producer": "paperclip",
        "source_digest": format!("fnv1a64:{digest_acc:016x}"),
        "provenance": {
            "inputs": provenance_inputs,
        },
        "components": components,
    })
}

/// Convenience helper returning pretty-printed `ui.manifest.v1` JSON.
pub fn emit_ui_manifest_json(
    graph: &PcGraph,
    entry_rel_path: &str,
    loaded_sources: &BTreeMap<String, String>,
) -> String {
    let val = emit_ui_manifest_with_sources(graph, entry_rel_path, loaded_sources);
    serde_json::to_string_pretty(&val).expect("ui.manifest.v1 JSON serialization is infallible")
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::MemoryFileLoader;

    #[test]
    fn emits_canonical_ui_manifest_ports_and_sha256_provenance() {
        let src = r#"target html
public component CounterApp {
  prop title: string = "Counter"
  variant disabled
  signal incrementClicked
  render div root {
    slot body
    button btn {
      on press -> incrementClicked
      text title
    }
  }
}
"#;
        let loader = MemoryFileLoader::default().with_file("app.pc", src);
        let graph = PcGraph::load("app.pc", &loader).unwrap();
        let mut sources = BTreeMap::new();
        sources.insert("app.pc".to_string(), src.to_string());

        let mf = emit_ui_manifest_with_sources(&graph, "app.pc", &sources);
        assert_eq!(mf["schema"], "ui.manifest.v1");
        assert_eq!(mf["components"]["CounterApp"]["ports"]["title"]["kind"], "prop");
        assert_eq!(mf["components"]["CounterApp"]["ports"]["disabled"]["kind"], "variant");
        assert_eq!(mf["components"]["CounterApp"]["ports"]["body"]["kind"], "slot");
        assert_eq!(
            mf["components"]["CounterApp"]["ports"]["incrementClicked"]["kind"],
            "signal"
        );
        assert_eq!(
            mf["provenance"]["inputs"][0]["sha256"].as_str().unwrap(),
            sha256_hex(src.as_bytes())
        );
    }
}
