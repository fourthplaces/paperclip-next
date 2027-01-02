use super::super::*;
use super::*;

impl<'a> SwiftCtx<'a> {
    pub(in crate::swift) fn emit_style_modifiers(&self, target: StyleModifierTarget<'_>, out: &mut String) {
        let StyleModifierTarget {
            file,
            comp,
            el,
            indent,
            prop_types,
            override_surface,
        } = target;
        let pad = "    ".repeat(indent);
        let ov_field = override_surface.element_parts.get(&el.id).map(String::as_str);
        let ov_patch = ov_field.map(|f| {
            format!(
                "PaperclipStylePatch.resolve(overrides.{}, activeVariants: _pcActiveVariants)",
                escape_swift_ident(f)
            )
        });
        let mut skip_flags: Vec<&'static str> = Vec::new();

        if let Some(expr_s) = self.swift_layered_style_expr(
            file,
            comp,
            el,
            &["padding"],
            PrimitiveType::Insets,
            "EdgeInsets()",
            prop_types,
        ) {
            if let Some(ref ovp) = ov_patch {
                out.push_str(&format!("\n{pad}.padding({ovp}.resolvedPadding({expr_s}))"));
                skip_flags.push(".padding");
            } else {
                out.push_str(&format!("\n{pad}.padding({expr_s})"));
            }
        }
        for (props, edge) in [
            (&["paddingInline", "padding-inline", "paddingHorizontal", "padding-horizontal"][..], ".horizontal"),
            (&["paddingBlock", "padding-block", "paddingVertical", "padding-vertical"][..], ".vertical"),
            (&["paddingTop", "padding-top"][..], ".top"),
            (&["paddingBottom", "padding-bottom"][..], ".bottom"),
            (&["paddingLeft", "padding-left", "paddingLeading", "padding-leading"][..], ".leading"),
            (&["paddingRight", "padding-right", "paddingTrailing", "padding-trailing"][..], ".trailing"),
        ] {
            if let Some(expr_s) = self.swift_layered_style_expr(
                file,
                comp,
                el,
                props,
                PrimitiveType::Length,
                "0",
                prop_types,
            ) {
                out.push_str(&format!("\n{pad}.padding({edge}, {expr_s})"));
            }
        }

        let width_is_full_pct = matches!(
            self.collect_flattened_style_layers(file, el, &["width"]).0.as_ref().map(|(_, e)| *e),
            Some(Expr::Measurement { value, unit }) if (*value - 100.0).abs() < f64::EPSILON && unit == "%"
        );
        if width_is_full_pct {
            out.push_str(&format!("\n{pad}.frame(maxWidth: .infinity, alignment: .leading)"));
        } else if let Some(w) = self.swift_layered_style_expr(
            file,
            comp,
            el,
            &["width"],
            PrimitiveType::Length,
            "0",
            prop_types,
        ) {
            if let Some(ref ovp) = ov_patch {
                out.push_str(&format!("\n{pad}.frame(width: {ovp}.width ?? ({w}))"));
                skip_flags.push(".width");
            } else {
                out.push_str(&format!("\n{pad}.frame(width: {w})"));
            }
        }
        let height_is_full_pct = matches!(
            self.collect_flattened_style_layers(file, el, &["height"]).0.as_ref().map(|(_, e)| *e),
            Some(Expr::Measurement { value, unit }) if (*value - 100.0).abs() < f64::EPSILON && unit == "%"
        );
        if height_is_full_pct {
            out.push_str(&format!("\n{pad}.frame(maxHeight: .infinity, alignment: .top)"));
        } else if let Some(h) = self.swift_layered_style_expr(
            file,
            comp,
            el,
            &["height"],
            PrimitiveType::Length,
            "0",
            prop_types,
        ) {
            if let Some(ref ovp) = ov_patch {
                out.push_str(&format!("\n{pad}.frame(height: {ovp}.height ?? ({h}))"));
                skip_flags.push(".height");
            } else {
                out.push_str(&format!("\n{pad}.frame(height: {h})"));
            }
        }
        if let Some(h) = self.swift_layered_style_expr(
            file,
            comp,
            el,
            &["minHeight", "min-height"],
            PrimitiveType::Length,
            "0",
            prop_types,
        ) {
            out.push_str(&format!("\n{pad}.frame(minHeight: {h})"));
        }

        let is_shape = matches!(
            el.tag.as_str(),
            "Circle" | "Capsule" | "Rectangle" | "RoundedRectangle"
        );
        // Check for Layer 1 `borderRadius` first so `glass(...)` and `contrastEdge` can share exact shape!
        let (radius_raw_base, _) = self.collect_flattened_style_layers(file, el, &["borderRadius", "border-radius"]);
        let is_pill_radius = radius_raw_base
            .as_ref()
            .is_some_and(|(rf, e)| is_pill_radius_expr(self.graph, rf, e));
        let radius_expr = self.swift_layered_style_expr(
            file,
            comp,
            el,
            &["borderRadius", "border-radius"],
            PrimitiveType::Length,
            "0",
            prop_types,
        );
        let eff_radius_expr = match (&radius_expr, &ov_patch) {
            (Some(r), Some(ovp)) => {
                skip_flags.push(".cornerRadius");
                Some(format!("({ovp}.cornerRadius ?? ({r}))"))
            }
            (Some(r), None) => Some(r.clone()),
            (None, _) => None,
        };
        let corner_style = self
            .collect_flattened_style_layers(file, el, &["cornerShape", "corner-shape"])
            .0
            .and_then(|(_, e)| e.as_str_like())
            .map(|s| match s.to_ascii_lowercase().as_str() {
                "round" | "circular" => ".circular",
                _ => ".continuous",
            })
            .unwrap_or(".continuous");
        let shape_for_clip = |r_opt: Option<&str>| -> String {
            if is_pill_radius {
                "Capsule()".to_string()
            } else if let Some(r) = r_opt {
                format!("RoundedRectangle(cornerRadius: {r}, style: {corner_style})")
            } else {
                "Rectangle()".to_string()
            }
        };

        if !is_shape {
            // Preserve symbolic token refs inside `glass(fallback: t.overlay)` (even when inherited via
            // `style extends`!) so SwiftUI reads reactive `@Environment` `_pcEnvTheme.overlay`!
            let (bg_base_raw, _) =
                self.collect_flattened_style_layers(file, el, &["background", "backgroundColor"]);
            let glass_fallback = bg_base_raw.as_ref().and_then(|(bf, e)| {
                extract_glass_fallback_expr(e)
                    .map(|fb| (bf.clone(), fb))
                    .or_else(|| {
                        let r = self.graph.resolve_expr(bf, e);
                        extract_glass_fallback_expr(&r).map(|fb| (bf.clone(), fb))
                    })
            });
            let gradient_bg = bg_base_raw.as_ref().and_then(|(_, e)| swift_linear_gradient_expr(e));
            if let Some((fb_file, fb_expr)) = glass_fallback {
                self.uses_glass_helper.set(true);
                let fb_color =
                    self.swift_style_value(&fb_file, comp, &fb_expr, PrimitiveType::Color, prop_types);
                let shape_s = shape_for_clip(eff_radius_expr.as_deref());
                out.push_str(&format!(
                    "\n{pad}.background(_pcGlassBackground({fb_color}, in: {shape_s}, reduceTransparency: _pcReduceTransparency))"
                ));
            } else if let Some(grad_s) = gradient_bg {
                out.push_str(&format!("\n{pad}.background({grad_s})"));
            } else if let Some(bg_s) = self.swift_layered_style_expr(
                file,
                comp,
                el,
                &["background", "backgroundColor"],
                PrimitiveType::Color,
                "Color.clear",
                prop_types,
            ) {
                if let Some(ref ovp) = ov_patch {
                    out.push_str(&format!("\n{pad}.background({ovp}.background ?? ({bg_s}))"));
                    skip_flags.push(".background");
                } else {
                    out.push_str(&format!("\n{pad}.background({bg_s})"));
                }
            }
        }

        let emitted_fg = if let Some(fg_s) = self.swift_layered_style_expr(
            file,
            comp,
            el,
            &["color"],
            PrimitiveType::Color,
            "Color.primary",
            prop_types,
        ) {
            if let Some(ref ovp) = ov_patch {
                out.push_str(&format!("\n{pad}.foregroundStyle({ovp}.color ?? ({fg_s}))"));
                skip_flags.push(".color");
            } else {
                out.push_str(&format!("\n{pad}.foregroundStyle({fg_s})"));
            }
            true
        } else {
            false
        };

        let typo = extract_typography(self.graph, file, &el.styles);
        let is_text_el = matches!(el.tag.as_str(), "Text" | "Label");
        let (typo_emitted_color, typo_emitted_font_size, typo_emitted_font_weight) =
            self.emit_swift_typography_modifiers(
                file,
                comp,
                &el.styles,
                &typo,
                indent,
                prop_types,
                !emitted_fg,
                is_text_el,
                ov_field,
                out,
            );
        if ov_patch.is_some() {
            if typo_emitted_color && !skip_flags.contains(&".color") {
                skip_flags.push(".color");
            }
            if typo_emitted_font_size {
                skip_flags.push(".fontSize");
            }
            if typo_emitted_font_weight {
                skip_flags.push(".fontWeight");
            }
        }

        if is_pill_radius {
            out.push_str(&format!("\n{pad}.clipShape(Capsule())"));
        } else if let Some(ref r) = eff_radius_expr {
            out.push_str(&format!(
                "\n{pad}.clipShape(RoundedRectangle(cornerRadius: {r}, style: .continuous))"
            ));
        }

        // Optional record variant border (`style variant hasBorder { borderWidth: border.width; ... }`)
        let has_border_style = el.styles.iter().any(|sb| {
            sb.variant_combos.iter().flatten().any(|v| {
                comp.variants.iter().any(|vd| match &vd.kind {
                    VariantKind::Boolean { name, triggers } if name == v => {
                        triggers.iter().flatten().any(|atom| {
                            matches!(atom, TriggerAtom::Reference(r) if r.segments.first().map(String::as_str) == Some("border"))
                        })
                    }
                    _ => false,
                })
            })
        });
        let stroke_shape = shape_for_clip(eff_radius_expr.as_deref().or(Some("0")));
        if has_border_style && prop_types.contains_key("border") {
            out.push_str(&format!(
                "\n{pad}.overlay {{\n{pad}    if let border = border {{\n{pad}        {stroke_shape}\n{pad}            .stroke(border.color, lineWidth: border.width)\n{pad}    }}\n{pad}}}"
            ));
        } else if let Some(bc_s) = self.swift_layered_style_expr(
            file,
            comp,
            el,
            &["borderColor", "border-color"],
            PrimitiveType::Color,
            "Color.clear",
            prop_types,
        ) {
            let (bw_raw, _) =
                self.collect_flattened_style_layers(file, el, &["borderWidth", "border-width"]);
            let is_hairline = bw_raw
                .as_ref()
                .is_some_and(|(_, e)| e.as_str_like() == Some("hairline"));
            let bw_s = if is_hairline {
                "(1.0 / _pcDisplayScale)".to_string()
            } else {
                self.swift_layered_style_expr(
                    file,
                    comp,
                    el,
                    &["borderWidth", "border-width"],
                    PrimitiveType::Length,
                    "1",
                    prop_types,
                )
                .unwrap_or_else(|| "1".to_string())
            };
            if let Some(ref ovp) = ov_patch {
                out.push_str(&format!(
                    "\n{pad}.overlay(\n{pad}    {stroke_shape}\n{pad}        .stroke({ovp}.borderColor ?? ({bc_s}), lineWidth: {ovp}.borderWidth ?? ({bw_s}))\n{pad})"
                ));
                skip_flags.push(".border");
            } else {
                out.push_str(&format!(
                    "\n{pad}.overlay(\n{pad}    {stroke_shape}\n{pad}        .stroke({bc_s}, lineWidth: {bw_s})\n{pad})"
                ));
            }
        }

        // Layer 1 Increased Contrast edge (`contrastEdge: t.borderStrong`)
        if let Some(ce_s) = self.swift_layered_style_expr(
            file,
            comp,
            el,
            &["contrastEdge", "contrast-edge"],
            PrimitiveType::Color,
            "Color.clear",
            prop_types,
        ) {
            out.push_str(&format!(
                "\n{pad}.overlay(\n{pad}    {stroke_shape}\n{pad}        .stroke(_pcContrast == .increased ? {ce_s} : Color.clear, lineWidth: 1.0 / _pcDisplayScale)\n{pad})"
            ));
        }

        // CSS `boxShadow` / `box-shadow` -> chained SwiftUI `.shadow(color:radius:x:y:)`
        // Placed after `.background`, `.clipShape`, and `.overlay` so drop shadows are cast by
        // the clipped/bordered surface and never clipped away.
        self.emit_swift_box_shadows(file, comp, el, indent, prop_types, out);

        // Native iOS 44pt minimum hit target (`hitTarget: 44px`)
        if let Some(ht_s) = self.swift_layered_style_expr(
            file,
            comp,
            el,
            &["hitTarget", "hit-target"],
            PrimitiveType::Length,
            "44",
            prop_types,
        ) {
            out.push_str(&format!(
                "\n{pad}.frame(minWidth: {ht_s}, minHeight: {ht_s})\n{pad}.contentShape(Rectangle())"
            ));
        }

        // Native iOS numeric text transition (`contentTransition: "numericText"`)
        let base_decls_mod = self.collect_flattened_base_decls(file, el);
        if base_decls_mod
            .get("contentTransition")
            .or_else(|| base_decls_mod.get("content-transition"))
            .and_then(|e| e.as_str_like())
            .is_some_and(|s| s.eq_ignore_ascii_case("numericText") || s.eq_ignore_ascii_case("numeric"))
            || el
                .args
                .iter()
                .find(|(k, _)| k == "contentTransition")
                .and_then(|(_, v)| v.as_str_like())
                .is_some_and(|s| s.eq_ignore_ascii_case("numericText") || s.eq_ignore_ascii_case("numeric"))
        {
            out.push_str(&format!("\n{pad}.contentTransition(.numericText())"));
        }

        // Native iOS haptic feedback (`sensoryFeedback: "selection" | "impact" | "success"`)
        if let Some((_, fb_v)) = el.args.iter().find(|(k, _)| k == "sensoryFeedback") {
            if let Some(fb) = fb_v.as_str_like() {
                let fb_expr = match fb.trim() {
                    "impact" => ".impact(flexibility: .soft)",
                    "success" => ".success",
                    "warning" => ".warning",
                    "error" => ".error",
                    _ => ".selection",
                };
                let trig_s = el
                    .args
                    .iter()
                    .find(|(k, _)| k == "feedbackTrigger" || k == "trigger")
                    .map(|(_, v)| self.swift_prop_or_expr(file, comp, v, None))
                    .unwrap_or_else(|| "true".to_string());
                out.push_str(&format!(
                    "\n{pad}.sensoryFeedback({fb_expr}, trigger: {trig_s})"
                ));
            }
        }

        // Typed subtree mode remapping (`mode: t.block`, `mode: [t.dark, t.block]`, or legacy `surface: "block"`)
        let mode_arg_list: Vec<String> = el
            .args
            .iter()
            .find(|(k, _)| k == "mode")
            .map(|(_, v)| {
                self.graph
                    .resolve_mode_arg(file, v)
                    .into_iter()
                    .filter_map(|r| r.ok().map(|(_, raw_name)| raw_name))
                    .collect()
            })
            .unwrap_or_default();
        if !mode_arg_list.is_empty() {
            if let Some(theme_info) = self.env_themes.values().next() {
                if mode_arg_list.len() == 1 {
                    out.push_str(&format!(
                        "\n{pad}.{}(\"{}\")",
                        theme_info.surface_method,
                        escape_swift_str(&mode_arg_list[0])
                    ));
                } else {
                    let quoted: Vec<String> = mode_arg_list
                        .iter()
                        .map(|m| format!("\"{}\"", escape_swift_str(m)))
                        .collect();
                    out.push_str(&format!(
                        "\n{pad}.{}([{}])",
                        theme_info.surface_method,
                        quoted.join(", ")
                    ));
                }
            }
        } else {
            let surface_opt = el
                .args
                .iter()
                .find(|(k, _)| k == "surface")
                .and_then(|(_, v)| v.as_str_like())
                .or_else(|| {
                    base_decls_mod
                        .get("surface")
                        .and_then(|e| e.as_str_like())
                });
            if let Some(surf) = surface_opt {
                if let Some(theme_info) = self.env_themes.values().next() {
                    out.push_str(&format!(
                        "\n{pad}.{}(\"{}\")",
                        theme_info.surface_method,
                        escape_swift_str(surf)
                    ));
                }
            }
        }

        let motion_binding = self
            .current_motion
            .borrow()
            .as_ref()
            .and_then(|m| m.element_bindings.get(&el.id).cloned());

        if let Some(ref mb) = motion_binding {
            if let Some(ref op_expr) = mb.opacity {
                out.push_str(&format!("\n{pad}.opacity({op_expr})"));
            }
            if let Some(ref sc_expr) = mb.scale {
                out.push_str(&format!("\n{pad}.scaleEffect({sc_expr})"));
            }
            if let Some(ref rot_expr) = mb.rotation {
                out.push_str(&format!("\n{pad}.rotationEffect(.degrees({rot_expr}))"));
            }
            if mb.offset_x.is_some() || mb.offset_y.is_some() {
                let ox = mb.offset_x.as_deref().unwrap_or("0");
                let oy = mb.offset_y.as_deref().unwrap_or("0");
                out.push_str(&format!("\n{pad}.offset(x: {ox}, y: {oy})"));
            }
        }

        if motion_binding
            .as_ref()
            .is_none_or(|mb| mb.opacity.is_none())
        {
            if let Some(op_s) = self.swift_layered_style_expr(
                file,
                comp,
                el,
                &["opacity"],
                PrimitiveType::Number,
                "1.0",
                prop_types,
            ) {
                if let Some(ref ovp) = ov_patch {
                    out.push_str(&format!("\n{pad}.opacity({ovp}.opacity ?? ({op_s}))"));
                    skip_flags.push(".opacity");
                } else {
                    out.push_str(&format!("\n{pad}.opacity({op_s})"));
                }
            }
        }

        self.emit_accessibility_modifiers(file, comp, el, &pad, prop_types, out);

        if let Some(field) = ov_field {
            if skip_flags.is_empty() {
                out.push_str(&format!(
                    "\n{pad}.paperclipOverride(overrides.{}, activeVariants: _pcActiveVariants)",
                    escape_swift_ident(field)
                ));
            } else {
                out.push_str(&format!(
                    "\n{pad}.paperclipOverride(overrides.{}, activeVariants: _pcActiveVariants, skip: [{}])",
                    escape_swift_ident(field),
                    skip_flags.join(", ")
                ));
            }
        }
    }

