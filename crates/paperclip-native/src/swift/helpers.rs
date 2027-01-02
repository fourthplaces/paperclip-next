use super::*;

#[derive(Default)]
pub(super) struct SwiftEnvNeeds {
    pub(super) display_scale: bool,
    pub(super) reduce_transparency: bool,
    pub(super) contrast: bool,
    pub(super) reduce_motion: bool,
    pub(super) color_scheme: bool,
    pub(super) layout_direction: bool,
    pub(super) viewport: bool,
    pub(super) container: bool,
}

pub(super) fn mark_swift_env_for_uq(uq: &paperclip::UniversalQuery, needs: &mut SwiftEnvNeeds) {
    match uq {
        paperclip::UniversalQuery::ViewportWidth { .. }
        | paperclip::UniversalQuery::ViewportHeight { .. }
        | paperclip::UniversalQuery::ViewportOrientation(_) => needs.viewport = true,
        paperclip::UniversalQuery::ContainerWidth { .. }
        | paperclip::UniversalQuery::ContainerHeight { .. } => needs.container = true,
        paperclip::UniversalQuery::SystemColorScheme(_) => needs.color_scheme = true,
        paperclip::UniversalQuery::SystemContrast(_) => needs.contrast = true,
        paperclip::UniversalQuery::SystemReducedMotion(_) => needs.reduce_motion = true,
        paperclip::UniversalQuery::SystemReducedTransparency(_) => needs.reduce_transparency = true,
        paperclip::UniversalQuery::SystemDirection(_) => needs.layout_direction = true,
        paperclip::UniversalQuery::InputPointer(_) | paperclip::UniversalQuery::InputHover(_) => {}
    }
}

pub(super) fn mark_swift_env_for_portable(name: &str, needs: &mut SwiftEnvNeeds) {
    match name {
        "highContrast" => needs.contrast = true,
        "reducedTransparency" => needs.reduce_transparency = true,
        "reducedMotion" | "reduced_motion" => needs.reduce_motion = true,
        "rtl" => needs.layout_direction = true,
        "dark" | "light" => needs.color_scheme = true,
        "compact" | "expanded" => needs.viewport = true,
        _ => {}
    }
}

pub(super) fn scan_swift_env_needs(
    graph: &PcGraph,
    file: &str,
    comp: &ComponentDecl,
    el: &ElementNode,
) -> SwiftEnvNeeds {
    let mut needs = SwiftEnvNeeds::default();
    for v in &comp.variants {
        let triggers = match &v.kind {
            VariantKind::Boolean { triggers, .. } | VariantKind::Exclusive { triggers, .. } => {
                triggers
            }
        };
        for group in triggers {
            for atom in group {
                if let Some(uq) = paperclip::parse_universal_query_atom(atom) {
                    mark_swift_env_for_uq(&uq, &mut needs);
                } else if let TriggerAtom::Reference(r) = atom {
                    if r.segments.len() == 1 {
                        mark_swift_env_for_portable(&r.segments[0], &mut needs);
                    }
                }
            }
        }
    }
    scan_swift_env_needs_inner(graph, file, el, &mut needs);
    needs
}

pub(super) fn scan_swift_style_blocks_env_needs(
    graph: &PcGraph,
    file: &str,
    styles: &[StyleBlock],
    needs: &mut SwiftEnvNeeds,
) {
    for sb in styles {
        for combo in &sb.variant_combos {
            for vname in combo {
                mark_swift_env_for_portable(vname, needs);
            }
        }
        // Also scan 1-level `nested_styles` inside extended `public style` mixins!
        for ext in &sb.extends {
            if let Some((_, mixin)) = graph.resolve_style_mixin(file, ext) {
                for nested in &mixin.nested_styles {
                    for combo in &nested.variant_combos {
                        for vname in combo {
                            mark_swift_env_for_portable(vname, needs);
                        }
                    }
                }
            }
        }
        // Walk both raw declarations and `style extends` mixins via `flatten_style_block`!
        let flat = graph.flatten_style_block(file, sb);
        for (key, val) in &flat {
            let k = key.as_str();
            if matches!(k, "borderWidth" | "border-width") && val.as_str_like() == Some("hairline") {
                needs.display_scale = true;
            }
            if matches!(k, "contrastEdge" | "contrast-edge") {
                needs.contrast = true;
                needs.display_scale = true;
            }
            if matches!(k, "background" | "backgroundColor")
                && (matches!(val, Expr::FunctionCall { name, .. } if name == "glass")
                    || matches!(
                        graph.resolve_expr(file, val),
                        Expr::FunctionCall { name, .. } if name == "glass"
                    ))
            {
                needs.reduce_transparency = true;
            }
        }
    }
}

fn scan_swift_children_env_needs(
    graph: &PcGraph,
    file: &str,
    children: &[ChildNode],
    needs: &mut SwiftEnvNeeds,
) {
    for child in children {
        match child {
            ChildNode::Element(cel) => scan_swift_env_needs_inner(graph, file, cel, needs),
            ChildNode::Text { styles, .. } => {
                scan_swift_style_blocks_env_needs(graph, file, styles, needs);
            }
            ChildNode::Slot {
                styles, children, ..
            } => {
                scan_swift_style_blocks_env_needs(graph, file, styles, needs);
                scan_swift_children_env_needs(graph, file, children, needs);
            }
            ChildNode::Insert { children, .. } => {
                scan_swift_children_env_needs(graph, file, children, needs);
            }
        }
    }
}

fn scan_swift_env_needs_inner(
    graph: &PcGraph,
    file: &str,
    el: &ElementNode,
    needs: &mut SwiftEnvNeeds,
) {
    if el.tag == "DotworkView" {
        needs.reduce_motion = true;
    }
    scan_swift_style_blocks_env_needs(graph, file, &el.styles, needs);
    scan_swift_children_env_needs(graph, file, &el.children, needs);
}

fn swift_os_bool_expr(condition: &str, when_true: bool) -> String {
    let (then_val, else_val) = if when_true {
        ("true", "false")
    } else {
        ("false", "true")
    };
    format!(
        "({{ () -> Bool in\n        #if {condition}\n        return {then_val}\n        #else\n        return {else_val}\n        #endif\n    }}())"
    )
}

