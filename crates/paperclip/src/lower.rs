//! Target-agnostic Portable Core lowering helpers shared across all codegen backends
//! (`paperclip-html`, `paperclip-native` SwiftUI & Jetpack Compose, and future renderers).
//!
//! Centralizes AST extraction for documents, design tokens, named types, discriminated union
//! arm membership + shared fields, literal-union enums, base style layers, slots, and numeric/color
//! parsing so target emitters stay thin, independent, and never import from each other.

use std::collections::{BTreeMap, BTreeSet};

use crate::ast::{
    ChildNode, ComponentDecl, Document, ElementNode, Expr, PrimitiveType, RefPath,
    TokenDecl, TypeDecl, TypeExpr, TypeLiteral,
};
use crate::semantic::PcGraph;
use crate::typecheck::{extract_discriminated_union, is_literal_union, DiscriminatedUnionInfo};

/// Membership metadata for a named record type that acts as an arm of a discriminated union.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct LoweredUnionArm {
    /// Raw Paperclip name of the parent discriminated union type (e.g. `"Layout"`).
    pub union_name: String,
    /// Discriminator field name (e.g. `"display"`).
    pub discriminator: String,
    /// String literal discriminator tag value for this arm (e.g. `"flex"`, `"grid"`).
    pub tag: String,
    /// Non-discriminator field names shared across every arm of the union.
    pub shared_fields: BTreeSet<String>,
}

/// Slot declaration discovered inside a component's render tree.
#[derive(Debug, Clone)]
pub struct LoweredSlot<'a> {
    pub name: &'a str,
    pub fallback: &'a [ChildNode],
}

/// Collect top-level and namespaced `type` declarations in source order.
pub fn collect_doc_types(doc: &Document) -> Vec<(Option<&str>, &TypeDecl)> {
    let mut out: Vec<(Option<&str>, &TypeDecl)> = doc.types.iter().map(|t| (None, t)).collect();
    for ns in &doc.namespaces {
        for t in &ns.types {
            out.push((Some(ns.name.as_str()), t));
        }
    }
    out
}

/// Collect top-level and namespaced `token` declarations in source order.
pub fn collect_doc_tokens(doc: &Document) -> Vec<(Option<&str>, &TokenDecl)> {
    let mut out: Vec<(Option<&str>, &TokenDecl)> = doc.tokens.iter().map(|t| (None, t)).collect();
    for ns in &doc.namespaces {
        for t in &ns.tokens {
            out.push((Some(ns.name.as_str()), t));
        }
    }
    out
}

/// One variant-guarded style override for a single property on an element.
#[derive(Debug, Clone)]
pub struct LoweredStyleOverride<'a> {
    /// DNF variant combos (`OR` of `AND` groups) under which this value applies.
    pub variant_combos: &'a [Vec<String>],
    /// Raw Paperclip expression for the style property.
    pub value: &'a Expr,
}

/// Collect the base (unconditional, non-pseudo) expression and ordered variant-guarded
/// overrides for the first matching property name in `aliases` (e.g. `&["borderRadius", "border-radius"]`).
pub fn collect_style_property_layers<'a>(
    el: &'a ElementNode,
    aliases: &[&str],
) -> (Option<&'a Expr>, Vec<LoweredStyleOverride<'a>>) {
    let mut base: Option<&'a Expr> = None;
    let mut overrides: Vec<LoweredStyleOverride<'a>> = Vec::new();
    for sb in &el.styles {
        if sb.pseudo.is_some() {
            continue;
        }
        let matched = sb
            .declarations
            .iter()
            .rev()
            .find(|d| aliases.iter().any(|a| d.name == *a));
        let Some(decl) = matched else {
            continue;
        };
        if sb.variant_combos.is_empty() {
            base = Some(&decl.value);
        } else {
            overrides.push(LoweredStyleOverride {
                variant_combos: sb.variant_combos.as_slice(),
                value: &decl.value,
            });
        }
    }
    (base, overrides)
}

