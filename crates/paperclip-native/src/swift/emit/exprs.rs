use super::super::*;
use super::*;

impl<'a> SwiftCtx<'a> {
    pub(in crate::swift) fn swift_trigger_expr(
        &self,
        file: &str,
        comp: &ComponentDecl,
        triggers: &[Vec<TriggerAtom>],
    ) -> String {
        let or_parts: Vec<String> = triggers
            .iter()
            .filter_map(|group| {
                let and_parts: Vec<String> = group
                    .iter()
                    .filter_map(|atom| {
                        if let Some(uq) = paperclip::parse_universal_query_atom(atom) {
                            return Some(universal_query_to_swift_expr(&uq));
                        }
                        match atom {
                        TriggerAtom::Reference(r) => {
                            if let Some(resolved) =
                                resolve_trigger_ref_path(self.graph, file, comp, r)
                            {
                                let mut path_s = String::new();
                                for (idx, seg) in r.segments.iter().enumerate() {
                                    if idx > 0 {
                                        let prev_opt = resolved
                                            .segment_optional
                                            .get(idx - 1)
                                            .copied()
                                            .unwrap_or(false);
                                        path_s.push_str(if prev_opt { "?." } else { "." });
                                    }
                                    path_s.push_str(&escape_swift_ident(seg));
                                }
                                return Some(match resolved.kind {
                                    TriggerRefKind::Bool => path_s,
                                    TriggerRefKind::OptionalBool => format!("{path_s} == true"),
                                    TriggerRefKind::OptionalPresence => format!("{path_s} != nil"),
                                    TriggerRefKind::NonEmptyString
                                    | TriggerRefKind::NonEmptyArray
                                    | TriggerRefKind::SlotPresence { optional: false } => {
                                        format!("!{path_s}.isEmpty")
                                    }
                                    TriggerRefKind::OptionalNonEmptyString
                                    | TriggerRefKind::SlotPresence { optional: true } => {
                                        format!("!({path_s} ?? \"\").isEmpty")
                                    }
                                    TriggerRefKind::OptionalNonEmptyArray => {
                                        format!("!({path_s} ?? []).isEmpty")
                                    }
                                    TriggerRefKind::NonZeroNumber(_) => format!("{path_s} != 0"),
                                    TriggerRefKind::OptionalNonZeroNumber(_) => {
                                        format!("({path_s} ?? 0) != 0")
                                    }
                                    TriggerRefKind::AlwaysPresent => "true".to_string(),
                                });
                            }
                            if r.segments.len() == 1 {
                                if let Some(env_expr) = match r.segments[0].as_str() {
                                    "highContrast" => Some("(_pcContrast == .increased)"),
                                    "reducedTransparency" => Some("_pcReduceTransparency"),
                                    "reducedMotion" | "reduced_motion" => Some("_pcReduceMotion"),
                                    "rtl" => Some("(_pcLayoutDir == .rightToLeft)"),
                                    "dark" => Some("(_pcColorScheme == .dark)"),
                                    "light" => Some("(_pcColorScheme == .light)"),
                                    "compact" => Some("(_pcViewport.width < 640)"),
                                    "expanded" => Some("(_pcViewport.width >= 1024)"),
                                    _ => None,
                                } {
                                    return Some(env_expr.to_string());
                                }
                            }
                            let path_s = r
                                .segments
                                .iter()
                                .map(|s| escape_swift_ident(s))
                                .collect::<Vec<_>>()
                                .join(".");
                            Some(path_s)
                        }
                        TriggerAtom::Compare { left, op, right } => {
                            let lhs = left
                                .segments
                                .iter()
                                .map(|s| escape_swift_ident(s))
                                .collect::<Vec<_>>()
                                .join(".");
                            let op_s = op.as_str();
                            // Check if `left` resolves to a nested enum field (e.g. `badge.tone == "accent"` -> `badge.tone == .accent`)
                            let rhs = if self.prop_path_is_enum(file, comp, &left.segments) {
                                if let Expr::Str(s) | Expr::Keyword(s) = right {
                                    format!(".{}", swift_case_ident(s))
                                } else {
                                    self.swift_expr_for_type(file, right, None)
                                }
                            } else {
                                self.swift_expr_for_type(file, right, None)
                            };
                            Some(format!("{lhs} {op_s} {rhs}"))
                        }
                        _ => None,
                        }
                    })
                    .collect();
                if and_parts.is_empty() {
                    None
                } else {
                    Some(and_parts.join(" && "))
                }
            })
            .collect();
        if or_parts.is_empty() {
            "false".to_string()
        } else {
            or_parts.join(" || ")
        }
    }

