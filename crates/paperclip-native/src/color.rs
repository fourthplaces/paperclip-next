//! Perceptual OKLCH → Display P3 & sRGB color conversion with smooth chroma-reduction gamut mapping.
//!
//! Ensures shared Prism UI `oklch(L C H [/ A])` tokens lower accurately to wide-gamut Apple
//! `Color(.displayP3, ...)` on SwiftUI and gamut-mapped sRGB on Jetpack Compose / hex export,
//! never silently degrading to `Color.clear`.

use paperclip::ast::{CallArg, Expr};
use paperclip::lower::parse_hex_rgba;

/// Parsed perceptual OKLCH color `(L in 0..1, C >= 0, H in degrees, alpha in 0..1)`.
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct Oklch {
    pub l: f64,
    pub c: f64,
    pub h_deg: f64,
    pub alpha: f64,
}

/// Extract an [`Oklch`] color from a Paperclip [`Expr`] (`oklch(0.65 0.16 48)`,
/// `oklch(65% 0.16 48deg / 0.8)`, or `oklch(0.65, 0.16, 48)`).
pub fn parse_oklch(expr: &Expr) -> Option<Oklch> {
    match expr {
        Expr::FunctionCall { name, args } if name.eq_ignore_ascii_case("oklch") => {
            parse_oklch_args(args)
        }
        Expr::Raw(raw) => parse_oklch_str(raw),
        Expr::Str(raw) => parse_oklch_str(raw),
        _ => None,
    }
}

fn parse_oklch_args(args: &[CallArg]) -> Option<Oklch> {
    let vals = flatten_color_call_args(args);
    if vals.len() < 3 {
        return None;
    }
    let l = parse_lightness(vals[0])?;
    let c = parse_chroma(vals[1])?;
    let h_deg = parse_hue_deg(vals[2])?;
    let alpha = vals.get(3).and_then(|e| parse_alpha(e)).unwrap_or(1.0);
    Some(Oklch { l, c, h_deg, alpha })
}

fn parse_oklch_str(raw: &str) -> Option<Oklch> {
    let trimmed = raw.trim();
    let inner = trimmed
        .strip_prefix("oklch(")
        .or_else(|| trimmed.strip_prefix("OKLCH("))?
        .strip_suffix(')')?
        .trim();
    let (lch_part, alpha_part) = match inner.split_once('/') {
        Some((a, b)) => (a.trim(), Some(b.trim())),
        None => (inner, None),
    };
    let parts: Vec<&str> = lch_part
        .split(|c: char| c.is_ascii_whitespace() || c == ',')
        .filter(|s| !s.is_empty())
        .collect();
    if parts.len() < 3 {
        return None;
    }
    let l = parse_pct_or_unit(parts[0])?;
    let c = parts[1]
        .strip_suffix('%')
        .and_then(|s| s.parse::<f64>().ok().map(|v| v * 0.004))
        .or_else(|| parts[1].parse::<f64>().ok())?;
    let h_deg = parse_angle_str(parts[2])?;
    let alpha = alpha_part
        .or_else(|| parts.get(3).copied())
        .and_then(parse_pct_or_unit)
        .unwrap_or(1.0);
    Some(Oklch {
        l: l.clamp(0.0, 1.0),
        c: c.max(0.0),
        h_deg,
        alpha: alpha.clamp(0.0, 1.0),
    })
}

fn parse_pct_or_unit(s: &str) -> Option<f64> {
    if s.eq_ignore_ascii_case("none") {
        return Some(0.0);
    }
    let val = if let Some(p) = s.strip_suffix('%') {
        p.parse::<f64>().ok().map(|v| v / 100.0)?
    } else {
        s.parse::<f64>().ok()?
    };
    if !val.is_finite() {
        return None;
    }
    Some(val.clamp(0.0, 1.0))
}

fn parse_angle_str(s: &str) -> Option<f64> {
    if s.eq_ignore_ascii_case("none") {
        return Some(0.0);
    }
    let val = if let Some(v) = s.strip_suffix("deg") {
        v.parse::<f64>().ok()?
    } else if let Some(v) = s.strip_suffix("rad") {
        v.parse::<f64>().ok()?.to_degrees()
    } else if let Some(v) = s.strip_suffix("turn") {
        v.parse::<f64>().ok()? * 360.0
    } else {
        s.parse::<f64>().ok()?
    };
    val.is_finite().then_some(val.rem_euclid(360.0))
}