/// Returns `true` if `expr` reads a member path off an optional component prop (e.g. `border.width`
/// when `prop border?: Border`), which native backends lower inside explicit optional narrowing blocks.
pub fn expr_references_optional_prop(comp: &ComponentDecl, expr: &Expr) -> bool {
    let root_name = match expr {
        Expr::Reference(r) => r.segments.first().map(String::as_str),
        Expr::Keyword(k) => Some(k.as_str()),
        _ => None,
    };
    let Some(root) = root_name else {
        return false;
    };
    comp.all_props().into_iter().any(|(_, p)| {
        p.name == root
            && (p.optional || matches!(p.type_expr.as_ref(), Some(TypeExpr::Optional { .. })))
    })
}

/// Collect base (unconditional, non-pseudo) style declarations on an element node.
pub fn collect_base_style_decls(el: &ElementNode) -> BTreeMap<String, Expr> {
    let mut map = BTreeMap::new();
    for sb in &el.styles {
        if sb.variant_combos.is_empty() && sb.pseudo.is_none() {
            for d in &sb.declarations {
                map.insert(d.name.clone(), d.value.clone());
            }
        }
    }
    map
}

/// Recursively collect every `slot` node declared inside a component's render tree.
pub fn collect_element_slots(el: &ElementNode) -> Vec<LoweredSlot<'_>> {
    let mut out = Vec::new();
    for c in &el.children {
        match c {
            ChildNode::Slot { name, children, .. } => {
                out.push(LoweredSlot {
                    name: name.as_str(),
                    fallback: children.as_slice(),
                });
            }
            ChildNode::Element(sub) => out.extend(collect_element_slots(sub)),
            _ => {}
        }
    }
    out
}

/// Compute non-discriminator field names shared across every branch of a discriminated union.
pub fn shared_discriminated_union_fields(du: &DiscriminatedUnionInfo) -> BTreeSet<String> {
    let mut shared = BTreeSet::new();
    let Some((_, _, first)) = du.branches.first() else {
        return shared;
    };
    for f in first {
        if f.name == du.discriminator {
            continue;
        }
        let in_all = du.branches.iter().all(|(_, _, fields)| {
            fields
                .iter()
                .any(|c| c.name == f.name && c.optional == f.optional && c.ty == f.ty)
        });
        if in_all {
            shared.insert(f.name.clone());
        }
    }
    shared
}