pub(super) fn universal_query_to_swift_expr(uq: &paperclip::UniversalQuery) -> String {
    match uq {
        paperclip::UniversalQuery::ViewportWidth { op, value_px } => {
            format!("(_pcViewport.width {op} {})", format_num(*value_px))
        }
        paperclip::UniversalQuery::ViewportHeight { op, value_px } => {
            format!("(_pcViewport.height {op} {})", format_num(*value_px))
        }
        paperclip::UniversalQuery::ViewportOrientation(o) => {
            if o == "landscape" {
                "(_pcViewport.width > _pcViewport.height)".to_string()
            } else {
                "(_pcViewport.height >= _pcViewport.width)".to_string()
            }
        }
        paperclip::UniversalQuery::ContainerWidth { op, value_px } => {
            format!(
                "(_pcContainerSize.width > 0 && _pcContainerSize.width {op} {})",
                format_num(*value_px)
            )
        }
        paperclip::UniversalQuery::ContainerHeight { op, value_px } => {
            format!(
                "(_pcContainerSize.height > 0 && _pcContainerSize.height {op} {})",
                format_num(*value_px)
            )
        }
        paperclip::UniversalQuery::SystemColorScheme(s) => {
            if s == "dark" {
                "(_pcColorScheme == .dark)".to_string()
            } else {
                "(_pcColorScheme == .light)".to_string()
            }
        }
        paperclip::UniversalQuery::SystemContrast(c) => {
            if c == "more" {
                "(_pcContrast == .increased)".to_string()
            } else {
                "(_pcContrast == .standard)".to_string()
            }
        }
        paperclip::UniversalQuery::SystemReducedMotion(reduced) => {
            if *reduced {
                "_pcReduceMotion".to_string()
            } else {
                "!_pcReduceMotion".to_string()
            }
        }
        paperclip::UniversalQuery::SystemReducedTransparency(reduced) => {
            if *reduced {
                "_pcReduceTransparency".to_string()
            } else {
                "!_pcReduceTransparency".to_string()
            }
        }
        paperclip::UniversalQuery::SystemDirection(d) => {
            if d == "rtl" {
                "(_pcLayoutDir == .rightToLeft)".to_string()
            } else {
                "(_pcLayoutDir == .leftToRight)".to_string()
            }
        }
        paperclip::UniversalQuery::InputPointer(p) => match p.as_str() {
            "coarse" => swift_os_bool_expr("os(iOS)", true),
            "fine" => swift_os_bool_expr("os(macOS)", true),
            "none" => swift_os_bool_expr("os(tvOS) || os(watchOS)", true),
            _ => "false".to_string(),
        },
        paperclip::UniversalQuery::InputHover(can) => swift_os_bool_expr("os(macOS)", *can),
    }
}

pub(super) fn collect_doc_token_variants(doc: &Document) -> Vec<(Option<String>, &TokenVariantBlock)> {
    let mut out = Vec::new();
    for tv in &doc.token_variants {
        out.push((None, tv));
    }
    fn walk_ns<'a>(
        prefix: Option<String>,
        namespaces: &'a [NamespaceDecl],
        out: &mut Vec<(Option<String>, &'a TokenVariantBlock)>,
    ) {
        for ns in namespaces {
            let next = match &prefix {
                Some(p) => format!("{p}.{}", ns.name),
                None => ns.name.clone(),
            };
            for tv in &ns.token_variants {
                out.push((Some(next.clone()), tv));
            }
            walk_ns(Some(next), &ns.namespaces, out);
        }
    }
    walk_ns(None, &doc.namespaces, &mut out);
    out
}

pub(super) fn is_pill_radius_expr(graph: &PcGraph, file: &str, expr: &Expr) -> bool {
    let resolved = graph.resolve_expr(file, expr);
    match resolved {
        Expr::Keyword(k) | Expr::Str(k)
            if k.eq_ignore_ascii_case("full") || k.eq_ignore_ascii_case("capsule") =>
        {
            true
        }
        Expr::Number(n) | Expr::Measurement { value: n, .. } if n >= 999.0 => true,
        Expr::FunctionCall { name, args } if name == "continuous" => args
            .first()
            .and_then(|a| a.value.as_f64())
            .is_some_and(|n| n >= 999.0),
        _ => false,
    }
}

pub(super) fn is_web_only_viewport_unit(expr: &Expr) -> bool {
    matches!(
        expr,
        Expr::Measurement { unit, .. }
            if matches!(
                unit.as_str(),
                "vh" | "vw" | "dvh" | "dvw" | "svh" | "svw" | "lvh" | "lvw" | "vmin" | "vmax" | "cqw" | "cqh"
            )
    )
}

pub(super) fn extract_glass_fallback_expr(expr: &Expr) -> Option<Expr> {
    let Expr::FunctionCall { name, args } = expr else {
        return None;
    };
    if name != "glass" {
        return None;
    }
    if let Some(found) = args.iter().find(|a| a.name.as_deref() == Some("fallback")) {
        return Some(found.value.clone());
    }
    if let Some(first) = args.iter().find(|a| a.name.is_none()) {
        return Some(first.value.clone());
    }
    Some(Expr::HexColor("#fefefd".to_string()))
}

pub(super) fn swift_linear_gradient_expr(expr: &Expr) -> Option<String> {
    let raw = paperclip::serialize::format_expr(expr);
    if !raw.contains("linear-gradient(") && !raw.contains("radial-gradient(") {
        return None;
    }
    let is_horizontal = raw.contains("90deg") || raw.contains("to right");
    // Extract hex `#rrggbb` and `rgba(r, g, b, a)` color stops in order.
    let mut colors: Vec<String> = Vec::new();
    let bytes = raw.as_bytes();
    let mut i = 0;
    while i < bytes.len() {
        if bytes[i] == b'#' {
            let start = i + 1;
            let mut end = start;
            while end < bytes.len() && bytes[end].is_ascii_hexdigit() {
                end += 1;
            }
            let hex = &raw[start..end];
            if hex.len() == 6 {
                if let (Ok(r), Ok(g), Ok(b)) = (
                    u8::from_str_radix(&hex[0..2], 16),
                    u8::from_str_radix(&hex[2..4], 16),
                    u8::from_str_radix(&hex[4..6], 16),
                ) {
                    colors.push(format!(
                        "Color(red: {:.4}, green: {:.4}, blue: {:.4})",
                        r as f64 / 255.0,
                        g as f64 / 255.0,
                        b as f64 / 255.0
                    ));
                }
            }
            i = end;
            continue;
        }
        if raw[i..].starts_with("rgba(") {
            if let Some(close_rel) = raw[i + 5..].find(')') {
                let inner = &raw[i + 5..i + 5 + close_rel];
                let parts: Vec<f64> = inner
                    .split(',')
                    .filter_map(|p| p.trim().parse::<f64>().ok())
                    .collect();
                if parts.len() == 4 {
                    colors.push(format!(
                        "Color(red: {:.4}, green: {:.4}, blue: {:.4}, opacity: {:.4})",
                        (parts[0] / 255.0).clamp(0.0, 1.0),
                        (parts[1] / 255.0).clamp(0.0, 1.0),
                        (parts[2] / 255.0).clamp(0.0, 1.0),
                        parts[3].clamp(0.0, 1.0)
                    ));
                }
                i += 5 + close_rel + 1;
                continue;
            }
        }
        i += 1;
    }
    if colors.len() < 2 {
        return None;
    }
    let (start_pt, end_pt) = if is_horizontal {
        (".leading", ".trailing")
    } else {
        (".top", ".bottom")
    };
    Some(format!(
        "LinearGradient(colors: [{}], startPoint: {start_pt}, endPoint: {end_pt})",
        colors.join(", ")
    ))
}