fn parse_lightness(expr: &Expr) -> Option<f64> {
    match expr {
        Expr::Measurement { value, unit } if unit == "%" && value.is_finite() => {
            Some((*value / 100.0).clamp(0.0, 1.0))
        }
        Expr::Number(n) | Expr::Measurement { value: n, .. } if n.is_finite() => {
            Some(n.clamp(0.0, 1.0))
        }
        other => other.as_str_like().and_then(parse_pct_or_unit),
    }
}

fn parse_chroma(expr: &Expr) -> Option<f64> {
    match expr {
        Expr::Measurement { value, unit } if unit == "%" && value.is_finite() => {
            Some((*value * 0.004).max(0.0))
        }
        Expr::Number(n) | Expr::Measurement { value: n, .. } if n.is_finite() => Some(n.max(0.0)),
        other => other.as_str_like().and_then(|s| {
            if s.eq_ignore_ascii_case("none") {
                return Some(0.0);
            }
            s.parse::<f64>()
                .ok()
                .filter(|v| v.is_finite())
                .map(|v| v.max(0.0))
        }),
    }
}

fn parse_hue_deg(expr: &Expr) -> Option<f64> {
    match expr {
        Expr::Measurement { value, unit } if unit == "rad" && value.is_finite() => {
            Some(value.to_degrees().rem_euclid(360.0))
        }
        Expr::Measurement { value, unit } if unit == "turn" && value.is_finite() => {
            Some((*value * 360.0).rem_euclid(360.0))
        }
        Expr::Number(n) | Expr::Measurement { value: n, .. } if n.is_finite() => {
            Some(n.rem_euclid(360.0))
        }
        other => other.as_str_like().and_then(parse_angle_str),
    }
}

fn parse_alpha(expr: &Expr) -> Option<f64> {
    parse_lightness(expr)
}

/// Convert OKLab `(L, a, b)` to linear sRGB `(r, g, b)` (Björn Ottosson exact matrices).
fn oklab_to_linear_srgb(l: f64, a: f64, b: f64) -> (f64, f64, f64) {
    let l_ = l + 0.3963377774 * a + 0.2158037573 * b;
    let m_ = l - 0.1055613458 * a - 0.0638541728 * b;
    let s_ = l - 0.0894841775 * a - 1.2914855480 * b;

    let l3 = l_ * l_ * l_;
    let m3 = m_ * m_ * m_;
    let s3 = s_ * s_ * s_;

    (
        4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3,
        -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3,
        -0.0041960863 * l3 - 0.7034186147 * m3 + 1.7076147010 * s3,
    )
}

/// Convert linear sRGB to linear Display P3 (CSS Color 4 exact D65 matrix).
fn linear_srgb_to_linear_p3(r: f64, g: f64, b: f64) -> (f64, f64, f64) {
    (
        0.822461969 * r + 0.177538031 * g,
        0.033194199 * r + 0.966805801 * g,
        0.017082631 * r + 0.072397441 * g + 0.910519928 * b,
    )
}

/// Standard sRGB / Display P3 gamma transfer function.
fn linear_to_gamma(x: f64) -> f64 {
    let x = x.clamp(0.0, 1.0);
    if x <= 0.0031308 {
        12.92 * x
    } else {
        1.055 * x.powf(1.0 / 2.4) - 0.055
    }
}

fn in_unit_gamut(r: f64, g: f64, b: f64) -> bool {
    const EPS: f64 = 1e-6;
    r >= -EPS && r <= 1.0 + EPS && g >= -EPS && g <= 1.0 + EPS && b >= -EPS && b <= 1.0 + EPS
}

