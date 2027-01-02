//! Shared CSS `boxShadow` / `box-shadow` parsing for native targets.
//!
//! Parses single or comma-separated CSS box shadows (`[inset] <x> <y> [<blur> [<spread>]] [<color>]`),
//! unwrapping token aliases and `select(...)` expressions while preserving symbolic color token
//! references so reactive theme colors (`@Environment` / `CompositionLocal`) survive lowering.

use paperclip::ast::{Expr, RefPath};
use paperclip::semantic::PcGraph;

use crate::color::{is_named_css_color, parse_oklch};

/// A single parsed CSS `box-shadow` layer.
#[derive(Debug, Clone, PartialEq)]
pub(crate) struct ParsedBoxShadow {
    pub offset_x: f64,
    pub offset_y: f64,
    pub blur_radius: f64,
    pub spread_radius: f64,
    /// Preserved color expression in `owner_file`'s scope (e.g. `rgba(...)`, `#00000020`,
    /// `oklch(...)`, or symbolic `var(t.shadowColor)` / `t.shadowColor`). `None` means CSS default.
    pub color: Option<Expr>,
    pub owner_file: String,
    pub inset: bool,
}

/// Parse a `boxShadow` / `box-shadow` declaration expression into ordered shadow layers.
///
/// - Returns `Some(vec![])` for explicit `none`.
/// - Returns `Some(layers)` when one or more valid shadow layers were parsed.
/// - Returns `None` if the expression cannot be parsed as a CSS box shadow.
pub(crate) fn parse_box_shadows(
    graph: &PcGraph,
    file: &str,
    expr: &Expr,
    target_chain: &[&str],
) -> Option<Vec<ParsedBoxShadow>> {
    parse_box_shadows_inner(graph, file, expr, target_chain, 0, false)
}

fn parse_box_shadows_inner(
    graph: &PcGraph,
    file: &str,
    expr: &Expr,
    target_chain: &[&str],
    depth: usize,
    from_string: bool,
) -> Option<Vec<ParsedBoxShadow>> {
    if depth >= 8 {
        return None;
    }

    // Resolve `select(...)` for the active target chain first.
    if matches!(expr, Expr::FunctionCall { name, .. } if name.eq_ignore_ascii_case("select")) {
        let picked = paperclip::resolve_select_expr(expr, target_chain);
        return parse_box_shadows_inner(graph, file, &picked, target_chain, depth + 1, from_string);
    }

    // Unwrap token aliases (e.g. `boxShadow: var(t.cardShadow)` or `boxShadow: t.cardShadow`).
    if let Some((tok_file, tok_val)) = unwrap_token_ref(graph, file, expr) {
        return parse_box_shadows_inner(graph, &tok_file, tok_val, target_chain, depth + 1, from_string);
    }

    // Explicit `boxShadow: none` resets any inherited shadow.
    if expr
        .as_str_like()
        .is_some_and(|s| s.trim().eq_ignore_ascii_case("none"))
    {
        return Some(Vec::new());
    }

    // Support stringified / raw CSS shadow values (e.g. `boxShadow: "0 2px 8px rgba(0, 0, 0, 0.12)"`).
    if let Expr::Str(raw) | Expr::Raw(raw) = expr {
        if from_string {
            return None;
        }
        let trimmed = raw.trim();
        if trimmed.is_empty() || trimmed.eq_ignore_ascii_case("none") {
            return Some(Vec::new());
        }
        let synthetic = format!("style _shadow {{ boxShadow: {trimmed} }}");
        let doc = paperclip::parse_document(&synthetic, "__shadow__.pc").ok()?;
        let decl = doc.styles.first()?.declarations.first()?;
        return parse_box_shadows_inner(graph, file, &decl.value, target_chain, depth + 1, true);
    }

    if let Expr::Comma(items) = expr {
        let mut out = Vec::new();
        let mut saw_valid = false;
        for item in items {
            if let Some(nested) =
                parse_box_shadows_inner(graph, file, item, target_chain, depth + 1, from_string)
            {
                saw_valid = true;
                out.extend(nested);
            }
        }
        return if !out.is_empty() {
            Some(out)
        } else if saw_valid {
            Some(Vec::new())
        } else {
            None
        };
    }

    parse_single_layer(graph, file, expr, target_chain).map(|layer| vec![layer])
}

fn unwrap_token_ref<'a>(graph: &'a PcGraph, file: &str, expr: &Expr) -> Option<(String, &'a Expr)> {
    match expr {
        Expr::Var(path) | Expr::Reference(path) => graph
            .resolve_token(file, path)
            .map(|(f, tok)| (f, &tok.value)),
        Expr::Keyword(k) if !k.eq_ignore_ascii_case("none") && !k.eq_ignore_ascii_case("inset") => {
            let path = RefPath::single(k.as_str());
            graph
                .resolve_token(file, &path)
                .map(|(f, tok)| (f, &tok.value))
        }
        _ => None,
    }
}