pub(super) fn swift_dynamic_text_style(role: &str) -> Option<&'static str> {
    match role.trim().to_ascii_lowercase().as_str() {
        "largetitle" | "large-title" => Some(".largeTitle"),
        "title" | "title1" => Some(".title"),
        "title2" => Some(".title2"),
        "title3" => Some(".title3"),
        "headline" => Some(".headline"),
        "subheadline" => Some(".subheadline"),
        "body" => Some(".body"),
        "callout" => Some(".callout"),
        "footnote" => Some(".footnote"),
        "caption" => Some(".caption"),
        "caption2" => Some(".caption2"),
        _ => None,
    }
}

pub(super) const SWIFT_VIEWPORT_HELPER: &str = r#"private struct _PaperclipViewportKey: EnvironmentKey {
    static let defaultValue: CGSize = CGSize(width: 390, height: 844)
}

public extension EnvironmentValues {
    var paperclipViewport: CGSize {
        get { self[_PaperclipViewportKey.self] }
        set { self[_PaperclipViewportKey.self] = newValue }
    }
}

public extension View {
    func paperclipViewport(_ size: CGSize) -> some View {
        environment(\.paperclipViewport, size)
    }
}
"#;

pub(super) const SWIFT_GLASS_HELPER: &str = r#"@ViewBuilder
private func _pcGlassBackground<S: Shape>(_ fallback: Color, in shape: S, reduceTransparency: Bool) -> some View {
    if reduceTransparency {
        shape.fill(fallback)
    } else {
        #if os(iOS)
        if #available(iOS 26.0, *) {
            Color.clear.glassEffect(.regular, in: shape)
        } else {
            shape.fill(.ultraThinMaterial)
        }
        #else
        shape.fill(.ultraThinMaterial)
        #endif
    }
}
"#;

pub(super) fn type_expr_uses_vec3(ty: &TypeExpr) -> bool {
    match ty {
        TypeExpr::Primitive {
            primitive: PrimitiveType::Vec3,
        } => true,
        TypeExpr::Optional { inner } | TypeExpr::Array { element: inner } => {
            type_expr_uses_vec3(inner)
        }
        TypeExpr::Tuple { elements } | TypeExpr::Union { variants: elements } => {
            elements.iter().any(type_expr_uses_vec3)
        }
        TypeExpr::Record { fields } => fields.iter().any(|f| type_expr_uses_vec3(&f.ty)),
        _ => false,
    }
}

pub(super) fn token_enum_name_for_file(file: &str) -> String {
    let stem = file
        .rsplit('/')
        .next()
        .unwrap_or(file)
        .trim_end_matches(".pc");
    if stem.eq_ignore_ascii_case("tokens") {
        "ThemeTokens".to_string()
    } else {
        format!("{}Tokens", pascal_case(stem))
    }
}

pub(super) fn sanitize_swift_type_name(name: &str) -> String {
    let p = pascal_case(name);
    if p.is_empty() {
        "GeneratedType".to_string()
    } else {
        p
    }
}

pub(super) fn swift_camel_ident(s: &str) -> String {
    let parts: Vec<&str> = s
        .split(|c: char| !c.is_ascii_alphanumeric())
        .filter(|p| !p.is_empty())
        .collect();
    let mut out = String::new();
    for (i, part) in parts.iter().enumerate() {
        if i == 0 {
            let mut chars = part.chars();
            if let Some(c) = chars.next() {
                out.push(c.to_ascii_lowercase());
                out.push_str(chars.as_str());
            }
        } else {
            out.push_str(&pascal_case(part));
        }
    }
    escape_swift_ident(&out)
}

pub(super) fn swift_case_ident(tag: &str) -> String {
    swift_camel_ident(tag)
}

/// Validate and format a raw Paperclip string as a Swift static-member expression (`.<ident>`).
///
/// Accepts an optional leading `.`, preserves valid Swift identifiers (escaping Swift keywords
/// like `` `default` ``), and converts hyphenated names (`brand-primary` -> `.brandPrimary`)
/// while rejecting empty or malformed strings that could inject invalid Swift syntax.
pub(super) fn resolve_swift_static_member(raw: &str) -> Option<String> {
    let trimmed = raw.trim();
    let body = trimmed.strip_prefix('.').unwrap_or(trimmed);
    if body.is_empty() || body == "_" || body.ends_with('-') || body.contains("--") {
        return None;
    }
    if !body
        .chars()
        .next()
        .is_some_and(|c| c.is_ascii_alphabetic() || c == '_')
        || !body
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || c == '_' || c == '-')
    {
        return None;
    }
    let raw_ident = if body.contains('-') {
        let mut out = String::new();
        for (idx, part) in body.split('-').enumerate() {
            if part.is_empty() {
                return None;
            }
            if idx == 0 {
                out.push_str(part);
            } else {
                let mut chars = part.chars();
                if let Some(first) = chars.next() {
                    out.extend(first.to_uppercase());
                    out.push_str(chars.as_str());
                }
            }
        }
        out
    } else {
        body.to_string()
    };
    if raw_ident.is_empty()
        || raw_ident == "_"
        || !raw_ident
            .chars()
            .next()
            .is_some_and(|c| c.is_ascii_alphabetic() || c == '_')
    {
        return None;
    }
    Some(format!(".{}", escape_swift_ident(&raw_ident)))
}