    pub(in crate::swift) fn prop_path_is_enum(&self, file: &str, comp: &ComponentDecl, segments: &[String]) -> bool {
        if segments.len() < 2 {
            return false;
        }
        let Some((_, prop)) = comp
            .all_props()
            .into_iter()
            .find(|(_, p)| p.name == segments[0])
        else {
            return false;
        };
        let Some(ref te) = prop.type_expr else {
            return false;
        };
        let Some((owner, resolved)) = self.graph.resolve_type_expr(file, te) else {
            return false;
        };
        if let TypeExpr::Record { fields } = resolved {
            if let Some(f) = fields.iter().find(|f| f.name == segments[1]) {
                if literal_union_strings(&f.ty).is_some() {
                    return true;
                }
                if let Some((_, TypeExpr::Union { variants })) =
                    self.graph.resolve_type_expr(&owner, &f.ty)
                {
                    return is_literal_union(&variants);
                }
            }
        }
        false
    }

    pub(in crate::swift) fn swift_type_for_expr(&self, ty: &TypeExpr) -> String {
        match ty {
            TypeExpr::Primitive { primitive } => swift_primitive_type(*primitive).to_string(),
            TypeExpr::Named { path } => {
                sanitize_swift_type_name(path.segments.last().map(String::as_str).unwrap_or("Any"))
            }
            TypeExpr::Optional { inner } => {
                let inner_s = self.swift_type_for_expr(inner);
                if inner_s.ends_with('?') {
                    inner_s
                } else {
                    format!("{inner_s}?")
                }
            }
            TypeExpr::Array { element } => format!("[{}]", self.swift_type_for_expr(element)),
            TypeExpr::Tuple { elements } => format!(
                "({})",
                elements
                    .iter()
                    .map(|e| self.swift_type_for_expr(e))
                    .collect::<Vec<_>>()
                    .join(", ")
            ),
            TypeExpr::Literal { value } => match value {
                TypeLiteral::Str(_) => "String".to_string(),
                TypeLiteral::Int(_) => "Int".to_string(),
                TypeLiteral::Number(_) => "Double".to_string(),
                TypeLiteral::Bool(_) => "Bool".to_string(),
            },
            TypeExpr::Union { variants } => {
                if is_literal_union(variants) {
                    "String".to_string()
                } else {
                    "Any".to_string()
                }
            }
            TypeExpr::Record { .. } => "Any".to_string(),
        }
    }

    pub(in crate::swift) fn swift_prop_or_expr(
        &self,
        file: &str,
        comp: &ComponentDecl,
        expr: &Expr,
        ty: Option<&TypeExpr>,
    ) -> String {
        match expr {
            Expr::Keyword(name) if comp.all_props().iter().any(|(_, p)| p.name == *name) => {
                escape_swift_ident(name)
            }
            Expr::Reference(r)
                if r.segments.len() == 1
                    && comp.all_props().iter().any(|(_, p)| p.name == r.segments[0]) =>
            {
                escape_swift_ident(&r.segments[0])
            }
            other => self.swift_expr_for_type(file, other, ty),
        }
    }