    pub(in crate::swift) fn resolve_swift_button_style_expr(
        &self,
        file: &str,
        comp: &ComponentDecl,
        expr: &Expr,
        line: usize,
        context_label: &str,
    ) -> Option<String> {
        let bare_ident = match expr {
            Expr::Keyword(name) => Some(name.as_str()),
            Expr::Reference(r) if r.segments.len() == 1 => Some(r.segments[0].as_str()),
            _ => None,
        };
        if let Some(ident) = bare_ident {
            let is_prop = comp.all_props().iter().any(|(_, p)| p.name == ident);
            let is_variant = comp.variants.iter().any(|v| match &v.kind {
                VariantKind::Boolean { name, .. } => name == ident,
                VariantKind::Exclusive { group, .. } => group == ident,
            });
            if is_prop || is_variant {
                self.strict_errors.borrow_mut().push(format!(
                    "{file}:{line}: Dynamic `buttonStyle` value `{ident}` {context_label} in `{}` is not supported on SwiftUI: `buttonStyle` must be a static style identifier, token, or `select(...)`.",
                    comp.name
                ));
                return None;
            }
        }
        let chain = self.effective_target_chain();
        let resolved =
            paperclip::resolve_select_expr(&self.graph.resolve_expr(file, expr), &chain);
        match resolved.as_str_like().and_then(resolve_swift_button_style) {
            Some(style_s) => Some(style_s),
            None => {
                self.strict_errors.borrow_mut().push(format!(
                    "{file}:{line}: Invalid `buttonStyle` value `{}` {context_label} in `{}`: expected a SwiftUI button style identifier (e.g. `plain`, `bordered`, `borderedProminent`, or a custom style name like `brandPrimary`).",
                    format_expr(&resolved),
                    comp.name
                ));
                None
            }
        }
    }