/// Resolve a Paperclip `buttonStyle` value into a SwiftUI `.buttonStyle(...)` argument.
///
/// Explicit dot-prefixed Swift static members (e.g. `.primary`, `.brandPrimary`) pass straight
/// through to [`resolve_swift_static_member`] without alias rewriting. Bare portable semantic
/// aliases (`prominent`/`primary` -> `.borderedProminent`, `secondary` -> `.bordered`) map to
/// standard SwiftUI button styles, and other valid bare identifiers pass through as custom
/// static members (e.g. `brandPrimary` -> `.brandPrimary`). Returns `None` for empty or
/// syntactically invalid values so the compiler reports an error instead of silently
/// downgrading to `.plain`.
pub(super) fn resolve_swift_button_style(raw: &str) -> Option<String> {
    let trimmed = raw.trim();
    if trimmed.starts_with('.') {
        return resolve_swift_static_member(trimmed);
    }
    match trimmed {
        "borderedProminent" | "prominent" | "primary" => Some(".borderedProminent".to_string()),
        "bordered" | "secondary" => Some(".bordered".to_string()),
        "borderless" => Some(".borderless".to_string()),
        "plain" => Some(".plain".to_string()),
        "automatic" => Some(".automatic".to_string()),
        _ => resolve_swift_static_member(trimmed),
    }
}

/// Element args lowered as SwiftUI accessibility `View` modifiers in `emit_style_modifiers`
/// rather than forwarded as view initializer arguments.
pub(super) fn is_swift_accessibility_arg(name: &str) -> bool {
    matches!(
        name,
        "accessibilityLabel"
            | "aria-label"
            | "accessibilityHint"
            | "accessibilityValue"
            | "accessibilityIdentifier"
            | "accessibilityHidden"
    )
}

/// Element args handled as Paperclip metadata or SwiftUI `View` modifiers rather than forwarded
/// as view initializer arguments.
pub(super) fn is_swift_non_init_arg(name: &str) -> bool {
    matches!(name, "id" | "class" | "className" | "mode") || is_swift_accessibility_arg(name)
}

pub(super) fn is_generic_or_stack_font_expr(expr: &Expr) -> bool {
    if matches!(expr, Expr::Comma(_)) {
        return true;
    }
    let Some(raw) = expr.as_str_like() else {
        return false;
    };
    if raw.contains(',') {
        return true;
    }
    matches!(
        raw.trim().trim_matches('"').trim_matches('\'').to_ascii_lowercase().as_str(),
        "monospace"
            | "ui-monospace"
            | "sf mono"
            | "menlo"
            | "courier"
            | "serif"
            | "ui-serif"
            | "georgia"
            | "new york"
            | "system-ui"
            | "sans-serif"
            | "-apple-system"
            | "sf pro"
    )
}

pub(super) const SWIFT_FONT_WEIGHT_HELPER: &str = r#"private func _pcFontWeight(_ w: Double) -> Font.Weight {
    switch Int(w.rounded()) {
    case ..<150: return .ultraLight
    case 150...249: return .thin
    case 250...349: return .light
    case 350...449: return .regular
    case 450...549: return .medium
    case 550...649: return .semibold
    case 650...749: return .bold
    case 750...849: return .heavy
    default: return .black
    }
}
"#;

pub(super) const SWIFT_DYNAMIC_FONT_HELPER: &str = r#"private func _pcFont(family: String, size: CGFloat, weight: Font.Weight? = nil) -> Font {
    let primary = family
        .split(separator: ",")
        .first
        .map { $0.trimmingCharacters(in: .whitespacesAndNewlines).trimmingCharacters(in: CharacterSet(charactersIn: "\"'")) }
        ?? family
    switch primary.lowercased() {
    case "monospace", "ui-monospace", "sf mono", "menlo", "courier":
        return weight.map { .system(size: size, weight: $0, design: .monospaced) } ?? .system(size: size, design: .monospaced)
    case "serif", "ui-serif", "georgia", "new york":
        return weight.map { .system(size: size, weight: $0, design: .serif) } ?? .system(size: size, design: .serif)
    case "system-ui", "sans-serif", "-apple-system", "sf pro", "":
        return weight.map { .system(size: size, weight: $0) } ?? .system(size: size)
    default:
        let f = Font.custom(primary, size: size)
        return weight.map { f.weight($0) } ?? f
    }
}
"#;

pub(super) const SWIFT_OPT_FONT_SIZE_HELPER: &str = r#"private extension View {
    @ViewBuilder
    func _pcOptFontSize(_ size: CGFloat?, weight: Font.Weight? = nil) -> some View {
        if let size, let weight {
            self.font(.system(size: size, weight: weight))
        } else if let size {
            self.font(.system(size: size))
        } else if let weight {
            self.fontWeight(weight)
        } else {
            self
        }
    }
}
"#;

pub(super) const SWIFT_OPT_A11Y_HELPER: &str = r#"private extension View {
    @ViewBuilder
    func _pcOptAccessibility<V: View>(_ value: String?, _ apply: (Self, String) -> V) -> some View {
        if let value {
            apply(self, value)
        } else {
            self
        }
    }
}
"#;

pub(super) fn escape_swift_ident(s: &str) -> String {
    const SWIFT_KEYWORDS: &[&str] = &[
        "default", "class", "struct", "enum", "func", "var", "let", "in", "for", "if", "else",
        "switch", "case", "return", "import", "public", "private", "internal", "static", "self",
        "Self", "true", "false", "nil", "where", "typealias", "protocol", "extension", "init",
        "as", "is", "try", "catch", "throw", "repeat", "while", "break", "continue", "operator",
    ];
    if SWIFT_KEYWORDS.contains(&s) {
        format!("`{s}`")
    } else {
        s.to_string()
    }
}