fn parse_single_layer(
    graph: &PcGraph,
    file: &str,
    expr: &Expr,
    target_chain: &[&str],
) -> Option<ParsedBoxShadow> {
    let parts: &[Expr] = match expr {
        Expr::Spaced(items) => items.as_slice(),
        single => std::slice::from_ref(single),
    };

    let mut inset = false;
    let mut lengths: Vec<f64> = Vec::with_capacity(4);
    let mut color: Option<Expr> = None;

    for part in parts {
        if matches!(part, Expr::Keyword(k) if k.eq_ignore_ascii_case("inset")) {
            inset = true;
            continue;
        }
        if let Some(len) = expr_to_shadow_length_pt(part) {
            lengths.push(len);
            continue;
        }
        if is_direct_color_expr(part) {
            color = Some(part.clone());
            continue;
        }
        // Token reference or `select(...)` inside a shadow layer: classify by resolved value while
        // keeping the original symbolic reference when it's a color (so reactive themes work!).
        if matches!(part, Expr::Var(_) | Expr::Reference(_) | Expr::Keyword(_))
            || matches!(part, Expr::FunctionCall { name, .. } if name.eq_ignore_ascii_case("select"))
        {
            let resolved = paperclip::resolve_select_expr(&graph.resolve_expr(file, part), target_chain);
            if let Some(len) = expr_to_shadow_length_pt(&resolved) {
                lengths.push(len);
                continue;
            }
            if is_direct_color_expr(&resolved) {
                color = Some(part.clone());
                continue;
            }
        }
        // Unrecognized token inside shadow layer -> reject layer cleanly.
        return None;
    }

    if !(2..=4).contains(&lengths.len()) {
        return None;
    }

    Some(ParsedBoxShadow {
        offset_x: lengths[0],
        offset_y: lengths[1],
        blur_radius: lengths.get(2).copied().unwrap_or(0.0).max(0.0),
        spread_radius: lengths.get(3).copied().unwrap_or(0.0),
        color,
        owner_file: file.to_string(),
        inset,
    })
}

fn expr_to_shadow_length_pt(expr: &Expr) -> Option<f64> {
    match expr {
        Expr::Number(n) if n.is_finite() => Some(*n),
        Expr::Measurement { value, unit } if value.is_finite() => match unit.as_str() {
            "px" | "pt" | "dp" => Some(*value),
            "rem" | "em" => Some(*value * 16.0),
            _ => None,
        },
        _ => None,
    }
}

fn is_direct_color_expr(expr: &Expr) -> bool {
    if parse_oklch(expr).is_some() {
        return true;
    }
    match expr {
        Expr::HexColor(_) => true,
        Expr::FunctionCall { name, .. } => matches!(
            name.to_ascii_lowercase().as_str(),
            "rgb" | "rgba" | "hsl" | "hsla" | "oklch"
        ),
        Expr::Keyword(k) => is_named_css_color(k),
        _ => false,
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use paperclip::MemoryFileLoader;

    fn parse_shadow_from_pc(src: &str) -> Option<Vec<ParsedBoxShadow>> {
        let loader = MemoryFileLoader::default().with_file("app.pc", src);
        let graph = PcGraph::load("app.pc", &loader).expect("load pc");
        let doc = graph.entry_doc().expect("entry");
        let decl = &doc.styles[0].declarations[0];
        parse_box_shadows(&graph, &graph.entry, &decl.value, &["swiftui", "ios", "macos"])
    }

    #[test]
    fn parses_single_multi_color_first_inset_spread_and_token_shadows() {
        let single = parse_shadow_from_pc("style s { boxShadow: 0 2px 8px rgba(0, 0, 0, 0.12) }")
            .expect("single");
        assert_eq!(single.len(), 1);
        assert_eq!(single[0].offset_x, 0.0);
        assert_eq!(single[0].offset_y, 2.0);
        assert_eq!(single[0].blur_radius, 8.0);
        assert_eq!(single[0].spread_radius, 0.0);
        assert!(!single[0].inset);
        assert!(single[0].color.is_some());

        let multi = parse_shadow_from_pc(
            "style s { boxShadow: 0 1px 2px rgba(0, 0, 0, 0.06), 0 8px 24px -2px rgb(0 0 0 / 12%), inset 0 1px 0 #ffffff20 }",
        )
        .expect("multi");
        assert_eq!(multi.len(), 3);
        assert_eq!(multi[0].blur_radius, 2.0);
        assert_eq!(multi[1].blur_radius, 24.0);
        assert_eq!(multi[1].spread_radius, -2.0);
        assert!(!multi[1].inset);
        assert!(multi[2].inset);

        let color_first =
            parse_shadow_from_pc("style s { boxShadow: #00000033 -2px 4px 10px }").expect("color first");
        assert_eq!(color_first.len(), 1);
        assert_eq!(color_first[0].offset_x, -2.0);
        assert_eq!(color_first[0].offset_y, 4.0);
        assert_eq!(color_first[0].blur_radius, 10.0);
        assert!(color_first[0].color.is_some());

        let none = parse_shadow_from_pc("style s { boxShadow: none }").expect("none");
        assert!(none.is_empty());

        let tokenized = parse_shadow_from_pc(
            r#"
public token shadowInk = rgba(0, 0, 0, 0.2)
public token elev = 0 4px 12px var(shadowInk)
style s { boxShadow: var(elev) }
"#,
        )
        .expect("tokenized");
        assert_eq!(tokenized.len(), 1);
        assert_eq!(tokenized[0].offset_y, 4.0);
        assert_eq!(tokenized[0].blur_radius, 12.0);
        assert!(matches!(tokenized[0].color, Some(Expr::Var(_))));

        let chained_and_select = parse_shadow_from_pc(
            r#"
public token keyBase = 0 2px 6px rgba(0, 0, 0, 0.14)
public token keyAlias = var(keyBase)
public token ambient = select(swiftui: 0 8px 20px #0000001a, html: 0 12px 32px #00000033)
style s { boxShadow: var(keyAlias), var(ambient) }
"#,
        )
        .expect("chained and select");
        assert_eq!(chained_and_select.len(), 2);
        assert_eq!(chained_and_select[0].blur_radius, 6.0);
        assert_eq!(chained_and_select[1].blur_radius, 20.0);
    }
}