fn gamut_map_oklch<F: Fn(f64, f64, f64) -> (f64, f64, f64)>(
    oklch: Oklch,
    to_linear: F,
) -> (f64, f64, f64) {
    if oklch.l <= 0.0 {
        return (0.0, 0.0, 0.0);
    }
    if oklch.l >= 1.0 {
        return (1.0, 1.0, 1.0);
    }
    let rad = oklch.h_deg.to_radians();
    let cos_h = rad.cos();
    let sin_h = rad.sin();
    let eval = |c: f64| to_linear(oklch.l, c * cos_h, c * sin_h);
    let (r, g, b) = eval(oklch.c);
    let (lr, lg, lb) = if in_unit_gamut(r, g, b) {
        (r, g, b)
    } else {
        let mut lo = 0.0;
        let mut hi = oklch.c;
        for _ in 0..22 {
            let mid = 0.5 * (lo + hi);
            let (mr, mg, mb) = eval(mid);
            if in_unit_gamut(mr, mg, mb) {
                lo = mid;
            } else {
                hi = mid;
            }
        }
        eval(lo)
    };
    (
        linear_to_gamma(lr),
        linear_to_gamma(lg),
        linear_to_gamma(lb),
    )
}

/// Convert [`Oklch`] to gamut-mapped gamma-encoded Display P3 `(r, g, b)` in `0..1`.
pub fn oklch_to_display_p3(oklch: Oklch) -> (f64, f64, f64) {
    gamut_map_oklch(oklch, |l, a, b| {
        let (sr, sg, sb) = oklab_to_linear_srgb(l, a, b);
        linear_srgb_to_linear_p3(sr, sg, sb)
    })
}

/// Convert [`Oklch`] to gamut-mapped gamma-encoded sRGB `(r, g, b)` in `0..1`.
pub fn oklch_to_srgb(oklch: Oklch) -> (f64, f64, f64) {
    gamut_map_oklch(oklch, oklab_to_linear_srgb)
}

/// Map a recognized CSS named color to its SwiftUI `Color.<name>` expression.
pub(crate) fn named_css_color_to_swift(s: &str) -> Option<&'static str> {
    match s.trim().to_ascii_lowercase().as_str() {
        "transparent" | "clear" => Some("Color.clear"),
        "black" => Some("Color.black"),
        "white" => Some("Color.white"),
        "gray" | "grey" => Some("Color.gray"),
        "red" => Some("Color.red"),
        "green" => Some("Color.green"),
        "blue" => Some("Color.blue"),
        "orange" => Some("Color.orange"),
        "yellow" => Some("Color.yellow"),
        "purple" => Some("Color.purple"),
        "pink" => Some("Color.pink"),
        "cyan" => Some("Color.cyan"),
        "indigo" => Some("Color.indigo"),
        "mint" => Some("Color.mint"),
        "teal" => Some("Color.teal"),
        "brown" => Some("Color.brown"),
        _ => None,
    }
}

/// Returns `true` if `s` is a recognized CSS named color supported by native emitters.
pub(crate) fn is_named_css_color(s: &str) -> bool {
    named_css_color_to_swift(s).is_some()
}

fn flatten_color_call_args(args: &[CallArg]) -> Vec<&Expr> {
    let mut flat: Vec<&Expr> = Vec::new();
    for a in args {
        match &a.value {
            Expr::Spaced(items) => flat.extend(items.iter()),
            other => flat.push(other),
        }
    }
    flat.into_iter()
        .filter(|e| e.as_str_like() != Some("/"))
        .collect()
}

fn parse_rgb_channel(expr: &Expr) -> Option<f64> {
    match expr {
        Expr::Measurement { value, unit } if unit == "%" && value.is_finite() => {
            Some((*value / 100.0).clamp(0.0, 1.0))
        }
        Expr::Number(n) | Expr::Measurement { value: n, .. } if n.is_finite() => {
            Some((*n / 255.0).clamp(0.0, 1.0))
        }
        other => other.as_str_like().and_then(|s| {
            let trimmed = s.trim();
            if let Some(p) = trimmed.strip_suffix('%') {
                p.parse::<f64>()
                    .ok()
                    .filter(|v| v.is_finite())
                    .map(|v| (v / 100.0).clamp(0.0, 1.0))
            } else {
                trimmed
                    .parse::<f64>()
                    .ok()
                    .filter(|v| v.is_finite())
                    .map(|v| (v / 255.0).clamp(0.0, 1.0))
            }
        }),
    }
}

/// Parse `rgb(...)` or `rgba(...)` in both legacy comma-separated (`rgba(0, 0, 0, 0.12)`)
/// and CSS Color 4 space-separated (`rgb(0 0 0 / 12%)`) syntax into normalized RGBA `(0..1)`.
pub(crate) fn parse_rgb_rgba_args(args: &[CallArg]) -> Option<(f64, f64, f64, f64)> {
    let vals = flatten_color_call_args(args);
    if vals.len() < 3 {
        return None;
    }
    let r = parse_rgb_channel(vals[0])?;
    let g = parse_rgb_channel(vals[1])?;
    let b = parse_rgb_channel(vals[2])?;
    let a = vals.get(3).and_then(|e| parse_alpha(e)).unwrap_or(1.0);
    Some((r, g, b, a))
}