pub(super) fn swift_variant_combos_cond(comp: &ComponentDecl, combos: &[Vec<String>]) -> Option<String> {
    let or_parts: Vec<String> = combos
        .iter()
        .filter_map(|group| {
            let and_parts: Vec<String> = group
                .iter()
                .filter_map(|vname| {
                    for vd in &comp.variants {
                        if is_blend_driven_variant(comp, vd) {
                            continue;
                        }
                        match &vd.kind {
                            VariantKind::Boolean { name, .. } if name == vname => {
                                return Some(escape_swift_ident(name));
                            }
                            VariantKind::Exclusive { group, states, .. }
                                if states.iter().any(|s| s == vname) =>
                            {
                                return Some(format!(
                                    "{} == .{}",
                                    escape_swift_ident(group),
                                    swift_case_ident(vname)
                                ));
                            }
                            _ => {}
                        }
                    }
                    // Built-in portable triggers lowered directly to SwiftUI `@Environment` checks
                    match vname.as_str() {
                        "highContrast" => Some("(_pcContrast == .increased)".to_string()),
                        "reducedTransparency" => Some("_pcReduceTransparency".to_string()),
                        "reducedMotion" | "reduced_motion" => Some("_pcReduceMotion".to_string()),
                        "rtl" => Some("(_pcLayoutDir == .rightToLeft)".to_string()),
                        "dark" => Some("(_pcColorScheme == .dark)".to_string()),
                        "light" => Some("(_pcColorScheme == .light)".to_string()),
                        "compact" => Some("(_pcViewport.width < 640)".to_string()),
                        "expanded" => Some("(_pcViewport.width >= 1024)".to_string()),
                        _ => None,
                    }
                })
                .collect();
            if and_parts.len() == group.len() && !and_parts.is_empty() {
                Some(if and_parts.len() > 1 {
                    format!("({})", and_parts.join(" && "))
                } else {
                    and_parts[0].clone()
                })
            } else {
                None
            }
        })
        .collect();
    if or_parts.is_empty() {
        None
    } else if or_parts.len() == 1 {
        Some(or_parts[0].clone())
    } else {
        Some(format!("({})", or_parts.join(" || ")))
    }
}

pub(super) fn has_matching_outer_parens(s: &str) -> bool {
    if !s.starts_with('(') || !s.ends_with(')') {
        return false;
    }
    let mut depth = 0usize;
    for (idx, ch) in s.char_indices() {
        match ch {
            '(' => depth += 1,
            ')' => {
                depth = depth.saturating_sub(1);
                if depth == 0 && idx < s.len() - 1 {
                    return false;
                }
            }
            _ => {}
        }
    }
    depth == 0
}

pub(super) fn negate_swift_bool(cond: &str) -> String {
    let trimmed = cond.trim();
    let is_simple_ident = !trimmed.is_empty()
        && trimmed
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || c == '_' || c == '`');
    if is_simple_ident || has_matching_outer_parens(trimmed) {
        format!("!{trimmed}")
    } else {
        format!("!({trimmed})")
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub(super) enum SwiftBoolLayer {
    AlwaysFalse,
    AlwaysTrue,
    Conditional(String),
}

pub(super) fn fold_swift_bool_layers(
    base: bool,
    overrides: Vec<(String, bool)>,
) -> SwiftBoolLayer {
    let mut acc = if base {
        SwiftBoolLayer::AlwaysTrue
    } else {
        SwiftBoolLayer::AlwaysFalse
    };
    for (cond, val) in overrides {
        acc = match (acc, val) {
            (SwiftBoolLayer::AlwaysFalse, false) => SwiftBoolLayer::AlwaysFalse,
            (SwiftBoolLayer::AlwaysFalse, true) => SwiftBoolLayer::Conditional(cond),
            (SwiftBoolLayer::AlwaysTrue, true) => SwiftBoolLayer::AlwaysTrue,
            (SwiftBoolLayer::AlwaysTrue, false) => {
                SwiftBoolLayer::Conditional(negate_swift_bool(&cond))
            }
            (SwiftBoolLayer::Conditional(prev), true) => {
                SwiftBoolLayer::Conditional(format!("({cond} || {prev})"))
            }
            (SwiftBoolLayer::Conditional(prev), false) => {
                SwiftBoolLayer::Conditional(format!("({} && {prev})", negate_swift_bool(&cond)))
            }
        };
    }
    acc
}

pub(super) fn swift_font_weight(weight: u16) -> &'static str {
    match weight {
        0..=149 => ".ultraLight",
        150..=249 => ".thin",
        250..=349 => ".light",
        350..=449 => ".regular",
        450..=549 => ".medium",
        550..=649 => ".semibold",
        650..=749 => ".bold",
        750..=849 => ".heavy",
        _ => ".black",
    }
}

pub(super) fn expr_alignment_text(expr: &Expr) -> Option<String> {
    if let Some(s) = expr.as_str_like() {
        return Some(s.trim().to_string());
    }
    if let Expr::Spaced(items) = expr {
        let parts: Option<Vec<&str>> = items.iter().map(|i| i.as_str_like().map(str::trim)).collect();
        if let Some(parts) = parts {
            return Some(parts.join(" "));
        }
    }
    None
}

pub(super) fn is_reset_alignment_keyword(raw: &str) -> bool {
    matches!(raw.trim().to_ascii_lowercase().as_str(), "stretch" | "normal")
}

pub(super) fn swift_vertical_alignment(raw: &str) -> Option<&'static str> {
    match raw.trim().to_ascii_lowercase().as_str() {
        "flex-start" | "start" | "self-start" | "top" | ".top" => Some(".top"),
        "center" | ".center" => Some(".center"),
        "flex-end" | "end" | "self-end" | "bottom" | ".bottom" => Some(".bottom"),
        "baseline"
        | "first-baseline"
        | "first baseline"
        | "firsttextbaseline"
        | "first-text-baseline"
        | ".firsttextbaseline" => Some(".firstTextBaseline"),
        "last-baseline"
        | "last baseline"
        | "lasttextbaseline"
        | "last-text-baseline"
        | ".lasttextbaseline" => Some(".lastTextBaseline"),
        _ => None,
    }
}

pub(super) fn swift_horizontal_alignment(raw: &str) -> Option<&'static str> {
    match raw.trim().to_ascii_lowercase().as_str() {
        "flex-start" | "start" | "self-start" | "leading" | "left" | ".leading" => {
            Some(".leading")
        }
        "center" | ".center" => Some(".center"),
        "flex-end" | "end" | "self-end" | "trailing" | "right" | ".trailing" => Some(".trailing"),
        _ => None,
    }
}