    /// Extract a token reference from `Expr::Var`, `Expr::Reference`, or same-file `Expr::Keyword`.
    pub(in crate::swift) fn resolve_token_ref_in_expr<'b>(
        &'b self,
        file: &str,
        expr: &Expr,
    ) -> Option<(String, RefPath, &'b TokenDecl)> {
        let path = match expr {
            Expr::Var(p) | Expr::Reference(p) => p.clone(),
            Expr::Keyword(k) => RefPath::single(k.as_str()),
            _ => return None,
        };
        let (tok_file, tok) = self.graph.resolve_token(file, &path)?;
        Some((tok_file, path, tok))
    }

    fn token_lookup_keys(
        file: &str,
        tok_file: &str,
        path: &RefPath,
        tok: &TokenDecl,
    ) -> Vec<String> {
        let full_key = path.segments.join(".");
        let imported_key = (path.segments.len() >= 2).then(|| path.segments[1..].join("."));
        let last_key = path
            .segments
            .last()
            .cloned()
            .unwrap_or_else(|| tok.name.clone());
        let mut keys = Vec::with_capacity(4);
        if tok_file != file {
            if let Some(ik) = imported_key {
                keys.push(ik);
            }
            keys.push(full_key);
        } else {
            keys.push(full_key);
            if let Some(ik) = imported_key {
                keys.push(ik);
            }
        }
        keys.push(last_key);
        keys.push(tok.name.clone());
        keys
    }

    /// Look up the Swift field identifier inside `env_themes[tok_file]` for a resolved token path,
    /// handling imported (`t.ink`, `t.ns.ink`), same-file bare (`ink`), and same-file namespaced
    /// (`ns.ink`, `a.b.ink`) references uniformly.
    pub(in crate::swift) fn lookup_env_theme_field(
        &self,
        file: &str,
        tok_file: &str,
        path: &RefPath,
        tok: &TokenDecl,
    ) -> Option<(&SwiftEnvThemeInfo, String)> {
        let env_info = self.env_themes.get(tok_file)?;
        let field = Self::token_lookup_keys(file, tok_file, path, tok)
            .into_iter()
            .find_map(|k| env_info.fields.get(&k))?;
        Some((env_info, field.clone()))
    }

    /// Resolve a token expression (`t.ink`, `var(t.ink)`, or same-file `ink`) to its Swift
    /// expression: reactive `@Environment` `_pcEnv<Stem>.<field>` inside `View.body` / theme style
    /// helpers when the token's file defines `token variant`s, or static `<File>Tokens.<field>`.
    ///
    /// Returns `(swift_expr, field_swift_type, is_reactive_env, is_variant_overridden)`.
    pub(in crate::swift) fn resolve_swift_token_expr(
        &self,
        file: &str,
        expr: &Expr,
    ) -> Option<(String, Option<&'static str>, bool, bool)> {
        let (tok_file, path, tok) = self.resolve_token_ref_in_expr(file, expr)?;
        if self.in_view_body.get() || self.in_theme_style_func.get() {
            if let Some((env_info, field)) =
                self.lookup_env_theme_field(file, &tok_file, &path, tok)
            {
                let field_ty = env_info.field_types.get(&field).copied();
                let is_overridden = env_info.overridden_fields.contains(&field);
                return Some((
                    format!("{}.{field}", env_info.var_name),
                    field_ty,
                    true,
                    is_overridden,
                ));
            }
        }
        let (swift_ref, field_ty) = Self::token_lookup_keys(file, &tok_file, &path, tok)
            .into_iter()
            .find_map(|k| self.token_refs.get(&(tok_file.clone(), k)))?;
        Some((swift_ref.clone(), *field_ty, false, false))
    }

    pub(in crate::swift) fn swift_expr_for_type(
        &self,
        file: &str,
        expr: &Expr,
        ty: Option<&TypeExpr>,
    ) -> String {
        // Preserve symbolic token references (`var(theme.space04)`, `t.ink`, and same-file `ink`
        // -> `ThemeTokens.space04` or reactive `@Environment` `_pcEnvTheme.space04`).
        // Do not shadow explicit enum literal union cases when a keyword matches a union variant.
        let keyword_matches_literal_union = match (expr, ty) {
            (Expr::Keyword(k), Some(te)) => {
                literal_union_strings(te)
                    .is_some_and(|opts| opts.iter().any(|o| o == k))
                    || self
                        .graph
                        .resolve_type_expr(file, te)
                        .and_then(|(_, resolved)| literal_union_strings(&resolved))
                        .is_some_and(|opts| opts.iter().any(|o| o == k))
            }
            _ => false,
        };
        if !keyword_matches_literal_union {
            if let Some((sym, field_ty, _, _)) = self.resolve_swift_token_expr(file, expr) {
                let effective_ty = match ty {
                    Some(TypeExpr::Optional { inner }) => Some(inner.as_ref()),
                    other => other,
                };
                match effective_ty {
                    Some(TypeExpr::Primitive {
                        primitive: PrimitiveType::Insets,
                    }) => {
                        let cg = if matches!(field_ty, Some("Double" | "Int")) {
                            format!("CGFloat({sym})")
                        } else {
                            sym
                        };
                        return format!(
                            "EdgeInsets(top: {cg}, leading: {cg}, bottom: {cg}, trailing: {cg})"
                        );
                    }
                    Some(TypeExpr::Primitive {
                        primitive: PrimitiveType::Length,
                    }) if matches!(field_ty, Some("Double" | "Int")) => {
                        return format!("CGFloat({sym})");
                    }
                    Some(TypeExpr::Primitive {
                        primitive: PrimitiveType::Number | PrimitiveType::Percent,
                    }) if matches!(field_ty, Some("CGFloat" | "Int")) => {
                        return format!("Double({sym})");
                    }
                    _ => return sym,
                }
            }
        }

        // Layer 1 semantic functions (`continuous(r)`, `concentric(outer, inset)`, `icon(sf: ..., material: ...)`)
        if let Expr::FunctionCall { name, args } = expr {
            if name == "prefer" && !args.is_empty() {
                // `prefer(100dvh, fallback: 640px)` — pick explicit `fallback:` if preferred uses a
                // web-only viewport unit, otherwise emit the preferred expression natively.
                let fallback_arg = args.iter().find(|a| a.name.as_deref() == Some("fallback"));
                let primary_arg = args
                    .iter()
                    .find(|a| a.name.as_deref() != Some("fallback"))
                    .or(fallback_arg);
                let chosen = match (primary_arg, fallback_arg) {
                    (Some(p), Some(fb)) if is_web_only_viewport_unit(&p.value) => fb,
                    (Some(p), _) => p,
                    (None, Some(fb)) => fb,
                    (None, None) => unreachable!(),
                };
                return self.swift_expr_for_type(file, &chosen.value, ty);
            }
            if name == "continuous" {
                if let Some(first) = args.first() {
                    return self.swift_expr_for_type(
                        file,
                        &first.value,
                        Some(&TypeExpr::Primitive {
                            primitive: PrimitiveType::Length,
                        }),
                    );
                }
                return "CGFloat(12)".to_string();
            }
            if name == "concentric" && args.len() >= 2 {
                let outer = self.swift_expr_for_type(
                    file,
                    &args[0].value,
                    Some(&TypeExpr::Primitive {
                        primitive: PrimitiveType::Length,
                    }),
                );
                let inset = self.swift_expr_for_type(
                    file,
                    &args[1].value,
                    Some(&TypeExpr::Primitive {
                        primitive: PrimitiveType::Length,
                    }),
                );
                return format!("max(CGFloat(4), ({outer}) - ({inset}))");
            }
            if name.eq_ignore_ascii_case("select") {
                let chain = self.effective_target_chain();
                let picked = paperclip::resolve_select_expr(expr, &chain);
                return self.swift_expr_for_type(file, &picked, ty);
            }
            if name == "icon" {
                let sf = args
                    .iter()
                    .find(|a| matches!(a.name.as_deref(), Some("sf" | "ios" | "symbol")))
                    .or_else(|| args.first())
                    .and_then(|a| a.value.as_str_like())
                    .unwrap_or("sparkles");
                return format!("\"{}\"", escape_swift_str(sf));
            }
            if name.eq_ignore_ascii_case("oklch") {
                return swift_color_literal(expr);
            }
        }

        // Unwrap Optional<T>
        if let Some(TypeExpr::Optional { inner }) = ty {
            return self.swift_expr_for_type(file, expr, Some(inner));
        }

        // Resolve Named type for Discriminated Union / Record / Enum literals
        if let Some(TypeExpr::Named { path }) = ty {
            if let Some((owner_file, td)) = self.graph.resolve_type(file, path) {
                let type_name = sanitize_swift_type_name(&td.name);
                match &td.ty {
                    TypeExpr::Union { variants } => {
                        if let Some(du) =
                            extract_discriminated_union(self.graph, &owner_file, variants)
                        {
                            if let Expr::Map(entries) = expr {
                                let entry_map: BTreeMap<&str, &Expr> =
                                    entries.iter().map(|(k, v)| (k.as_str(), v)).collect();
                                if let Some(tag_val) = entry_map
                                    .get(du.discriminator.as_str())
                                    .and_then(|e| e.as_str_like())
                                {
                                    if let Some((idx, (_, arm_file, arm_fields))) = du
                                        .branches
                                        .iter()
                                        .enumerate()
                                        .find(|(_, (t, _, _))| t == tag_val)
                                    {
                                        let payload_name = match variants.get(idx) {
                                            Some(TypeExpr::Named { path: p }) => {
                                                sanitize_swift_type_name(
                                                    p.segments.last().map(String::as_str).unwrap_or(tag_val),
                                                )
                                            }
                                            _ => format!("{type_name}{}", pascal_case(tag_val)),
                                        };
                                        let init_args = self.swift_record_init_args(
                                            file,
                                            arm_file,
                                            arm_fields,
                                            &entry_map,
                                            Some(&du.discriminator),
                                        );
                                        return format!(
                                            ".{}({payload_name}({init_args}))",
                                            swift_case_ident(tag_val)
                                        );
                                    }
                                }
                            }
                        } else if is_literal_union(variants) {
                            if let Some(s) = expr.as_str_like() {
                                return format!(".{}", swift_case_ident(s));
                            }
                        }
                    }
                    TypeExpr::Record { fields } => {
                        if let Expr::Map(entries) = expr {
                            let entry_map: BTreeMap<&str, &Expr> =
                                entries.iter().map(|(k, v)| (k.as_str(), v)).collect();
                            let disc_skip = self
                                .union_arms
                                .get(&(owner_file.clone(), td.name.clone()))
                                .map(|arm| arm.discriminator.as_str());
                            let init_args = self.swift_record_init_args(
                                file,
                                &owner_file,
                                fields,
                                &entry_map,
                                disc_skip,
                            );
                            return format!("{type_name}({init_args})");
                        }
                    }
                    _ => {}
                }
            }
        }

        // Inline string literal union enum case (e.g. `style: "solid" | "dashed"` -> `.solid`)
        if let Some(te) = ty {
            if literal_union_strings(te).is_some() {
                if let Some(s) = expr.as_str_like() {
                    return format!(".{}", swift_case_ident(s));
                }
            }
        }

        // Semantic primitives
        if let Some(TypeExpr::Primitive { primitive }) = ty {
            match primitive {
                PrimitiveType::Angle => {
                    let deg = match expr {
                        Expr::Measurement { value, unit } if unit == "rad" => {
                            return format!(".radians({})", format_num(*value));
                        }
                        Expr::Measurement { value, .. } | Expr::Number(value) => *value,
                        _ => 0.0,
                    };
                    return format!(".degrees({})", format_num(deg));
                }
                PrimitiveType::Insets => {
                    return self.swift_insets_expr(file, expr);
                }
                PrimitiveType::Vec2 => {
                    if let Expr::List(items) = expr {
                        let x = items.first().and_then(Expr::as_f64).unwrap_or(0.0);
                        let y = items.get(1).and_then(Expr::as_f64).unwrap_or(0.0);
                        return format!("CGPoint(x: {}, y: {})", format_num(x), format_num(y));
                    }
                    return "CGPoint.zero".to_string();
                }
                PrimitiveType::Vec3 => {
                    if let Expr::List(items) = expr {
                        let x = items.first().and_then(Expr::as_f64).unwrap_or(0.0);
                        let y = items.get(1).and_then(Expr::as_f64).unwrap_or(0.0);
                        let z = items.get(2).and_then(Expr::as_f64).unwrap_or(0.0);
                        return format!(
                            "SIMD3<Double>({}, {}, {})",
                            format_num(x),
                            format_num(y),
                            format_num(z)
                        );
                    }
                    return "SIMD3<Double>(0, 0, 0)".to_string();
                }
                PrimitiveType::Color => {
                    return swift_color_literal(&self.graph.resolve_expr(file, expr));
                }
                PrimitiveType::Length => {
                    if expr.as_str_like() == Some("hairline") {
                        return if self.in_view_body.get() {
                            "(1.0 / _pcDisplayScale)".to_string()
                        } else {
                            "CGFloat(0.5)".to_string()
                        };
                    }
                    if let Some(n) = expr.as_f64() {
                        return format!("CGFloat({})", format_num(n));
                    }
                    let resolved = self.graph.resolve_expr(file, expr);
                    if let Some(n) = resolved.as_f64() {
                        return format!("CGFloat({})", format_num(n));
                    }
                    // Never emit a Swift String literal where a CGFloat length is required
                    // (e.g. CSS `calc(...)` or percentage expressions in HTML-authored .pc files).
                    if let Some(raw) = resolved.as_str_like() {
                        let digits: String = raw
                            .trim_start_matches(|c: char| !c.is_ascii_digit() && c != '-' && c != '.')
                            .chars()
                            .take_while(|c| c.is_ascii_digit() || *c == '.' || *c == '-')
                            .collect();
                        if let Ok(n) = digits.parse::<f64>() {
                            return format!("CGFloat({})", format_num(n));
                        }
                    }
                    return "CGFloat(0)".to_string();
                }
                PrimitiveType::Int | PrimitiveType::Seed => {
                    if let Some(n) = expr.as_f64() {
                        return format!("{}", n as i64);
                    }
                }
                PrimitiveType::Number | PrimitiveType::Percent => {
                    if let Some(n) = expr.as_f64() {
                        return format_num(n);
                    }
                }
                PrimitiveType::Bool => {
                    if let Expr::Bool(b) = expr {
                        return b.to_string();
                    }
                }
                PrimitiveType::String | PrimitiveType::Asset | PrimitiveType::Slot => {
                    if let Some(s) = expr.as_str_like() {
                        return format!("\"{}\"", escape_swift_str(s));
                    }
                }
            }
        }

        // Generic fallback
        match expr {
            Expr::Bool(b) => b.to_string(),
            Expr::Number(n) => format_num(*n),
            Expr::Measurement { value, unit } if unit == "deg" => {
                format!(".degrees({})", format_num(*value))
            }
            Expr::Measurement { value, .. } => format_num(*value),
            Expr::HexColor(_) => swift_color_literal(expr),
            Expr::Str(s) | Expr::Keyword(s) => format!("\"{}\"", escape_swift_str(s)),
            Expr::FunctionCall { name, .. }
                if name.eq_ignore_ascii_case("rgba")
                    || name.eq_ignore_ascii_case("rgb")
                    || name.eq_ignore_ascii_case("hsla")
                    || name.eq_ignore_ascii_case("hsl") =>
            {
                swift_color_literal(expr)
            }
            other => format!("\"{}\"", escape_swift_str(&format_expr(other))),
        }
    }

    pub(in crate::swift) fn swift_record_init_args(
        &self,
        expr_file: &str,
        _type_file: &str,
        fields: &[TypeField],
        entry_map: &BTreeMap<&str, &Expr>,
        skip_disc: Option<&str>,
    ) -> String {
        let mut parts = Vec::new();
        for f in fields {
            if skip_disc == Some(f.name.as_str()) {
                continue;
            }
            if let Some(v) = entry_map.get(f.name.as_str()) {
                let val_s = self.swift_expr_for_type(expr_file, v, Some(&f.ty));
                parts.push(format!("{}: {val_s}", escape_swift_ident(&f.name)));
            }
        }
        parts.join(", ")
    }

    pub(in crate::swift) fn swift_insets_expr(&self, file: &str, expr: &Expr) -> String {
        let len_ty = Some(TypeExpr::Primitive {
            primitive: PrimitiveType::Length,
        });
        match expr {
            Expr::Map(entries) => {
                let map: BTreeMap<&str, &Expr> =
                    entries.iter().map(|(k, v)| (k.as_str(), v)).collect();
                let side = |k: &str| {
                    map.get(k)
                        .map(|e| self.swift_expr_for_type(file, e, len_ty.as_ref()))
                        .unwrap_or_else(|| "0".to_string())
                };
                format!(
                    "EdgeInsets(top: {}, leading: {}, bottom: {}, trailing: {})",
                    side("top"),
                    side("left"),
                    side("bottom"),
                    side("right")
                )
            }
            Expr::Spaced(items) if items.len() == 2 => {
                let v = self.swift_expr_for_type(file, &items[0], len_ty.as_ref());
                let h = self.swift_expr_for_type(file, &items[1], len_ty.as_ref());
                format!("EdgeInsets(top: {v}, leading: {h}, bottom: {v}, trailing: {h})")
            }
            Expr::Spaced(items) if items.len() == 4 => {
                let t = self.swift_expr_for_type(file, &items[0], len_ty.as_ref());
                let r = self.swift_expr_for_type(file, &items[1], len_ty.as_ref());
                let b = self.swift_expr_for_type(file, &items[2], len_ty.as_ref());
                let l = self.swift_expr_for_type(file, &items[3], len_ty.as_ref());
                format!("EdgeInsets(top: {t}, leading: {l}, bottom: {b}, trailing: {r})")
            }
            other => {
                let all = self.swift_expr_for_type(file, other, len_ty.as_ref());
                format!("EdgeInsets(top: {all}, leading: {all}, bottom: {all}, trailing: {all})")
            }
        }
    }
}