/// Index every named record arm of every discriminated union across a loaded [`PcGraph`].
///
/// Maps `(arm_file, arm_type_name)` → [`LoweredUnionArm`] so any backend (Swift `enum`,
/// Kotlin `sealed interface`, Dart `sealed class`, Rust `enum`, TypeScript union) can emit
/// shared-field accessors and skip redundant stored discriminator tags without re-scanning ASTs.
pub fn index_discriminated_union_arms(graph: &PcGraph) -> BTreeMap<(String, String), LoweredUnionArm> {
    let mut map = BTreeMap::new();
    for (file, doc) in &graph.documents {
        for (_, td) in collect_doc_types(doc) {
            if let TypeExpr::Union { variants } = &td.ty {
                if let Some(du) = extract_discriminated_union(graph, file, variants) {
                    let shared_fields = shared_discriminated_union_fields(&du);
                    for (idx, arm) in variants.iter().enumerate() {
                        if let TypeExpr::Named { path } = arm {
                            if let Some((arm_file, arm_td)) = graph.resolve_type(file, path) {
                                if let Some((tag, _, _)) = du.branches.get(idx) {
                                    map.insert(
                                        (arm_file, arm_td.name.clone()),
                                        LoweredUnionArm {
                                            union_name: td.name.clone(),
                                            discriminator: du.discriminator.clone(),
                                            tag: tag.clone(),
                                            shared_fields: shared_fields.clone(),
                                        },
                                    );
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    map
}

/// Extract ordered string-literal variants if `ty` (or `T?`) is a pure string-literal union.
pub fn literal_union_strings(ty: &TypeExpr) -> Option<Vec<String>> {
    match ty {
        TypeExpr::Optional { inner } => literal_union_strings(inner),
        TypeExpr::Union { variants } if is_literal_union(variants) => {
            let opts: Vec<String> = variants
                .iter()
                .filter_map(|v| match v {
                    TypeExpr::Literal {
                        value: TypeLiteral::Str(s),
                    } => Some(s.clone()),
                    _ => None,
                })
                .collect();
            if opts.is_empty() {
                None
            } else {
                Some(opts)
            }
        }
        _ => None,
    }
}

/// Parse `#rgb`, `#rrggbb`, or `#rrggbbaa` into normalized `[0.0, 1.0]` RGBA channels.
pub fn parse_hex_rgba(hex: &str) -> (f64, f64, f64, f64) {
    let h = hex.trim().trim_start_matches('#');
    if !h.is_ascii() {
        return (0.0, 0.0, 0.0, 1.0);
    }
    let parse_byte = |s: &str| f64::from(u8::from_str_radix(s, 16).unwrap_or(0)) / 255.0;
    match h.len() {
        3 => {
            let expand = |i: usize| {
                let c = &h[i..i + 1];
                parse_byte(&format!("{c}{c}"))
            };
            (expand(0), expand(1), expand(2), 1.0)
        }
        6 => (
            parse_byte(&h[0..2]),
            parse_byte(&h[2..4]),
            parse_byte(&h[4..6]),
            1.0,
        ),
        8 => (
            parse_byte(&h[0..2]),
            parse_byte(&h[2..4]),
            parse_byte(&h[4..6]),
            parse_byte(&h[6..8]),
        ),
        _ => (0.0, 0.0, 0.0, 1.0),
    }
}

/// Format a floating-point number without trailing `.0` when it is an exact integer.
pub fn format_clean_number(n: f64) -> String {
    if n.fract() == 0.0 && n.abs() < 1e12 {
        format!("{}", n as i64)
    } else {
        format!("{n}")
    }
}

/// Convert any identifier or filename stem into `PascalCase`.
pub fn to_pascal_case(s: &str) -> String {
    s.split(|c: char| !c.is_ascii_alphanumeric())
        .filter(|p| !p.is_empty())
        .map(|part| {
            let mut chars = part.chars();
            match chars.next() {
                Some(c) => format!("{}{}", c.to_ascii_uppercase(), chars.as_str()),
                None => String::new(),
            }
        })
        .collect()
}

/// Canonical truthiness / presence predicate kind for a bare prop-path reference inside
/// `variant <name> trigger { <prop_path> }`.
///
/// Resolved once in the target-agnostic core (`paperclip::lower`) from component prop declarations
/// and resolved [`TypeExpr`]s so every target compiler (SwiftUI, Jetpack Compose, React/TSX,
/// Direct-DOM) and static validation share one source of truth.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum TriggerRefKind {
    /// Non-optional boolean (`prop active: bool`, `prop active = false`).
    Bool,
    /// Optional boolean (`prop active?: bool`, `prop active: bool?`) — true iff equal to `true`.
    OptionalBool,
    /// Non-optional string-like value (`string`, `asset`, string literal, untyped string default) — true iff non-empty.
    NonEmptyString,
    /// Optional string-like value (`string?`, `asset?`, optional untyped string) — true iff present and non-empty.
    OptionalNonEmptyString,
    /// Non-optional array (`T[]`) — true iff non-empty.
    NonEmptyArray,
    /// Optional array (`T[]?`) — true iff present and non-empty.
    OptionalNonEmptyArray,
    /// Non-optional numeric scalar (`int`, `number`, `length`, `percent`, `seed`) — true iff non-zero.
    NonZeroNumber(PrimitiveType),
    /// Optional numeric scalar (`int?`, `number?`, `length?`, `percent?`, `seed?`) — true iff present and non-zero.
    OptionalNonZeroNumber(PrimitiveType),
    /// Slot-typed prop (`prop badge: slot` / `prop badge?: slot`).
    SlotPresence { optional: bool },
    /// Optional non-scalar value (`prop border?: Border`, `prop tint?: color`, optional union/enum) — true iff non-null/nil.
    OptionalPresence,
    /// Non-optional always-present value type (record, discriminated union, closed literal union,
    /// color, angle, insets, vec2/vec3, tuple) with no natural boolean / emptiness predicate.
    AlwaysPresent,
}

/// Resolved metadata for a bare prop-path reference (`TriggerAtom::Reference(path)`).
#[derive(Debug, Clone, PartialEq)]
pub struct ResolvedTriggerRef {
    /// Canonical truthiness / presence predicate kind for the resolved target value.
    pub kind: TriggerRefKind,
    /// Per-segment optionality flags aligned with `path.segments` (for optional chaining `?.`).
    pub segment_optional: Vec<bool>,
    /// Resolved leaf [`TypeExpr`] when statically known (used for clear diagnostics).
    pub leaf_type: Option<TypeExpr>,
}

fn unwrap_optional_and_named(
    graph: &PcGraph,
    cur_file: &mut String,
    ty: TypeExpr,
    seg_optional: &mut bool,
) -> Option<TypeExpr> {
    let mut t = ty;
    for _ in 0..32 {
        match t {
            TypeExpr::Optional { inner } => {
                *seg_optional = true;
                t = *inner;
            }
            TypeExpr::Named { .. } => {
                let (owner, resolved) = graph.resolve_type_expr(cur_file.as_str(), &t)?;
                *cur_file = owner;
                t = resolved;
            }
            other => return Some(other),
        }
    }
    None
}

fn classify_resolved_type(any_optional: bool, ty: &TypeExpr) -> TriggerRefKind {
    match ty {
        TypeExpr::Primitive { primitive } => match primitive {
            PrimitiveType::Bool => {
                if any_optional {
                    TriggerRefKind::OptionalBool
                } else {
                    TriggerRefKind::Bool
                }
            }
            PrimitiveType::String | PrimitiveType::Asset => {
                if any_optional {
                    TriggerRefKind::OptionalNonEmptyString
                } else {
                    TriggerRefKind::NonEmptyString
                }
            }
            PrimitiveType::Slot => TriggerRefKind::SlotPresence {
                optional: any_optional,
            },
            PrimitiveType::Int
            | PrimitiveType::Number
            | PrimitiveType::Length
            | PrimitiveType::Percent
            | PrimitiveType::Seed => {
                if any_optional {
                    TriggerRefKind::OptionalNonZeroNumber(*primitive)
                } else {
                    TriggerRefKind::NonZeroNumber(*primitive)
                }
            }
            PrimitiveType::Color
            | PrimitiveType::Angle
            | PrimitiveType::Insets
            | PrimitiveType::Vec2
            | PrimitiveType::Vec3 => {
                if any_optional {
                    TriggerRefKind::OptionalPresence
                } else {
                    TriggerRefKind::AlwaysPresent
                }
            }
        },
        TypeExpr::Literal { value } => match value {
            TypeLiteral::Bool(_) => {
                if any_optional {
                    TriggerRefKind::OptionalBool
                } else {
                    TriggerRefKind::Bool
                }
            }
            TypeLiteral::Str(_) => {
                if any_optional {
                    TriggerRefKind::OptionalNonEmptyString
                } else {
                    TriggerRefKind::NonEmptyString
                }
            }
            TypeLiteral::Int(_) => {
                if any_optional {
                    TriggerRefKind::OptionalNonZeroNumber(PrimitiveType::Int)
                } else {
                    TriggerRefKind::NonZeroNumber(PrimitiveType::Int)
                }
            }
            TypeLiteral::Number(_) => {
                if any_optional {
                    TriggerRefKind::OptionalNonZeroNumber(PrimitiveType::Number)
                } else {
                    TriggerRefKind::NonZeroNumber(PrimitiveType::Number)
                }
            }
        },
        TypeExpr::Array { .. } => {
            if any_optional {
                TriggerRefKind::OptionalNonEmptyArray
            } else {
                TriggerRefKind::NonEmptyArray
            }
        }
        _ => {
            if any_optional {
                TriggerRefKind::OptionalPresence
            } else {
                TriggerRefKind::AlwaysPresent
            }
        }
    }
}

fn classify_default_expr_trigger_kind(any_optional: bool, default: Option<&Expr>) -> TriggerRefKind {
    let Some(def) = default else {
        return if any_optional {
            TriggerRefKind::OptionalNonEmptyString
        } else {
            TriggerRefKind::NonEmptyString
        };
    };
    match def {
        Expr::Bool(_) => {
            if any_optional {
                TriggerRefKind::OptionalBool
            } else {
                TriggerRefKind::Bool
            }
        }
        Expr::Number(_) => {
            if any_optional {
                TriggerRefKind::OptionalNonZeroNumber(PrimitiveType::Number)
            } else {
                TriggerRefKind::NonZeroNumber(PrimitiveType::Number)
            }
        }
        Expr::Measurement { unit, .. } if matches!(unit.as_str(), "deg" | "rad" | "turn") => {
            if any_optional {
                TriggerRefKind::OptionalPresence
            } else {
                TriggerRefKind::AlwaysPresent
            }
        }
        Expr::Measurement { .. } => {
            if any_optional {
                TriggerRefKind::OptionalNonZeroNumber(PrimitiveType::Length)
            } else {
                TriggerRefKind::NonZeroNumber(PrimitiveType::Length)
            }
        }
        Expr::HexColor(_) | Expr::Map(_) => {
            if any_optional {
                TriggerRefKind::OptionalPresence
            } else {
                TriggerRefKind::AlwaysPresent
            }
        }
        Expr::List(_) => {
            if any_optional {
                TriggerRefKind::OptionalNonEmptyArray
            } else {
                TriggerRefKind::NonEmptyArray
            }
        }
        _ => {
            if any_optional {
                TriggerRefKind::OptionalNonEmptyString
            } else {
                TriggerRefKind::NonEmptyString
            }
        }
    }
}

/// Resolve a bare prop-path trigger atom (`TriggerAtom::Reference(path)`) against `comp`'s
/// props and resolved [`TypeExpr`]s, returning `None` if `path` does not reference a prop on `comp`
/// (or cannot be resolved due to an already-reported unknown type/field).
pub fn resolve_trigger_ref_path(
    graph: &PcGraph,
    file: &str,
    comp: &ComponentDecl,
    path: &RefPath,
) -> Option<ResolvedTriggerRef> {
    let head = path.segments.first()?;
    let (_, prop) = comp.all_props().into_iter().find(|(_, p)| p.name == *head)?;

    let mut seg0_opt = prop.optional;
    let mut cur_file = file.to_string();
    let cur_ty = prop.effective_type_expr();

    if path.segments.len() == 1 {
        let Some(te) = cur_ty else {
            let resolved_def = prop.default.as_ref().map(|d| graph.resolve_expr(file, d));
            let kind = classify_default_expr_trigger_kind(seg0_opt, resolved_def.as_ref());
            return Some(ResolvedTriggerRef {
                kind,
                segment_optional: vec![seg0_opt],
                leaf_type: None,
            });
        };
        let Some(resolved) = unwrap_optional_and_named(graph, &mut cur_file, te, &mut seg0_opt)
        else {
            return seg0_opt.then(|| ResolvedTriggerRef {
                kind: TriggerRefKind::OptionalPresence,
                segment_optional: vec![true],
                leaf_type: None,
            });
        };
        let kind = classify_resolved_type(seg0_opt, &resolved);
        return Some(ResolvedTriggerRef {
            kind,
            segment_optional: vec![seg0_opt],
            leaf_type: Some(resolved),
        });
    }

    // Multi-segment member path (e.g. `card.subtitle`, `border.width`, `layout.gap`).
    let mut resolved = unwrap_optional_and_named(graph, &mut cur_file, cur_ty?, &mut seg0_opt)?;
    let mut segment_optional = Vec::with_capacity(path.segments.len());
    segment_optional.push(seg0_opt);
    let mut any_optional = seg0_opt;

    for seg in &path.segments[1..] {
        let mut seg_opt = false;
        match resolved {
            TypeExpr::Record { fields } => {
                let field = fields.iter().find(|f| f.name == *seg)?;
                if field.optional {
                    seg_opt = true;
                }
                resolved = unwrap_optional_and_named(
                    graph,
                    &mut cur_file,
                    field.ty.clone(),
                    &mut seg_opt,
                )?;
            }
            TypeExpr::Union { variants } => {
                let du = extract_discriminated_union(graph, &cur_file, &variants)?;
                if du.discriminator == *seg {
                    resolved = TypeExpr::Primitive {
                        primitive: PrimitiveType::String,
                    };
                } else {
                    let shared = shared_discriminated_union_fields(&du);
                    if !shared.contains(seg) {
                        return None;
                    }
                    if du.branches.iter().any(|(_, _, fs)| {
                        fs.iter()
                            .find(|f| f.name == *seg)
                            .is_some_and(|f| f.optional || matches!(f.ty, TypeExpr::Optional { .. }))
                    }) {
                        seg_opt = true;
                    }
                    let (_, branch_owner, branch_fields) = du.branches.first()?;
                    let field = branch_fields.iter().find(|f| f.name == *seg)?;
                    cur_file = branch_owner.clone();
                    resolved = unwrap_optional_and_named(
                        graph,
                        &mut cur_file,
                        field.ty.clone(),
                        &mut seg_opt,
                    )?;
                }
            }
            _ => return None,
        }
        any_optional |= seg_opt;
        segment_optional.push(seg_opt);
    }

    let kind = classify_resolved_type(any_optional, &resolved);
    Some(ResolvedTriggerRef {
        kind,
        segment_optional,
        leaf_type: Some(resolved),
    })
}

#[cfg(test)]
mod trigger_ref_tests {
    use super::*;
    use crate::semantic::MemoryFileLoader;

    #[test]
    fn resolves_trigger_ref_kinds_across_primitives_optionals_aliases_and_records() {
        let src = r#"
target html
public type Subtitle = string
public type Card = {
  title: string
  note?: string
  active: bool
  tint: color
}
public component Demo {
  prop detail: string = ""
  prop untyped = ""
  prop optNote?: string
  prop tyOptNote: string?
  prop active: bool = false
  prop optActive?: bool
  prop count: int = 0
  prop tags: string[] = []
  prop aliasSub: Subtitle = ""
  prop tint: color = #ff0000
  prop card: Card = { title: "", active: false, tint: #000000 }
  prop optCard?: Card
  render div root {}
}
"#;
        let loader = MemoryFileLoader::default().with_file("demo.pc", src);
        let graph = PcGraph::load("demo.pc", &loader).expect("load demo.pc");
        let doc = graph.entry_doc().expect("entry doc");
        let comp = &doc.components[0];

        let check = |segs: &[&str]| {
            let rp = RefPath {
                segments: segs.iter().map(|s| (*s).to_string()).collect(),
            };
            resolve_trigger_ref_path(&graph, "demo.pc", comp, &rp).map(|r| (r.kind, r.segment_optional))
        };

        assert_eq!(check(&["detail"]), Some((TriggerRefKind::NonEmptyString, vec![false])));
        assert_eq!(check(&["untyped"]), Some((TriggerRefKind::NonEmptyString, vec![false])));
        assert_eq!(check(&["optNote"]), Some((TriggerRefKind::OptionalNonEmptyString, vec![true])));
        assert_eq!(check(&["tyOptNote"]), Some((TriggerRefKind::OptionalNonEmptyString, vec![true])));
        assert_eq!(check(&["active"]), Some((TriggerRefKind::Bool, vec![false])));
        assert_eq!(check(&["optActive"]), Some((TriggerRefKind::OptionalBool, vec![true])));
        assert_eq!(check(&["count"]), Some((TriggerRefKind::NonZeroNumber(PrimitiveType::Int), vec![false])));
        assert_eq!(check(&["tags"]), Some((TriggerRefKind::NonEmptyArray, vec![false])));
        assert_eq!(check(&["aliasSub"]), Some((TriggerRefKind::NonEmptyString, vec![false])));
        assert_eq!(check(&["tint"]), Some((TriggerRefKind::AlwaysPresent, vec![false])));
        assert_eq!(check(&["card"]), Some((TriggerRefKind::AlwaysPresent, vec![false])));
        assert_eq!(check(&["optCard"]), Some((TriggerRefKind::OptionalPresence, vec![true])));
        assert_eq!(check(&["card", "title"]), Some((TriggerRefKind::NonEmptyString, vec![false, false])));
        assert_eq!(check(&["card", "note"]), Some((TriggerRefKind::OptionalNonEmptyString, vec![false, true])));
        assert_eq!(check(&["card", "active"]), Some((TriggerRefKind::Bool, vec![false, false])));
        assert_eq!(check(&["card", "tint"]), Some((TriggerRefKind::AlwaysPresent, vec![false, false])));
        assert_eq!(check(&["optCard", "title"]), Some((TriggerRefKind::OptionalNonEmptyString, vec![true, false])));
        assert_eq!(check(&["optCard", "active"]), Some((TriggerRefKind::OptionalBool, vec![true, false])));
        assert_eq!(check(&["unknown"]), None);
    }
}