/// Parse `hsl(...)` or `hsla(...)` in both comma-separated and CSS Color 4 space-separated
/// syntax into normalized sRGB RGBA `(0..1)`.
pub(crate) fn parse_hsl_hsla_args(args: &[CallArg]) -> Option<(f64, f64, f64, f64)> {
    let vals = flatten_color_call_args(args);
    if vals.len() < 3 {
        return None;
    }
    let h = parse_hue_deg(vals[0])?;
    let s = parse_lightness(vals[1])?;
    let l = parse_lightness(vals[2])?;
    let a = vals.get(3).and_then(|e| parse_alpha(e)).unwrap_or(1.0);
    let c = (1.0 - (2.0 * l - 1.0).abs()) * s;
    let h_prime = h / 60.0;
    let x = c * (1.0 - ((h_prime % 2.0) - 1.0).abs());
    let (r1, g1, b1) = if h_prime < 1.0 {
        (c, x, 0.0)
    } else if h_prime < 2.0 {
        (x, c, 0.0)
    } else if h_prime < 3.0 {
        (0.0, c, x)
    } else if h_prime < 4.0 {
        (0.0, x, c)
    } else if h_prime < 5.0 {
        (x, 0.0, c)
    } else {
        (c, 0.0, x)
    };
    let m = l - c / 2.0;
    Some((
        (r1 + m).clamp(0.0, 1.0),
        (g1 + m).clamp(0.0, 1.0),
        (b1 + m).clamp(0.0, 1.0),
        a,
    ))
}

fn parse_hex_rgba_extended(hex: &str) -> (f64, f64, f64, f64) {
    let h = hex.trim().trim_start_matches('#');
    if h.len() == 4 && h.is_ascii() {
        let expand = |i: usize| {
            let c = &h[i..i + 1];
            f64::from(u8::from_str_radix(&format!("{c}{c}"), 16).unwrap_or(0)) / 255.0
        };
        return (expand(0), expand(1), expand(2), expand(3));
    }
    parse_hex_rgba(hex)
}

/// Format an [`Expr`] color (`HexColor`, `rgb`/`rgba`, `hsl`/`hsla`, `oklch`, or CSS named color)
/// into a SwiftUI `Color(...)` literal.
pub fn swift_color_literal_from_expr(expr: &Expr) -> String {
    if let Some(ok) = parse_oklch(expr) {
        let (r, g, b) = oklch_to_display_p3(ok);
        return format!(
            "Color(.displayP3, red: {r:.4}, green: {g:.4}, blue: {b:.4}, opacity: {:.4})",
            ok.alpha
        );
    }
    match expr {
        Expr::HexColor(h) => {
            let (r, g, b, a) = parse_hex_rgba_extended(h);
            format!("Color(red: {r:.4}, green: {g:.4}, blue: {b:.4}, opacity: {a:.4})")
        }
        Expr::FunctionCall { name, args }
            if name.eq_ignore_ascii_case("rgba") || name.eq_ignore_ascii_case("rgb") =>
        {
            let (r, g, b, a) = parse_rgb_rgba_args(args).unwrap_or((0.0, 0.0, 0.0, 1.0));
            format!("Color(red: {r:.4}, green: {g:.4}, blue: {b:.4}, opacity: {a:.4})")
        }
        Expr::FunctionCall { name, args }
            if name.eq_ignore_ascii_case("hsla") || name.eq_ignore_ascii_case("hsl") =>
        {
            let (r, g, b, a) = parse_hsl_hsla_args(args).unwrap_or((0.0, 0.0, 0.0, 1.0));
            format!("Color(red: {r:.4}, green: {g:.4}, blue: {b:.4}, opacity: {a:.4})")
        }
        Expr::Keyword(k) | Expr::Str(k) => {
            named_css_color_to_swift(k).unwrap_or("Color.clear").to_string()
        }
        _ => "Color.clear".to_string(),
    }
}