pub(in crate::swift) fn swift_primitive_type(p: PrimitiveType) -> &'static str {
    match p {
        PrimitiveType::String | PrimitiveType::Asset | PrimitiveType::Slot => "String",
        PrimitiveType::Int | PrimitiveType::Seed => "Int",
        PrimitiveType::Number | PrimitiveType::Percent => "Double",
        PrimitiveType::Bool => "Bool",
        PrimitiveType::Color => "Color",
        PrimitiveType::Length => "CGFloat",
        PrimitiveType::Angle => "Angle",
        PrimitiveType::Insets => "EdgeInsets",
        PrimitiveType::Vec2 => "CGPoint",
        PrimitiveType::Vec3 => "SIMD3<Double>",
    }
}

pub(in crate::swift) fn infer_swift_type_from_default(def: Option<&Expr>) -> String {
    match def {
        Some(Expr::Bool(_)) => "Bool".to_string(),
        Some(Expr::Number(_)) => "Double".to_string(),
        Some(Expr::Measurement { unit, .. })
            if matches!(unit.as_str(), "deg" | "rad" | "turn") =>
        {
            "Angle".to_string()
        }
        Some(Expr::Measurement { .. }) => "CGFloat".to_string(),
        Some(Expr::HexColor(_)) => "Color".to_string(),
        Some(Expr::List(_)) => "[String]".to_string(),
        _ => "String".to_string(),
    }
}