    #[allow(clippy::too_many_arguments)]
    fn emit_accessibility_modifiers(
        &self,
        file: &str,
        comp: &ComponentDecl,
        el: &ElementNode,
        pad: &str,
        prop_types: &BTreeMap<String, (Option<TypeExpr>, String)>,
        out: &mut String,
    ) {
        fn single_ident(expr: &Expr) -> Option<&str> {
            match expr {
                Expr::Keyword(name) => Some(name.as_str()),
                Expr::Reference(r) if r.segments.len() == 1 => Some(r.segments[0].as_str()),
                _ => None,
            }
        }

        let str_ty = TypeExpr::Primitive {
            primitive: PrimitiveType::String,
        };
        for (arg_names, modifier) in [
            (&["accessibilityLabel", "aria-label"][..], "accessibilityLabel"),
            (&["accessibilityHint"][..], "accessibilityHint"),
            (&["accessibilityValue"][..], "accessibilityValue"),
            (&["accessibilityIdentifier"][..], "accessibilityIdentifier"),
        ] {
            if let Some((arg_name, val)) = arg_names
                .iter()
                .find_map(|&name| el.args.iter().find(|(k, _)| k.as_str() == name))
            {
                if let Some(pname) = single_ident(val).filter(|n| prop_types.contains_key(*n)) {
                    let (_, swift_ty) = &prop_types[pname];
                    if swift_ty == "String?" {
                        self.uses_opt_a11y_helper.set(true);
                        out.push_str(&format!(
                            "\n{pad}._pcOptAccessibility({}) {{ $0.{modifier}($1) }}",
                            escape_swift_ident(pname)
                        ));
                    } else if swift_ty == "String" {
                        out.push_str(&format!(
                            "\n{pad}.{modifier}({})",
                            escape_swift_ident(pname)
                        ));
                    } else {
                        self.strict_errors.borrow_mut().push(format!(
                            "{}:{}: `{arg_name}` prop `{pname}` on `{}` in `{}` has Swift type `{swift_ty}`; expected `String` or `String?`.",
                            file, el.span.line, el.tag, comp.name
                        ));
                    }
                    continue;
                }
                let chain = self.effective_target_chain();
                let resolved =
                    paperclip::resolve_select_expr(&self.graph.resolve_expr(file, val), &chain);
                if resolved.as_str_like().is_none() {
                    self.strict_errors.borrow_mut().push(format!(
                        "{}:{}: Invalid `{arg_name}` value `{}` on `{}` in `{}`: expected a string literal, string token, or string prop.",
                        file,
                        el.span.line,
                        format_expr(&resolved),
                        el.tag,
                        comp.name
                    ));
                    continue;
                }
                let expr_s = self.swift_prop_or_expr(file, comp, val, Some(&str_ty));
                out.push_str(&format!("\n{pad}.{modifier}({expr_s})"));
            }
        }
        if let Some((_, val)) = el.args.iter().find(|(k, _)| k == "accessibilityHidden") {
            let bool_expr: Option<String> = if let Some(ident) = single_ident(val) {
                if let Some((_, swift_ty)) = prop_types.get(ident) {
                    if swift_ty == "Bool" {
                        Some(escape_swift_ident(ident))
                    } else if swift_ty == "Bool?" {
                        Some(format!("{} ?? false", escape_swift_ident(ident)))
                    } else {
                        None
                    }
                } else if comp.variants.iter().any(|v| {
                    matches!(&v.kind, VariantKind::Boolean { name, .. } if name == ident)
                }) {
                    Some(escape_swift_ident(ident))
                } else {
                    let chain = self.effective_target_chain();
                    let resolved = paperclip::resolve_select_expr(
                        &self.graph.resolve_expr(file, val),
                        &chain,
                    );
                    match resolved {
                        Expr::Bool(b) => Some(b.to_string()),
                        Expr::Str(ref s) | Expr::Keyword(ref s)
                            if s.eq_ignore_ascii_case("true") =>
                        {
                            Some("true".to_string())
                        }
                        Expr::Str(ref s) | Expr::Keyword(ref s)
                            if s.eq_ignore_ascii_case("false") =>
                        {
                            Some("false".to_string())
                        }
                        _ => None,
                    }
                }
            } else {
                let chain = self.effective_target_chain();
                let resolved =
                    paperclip::resolve_select_expr(&self.graph.resolve_expr(file, val), &chain);
                match resolved {
                    Expr::Bool(b) => Some(b.to_string()),
                    Expr::Str(ref s) | Expr::Keyword(ref s)
                        if s.eq_ignore_ascii_case("true") =>
                    {
                        Some("true".to_string())
                    }
                    Expr::Str(ref s) | Expr::Keyword(ref s)
                        if s.eq_ignore_ascii_case("false") =>
                    {
                        Some("false".to_string())
                    }
                    _ => None,
                }
            };
            match bool_expr {
                Some(expr_s) => out.push_str(&format!("\n{pad}.accessibilityHidden({expr_s})")),
                None => self.strict_errors.borrow_mut().push(format!(
                    "{}:{}: Invalid `accessibilityHidden` value `{}` on `{}` in `{}`: expected a boolean literal, bool prop, or boolean variant.",
                    file,
                    el.span.line,
                    format_expr(val),
                    el.tag,
                    comp.name
                )),
            }
        }
    }

    fn swift_prop_ref_expr(comp: &ComponentDecl, expr: &Expr) -> Option<String> {
        match expr {
            Expr::Keyword(k) if comp.all_props().iter().any(|(_, p)| p.name == *k) => {
                Some(escape_swift_ident(k))
            }
            Expr::Reference(r) if comp.all_props().iter().any(|(_, p)| p.name == r.segments[0]) => {
                Some(
                    r.segments
                        .iter()
                        .map(|s| escape_swift_ident(s))
                        .collect::<Vec<_>>()
                        .join("."),
                )
            }
            _ => None,
        }
    }