/// Format an [`Expr`] color into a hex string (`#rrggbb`) for Dotwork Metal `.role(...)` tinting.
pub fn color_expr_to_hex(expr: &Expr) -> Option<String> {
    if let Some(ok) = parse_oklch(expr) {
        let (r, g, b) = oklch_to_srgb(ok);
        return Some(format!(
            "#{:02x}{:02x}{:02x}",
            (r * 255.0).round() as u8,
            (g * 255.0).round() as u8,
            (b * 255.0).round() as u8
        ));
    }
    match expr {
        Expr::HexColor(h) => Some(h.clone()),
        Expr::FunctionCall { name, args }
            if name.eq_ignore_ascii_case("rgba") || name.eq_ignore_ascii_case("rgb") =>
        {
            let (r, g, b, _) = parse_rgb_rgba_args(args)?;
            Some(format!(
                "#{:02x}{:02x}{:02x}",
                (r * 255.0).round() as u8,
                (g * 255.0).round() as u8,
                (b * 255.0).round() as u8
            ))
        }
        Expr::FunctionCall { name, args }
            if name.eq_ignore_ascii_case("hsla") || name.eq_ignore_ascii_case("hsl") =>
        {
            let (r, g, b, _) = parse_hsl_hsla_args(args)?;
            Some(format!(
                "#{:02x}{:02x}{:02x}",
                (r * 255.0).round() as u8,
                (g * 255.0).round() as u8,
                (b * 255.0).round() as u8
            ))
        }
        _ => None,
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use paperclip::parse_document;

    #[test]
    fn oklch_neutral_and_chromatic_convert_accurately_to_display_p3_and_srgb() {
        // Pure neutral white & dark warm stone
        let white = oklch_to_display_p3(Oklch {
            l: 1.0,
            c: 0.0,
            h_deg: 0.0,
            alpha: 1.0,
        });
        assert!((white.0 - 1.0).abs() < 1e-4 && (white.1 - 1.0).abs() < 1e-4 && (white.2 - 1.0).abs() < 1e-4);

        // Warm Prism amber accent (L=0.62, C=0.15, H=48)
        let doc = parse_document("public token accent = oklch(0.62 0.15 48)", "t.pc").unwrap();
        let expr = &doc.tokens[0].value;
        let swift = swift_color_literal_from_expr(expr);
        assert!(
            swift.starts_with("Color(.displayP3, red: "),
            "expected Display P3 Swift Color, got: {swift}"
        );
        let hex = color_expr_to_hex(expr).expect("hex");
        assert!(hex.starts_with('#') && hex.len() == 7, "expected #rrggbb, got: {hex}");

        // Alpha syntax: oklch(0.5 0.18 250 / 0.5)
        let doc_a = parse_document("public token tint = oklch(50% 0.18 250deg / 50%)", "t.pc").unwrap();
        let ok = parse_oklch(&doc_a.tokens[0].value).expect("parse alpha oklch");
        assert!((ok.l - 0.5).abs() < 1e-4);
        assert!((ok.alpha - 0.5).abs() < 1e-4);
    }

    #[test]
    fn rgb_color4_hsl_short_hex_and_named_colors_lower_to_swift_color() {
        let doc_rgb4 = parse_document("public token s = rgb(0 0 0 / 12%)", "t.pc").unwrap();
        assert_eq!(
            swift_color_literal_from_expr(&doc_rgb4.tokens[0].value),
            "Color(red: 0.0000, green: 0.0000, blue: 0.0000, opacity: 0.1200)"
        );

        let doc_hsl = parse_document("public token h = hsla(0, 100%, 50%, 0.5)", "t.pc").unwrap();
        assert_eq!(
            swift_color_literal_from_expr(&doc_hsl.tokens[0].value),
            "Color(red: 1.0000, green: 0.0000, blue: 0.0000, opacity: 0.5000)"
        );

        let doc_hex4 = parse_document("public token x = #0003", "t.pc").unwrap();
        assert_eq!(
            swift_color_literal_from_expr(&doc_hex4.tokens[0].value),
            "Color(red: 0.0000, green: 0.0000, blue: 0.0000, opacity: 0.2000)"
        );

        let doc_named = parse_document("public token k = black", "t.pc").unwrap();
        assert_eq!(
            swift_color_literal_from_expr(&doc_named.tokens[0].value),
            "Color.black"
        );
    }
}