pub(in crate::swift) fn swift_token_type_and_literal(expr: &Expr, ty: Option<&TypeExpr>) -> (&'static str, String) {
    if let Some(TypeExpr::Primitive { primitive }) = ty {
        if *primitive == PrimitiveType::Color {
            return ("Color", swift_color_literal(expr));
        }
        if *primitive == PrimitiveType::Length {
            return ("CGFloat", format_num(expr.as_f64().unwrap_or(0.0)));
        }
    }
    if parse_oklch(expr).is_some() {
        return ("Color", swift_color_literal(expr));
    }
    match expr {
        Expr::HexColor(_) => ("Color", swift_color_literal(expr)),
        Expr::FunctionCall { name, .. }
            if name.eq_ignore_ascii_case("rgba")
                || name.eq_ignore_ascii_case("rgb")
                || name.eq_ignore_ascii_case("hsla")
                || name.eq_ignore_ascii_case("hsl") =>
        {
            ("Color", swift_color_literal(expr))
        }
        Expr::FunctionCall { name, args } if name == "continuous" => {
            let n = args.first().and_then(|a| a.value.as_f64()).unwrap_or(12.0);
            ("CGFloat", format_num(n))
        }
        Expr::FunctionCall { name, args } if name == "concentric" && args.len() >= 2 => {
            let outer = args[0].value.as_f64().unwrap_or(24.0);
            let inset = args[1].value.as_f64().unwrap_or(12.0);
            ("CGFloat", format_num((outer - inset).max(4.0)))
        }
        Expr::FunctionCall { name, .. } if name.eq_ignore_ascii_case("select") => {
            let picked = paperclip::resolve_select_expr(expr, &["swiftui", "ios", "macos"]);
            swift_token_type_and_literal(&picked, ty)
        }
        Expr::FunctionCall { name, args } if name == "icon" => {
            let sf = args
                .iter()
                .find(|a| matches!(a.name.as_deref(), Some("sf" | "ios" | "symbol")))
                .or_else(|| args.first())
                .and_then(|a| a.value.as_str_like())
                .unwrap_or("sparkles");
            ("String", format!("\"{}\"", escape_swift_str(sf)))
        }
        Expr::Measurement { value, unit } if unit == "deg" => {
            ("Angle", format!(".degrees({})", format_num(*value)))
        }
        Expr::Measurement { value, .. } => ("CGFloat", format_num(*value)),
        Expr::Number(n) => ("Double", format_num(*n)),
        Expr::Bool(b) => ("Bool", b.to_string()),
        Expr::Keyword(k) if crate::color::is_named_css_color(k) => {
            ("Color", swift_color_literal(expr))
        }
        Expr::Str(s) | Expr::Keyword(s) => ("String", format!("\"{}\"", escape_swift_str(s))),
        other => (
            "String",
            format!("\"{}\"", escape_swift_str(&format_expr(other))),
        ),
    }
}

pub(in crate::swift) fn swift_color_literal(expr: &Expr) -> String {
    swift_color_literal_from_expr(expr)
}

pub(in crate::swift) fn is_swift_derived_variant(comp: &ComponentDecl, v: &VariantDecl) -> bool {
    if is_prop_derived_variant(comp, v) {
        return true;
    }
    if let VariantKind::Boolean { triggers, .. } = &v.kind {
        return !triggers.is_empty()
            && triggers.iter().all(|combo| {
                !combo.is_empty()
                    && combo
                        .iter()
                        .all(|a| paperclip::parse_universal_query_atom(a).is_some())
            });
    }
    false
}