pub(super) fn swift_zstack_alignment_single(raw: &str) -> Option<&'static str> {
    match raw.trim().to_ascii_lowercase().as_str() {
        "center" | ".center" => Some(".center"),
        "top" | ".top" => Some(".top"),
        "bottom" | ".bottom" => Some(".bottom"),
        "leading" | "left" | ".leading" => Some(".leading"),
        "trailing" | "right" | ".trailing" => Some(".trailing"),
        "topleading" | "top-leading" | "top leading" | ".topleading" => Some(".topLeading"),
        "toptrailing" | "top-trailing" | "top trailing" | ".toptrailing" => Some(".topTrailing"),
        "bottomleading" | "bottom-leading" | "bottom leading" | ".bottomleading" => {
            Some(".bottomLeading")
        }
        "bottomtrailing" | "bottom-trailing" | "bottom trailing" | ".bottomtrailing" => {
            Some(".bottomTrailing")
        }
        _ => None,
    }
}

pub(super) fn swift_zstack_alignment(
    align: Option<&str>,
    justify: Option<&str>,
) -> Option<&'static str> {
    if justify.is_none() {
        if let Some(a) = align {
            if let Some(direct) = swift_zstack_alignment_single(a) {
                return Some(direct);
            }
        }
    }
    let vert = align.and_then(swift_vertical_alignment).and_then(|v| match v {
        ".top" | ".center" | ".bottom" => Some(v),
        _ => None,
    });
    let horiz = justify.and_then(swift_horizontal_alignment);
    if vert.is_none() && horiz.is_none() {
        return None;
    }
    match (vert.unwrap_or(".center"), horiz.unwrap_or(".center")) {
        (".top", ".leading") => Some(".topLeading"),
        (".top", ".center") => Some(".top"),
        (".top", ".trailing") => Some(".topTrailing"),
        (".center", ".leading") => Some(".leading"),
        (".center", ".center") => Some(".center"),
        (".center", ".trailing") => Some(".trailing"),
        (".bottom", ".leading") => Some(".bottomLeading"),
        (".bottom", ".center") => Some(".bottom"),
        (".bottom", ".trailing") => Some(".bottomTrailing"),
        _ => None,
    }
}

pub(super) fn escape_swift_str(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    for ch in s.chars() {
        match ch {
            '\\' => out.push_str("\\\\"),
            '"' => out.push_str("\\\""),
            '\n' => out.push_str("\\n"),
            '\r' => out.push_str("\\r"),
            '\t' => out.push_str("\\t"),
            '\0' => out.push_str("\\0"),
            other => out.push(other),
        }
    }
    out
}

pub(super) fn attach_swift_variant_styles(
    base_patch: Option<String>,
    nested_variants: &BTreeMap<String, String>,
) -> String {
    let mut patch_expr = base_patch.unwrap_or_else(|| "PaperclipStylePatch()".to_string());
    if !nested_variants.is_empty() {
        let entries: Vec<String> = nested_variants
            .iter()
            .map(|(k, v)| format!("\"{}\": {v}", escape_swift_str(k)))
            .collect();
        let v_arg = format!("variantStyles: [{}]", entries.join(", "));
        if patch_expr == "PaperclipStylePatch()" {
            patch_expr = format!("PaperclipStylePatch({v_arg})");
        } else if let Some(inner) = patch_expr
            .strip_prefix("PaperclipStylePatch(")
            .and_then(|s| s.strip_suffix(')'))
        {
            patch_expr = format!("PaperclipStylePatch({inner}, {v_arg})");
        }
    }
    patch_expr
}

pub(super) const SWIFT_OVERRIDES_SHIM: &str = r#"// Paperclip Universal Override Adapter (SwiftUI)
public struct PaperclipStylePatch: Sendable {
    public var color: Color?
    public var background: Color?
    public var opacity: Double?
    public var fontSize: CGFloat?
    public var fontWeight: Font.Weight?
    public var cornerRadius: CGFloat?
    public var padding: EdgeInsets?
    public var width: CGFloat?
    public var height: CGFloat?
    public var borderColor: Color?
    public var borderWidth: CGFloat?
    public var hidden: Bool?
    public var variantStyles: [String: PaperclipStylePatch]

    public init(
        color: Color? = nil,
        background: Color? = nil,
        opacity: Double? = nil,
        fontSize: CGFloat? = nil,
        fontWeight: Font.Weight? = nil,
        cornerRadius: CGFloat? = nil,
        padding: EdgeInsets? = nil,
        width: CGFloat? = nil,
        height: CGFloat? = nil,
        borderColor: Color? = nil,
        borderWidth: CGFloat? = nil,
        hidden: Bool? = nil,
        variantStyles: [String: PaperclipStylePatch] = [:]
    ) {
        self.color = color
        self.background = background
        self.opacity = opacity
        self.fontSize = fontSize
        self.fontWeight = fontWeight
        self.cornerRadius = cornerRadius
        self.padding = padding
        self.width = width
        self.height = height
        self.borderColor = borderColor
        self.borderWidth = borderWidth
        self.hidden = hidden
        self.variantStyles = variantStyles
    }

    public func merged(with other: PaperclipStylePatch) -> PaperclipStylePatch {
        let mergedVariants: [String: PaperclipStylePatch]
        if other.variantStyles.isEmpty {
            mergedVariants = variantStyles
        } else if variantStyles.isEmpty {
            mergedVariants = other.variantStyles
        } else {
            var m = variantStyles
            for (k, v) in other.variantStyles {
                m[k] = m[k]?.merged(with: v) ?? v
            }
            mergedVariants = m
        }
        return PaperclipStylePatch(
            color: other.color ?? color,
            background: other.background ?? background,
            opacity: other.opacity ?? opacity,
            fontSize: other.fontSize ?? fontSize,
            fontWeight: other.fontWeight ?? fontWeight,
            cornerRadius: other.cornerRadius ?? cornerRadius,
            padding: other.padding ?? padding,
            width: other.width ?? width,
            height: other.height ?? height,
            borderColor: other.borderColor ?? borderColor,
            borderWidth: other.borderWidth ?? borderWidth,
            hidden: other.hidden ?? hidden,
            variantStyles: mergedVariants
        )
    }