    fn swift_typed_prop_ref<'p>(
        comp_file: &str,
        decl: &crate::typography::ResolvedDecl<'_>,
        prop_types: &'p BTreeMap<String, (Option<TypeExpr>, String)>,
    ) -> Option<(String, &'p str)> {
        if decl.file != comp_file {
            return None;
        }
        let pname = match decl.expr {
            Expr::Keyword(k) => k.as_str(),
            Expr::Reference(r) if r.segments.len() == 1 => r.segments[0].as_str(),
            _ => return None,
        };
        let (_, swift_ty) = prop_types.get(pname)?;
        if swift_ty.ends_with('?') {
            return None;
        }
        Some((escape_swift_ident(pname), swift_ty.as_str()))
    }

    fn swift_reactive_length_decl(
        &self,
        comp_file: &str,
        decl: &crate::typography::ResolvedDecl<'_>,
        prop_types: &BTreeMap<String, (Option<TypeExpr>, String)>,
    ) -> Option<String> {
        if let Some((prop, swift_ty)) = Self::swift_typed_prop_ref(comp_file, decl, prop_types) {
            return match swift_ty {
                "CGFloat" => Some(prop),
                "Double" | "Int" => Some(format!("CGFloat({prop})")),
                _ => None,
            };
        }
        let (sym, field_ty, is_reactive, _) =
            self.resolve_swift_token_expr(&decl.file, decl.expr)?;
        if !is_reactive {
            return None;
        }
        if matches!(field_ty, Some("Double" | "Int")) {
            Some(format!("CGFloat({sym})"))
        } else {
            Some(sym)
        }
    }

    fn swift_reactive_font_weight_decl(
        &self,
        comp_file: &str,
        decl: &crate::typography::ResolvedDecl<'_>,
        prop_types: &BTreeMap<String, (Option<TypeExpr>, String)>,
    ) -> Option<String> {
        if let Some((prop, swift_ty)) = Self::swift_typed_prop_ref(comp_file, decl, prop_types) {
            if matches!(swift_ty, "Double" | "Int" | "CGFloat") {
                self.uses_font_weight_helper.set(true);
                return Some(format!("_pcFontWeight(Double({prop}))"));
            }
            return None;
        }
        let (sym, field_ty, is_reactive, is_overridden) =
            self.resolve_swift_token_expr(&decl.file, decl.expr)?;
        if !is_reactive || !is_overridden {
            return None;
        }
        if matches!(field_ty, Some("Double" | "Int" | "CGFloat")) {
            self.uses_font_weight_helper.set(true);
            Some(format!("_pcFontWeight(Double({sym}))"))
        } else {
            None
        }
    }

    /// Returns `(swift_string_expr, needs_dynamic_generic_dispatch)` when a font family should be
    /// read dynamically at runtime.
    fn swift_reactive_font_family_decl(
        &self,
        comp_file: &str,
        decl: &crate::typography::ResolvedDecl<'_>,
        family_lower: Option<&str>,
        prop_types: &BTreeMap<String, (Option<TypeExpr>, String)>,
    ) -> Option<(String, bool)> {
        if let Some((prop, swift_ty)) = Self::swift_typed_prop_ref(comp_file, decl, prop_types) {
            if swift_ty == "String" {
                return Some((prop, false));
            }
            return None;
        }
        let (tok_file, path, tok) = self.resolve_token_ref_in_expr(&decl.file, decl.expr)?;
        let (sym, _, is_reactive, is_overridden) =
            self.resolve_swift_token_expr(&decl.file, decl.expr)?;
        if !is_reactive {
            return None;
        }
        let is_overridden_generic = is_overridden
            && self
                .lookup_env_theme_field(&decl.file, &tok_file, &path, tok)
                .is_some_and(|(env_info, field)| {
                    env_info.overridden_generic_font_fields.contains(&field)
                });
        if is_overridden_generic {
            self.uses_dynamic_font_helper.set(true);
            return Some((sym, true));
        }
        // If a non-overridden theme token holds a CSS generic family keyword or comma-separated
        // font stack, preserve SwiftUI's native `.system(..., design:)` / primary-family extraction.
        if !is_overridden {
            let is_generic = matches!(
                family_lower,
                Some(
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
            );
            let resolved = self.graph.resolve_expr(&decl.file, decl.expr);
            let is_stack = matches!(resolved, Expr::Comma(_))
                || resolved.as_str_like().is_some_and(|s| s.contains(','));
            if is_generic || is_stack {
                return None;
            }
        }
        Some((sym, false))
    }

    #[allow(clippy::too_many_arguments)]
    pub(in crate::swift) fn emit_swift_box_shadows(
        &self,
        file: &str,
        comp: &ComponentDecl,
        el: &ElementNode,
        indent: usize,
        prop_types: &BTreeMap<String, (Option<TypeExpr>, String)>,
        out: &mut String,
    ) {
        let (base_raw, overrides_raw) =
            self.collect_flattened_style_layers(file, el, &["boxShadow", "box-shadow"]);
        if base_raw.is_none() && overrides_raw.is_empty() {
            return;
        }
        let pad = "    ".repeat(indent);
        let chain = self.effective_target_chain();

        let check_and_filter_layers = |layers: Vec<crate::shadow::ParsedBoxShadow>| -> Vec<crate::shadow::ParsedBoxShadow> {
            let mut outer = Vec::with_capacity(layers.len());
            for layer in layers {
                if layer.inset {
                    if self.options.strict_native {
                        self.strict_errors.borrow_mut().push(format!(
                            "{}:{}: Unsupported `inset` boxShadow on `{}` in `{}`: SwiftUI `.shadow(...)` only supports outer drop shadows.",
                            file,
                            el.span.line,
                            el.tag,
                            comp.name
                        ));
                    }
                    continue;
                }
                if self.options.strict_native && layer.spread_radius.abs() > 1e-6 {
                    self.strict_errors.borrow_mut().push(format!(
                        "{}:{}: Unsupported non-zero boxShadow spread ({}px) on `{}` in `{}`: SwiftUI `.shadow(...)` does not support CSS spread radius.",
                        file,
                        el.span.line,
                        format_num(layer.spread_radius),
                        el.tag,
                        comp.name
                    ));
                }
                outer.push(layer);
            }
            outer
        };

        let base_layers: Option<Vec<crate::shadow::ParsedBoxShadow>> = base_raw
            .as_ref()
            .and_then(|(bf, expr)| crate::shadow::parse_box_shadows(self.graph, bf, expr, &chain))
            .map(&check_and_filter_layers);

        let valid_overrides: Vec<(String, Vec<crate::shadow::ParsedBoxShadow>)> = overrides_raw
            .into_iter()
            .filter_map(|(combos, owner_f, v)| {
                let cond = swift_variant_combos_cond(comp, &combos)?;
                let parsed = crate::shadow::parse_box_shadows(self.graph, &owner_f, v, &chain)?;
                Some((cond, check_and_filter_layers(parsed)))
            })
            .collect();

        let resolve_shadow_color = |layer: &crate::shadow::ParsedBoxShadow| -> Option<String> {
            layer.color.as_ref().map(|c| {
                if layer.owner_file == file {
                    self.swift_style_value(
                        &layer.owner_file,
                        comp,
                        c,
                        PrimitiveType::Color,
                        prop_types,
                    )
                } else {
                    self.swift_expr_for_type(
                        &layer.owner_file,
                        c,
                        Some(&TypeExpr::Primitive {
                            primitive: PrimitiveType::Color,
                        }),
                    )
                }
            })
        };

        if valid_overrides.is_empty() {
            if let Some(layers) = base_layers {
                for layer in layers {
                    let radius = format_num(layer.blur_radius);
                    let x = format_num(layer.offset_x);
                    let y = format_num(layer.offset_y);
                    if let Some(color_s) = resolve_shadow_color(&layer) {
                        out.push_str(&format!(
                            "\n{pad}.shadow(color: {color_s}, radius: {radius}, x: {x}, y: {y})"
                        ));
                    } else {
                        out.push_str(&format!(
                            "\n{pad}.shadow(radius: {radius}, x: {x}, y: {y})"
                        ));
                    }
                }
            }
            return;
        }

        let base_slice = base_layers.as_deref().unwrap_or(&[]);
        let max_layers = valid_overrides
            .iter()
            .map(|(_, ls)| ls.len())
            .fold(base_slice.len(), usize::max);
        if max_layers == 0 {
            return;
        }

        let default_shadow_color = "Color(.sRGBLinear, white: 0, opacity: 0.33)";
        let layer_color = |layer: &crate::shadow::ParsedBoxShadow| -> String {
            resolve_shadow_color(layer).unwrap_or_else(|| default_shadow_color.to_string())
        };
        let cgfloat_lit = |v: f64| -> String { format!("CGFloat({})", format_num(v)) };
        let fold_ternary = |mut acc: String, pairs: Vec<(String, String)>| -> String {
            for (cond, val) in pairs {
                if val != acc {
                    acc = format!("({cond} ? {val} : {acc})");
                }
            }
            acc
        };

        for idx in 0..max_layers {
            let (base_c, base_r, base_x, base_y) = match base_slice.get(idx) {
                Some(l) => (
                    layer_color(l),
                    cgfloat_lit(l.blur_radius),
                    cgfloat_lit(l.offset_x),
                    cgfloat_lit(l.offset_y),
                ),
                None => (
                    "Color.clear".to_string(),
                    "CGFloat(0)".to_string(),
                    "CGFloat(0)".to_string(),
                    "CGFloat(0)".to_string(),
                ),
            };
            let mut c_pairs = Vec::with_capacity(valid_overrides.len());
            let mut r_pairs = Vec::with_capacity(valid_overrides.len());
            let mut x_pairs = Vec::with_capacity(valid_overrides.len());
            let mut y_pairs = Vec::with_capacity(valid_overrides.len());
            for (cond, ls) in &valid_overrides {
                let (c, r, x, y) = match ls.get(idx) {
                    Some(l) => (
                        layer_color(l),
                        cgfloat_lit(l.blur_radius),
                        cgfloat_lit(l.offset_x),
                        cgfloat_lit(l.offset_y),
                    ),
                    None => (
                        "Color.clear".to_string(),
                        "CGFloat(0)".to_string(),
                        "CGFloat(0)".to_string(),
                        "CGFloat(0)".to_string(),
                    ),
                };
                c_pairs.push((cond.clone(), c));
                r_pairs.push((cond.clone(), r));
                x_pairs.push((cond.clone(), x));
                y_pairs.push((cond.clone(), y));
            }
            let color_s = fold_ternary(base_c, c_pairs);
            let radius_s = fold_ternary(base_r, r_pairs);
            let x_s = fold_ternary(base_x, x_pairs);
            let y_s = fold_ternary(base_y, y_pairs);
            out.push_str(&format!(
                "\n{pad}.shadow(color: {color_s}, radius: {radius_s}, x: {x_s}, y: {y_s})"
            ));
        }
    }

    #[allow(clippy::too_many_arguments)]
    pub(in crate::swift) fn emit_swift_typography_modifiers(
        &self,
        comp_file: &str,
        comp: &ComponentDecl,
        styles: &[StyleBlock],
        typo: &ResolvedTypography<'_>,
        indent: usize,
        prop_types: &BTreeMap<String, (Option<TypeExpr>, String)>,
        emit_color: bool,
        is_text_node: bool,
        override_field: Option<&str>,
        out: &mut String,
    ) -> (bool, bool, bool) {
        let variant_blocks = self.collect_variant_style_blocks(comp_file, comp, styles);
        let weight_layer =
            self.swift_layered_font_weight(comp_file, typo, &variant_blocks, prop_types);
        let size_layer =
            self.swift_layered_font_size(comp_file, typo, &variant_blocks, prop_types);
        let (italic_layer, underline_layer, strike_layer) =
            self.swift_layered_text_decorations(typo, &variant_blocks);
        let layered_color = if emit_color {
            self.swift_layered_style_expr_from_blocks(
                comp_file,
                comp,
                styles,
                &["color"],
                PrimitiveType::Color,
                "Color.primary",
                prop_types,
            )
        } else {
            None
        };

        if typo.is_empty()
            && matches!(weight_layer, SwiftFontWeightExpr::None)
            && matches!(size_layer, SwiftFontSizeExpr::None)
            && layered_color.is_none()
            && italic_layer == SwiftBoolLayer::AlwaysFalse
            && underline_layer == SwiftBoolLayer::AlwaysFalse
            && strike_layer == SwiftBoolLayer::AlwaysFalse
        {
            return (false, false, false);
        }

        let pad = "    ".repeat(indent);
        let ov_patch = override_field.map(|f| {
            format!(
                "PaperclipStylePatch.resolve(overrides.{}, activeVariants: _pcActiveVariants)",
                escape_swift_ident(f)
            )
        });
        let wrap_size = |base_sz: String| -> String {
            if let Some(ref ovp) = ov_patch {
                format!("{ovp}.fontSize ?? {base_sz}")
            } else {
                base_sz
            }
        };

        let mut emitted_font_size = false;
        let mut emitted_font_weight = false;
        let (inline_weight, modifier_weight) = match weight_layer {
            SwiftFontWeightExpr::None => (None, None),
            SwiftFontWeightExpr::Static(w_dot) => {
                if let Some(ref ovp) = ov_patch {
                    let expr = format!("{ovp}.fontWeight ?? Font.Weight{w_dot}");
                    (Some(expr.clone()), Some(expr))
                } else {
                    (Some(w_dot.to_string()), Some(w_dot.to_string()))
                }
            }
            SwiftFontWeightExpr::DynamicNonOptional(expr) => {
                if let Some(ref ovp) = ov_patch {
                    let wrapped = format!("{ovp}.fontWeight ?? {expr}");
                    (Some(wrapped.clone()), Some(wrapped))
                } else {
                    (Some(expr.clone()), Some(expr))
                }
            }
            SwiftFontWeightExpr::DynamicOptional(expr) => {
                if let Some(ref ovp) = ov_patch {
                    let wrapped = format!("{ovp}.fontWeight ?? {expr}");
                    (None, Some(wrapped))
                } else {
                    (None, Some(expr))
                }
            }
        };

        let family_lower = typo
            .font_family
            .as_deref()
            .map(|f| f.trim().to_ascii_lowercase());
        let reactive_size_expr = typo
            .font_size_decl
            .as_ref()
            .and_then(|d| self.swift_reactive_length_decl(comp_file, d, prop_types));
        let fixed_size_expr: Option<String> = match &size_layer {
            SwiftFontSizeExpr::Fixed(s) => Some(s.clone()),
            SwiftFontSizeExpr::Optional(opt_s) => Some(format!("({opt_s} ?? CGFloat(14))")),
            SwiftFontSizeExpr::None => None,
        };
        let size_expr_or_default = || {
            wrap_size(fixed_size_expr.clone().unwrap_or_else(|| "14".to_string()))
        };
        let reactive_family = typo.font_family_decl.as_ref().and_then(|d| {
            self.swift_reactive_font_family_decl(comp_file, d, family_lower.as_deref(), prop_types)
        });

        // Dynamic Type first (`textStyle: "headline" | "body" | "largeTitle" ...`)
        if let Some(ref ts) = typo.text_style {
            if let Some(swift_ts) = swift_dynamic_text_style(ts) {
                out.push_str(&format!("\n{pad}.font({swift_ts})"));
                if let Some(ref w) = modifier_weight {
                    out.push_str(&format!("\n{pad}.fontWeight({w})"));
                    emitted_font_weight = true;
                }
                if let Some(ref des) = typo.font_design {
                    let d_tok = match des.as_str() {
                        "serif" => Some(".serif"),
                        "monospaced" | "mono" => Some(".monospaced"),
                        "rounded" => Some(".rounded"),
                        _ => None,
                    };
                    if let Some(d) = d_tok {
                        out.push_str(&format!("\n{pad}.fontDesign({d})"));
                    }
                } else if matches!(
                    family_lower.as_deref(),
                    Some("monospace" | "ui-monospace" | "sf mono" | "menlo" | "courier")
                ) {
                    out.push_str(&format!("\n{pad}.fontDesign(.monospaced)"));
                } else if matches!(
                    family_lower.as_deref(),
                    Some("serif" | "ui-serif" | "georgia" | "new york")
                ) {
                    out.push_str(&format!("\n{pad}.fontDesign(.serif)"));
                }
            }
        } else if let Some((ref fam_expr, use_dynamic_helper)) = reactive_family {
            let sz = size_expr_or_default();
            emitted_font_size = true;
            if use_dynamic_helper {
                if let Some(ref w) = modifier_weight {
                    out.push_str(&format!(
                        "\n{pad}.font(_pcFont(family: {fam_expr}, size: {sz}, weight: {w}))"
                    ));
                    emitted_font_weight = true;
                } else {
                    out.push_str(&format!(
                        "\n{pad}.font(_pcFont(family: {fam_expr}, size: {sz}))"
                    ));
                }
            } else {
                out.push_str(&format!("\n{pad}.font(.custom({fam_expr}, size: {sz}))"));
                if let Some(ref w) = modifier_weight {
                    out.push_str(&format!("\n{pad}.fontWeight({w})"));
                    emitted_font_weight = true;
                }
            }
        } else {
            match family_lower.as_deref() {
                Some("monospace" | "ui-monospace" | "sf mono" | "menlo" | "courier") => {
                    let sz = size_expr_or_default();
                    emitted_font_size = true;
                    if let Some(ref w) = inline_weight {
                        out.push_str(&format!(
                            "\n{pad}.font(.system(size: {sz}, weight: {w}, design: .monospaced))"
                        ));
                        emitted_font_weight = true;
                    } else {
                        out.push_str(&format!(
                            "\n{pad}.font(.system(size: {sz}, design: .monospaced))"
                        ));
                        if let Some(ref w) = modifier_weight {
                            out.push_str(&format!("\n{pad}.fontWeight({w})"));
                            emitted_font_weight = true;
                        }
                    }
                }
                Some("serif" | "ui-serif" | "georgia" | "new york") => {
                    let sz = size_expr_or_default();
                    emitted_font_size = true;
                    if let Some(ref w) = inline_weight {
                        out.push_str(&format!(
                            "\n{pad}.font(.system(size: {sz}, weight: {w}, design: .serif))"
                        ));
                        emitted_font_weight = true;
                    } else {
                        out.push_str(&format!(
                            "\n{pad}.font(.system(size: {sz}, design: .serif))"
                        ));
                        if let Some(ref w) = modifier_weight {
                            out.push_str(&format!("\n{pad}.fontWeight({w})"));
                            emitted_font_weight = true;
                        }
                    }
                }
                None | Some("system-ui" | "sans-serif" | "-apple-system" | "sf pro") => {
                    match &size_layer {
                        SwiftFontSizeExpr::Fixed(sz_raw) => {
                            let sz = wrap_size(sz_raw.clone());
                            emitted_font_size = true;
                            if let Some(ref w) = inline_weight {
                                out.push_str(&format!(
                                    "\n{pad}.font(.system(size: {sz}, weight: {w}))"
                                ));
                                emitted_font_weight = true;
                            } else {
                                out.push_str(&format!("\n{pad}.font(.system(size: {sz}))"));
                                if let Some(ref w) = modifier_weight {
                                    out.push_str(&format!("\n{pad}.fontWeight({w})"));
                                    emitted_font_weight = true;
                                }
                            }
                        }
                        SwiftFontSizeExpr::Optional(opt_sz) => {
                            self.uses_opt_font_size_helper.set(true);
                            let sz_arg = wrap_size(opt_sz.clone());
                            emitted_font_size = true;
                            if let Some(ref w) = modifier_weight {
                                out.push_str(&format!(
                                    "\n{pad}._pcOptFontSize({sz_arg}, weight: {w})"
                                ));
                                emitted_font_weight = true;
                            } else {
                                out.push_str(&format!("\n{pad}._pcOptFontSize({sz_arg})"));
                            }
                        }
                        SwiftFontSizeExpr::None => {
                            if let Some(ref w) = modifier_weight {
                                out.push_str(&format!("\n{pad}.fontWeight({w})"));
                                emitted_font_weight = true;
                            }
                        }
                    }
                }
                Some(_) => {
                    if let Some(ref fam) = typo.font_family {
                        let sz = size_expr_or_default();
                        emitted_font_size = true;
                        out.push_str(&format!(
                            "\n{pad}.font(.custom(\"{}\", size: {sz}))",
                            escape_swift_str(fam)
                        ));
                    }
                    if let Some(ref w) = modifier_weight {
                        out.push_str(&format!("\n{pad}.fontWeight({w})"));
                        emitted_font_weight = true;
                    }
                }
            }
        }
        if typo.tabular_nums {
            out.push_str(&format!("\n{pad}.monospacedDigit()"));
        }

        let mut emitted_color = false;
        if emit_color {
            let fg_opt = layered_color.or_else(|| {
                typo.color.as_ref().map(|c| {
                    self.swift_style_value(&c.file, comp, c.expr, PrimitiveType::Color, prop_types)
                })
            });
            if let Some(fg_s) = fg_opt {
                if let Some(ref ovp) = ov_patch {
                    out.push_str(&format!("\n{pad}.foregroundStyle({ovp}.color ?? ({fg_s}))"));
                } else {
                    out.push_str(&format!("\n{pad}.foregroundStyle({fg_s})"));
                }
                emitted_color = true;
            }
        }

        match italic_layer {
            SwiftBoolLayer::AlwaysTrue => out.push_str(&format!("\n{pad}.italic()")),
            SwiftBoolLayer::Conditional(cond) => out.push_str(&format!("\n{pad}.italic({cond})")),
            SwiftBoolLayer::AlwaysFalse => {}
        }
        match underline_layer {
            SwiftBoolLayer::AlwaysTrue => out.push_str(&format!("\n{pad}.underline()")),
            SwiftBoolLayer::Conditional(cond) => out.push_str(&format!("\n{pad}.underline({cond})")),
            SwiftBoolLayer::AlwaysFalse => {}
        }
        match strike_layer {
            SwiftBoolLayer::AlwaysTrue => out.push_str(&format!("\n{pad}.strikethrough()")),
            SwiftBoolLayer::Conditional(cond) => {
                out.push_str(&format!("\n{pad}.strikethrough({cond})"));
            }
            SwiftBoolLayer::AlwaysFalse => {}
        }
        let reactive_ls_raw = typo
            .letter_spacing_decl
            .as_ref()
            .and_then(|d| self.swift_reactive_length_decl(comp_file, d, prop_types));
        let is_em_ls = matches!(typo.letter_spacing, Some((_, true)));
        if let Some(ls_expr) = reactive_ls_raw {
            if is_em_ls {
                let sz_sub = reactive_size_expr.clone().unwrap_or_else(|| {
                    format!("CGFloat({})", format_num(typo.font_size_pt.unwrap_or(14.0)))
                });
                out.push_str(&format!("\n{pad}.kerning(({ls_expr}) * ({sz_sub}))"));
            } else {
                out.push_str(&format!("\n{pad}.kerning({ls_expr})"));
            }
        } else if let Some((val, true)) = typo.letter_spacing {
            if val.abs() > 1e-6 {
                if let Some(ref sz_expr) = reactive_size_expr {
                    out.push_str(&format!(
                        "\n{pad}.kerning(({sz_expr}) * CGFloat({}))",
                        format_num(val)
                    ));
                } else if let Some(ls) = typo.resolved_letter_spacing_pt() {
                    out.push_str(&format!("\n{pad}.kerning({})", format_num(ls)));
                }
            }
        } else if let Some(ls) = typo.resolved_letter_spacing_pt() {
            if ls.abs() > 1e-6 {
                out.push_str(&format!("\n{pad}.kerning({})", format_num(ls)));
            }
        }
        let reactive_lh_raw = typo
            .line_height_decl
            .as_ref()
            .and_then(|d| self.swift_reactive_length_decl(comp_file, d, prop_types));
        let is_mult_lh = matches!(typo.line_height, Some((_, true)));
        if let Some(lh_expr) = reactive_lh_raw {
            let sz_sub = reactive_size_expr.clone().unwrap_or_else(|| {
                format!("CGFloat({})", format_num(typo.font_size_pt.unwrap_or(14.0)))
            });
            if is_mult_lh {
                out.push_str(&format!(
                    "\n{pad}.lineSpacing(max(CGFloat(0), (({lh_expr}) - CGFloat(1)) * ({sz_sub})))"
                ));
            } else {
                out.push_str(&format!(
                    "\n{pad}.lineSpacing(max(CGFloat(0), ({lh_expr}) - ({sz_sub})))"
                ));
            }
        } else if let Some((val, is_mult)) = typo.line_height {
            if val > 0.0 {
                if let Some(ref sz_expr) = reactive_size_expr {
                    if is_mult {
                        let factor = ((val - 1.0).max(0.0) * 100.0).round() / 100.0;
                        out.push_str(&format!(
                            "\n{pad}.lineSpacing(({sz_expr}) * CGFloat({}))",
                            format_num(factor)
                        ));
                    } else {
                        out.push_str(&format!(
                            "\n{pad}.lineSpacing(max(CGFloat(0), CGFloat({}) - ({sz_expr})))",
                            format_num(val)
                        ));
                    }
                } else if let Some(lh_pt) = typo.resolved_line_height_pt() {
                    let base = typo.font_size_pt.unwrap_or(14.0);
                    let extra = ((lh_pt - base).max(0.0) * 100.0).round() / 100.0;
                    out.push_str(&format!("\n{pad}.lineSpacing({})", format_num(extra)));
                }
            }
        }
        if let Some(ref al) = typo.text_align {
            let swift_al = match al.as_str() {
                "center" => ".center",
                "right" | "end" => ".trailing",
                _ => ".leading",
            };
            out.push_str(&format!("\n{pad}.multilineTextAlignment({swift_al})"));
        }
        if let Some(ref tt) = typo.text_transform {
            match tt.as_str() {
                "uppercase" => out.push_str(&format!("\n{pad}.textCase(.uppercase)")),
                "lowercase" => out.push_str(&format!("\n{pad}.textCase(.lowercase)")),
                _ => {}
            }
        }
        if is_text_node {
            if let Some(lines) = typo.line_clamp {
                out.push_str(&format!("\n{pad}.lineLimit({lines})"));
            }
        }
        (emitted_color, emitted_font_size, emitted_font_weight)
    }

    fn collect_normalized_style_block<'b>(
        &'b self,
        from_file: &str,
        sb: &'b StyleBlock,
        out: &mut BTreeMap<String, (String, &'b Expr)>,
        visited: &mut BTreeSet<String>,
    ) {
        for ext in &sb.extends {
            let key = format!("{from_file}::{}", ext.display());
            if !visited.insert(key) {
                continue;
            }
            if let Some((target_file, mixin)) = self.graph.resolve_style_mixin(from_file, ext) {
                self.collect_normalized_style_block(&target_file, mixin, out, visited);
            }
        }
        for d in &sb.declarations {
            out.insert(
                crate::typography::normalize_key(&d.name),
                (from_file.to_string(), &d.value),
            );
        }
    }

    #[allow(clippy::type_complexity)]
    fn collect_variant_style_blocks<'b>(
        &'b self,
        file: &str,
        comp: &ComponentDecl,
        styles: &'b [StyleBlock],
    ) -> Vec<(String, BTreeMap<String, (String, &'b Expr)>)> {
        let mut out = Vec::new();
        for sb in styles {
            if sb.pseudo.is_some() || sb.global_target.is_some() {
                continue;
            }
            if !sb.variant_combos.is_empty() {
                let Some(cond) = swift_variant_combos_cond(comp, &sb.variant_combos) else {
                    continue;
                };
                let mut flat = BTreeMap::new();
                let mut visited = BTreeSet::new();
                self.collect_normalized_style_block(file, sb, &mut flat, &mut visited);
                out.push((cond, flat));
            } else {
                for ext in &sb.extends {
                    if let Some((mixin_file, mixin)) = self.graph.resolve_style_mixin(file, ext) {
                        for nested in &mixin.nested_styles {
                            if nested.pseudo.is_some()
                                || nested.global_target.is_some()
                                || nested.variant_combos.is_empty()
                            {
                                continue;
                            }
                            let Some(cond) =
                                swift_variant_combos_cond(comp, &nested.variant_combos)
                            else {
                                continue;
                            };
                            let mut nflat = BTreeMap::new();
                            let mut nvisited = BTreeSet::new();
                            self.collect_normalized_style_block(
                                &mixin_file,
                                nested,
                                &mut nflat,
                                &mut nvisited,
                            );
                            out.push((cond, nflat));
                        }
                    }
                }
            }
        }
        out
    }

    fn swift_layered_font_weight(
        &self,
        comp_file: &str,
        typo: &ResolvedTypography<'_>,
        variant_blocks: &[(String, BTreeMap<String, (String, &Expr)>)],
        prop_types: &BTreeMap<String, (Option<TypeExpr>, String)>,
    ) -> SwiftFontWeightExpr {
        let chain = self.effective_target_chain();
        let mut overrides: Vec<(&str, String)> = Vec::new();
        for (cond, flat) in variant_blocks {
            let weight_expr_opt: Option<String> = flat
                .get("font-weight")
                .and_then(|(owner_f, expr)| {
                    let decl = crate::typography::ResolvedDecl {
                        file: owner_f.clone(),
                        expr,
                    };
                    if let Some(reactive) =
                        self.swift_reactive_font_weight_decl(comp_file, &decl, prop_types)
                    {
                        return Some(reactive);
                    }
                    let resolved = paperclip::resolve_select_expr(
                        &self.graph.resolve_expr(owner_f, expr),
                        &chain,
                    );
                    crate::typography::parse_font_weight(&resolved)
                        .map(|w| format!("Font.Weight{}", swift_font_weight(w)))
                })
                .or_else(|| {
                    flat.get("font").and_then(|(owner_f, expr)| {
                        let resolved_font = self.graph.resolve_expr(owner_f, expr);
                        let w_expr = crate::typography::extract_font_shorthand_field(
                            &resolved_font,
                            "weight",
                        )?;
                        let resolved = paperclip::resolve_select_expr(
                            &self.graph.resolve_expr(owner_f, &w_expr),
                            &chain,
                        );
                        crate::typography::parse_font_weight(&resolved)
                            .map(|w| format!("Font.Weight{}", swift_font_weight(w)))
                    })
                });
            if let Some(w) = weight_expr_opt {
                overrides.push((cond.as_str(), w));
            }
        }

        let base_reactive = typo
            .font_weight_decl
            .as_ref()
            .and_then(|d| self.swift_reactive_font_weight_decl(comp_file, d, prop_types));

        match (base_reactive, typo.font_weight, overrides.is_empty()) {
            (None, None, true) => SwiftFontWeightExpr::None,
            (Some(base_r), _, true) => SwiftFontWeightExpr::DynamicNonOptional(base_r),
            (None, Some(bw), true) => SwiftFontWeightExpr::Static(swift_font_weight(bw)),
            (Some(mut acc), _, false) => {
                for (cond, w_s) in overrides {
                    acc = format!("({cond} ? {w_s} : {acc})");
                }
                SwiftFontWeightExpr::DynamicNonOptional(acc)
            }
            (None, Some(bw), false) => {
                let mut acc = format!("Font.Weight{}", swift_font_weight(bw));
                for (cond, w_s) in overrides {
                    acc = format!("({cond} ? {w_s} : {acc})");
                }
                SwiftFontWeightExpr::DynamicNonOptional(acc)
            }
            (None, None, false) => {
                let mut acc = "nil".to_string();
                for (cond, w_s) in overrides {
                    acc = format!("({cond} ? {w_s} : {acc})");
                }
                SwiftFontWeightExpr::DynamicOptional(acc)
            }
        }
    }

    fn swift_layered_font_size(
        &self,
        comp_file: &str,
        typo: &ResolvedTypography<'_>,
        variant_blocks: &[(String, BTreeMap<String, (String, &Expr)>)],
        prop_types: &BTreeMap<String, (Option<TypeExpr>, String)>,
    ) -> SwiftFontSizeExpr {
        let chain = self.effective_target_chain();
        let mut overrides: Vec<(&str, String)> = Vec::new();
        for (cond, flat) in variant_blocks {
            let size_expr_opt: Option<String> = flat
                .get("font-size")
                .and_then(|(owner_f, expr)| {
                    let decl = crate::typography::ResolvedDecl {
                        file: owner_f.clone(),
                        expr,
                    };
                    if let Some(reactive) =
                        self.swift_reactive_length_decl(comp_file, &decl, prop_types)
                    {
                        return Some(reactive);
                    }
                    let resolved = paperclip::resolve_select_expr(
                        &self.graph.resolve_expr(owner_f, expr),
                        &chain,
                    );
                    crate::typography::parse_font_size_pt(&resolved)
                        .map(|sz| format!("CGFloat({})", format_num(sz)))
                })
                .or_else(|| {
                    flat.get("font").and_then(|(owner_f, expr)| {
                        let resolved_font = self.graph.resolve_expr(owner_f, expr);
                        let sz_expr = crate::typography::extract_font_shorthand_field(
                            &resolved_font,
                            "size",
                        )?;
                        let resolved = paperclip::resolve_select_expr(
                            &self.graph.resolve_expr(owner_f, &sz_expr),
                            &chain,
                        );
                        crate::typography::parse_font_size_pt(&resolved)
                            .map(|sz| format!("CGFloat({})", format_num(sz)))
                    })
                });
            if let Some(sz) = size_expr_opt {
                overrides.push((cond.as_str(), sz));
            }
        }

        let base_reactive = typo
            .font_size_decl
            .as_ref()
            .and_then(|d| self.swift_reactive_length_decl(comp_file, d, prop_types));
        let base_expr: Option<String> = base_reactive.or_else(|| {
            typo.font_size_pt.map(|pt| {
                if overrides.is_empty() {
                    format_num(pt)
                } else {
                    format!("CGFloat({})", format_num(pt))
                }
            })
        });

        match (base_expr, overrides.is_empty()) {
            (None, true) => SwiftFontSizeExpr::None,
            (Some(b), true) => SwiftFontSizeExpr::Fixed(b),
            (Some(mut acc), false) => {
                for (cond, sz) in overrides {
                    acc = format!("({cond} ? {sz} : {acc})");
                }
                SwiftFontSizeExpr::Fixed(acc)
            }
            (None, false) => {
                let mut acc = "nil".to_string();
                for (cond, sz) in overrides {
                    acc = format!("({cond} ? {sz} : {acc})");
                }
                SwiftFontSizeExpr::Optional(acc)
            }
        }
    }

    fn swift_layered_text_decorations(
        &self,
        typo: &ResolvedTypography<'_>,
        variant_blocks: &[(String, BTreeMap<String, (String, &Expr)>)],
    ) -> (SwiftBoolLayer, SwiftBoolLayer, SwiftBoolLayer) {
        let chain = self.effective_target_chain();
        let mut italic_ov: Vec<(String, bool)> = Vec::new();
        let mut underline_ov: Vec<(String, bool)> = Vec::new();
        let mut strike_ov: Vec<(String, bool)> = Vec::new();

        for (cond, flat) in variant_blocks {
            if let Some((owner_f, expr)) = flat.get("font-style") {
                let resolved = paperclip::resolve_select_expr(
                    &self.graph.resolve_expr(owner_f, expr),
                    &chain,
                );
                if let Some(s) = resolved.as_str_like() {
                    let lower = s.trim().to_ascii_lowercase();
                    if lower == "italic" || lower == "oblique" {
                        italic_ov.push((cond.clone(), true));
                    } else if lower == "normal" {
                        italic_ov.push((cond.clone(), false));
                    }
                }
            }
            if let Some((owner_f, expr)) = flat.get("text-decoration") {
                let resolved = paperclip::resolve_select_expr(
                    &self.graph.resolve_expr(owner_f, expr),
                    &chain,
                );
                if let Some(s) = resolved.as_str_like() {
                    let lower = s.trim().to_ascii_lowercase();
                    if lower.contains("underline") {
                        underline_ov.push((cond.clone(), true));
                        strike_ov.push((cond.clone(), false));
                    } else if lower.contains("line-through") {
                        underline_ov.push((cond.clone(), false));
                        strike_ov.push((cond.clone(), true));
                    } else if lower == "none" {
                        underline_ov.push((cond.clone(), false));
                        strike_ov.push((cond.clone(), false));
                    }
                }
            }
        }

        let italic = fold_swift_bool_layers(typo.italic == Some(true), italic_ov);
        let underline = fold_swift_bool_layers(
            typo.text_decoration.as_deref() == Some("underline"),
            underline_ov,
        );
        let strike = fold_swift_bool_layers(
            typo.text_decoration.as_deref() == Some("line-through"),
            strike_ov,
        );
        (italic, underline, strike)
    }

    pub(in crate::swift) fn swift_display_visibility(
        &self,
        file: &str,
        comp: &ComponentDecl,
        styles: &[StyleBlock],
    ) -> SwiftDisplayVisibility {
        let (base, overrides) =
            self.collect_flattened_style_layers_from_blocks(file, styles, &["display"]);
        if base.is_none() && overrides.is_empty() {
            return SwiftDisplayVisibility::AlwaysVisible;
        }
        let chain = self.effective_target_chain();
        let base_visible = base
            .and_then(|(owner_f, expr)| {
                let resolved = paperclip::resolve_select_expr(
                    &self.graph.resolve_expr(&owner_f, expr),
                    &chain,
                );
                parse_display_visible(&resolved)
            })
            .unwrap_or(true);

        let valid_overrides: Vec<(String, bool)> = overrides
            .into_iter()
            .filter_map(|(combos, owner_f, expr)| {
                let cond = swift_variant_combos_cond(comp, &combos)?;
                let resolved = paperclip::resolve_select_expr(
                    &self.graph.resolve_expr(&owner_f, expr),
                    &chain,
                );
                let vis = parse_display_visible(&resolved)?;
                Some((cond, vis))
            })
            .collect();

        match fold_swift_bool_layers(base_visible, valid_overrides) {
            SwiftBoolLayer::AlwaysTrue => SwiftDisplayVisibility::AlwaysVisible,
            SwiftBoolLayer::AlwaysFalse => SwiftDisplayVisibility::AlwaysHidden,
            SwiftBoolLayer::Conditional(cond) => SwiftDisplayVisibility::Conditional(cond),
        }
    }

    pub(in crate::swift) fn collect_flattened_raw_style_block<'b>(
        &'b self,
        from_file: &str,
        sb: &'b StyleBlock,
        out: &mut BTreeMap<String, (String, &'b Expr)>,
        visited: &mut BTreeSet<String>,
    ) {
        for ext in &sb.extends {
            let key = format!("{from_file}::{}", ext.display());
            if !visited.insert(key) {
                continue;
            }
            if let Some((target_file, mixin)) = self.graph.resolve_style_mixin(from_file, ext) {
                self.collect_flattened_raw_style_block(&target_file, mixin, out, visited);
            }
        }
        for d in &sb.declarations {
            out.insert(d.name.clone(), (from_file.to_string(), &d.value));
        }
    }

    pub(in crate::swift) fn collect_flattened_base_decls<'b>(
        &'b self,
        file: &str,
        el: &'b ElementNode,
    ) -> BTreeMap<String, &'b Expr> {
        let mut flat: BTreeMap<String, (String, &'b Expr)> = BTreeMap::new();
        for sb in &el.styles {
            if sb.is_base() {
                let mut visited = BTreeSet::new();
                self.collect_flattened_raw_style_block(file, sb, &mut flat, &mut visited);
            }
        }
        flat.into_iter().map(|(k, (_, e))| (k, e)).collect()
    }

    pub(in crate::swift) fn find_latest_style_alias<'b>(
        &'b self,
        from_file: &str,
        sb: &'b StyleBlock,
        aliases: &[&str],
        visited: &mut BTreeSet<String>,
    ) -> Option<(String, &'b Expr)> {
        let mut latest: Option<(String, &'b Expr)> = None;
        for ext in &sb.extends {
            let key = format!("{from_file}::{}", ext.display());
            if !visited.insert(key) {
                continue;
            }
            if let Some((target_file, mixin)) = self.graph.resolve_style_mixin(from_file, ext) {
                if let Some(found) =
                    self.find_latest_style_alias(&target_file, mixin, aliases, visited)
                {
                    latest = Some(found);
                }
            }
        }
        for d in &sb.declarations {
            if aliases.contains(&d.name.as_str()) {
                latest = Some((from_file.to_string(), &d.value));
            }
        }
        latest
    }

    #[allow(clippy::type_complexity)]
    pub(in crate::swift) fn collect_flattened_style_layers<'b>(
        &'b self,
        file: &str,
        el: &'b ElementNode,
        aliases: &[&str],
    ) -> (Option<(String, &'b Expr)>, Vec<(Vec<Vec<String>>, String, &'b Expr)>) {
        self.collect_flattened_style_layers_from_blocks(file, &el.styles, aliases)
    }

    #[allow(clippy::type_complexity)]
    pub(in crate::swift) fn collect_flattened_style_layers_from_blocks<'b>(
        &'b self,
        file: &str,
        styles: &'b [StyleBlock],
        aliases: &[&str],
    ) -> (Option<(String, &'b Expr)>, Vec<(Vec<Vec<String>>, String, &'b Expr)>) {
        let mut base: Option<(String, &'b Expr)> = None;
        let mut overrides: Vec<(Vec<Vec<String>>, String, &'b Expr)> = Vec::new();
        for sb in styles {
            if sb.pseudo.is_some() || sb.global_target.is_some() {
                continue;
            }
            let mut visited = BTreeSet::new();
            if let Some((owner_f, expr)) =
                self.find_latest_style_alias(file, sb, aliases, &mut visited)
            {
                if sb.variant_combos.is_empty() {
                    base = Some((owner_f, expr));
                } else {
                    overrides.push((sb.variant_combos.clone(), owner_f, expr));
                }
            }
            // Inherit 1-level `nested_styles` (`style variant ...`) from extended `public style` mixins!
            if sb.variant_combos.is_empty() {
                for ext in &sb.extends {
                    if let Some((mixin_file, mixin)) = self.graph.resolve_style_mixin(file, ext) {
                        for nested in &mixin.nested_styles {
                            if nested.pseudo.is_some()
                                || nested.global_target.is_some()
                                || nested.variant_combos.is_empty()
                            {
                                continue;
                            }
                            let mut nvisited = BTreeSet::new();
                            if let Some((owner_f, expr)) = self.find_latest_style_alias(
                                &mixin_file,
                                nested,
                                aliases,
                                &mut nvisited,
                            ) {
                                overrides.push((
                                    nested.variant_combos.clone(),
                                    owner_f,
                                    expr,
                                ));
                            }
                        }
                    }
                }
            }
        }
        (base, overrides)
    }

    #[allow(clippy::too_many_arguments)]
    pub(in crate::swift) fn swift_layered_style_expr(
        &self,
        file: &str,
        comp: &ComponentDecl,
        el: &ElementNode,
        aliases: &[&str],
        prim: PrimitiveType,
        fallback_if_no_base: &str,
        prop_types: &BTreeMap<String, (Option<TypeExpr>, String)>,
    ) -> Option<String> {
        self.swift_layered_style_expr_from_blocks(
            file,
            comp,
            &el.styles,
            aliases,
            prim,
            fallback_if_no_base,
            prop_types,
        )
    }

    #[allow(clippy::too_many_arguments)]
    pub(in crate::swift) fn swift_layered_style_expr_from_blocks(
        &self,
        file: &str,
        comp: &ComponentDecl,
        styles: &[StyleBlock],
        aliases: &[&str],
        prim: PrimitiveType,
        fallback_if_no_base: &str,
        prop_types: &BTreeMap<String, (Option<TypeExpr>, String)>,
    ) -> Option<String> {
        let (base, overrides) =
            self.collect_flattened_style_layers_from_blocks(file, styles, aliases);
        let valid_overrides: Vec<(String, String)> = overrides
            .into_iter()
            .filter(|(_, _, v)| !expr_references_optional_prop(comp, v))
            .filter_map(|(combos, owner_f, v)| {
                let cond = swift_variant_combos_cond(comp, &combos)?;
                let val = self.swift_style_value(&owner_f, comp, v, prim, prop_types);
                Some((cond, val))
            })
            .collect();

        if base.is_none() && valid_overrides.is_empty() {
            return None;
        }
        let mut acc = base
            .map(|(owner_f, e)| self.swift_style_value(&owner_f, comp, e, prim, prop_types))
            .unwrap_or_else(|| fallback_if_no_base.to_string());
        for (cond, val) in valid_overrides {
            acc = format!("({cond} ? {val} : {acc})");
        }
        Some(acc)
    }

    pub(in crate::swift) fn resolve_swift_alignment_text(
        &self,
        owner_file: &str,
        expr: &Expr,
    ) -> Option<String> {
        let chain = self.effective_target_chain();
        let resolved =
            paperclip::resolve_select_expr(&self.graph.resolve_expr(owner_file, expr), &chain);
        expr_alignment_text(&resolved)
    }

    pub(in crate::swift) fn resolve_swift_alignment_token(
        &self,
        owner_file: &str,
        expr: &Expr,
        default_align: &'static str,
        map_value: impl Fn(&str) -> Option<&'static str>,
    ) -> Option<&'static str> {
        let raw = self.resolve_swift_alignment_text(owner_file, expr)?;
        if is_reset_alignment_keyword(&raw) {
            return Some(default_align);
        }
        map_value(&raw)
    }

    pub(in crate::swift) fn swift_stack_alignment_expr(
        &self,
        file: &str,
        comp: &ComponentDecl,
        el: &ElementNode,
        default_align: &'static str,
        map_value: impl Fn(&str) -> Option<&'static str>,
    ) -> String {
        let arg_default = el
            .args
            .iter()
            .find(|(k, _)| k == "alignment")
            .and_then(|(_, v)| {
                self.resolve_swift_alignment_token(file, v, default_align, &map_value)
            })
            .unwrap_or(default_align);

        let (base, overrides) =
            self.collect_flattened_style_layers(file, el, &["alignItems", "align-items"]);
        let base_val = base
            .and_then(|(owner_f, expr)| {
                self.resolve_swift_alignment_token(&owner_f, expr, default_align, &map_value)
            })
            .unwrap_or(arg_default);

        let valid_overrides: Vec<(String, &'static str)> = overrides
            .into_iter()
            .filter_map(|(combos, owner_f, v)| {
                let cond = swift_variant_combos_cond(comp, &combos)?;
                let val = self.resolve_swift_alignment_token(
                    &owner_f,
                    v,
                    default_align,
                    &map_value,
                )?;
                Some((cond, val))
            })
            .collect();

        let mut acc = base_val.to_string();
        for (cond, val) in valid_overrides {
            if val != acc {
                acc = format!("({cond} ? {val} : {acc})");
            }
        }
        acc
    }

    pub(in crate::swift) fn swift_zstack_alignment_expr(
        &self,
        file: &str,
        comp: &ComponentDecl,
        el: &ElementNode,
    ) -> Option<String> {
        let mut base_align: Option<String> = None;
        let mut base_justify: Option<String> = None;
        let mut variant_layers: Vec<(Vec<Vec<String>>, Option<String>, Option<String>)> =
            Vec::new();

        for sb in &el.styles {
            if sb.pseudo.is_some() || sb.global_target.is_some() {
                continue;
            }
            let mut v_a = BTreeSet::new();
            let a = self
                .find_latest_style_alias(file, sb, &["alignItems", "align-items"], &mut v_a)
                .and_then(|(owner_f, e)| self.resolve_swift_alignment_text(&owner_f, e));
            let mut v_j = BTreeSet::new();
            let j = self
                .find_latest_style_alias(
                    file,
                    sb,
                    &["justifyContent", "justify-content"],
                    &mut v_j,
                )
                .and_then(|(owner_f, e)| self.resolve_swift_alignment_text(&owner_f, e));

            if sb.variant_combos.is_empty() {
                if a.is_some() {
                    base_align = a;
                }
                if j.is_some() {
                    base_justify = j;
                }
                for ext in &sb.extends {
                    if let Some((mixin_file, mixin)) = self.graph.resolve_style_mixin(file, ext) {
                        for nested in &mixin.nested_styles {
                            if nested.pseudo.is_some()
                                || nested.global_target.is_some()
                                || nested.variant_combos.is_empty()
                            {
                                continue;
                            }
                            let mut na_v = BTreeSet::new();
                            let na = self
                                .find_latest_style_alias(
                                    &mixin_file,
                                    nested,
                                    &["alignItems", "align-items"],
                                    &mut na_v,
                                )
                                .and_then(|(of, e)| self.resolve_swift_alignment_text(&of, e));
                            let mut nj_v = BTreeSet::new();
                            let nj = self
                                .find_latest_style_alias(
                                    &mixin_file,
                                    nested,
                                    &["justifyContent", "justify-content"],
                                    &mut nj_v,
                                )
                                .and_then(|(of, e)| self.resolve_swift_alignment_text(&of, e));
                            if na.is_some() || nj.is_some() {
                                variant_layers.push((nested.variant_combos.clone(), na, nj));
                            }
                        }
                    }
                }
            } else if a.is_some() || j.is_some() {
                variant_layers.push((sb.variant_combos.clone(), a, j));
            }
        }

        let arg_align = el
            .args
            .iter()
            .find(|(k, _)| k == "alignment")
            .and_then(|(_, v)| self.resolve_swift_alignment_text(file, v))
            .and_then(|raw| swift_zstack_alignment_single(&raw));

        let base_mapped = swift_zstack_alignment(base_align.as_deref(), base_justify.as_deref())
            .or(arg_align);

        let valid_overrides: Vec<(String, &'static str)> = variant_layers
            .into_iter()
            .filter_map(|(combos, a, j)| {
                let cond = swift_variant_combos_cond(comp, &combos)?;
                let eff_a = a.as_deref().or(base_align.as_deref());
                let eff_j = j.as_deref().or(base_justify.as_deref());
                let mapped = swift_zstack_alignment(eff_a, eff_j).or_else(|| {
                    if a.as_deref().is_some_and(is_reset_alignment_keyword)
                        || j.as_deref().is_some_and(is_reset_alignment_keyword)
                    {
                        Some(".center")
                    } else {
                        None
                    }
                })?;
                Some((cond, mapped))
            })
            .collect();

        if base_mapped.is_none() && valid_overrides.is_empty() {
            return None;
        }
        let mut acc = base_mapped.unwrap_or(".center").to_string();
        for (cond, val) in valid_overrides {
            if val != acc {
                acc = format!("({cond} ? {val} : {acc})");
            }
        }
        Some(acc)
    }

    pub(in crate::swift) fn swift_style_value(
        &self,
        file: &str,
        comp: &ComponentDecl,
        expr: &Expr,
        prim: PrimitiveType,
        _prop_types: &BTreeMap<String, (Option<TypeExpr>, String)>,
    ) -> String {
        if let Some(prop) = Self::swift_prop_ref_expr(comp, expr) {
            prop
        } else {
            self.swift_expr_for_type(file, expr, Some(&TypeExpr::Primitive { primitive: prim }))
        }
    }

    pub(in crate::swift) fn find_union_switch_for_element(
        &self,
        file: &str,
        comp: &ComponentDecl,
        el: &ElementNode,
    ) -> Option<(String, paperclip::DiscriminatedUnionInfo)> {
        for sb in &el.styles {
            for vname in sb.variant_combos.iter().flatten() {
                let triggers = comp.variants.iter().find_map(|v| match &v.kind {
                    VariantKind::Boolean { name, triggers } if name == vname => Some(triggers),
                    _ => None,
                });
                let Some(triggers) = triggers else {
                    continue;
                };
                for group in triggers {
                    for atom in group {
                        if let TriggerAtom::Compare { left, .. } = atom {
                            if left.segments.len() == 2 {
                                let prop_name = &left.segments[0];
                                if let Some((_, p)) =
                                    comp.all_props().into_iter().find(|(_, p)| p.name == *prop_name)
                                {
                                    if let Some(ref te) = p.type_expr {
                                        if let Some((owner, TypeExpr::Union { variants })) =
                                            self.graph.resolve_type_expr(file, te)
                                        {
                                            if let Some(du) =
                                                extract_discriminated_union(self.graph, &owner, &variants)
                                            {
                                                return Some((prop_name.clone(), du));
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        None
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub(in crate::swift) enum SwiftDisplayVisibility {
    AlwaysVisible,
    AlwaysHidden,
    Conditional(String),
}

enum SwiftFontWeightExpr {
    None,
    Static(&'static str),
    DynamicNonOptional(String),
    DynamicOptional(String),
}

enum SwiftFontSizeExpr {
    None,
    Fixed(String),
    Optional(String),
}

pub(in crate::swift) fn parse_display_visible(expr: &Expr) -> Option<bool> {
    let s = expr.as_str_like()?.trim().to_ascii_lowercase();
    match s.as_str() {
        "none" => Some(false),
        "block"
        | "flex"
        | "inline"
        | "inline-block"
        | "inline-flex"
        | "grid"
        | "inline-grid"
        | "contents"
        | "flow-root"
        | "table"
        | "list-item" => Some(true),
        _ => None,
    }
}