    fileprivate static func _applyVariantStyles(
        _ variantStyles: [String: PaperclipStylePatch],
        onto base: PaperclipStylePatch,
        activeVariants: Set<String>
    ) -> PaperclipStylePatch {
        if variantStyles.isEmpty || activeVariants.isEmpty {
            return base
        }
        // Filter matching combos before sorting so 0- or 1-match hot paths do zero sorting.
        var matched: [(combo: String, rank: Int, patch: PaperclipStylePatch)] = []
        for (combo, vPatch) in variantStyles {
            var rank = 0
            var allMatch = true
            for part in combo.split(separator: "+") {
                rank += 1
                if !activeVariants.contains(String(part)) {
                    allMatch = false
                    break
                }
            }
            if rank > 0 && allMatch {
                matched.append((combo, rank, vPatch))
            }
        }
        if matched.isEmpty {
            return base
        }
        if matched.count > 1 {
            matched.sort { lhs, rhs in
                lhs.rank != rhs.rank ? lhs.rank < rhs.rank : lhs.combo < rhs.combo
            }
        }
        var patch = base
        for item in matched {
            let resolved = item.patch.variantStyles.isEmpty
                ? item.patch
                : item.patch.resolved(activeVariants: activeVariants)
            patch = patch.merged(with: resolved)
        }
        return patch
    }

    public func resolved(activeVariants: Set<String>) -> PaperclipStylePatch {
        if variantStyles.isEmpty {
            return self
        }
        let base = PaperclipStylePatch(
            color: color,
            background: background,
            opacity: opacity,
            fontSize: fontSize,
            fontWeight: fontWeight,
            cornerRadius: cornerRadius,
            padding: padding,
            width: width,
            height: height,
            borderColor: borderColor,
            borderWidth: borderWidth,
            hidden: hidden
        )
        return Self._applyVariantStyles(variantStyles, onto: base, activeVariants: activeVariants)
    }

    public static func resolve(
        _ override: PaperclipPartOverride?,
        activeVariants: Set<String>
    ) -> PaperclipStylePatch {
        override?.resolvedStyle(activeVariants: activeVariants) ?? PaperclipStylePatch()
    }

    public func resolvedPadding(_ base: CGFloat) -> EdgeInsets {
        padding ?? EdgeInsets(top: base, leading: base, bottom: base, trailing: base)
    }

    public func resolvedPadding(_ base: EdgeInsets) -> EdgeInsets {
        padding ?? base
    }
}

public struct PaperclipPartOverride: Sendable {
    public var text: String?
    public var style: PaperclipStylePatch
    public var variantStyles: [String: PaperclipStylePatch]
    public var attrs: [String: String]

    public init(
        text: String? = nil,
        style: PaperclipStylePatch = .init(),
        variantStyles: [String: PaperclipStylePatch] = [:],
        attrs: [String: String] = [:]
    ) {
        self.text = text
        self.style = style
        self.variantStyles = variantStyles
        self.attrs = attrs
    }

    public static func merge(
        _ base: PaperclipPartOverride?,
        with other: PaperclipPartOverride?
    ) -> PaperclipPartOverride? {
        guard let base else { return other }
        guard let other else { return base }
        var mergedVariants = base.variantStyles
        for (k, v) in other.variantStyles {
            mergedVariants[k] = mergedVariants[k]?.merged(with: v) ?? v
        }
        var mergedAttrs = base.attrs
        for (k, v) in other.attrs {
            mergedAttrs[k] = v
        }
        return PaperclipPartOverride(
            text: other.text ?? base.text,
            style: base.style.merged(with: other.style),
            variantStyles: mergedVariants,
            attrs: mergedAttrs
        )
    }

    public func resolvedStyle(activeVariants: Set<String>) -> PaperclipStylePatch {
        let base = style.resolved(activeVariants: activeVariants)
        if variantStyles.isEmpty {
            return base
        }
        return PaperclipStylePatch._applyVariantStyles(
            variantStyles,
            onto: base,
            activeVariants: activeVariants
        )
    }
}

public struct PaperclipOverrideMask: OptionSet, Sendable {
    public let rawValue: UInt16
    public init(rawValue: UInt16) { self.rawValue = rawValue }
    public static let padding = PaperclipOverrideMask(rawValue: 1 << 0)
    public static let width = PaperclipOverrideMask(rawValue: 1 << 1)
    public static let height = PaperclipOverrideMask(rawValue: 1 << 2)
    public static let fontSize = PaperclipOverrideMask(rawValue: 1 << 3)
    public static let color = PaperclipOverrideMask(rawValue: 1 << 4)
    public static let background = PaperclipOverrideMask(rawValue: 1 << 5)
    public static let cornerRadius = PaperclipOverrideMask(rawValue: 1 << 6)
    public static let border = PaperclipOverrideMask(rawValue: 1 << 7)
    public static let opacity = PaperclipOverrideMask(rawValue: 1 << 8)
    public static let fontWeight = PaperclipOverrideMask(rawValue: 1 << 9)
}

/// Zero-`@Environment` fast-path modifier used for pre-resolved overrides and static styles.
private struct PaperclipStylePatchModifier: ViewModifier {
    let patch: PaperclipStylePatch
    let attrs: [String: String]
    let skip: PaperclipOverrideMask

    @ViewBuilder
    func body(content: Content) -> some View {
        if patch.hidden == true {
            EmptyView()
        } else {
            content
                .modifier(PaperclipOptPadding(insets: skip.contains(.padding) ? nil : patch.padding))
                .modifier(PaperclipOptFrame(
                    width: skip.contains(.width) ? nil : patch.width,
                    height: skip.contains(.height) ? nil : patch.height
                ))
                .modifier(PaperclipOptFont(
                    size: skip.contains(.fontSize) ? nil : patch.fontSize,
                    weight: skip.contains(.fontWeight) ? nil : patch.fontWeight
                ))
                .modifier(PaperclipOptColor(color: skip.contains(.color) ? nil : patch.color))
                .modifier(PaperclipOptBackground(
                    color: skip.contains(.background) ? nil : patch.background,
                    radius: skip.contains(.cornerRadius) ? nil : patch.cornerRadius
                ))
                .modifier(PaperclipOptBorder(
                    color: skip.contains(.border) ? nil : patch.borderColor,
                    width: skip.contains(.border) ? nil : patch.borderWidth,
                    radius: patch.cornerRadius
                ))
                .modifier(PaperclipOptOpacity(opacity: skip.contains(.opacity) ? nil : patch.opacity))
                .modifier(PaperclipOptAttrs(attrs: attrs))
        }
    }
}

/// Environment-reactive modifier only attached when `patch.variantStyles` is non-empty,
/// avoiding unnecessary SwiftUI attribute-graph subscriptions on static styles.
private struct PaperclipVariantStylePatchModifier: ViewModifier {
    let patch: PaperclipStylePatch
    let attrs: [String: String]
    let skip: PaperclipOverrideMask
    let activeVariants: Set<String>

    @Environment(\.colorScheme) private var _pcColorScheme
    @Environment(\.colorSchemeContrast) private var _pcContrast
    @Environment(\.accessibilityReduceMotion) private var _pcReduceMotion
    @Environment(\.layoutDirection) private var _pcLayoutDir

    func body(content: Content) -> some View {
        var variants = activeVariants
        if !variants.contains("dark") && !variants.contains("light") {
            variants.insert(_pcColorScheme == .dark ? "dark" : "light")
        }
        if _pcContrast == .increased { variants.insert("highContrast") }
        if _pcReduceMotion { variants.insert("reducedMotion") }
        if _pcLayoutDir == .rightToLeft { variants.insert("rtl") }
        return content.modifier(
            PaperclipStylePatchModifier(
                patch: patch.resolved(activeVariants: variants),
                attrs: attrs,
                skip: skip
            )
        )
    }
}

private struct PaperclipOptPadding: ViewModifier {
    let insets: EdgeInsets?
    @ViewBuilder func body(content: Content) -> some View {
        if let insets { content.padding(insets) } else { content }
    }
}

private struct PaperclipOptFrame: ViewModifier {
    let width: CGFloat?
    let height: CGFloat?
    @ViewBuilder func body(content: Content) -> some View {
        if width != nil || height != nil { content.frame(width: width, height: height) } else { content }
    }
}

private struct PaperclipOptFont: ViewModifier {
    let size: CGFloat?
    let weight: Font.Weight?
    @ViewBuilder func body(content: Content) -> some View {
        if let size, let weight {
            content.font(.system(size: size, weight: weight))
        } else if let size {
            content.font(.system(size: size))
        } else if let weight {
            content.fontWeight(weight)
        } else {
            content
        }
    }
}

private struct PaperclipOptColor: ViewModifier {
    let color: Color?
    @ViewBuilder func body(content: Content) -> some View {
        if let color { content.foregroundStyle(color) } else { content }
    }
}

private struct PaperclipOptBackground: ViewModifier {
    let color: Color?
    let radius: CGFloat?
    @ViewBuilder func body(content: Content) -> some View {
        if let color, let radius {
            content.background(color).clipShape(RoundedRectangle(cornerRadius: radius))
        } else if let color {
            content.background(color)
        } else if let radius {
            content.clipShape(RoundedRectangle(cornerRadius: radius))
        } else {
            content
        }
    }
}

private struct PaperclipOptBorder: ViewModifier {
    let color: Color?
    let width: CGFloat?
    let radius: CGFloat?
    @ViewBuilder func body(content: Content) -> some View {
        if let color {
            content.overlay(RoundedRectangle(cornerRadius: radius ?? 0).stroke(color, lineWidth: width ?? 1))
        } else {
            content
        }
    }
}

private struct PaperclipOptOpacity: ViewModifier {
    let opacity: Double?
    @ViewBuilder func body(content: Content) -> some View {
        if let opacity { content.opacity(opacity) } else { content }
    }
}

private struct PaperclipOptAttrs: ViewModifier {
    let attrs: [String: String]
    @ViewBuilder func body(content: Content) -> some View {
        if let label = attrs["aria-label"] ?? attrs["accessibilityLabel"] {
            content.accessibilityLabel(Text(label))
        } else {
            content
        }
    }
}

public extension View {
    @ViewBuilder
    func paperclipOverride(
        _ override: PaperclipPartOverride?,
        activeVariants: Set<String>,
        skip: PaperclipOverrideMask = []
    ) -> some View {
        if let override {
            modifier(
                PaperclipStylePatchModifier(
                    patch: override.resolvedStyle(activeVariants: activeVariants),
                    attrs: override.attrs,
                    skip: skip
                )
            )
        } else {
            self
        }
    }

    @ViewBuilder
    func paperclipStyle(_ styles: PaperclipStylePatch?...) -> some View {
        paperclipStyle(styles, variants: [])
    }

    @ViewBuilder
    func paperclipStyle(
        _ styles: [PaperclipStylePatch?],
        variants activeVariants: Set<String> = []
    ) -> some View {
        let merged: PaperclipStylePatch? = styles.reduce(nil) { acc, next in
            guard let next else { return acc }
            return acc?.merged(with: next) ?? next
        }
        if let merged {
            if merged.variantStyles.isEmpty {
                modifier(PaperclipStylePatchModifier(patch: merged, attrs: [:], skip: []))
            } else {
                modifier(
                    PaperclipVariantStylePatchModifier(
                        patch: merged,
                        attrs: [:],
                        skip: [],
                        activeVariants: activeVariants
                    )
                )
            }
        } else {
            self
        }
    }
}
"#;

pub(super) const SWIFT_PROVENANCE_SHIM: &str = r#"// Paperclip Universal Dev Provenance Adapter (SwiftUI / Swift 6)
#if DEBUG
public struct PaperclipNodeBoundsEntry: Sendable, Equatable {
    public let id: String
    public let isInstance: Bool
    public let bounds: CGRect

    public init(id: String, isInstance: Bool, bounds: CGRect) {
        self.id = id
        self.isInstance = isInstance
        self.bounds = bounds
    }
}

public struct PaperclipNodeBoundsKey: PreferenceKey {
    public static let defaultValue: [PaperclipNodeBoundsEntry] = []
    public static func reduce(
        value: inout [PaperclipNodeBoundsEntry],
        nextValue: () -> [PaperclipNodeBoundsEntry]
    ) {
        value.append(contentsOf: nextValue())
    }
}

public extension View {
    func pcNode(_ id: String) -> some View {
        background(
            GeometryReader { geo in
                Color.clear.preference(
                    key: PaperclipNodeBoundsKey.self,
                    value: [PaperclipNodeBoundsEntry(id: id, isInstance: false, bounds: geo.frame(in: .global))]
                )
            }
        )
    }

    func pcInst(_ id: String) -> some View {
        background(
            GeometryReader { geo in
                Color.clear.preference(
                    key: PaperclipNodeBoundsKey.self,
                    value: [PaperclipNodeBoundsEntry(id: id, isInstance: true, bounds: geo.frame(in: .global))]
                )
            }
        )
    }
}
#endif
"#;

// ── SwiftUI Universal Motion Lowering (`transition` + `blend time` + `blend <prop>`) ──

