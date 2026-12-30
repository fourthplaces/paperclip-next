use super::*;

mod motion_tests {
    use super::*;
    use paperclip::MemoryFileLoader;

    #[cfg(target_os = "macos")]
    fn assert_swiftc_typechecks(temp_name: &str, swift: &str) {
        let tmp = std::env::temp_dir().join(format!("{}_{temp_name}", std::process::id()));
        std::fs::write(&tmp, swift).expect("write temp swift file");
        let sdk_out = std::process::Command::new("xcrun")
            .args(["--show-sdk-path"])
            .output();
        if let Ok(sdk) = sdk_out {
            if sdk.status.success() {
                let sdk_path = String::from_utf8_lossy(&sdk.stdout).trim().to_string();
                let status = std::process::Command::new("swiftc")
                    .args([
                        "-typecheck",
                        "-swift-version",
                        "6",
                        "-sdk",
                        &sdk_path,
                        tmp.to_str().unwrap(),
                    ])
                    .output()
                    .expect("run swiftc");
                let _ = std::fs::remove_file(&tmp);
                assert!(
                    status.status.success(),
                    "Generated SwiftUI failed `swiftc -typecheck -swift-version 6`!\nstderr:\n{}\n\nGenerated Swift:\n{swift}",
                    String::from_utf8_lossy(&status.stderr)
                );
                return;
            }
        }
        let _ = std::fs::remove_file(&tmp);
    }

    #[cfg(not(target_os = "macos"))]
    fn assert_swiftc_typechecks(_temp_name: &str, _swift: &str) {}

    #[test]
    fn swiftui_emits_distinct_viewbuilder_params_for_multi_named_slots() {
        let src = r#"
target swiftui
public component ModalShell {
  prop title: string = "Confirm"
  render VStack root {
    slot header {
      Text { text title }
    }
    slot children {
      Text { text "Body" }
    }
    slot footer {
      Text { text "OK" }
    }
  }
}
"#;
        let loader = MemoryFileLoader::default().with_file("modal.pc", src);
        let graph = PcGraph::load("modal.pc", &loader).unwrap();
        let swift = compile_swiftui(&graph).unwrap().swift;
        assert!(
            swift.contains("public struct ModalShell<HeaderContent: View, FooterContent: View, Content: View>: View"),
            "missing multi-slot generics:\n{swift}"
        );
        assert!(swift.contains("@ViewBuilder header: @escaping () -> HeaderContent"));
        assert!(swift.contains("@ViewBuilder footer: @escaping () -> FooterContent"));
        assert!(swift.contains("@ViewBuilder content: @escaping () -> Content"));
        assert!(swift.contains("header()"));
        assert!(swift.contains("footer()"));
        assert!(swift.contains("content()"));
        assert!(
            swift.contains("where HeaderContent == AnyView, FooterContent == AnyView, Content == AnyView"),
            "missing multi-slot convenience default extension:\n{swift}"
        );
    }

    #[test]
    fn swiftui_lowers_blend_time_keyframe_animator_transition_extends_and_prop_scrub_with_zero_prop_leakage() {
        let motion_src = r#"
public token springBounce = spring(duration: 0.48s, bounce: 0.24)
public transition hoverLift {
  motion: spring(duration: 0.35s, bounce: 0.18)
}
"#;
        let card_src = r#"
target swiftui
import "./motion.pc" as motion

public component OrbitalCard {
  prop title = "Ignition"
  prop progress = 0.5

  variant expanded
  variant lift
  variant peak

  transition * <-> expanded extends motion.hoverLift

  blend time pulse {
    duration: 2.0s
    loop: infinite
    0% -> *
    40% -> lift with easeOut
    75% -> peak with motion.springBounce
    100% -> * with linear
  }

  render VStack root {
    style {
      padding: 16px
      opacity: 0.9
      transform: translateY(0px) scale(1)
    }
    style variant expanded {
      opacity: 1
    }
    style variant lift {
      transform: translateY(-6px) scale(1.02)
    }
    style variant peak {
      transform: translateY(-14px) scale(1.05)
      opacity: 1
    }

    Circle orb {
      style {
        width: 32px
        height: 32px
        transform: rotate(0deg)
      }
      style variant peak {
        transform: rotate(225deg)
      }
    }

    Text heading {
      text title
    }
  }
}

public component GaugeBar {
  prop progress = 0.4
  variant mid
  variant full

  blend progress {
    0 -> *
    0.5 -> mid
    1 -> full
  }

  render RoundedRectangle bar {
    style {
      width: 200px
      height: 12px
      opacity: 0.3
      scale: 0.9
    }
    style variant mid {
      opacity: 0.75
      scale: 1.0
    }
    style variant full {
      opacity: 1.0
      scale: 1.05
    }
  }
}

public component TriggerPulse {
  variant launched
  variant pop

  blend time burst {
    when: launched
    duration: 0.8s
    loop: once
    0% -> *
    50% -> pop with easeOut
    100% -> *
  }

  render Circle dot {
    style {
      width: 24px
      height: 24px
      scale: 1.0
    }
    style variant pop {
      scale: 1.35
    }
  }
}

public component PingPongBadge {
  variant glow

  blend time sway {
    duration: 1.2s
    loop: pingpong
    0% -> *
    100% -> glow with easeInOut
  }

  render Capsule pill {
    style {
      width: 80px
      height: 28px
      opacity: 0.6
    }
    style variant glow {
      opacity: 1.0
    }
  }
}
"#;
        let loader = MemoryFileLoader::default()
            .with_file("motion.pc", motion_src)
            .with_file("orbital.pc", card_src);
        let graph = PcGraph::load("orbital.pc", &loader).expect("load orbital.pc");
        let out = compile_swiftui_with_options(
            &graph,
            &SwiftUiOptions {
                emit_previews: false,
                ..Default::default()
            },
        )
        .expect("compile swiftui");

        let swift = &out.swift;
        // 1. Zero prop leakage: `lift` & `peak` & `full` are NEVER Swift struct properties or init params!
        assert!(!swift.contains("var lift: Bool"), "blend pose leaked into Swift struct:\n{swift}");
        assert!(!swift.contains("var peak: Bool"), "blend pose leaked into Swift struct:\n{swift}");
        assert!(!swift.contains("var full: Bool"), "blend pose leaked into Swift struct:\n{swift}");
        assert!(swift.contains("var expanded: Bool"), "real state variant missing:\n{swift}");

        // 2. Native SwiftUI KeyframeAnimator + multi-child KeyframeTracks + SpringKeyframe + LinearKeyframe!
        assert!(swift.contains("private struct _PcKeyframes: Sendable"), "missing _PcKeyframes:\n{swift}");
        assert!(swift.contains("KeyframeAnimator(initialValue: _PcKeyframes()"), "missing KeyframeAnimator:\n{swift}");
        assert!(swift.contains("KeyframeTrack(\\.rootOffsetY)"), "missing rootOffsetY track:\n{swift}");
        assert!(swift.contains("KeyframeTrack(\\.orb1Rotation)"), "missing child orb rotation track:\n{swift}");
        assert!(swift.contains("SpringKeyframe("), "missing SpringKeyframe:\n{swift}");
        assert!(swift.contains("LinearKeyframe("), "missing LinearKeyframe:\n{swift}");
        assert!(swift.contains("@Environment(\\.accessibilityReduceMotion)"), "missing reduce motion:\n{swift}");

        // 3. `transition * <-> expanded extends motion.hoverLift` -> `.animation(.spring(...), value: expanded)`!
        assert!(
            swift.contains(".animation(.spring(duration: 0.35, bounce: 0.18), value: expanded)"),
            "missing inherited SwiftUI spring animation:\n{swift}"
        );

        // 4. Multi-stop `blend progress` -> Self._pcEvalStops piecewise lerp; `when: + once` -> trigger overload; `pingpong` -> mirrored return track!
        assert!(
            swift.contains("Self._pcEvalStops(Double(progress), [(0.0, 0.3), (0.5, 0.75), (1.0, 1.0)])"),
            "missing 3-stop piecewise prop interpolation:\n{swift}"
        );
        assert!(
            swift.contains("KeyframeAnimator(initialValue: _PcKeyframes(), trigger: _pcReduceMotion ? false : launched)"),
            "missing native one-shot trigger overload for `when: + loop: once`:\n{swift}"
        );
        assert!(
            swift.contains("CubicKeyframe(1.0, duration: 1.2)")
                && swift.contains("CubicKeyframe(0.6, duration: 1.2)"),
            "missing mirrored return leg for `loop: pingpong`:\n{swift}"
        );

        // 5. Real Apple `swiftc -typecheck` verification on macOS when Xcode SDK is available!
        assert_swiftc_typechecks("dotwork_swiftui_motion_proof.swift", swift);
    }

    #[test]
    fn swiftui_lowers_directional_padding_edges_cleanly() {
        let src = r#"
target swiftui

public component PillTag {
  render HStack root {
    style {
      paddingInline: 16px
      paddingBlock: 8px
      paddingTop: 4px
    }
    Text label {
      text "Lumen"
    }
  }
}
"#;
        let loader = MemoryFileLoader::default().with_file("pill.pc", src);
        let graph = PcGraph::load("pill.pc", &loader).expect("load pill.pc");
        let out = compile_swiftui_with_options(
            &graph,
            &SwiftUiOptions {
                emit_previews: false,
                ..Default::default()
            },
        )
        .expect("compile swiftui");
        let swift = &out.swift;
        assert!(swift.contains(".padding(.horizontal, CGFloat(16))"), "{swift}");
        assert!(swift.contains(".padding(.vertical, CGFloat(8))"), "{swift}");
        assert!(swift.contains(".padding(.top, CGFloat(4))"), "{swift}");
    }

    #[test]
    fn swiftui_emits_multiple_overrides_in_declared_init_order() {
        let src = r#"
target swiftui

public component Card {
  render VStack cardRoot {
    HStack moreBtn {
      Text btnLabel {
        style {
          fontSize: 11px
        }
        text "Go"
      }
    }
  }
}

public component Screen {
  render VStack {
    Card c1 {
      override btnLabel {
        style {
          fontSize: 13px
        }
      }
      override moreBtn {
        style {
          fontSize: 15px
        }
      }
    }
  }
}
"#;
        let loader = MemoryFileLoader::default().with_file("card.pc", src);
        let graph = PcGraph::load("card.pc", &loader).expect("load card.pc");
        let out = compile_swiftui_with_options(
            &graph,
            &SwiftUiOptions {
                emit_previews: false,
                ..Default::default()
            },
        )
        .expect("compile swiftui");
        let swift = &out.swift;
        let call_idx = swift
            .find("CardOverrides(")
            .expect("expected CardOverrides(...) call");
        let call_slice = &swift[call_idx..];
        let more_idx = call_slice
            .find("moreBtn:")
            .expect("expected moreBtn override arg");
        let label_idx = call_slice
            .find("btnLabel:")
            .expect("expected btnLabel override arg");
        assert!(
            more_idx < label_idx,
            "SwiftUI Overrides(...) must emit `moreBtn` before `btnLabel` to match init parameter order:\n{call_slice}"
        );
    }

    #[test]
    fn swiftui_wraps_scalar_padding_token_in_edge_insets_and_keeps_calc_lengths_numeric() {
        let tokens = r#"
target html
public token space6 14px
public token panelW 256px
"#;
        let panel = r#"
target html
import "./tokens.pc" as t

public component Panel {
  render div root {
    style {
      padding: t.space6
      width: calc(100% - 24px)
      height: 100%
    }
    text "Panel"
  }
}
"#;
        let loader = MemoryFileLoader::default()
            .with_file("tokens.pc", tokens)
            .with_file("panel.pc", panel);
        let graph = PcGraph::load("panel.pc", &loader).expect("load panel.pc");
        let out = compile_swiftui_with_options(
            &graph,
            &SwiftUiOptions {
                emit_previews: false,
                ..Default::default()
            },
        )
        .expect("compile html-mode panel.pc to swiftui");
        assert!(
            out.swift.contains("EdgeInsets(top: "),
            "expected scalar padding token wrapped in EdgeInsets:\n{}",
            out.swift
        );
        assert!(
            !out.swift.contains("\"calc("),
            "calc(...) length must lower to CGFloat, never a String literal:\n{}",
            out.swift
        );
    }

    #[test]
    fn swiftui_wires_component_signals_into_button_textfield_and_containers() {
        let src = r#"
target swiftui

public component SearchRow {
  prop query: string = ""
  signal queryChanged(value: string)
  signal queryCommitted(value: string)
  signal deleted
  signal rowTapped

  render HStack root {
    on press -> rowTapped
    TextField searchIn (placeholder: "Search...", value: query) {
      on input -> queryChanged
      on commit -> queryCommitted
    }
    Button delBtn (label: "Delete") {
      on press -> deleted
    }
  }
}
"#;
        let loader = MemoryFileLoader::default().with_file("row.pc", src);
        let graph = PcGraph::load("row.pc", &loader).expect("load row.pc");
        let out = compile_swiftui_with_options(
            &graph,
            &SwiftUiOptions {
                emit_previews: false,
                ..Default::default()
            },
        )
        .expect("compile swiftui");
        assert!(out.swift.contains("var onQueryChanged: ((String) -> Void)?"), "missing signal prop:\n{}", out.swift);
        assert!(out.swift.contains("var onDeleted: (() -> Void)?"), "missing deleted prop:\n{}", out.swift);
        assert!(out.swift.contains("Binding(get: { query }, set: { onQueryChanged?($0) })"), "TextField binding missing:\n{}", out.swift);
        assert!(out.swift.contains(".onSubmit { onQueryCommitted?(query) }"), "TextField onSubmit missing:\n{}", out.swift);
        assert!(out.swift.contains("action: { onDeleted?() }"), "Button action missing:\n{}", out.swift);
        assert!(out.swift.contains(".disabled(deletedDisabled)"), "Button disabled missing:\n{}", out.swift);
        assert!(out.swift.contains(".onTapGesture { onRowTapped?() }"), "Container tap missing:\n{}", out.swift);
        // Should NOT synthesize duplicate legacy interaction params when explicit `on ... -> ...` is present
        assert!(!out.swift.contains("onDelBtn"), "must not emit duplicate legacy button callback:\n{}", out.swift);
    }

    #[test]
    fn swiftui_emits_valid_multiline_directives_for_input_pointer_and_hover_variants() {
        let src = r#"
target swiftui

public component Row {
  prop title: string = "Hello"
  variant finePointer trigger { input.pointer == "fine" }
  variant coarsePointer trigger { input.pointer == "coarse" }
  variant noPointer trigger { input.pointer == "none" }
  variant canHover trigger { input.hover == true }
  variant hoverShorthand trigger { input.hover }
  variant noHover trigger { input.hover == false }
  variant notHoverable trigger { input.hover != true }
  variant desktopMouse trigger { input.pointer == "fine" + input.hover == true }
  variant touchOrNoHover trigger { input.pointer == "coarse", input.hover == false }

  render VStack root {
    style { padding: 16px }
    style variant finePointer { padding: 8px }
    style variant coarsePointer { padding: 20px }
    style variant noPointer { opacity: 0.5 }
    style variant canHover { opacity: 0.95 }
    style variant noHover { opacity: 1.0 }
    style variant notHoverable { opacity: 0.9 }
    style variant desktopMouse { width: 320px }
    style variant touchOrNoHover { width: 280px }
    Text words { text title }
  }
}
"#;
        let loader = MemoryFileLoader::default().with_file("row.pc", src);
        let graph = PcGraph::load("row.pc", &loader).expect("load row.pc");
        let out = compile_swiftui_with_options(
            &graph,
            &SwiftUiOptions {
                emit_previews: false,
                ..Default::default()
            },
        )
        .expect("compile swiftui");
        let swift = &out.swift;

        // Every `#if`, `#else`, and `#endif` directive must occupy its own line so `swiftc`
        // never rejects them with "extra tokens following conditional compilation directive".
        let mut if_count = 0usize;
        let mut else_count = 0usize;
        let mut endif_count = 0usize;
        for line in swift.lines() {
            let trimmed = line.trim();
            if trimmed.contains("#if") {
                assert!(
                    trimmed.starts_with("#if "),
                    "tokens before `#if` on line: {line:?}\n{swift}"
                );
                assert!(
                    !trimmed.contains('{') && !trimmed.contains('}'),
                    "extra tokens on `#if` line: {line:?}\n{swift}"
                );
                if_count += 1;
            }
            if trimmed.contains("#else") {
                assert_eq!(
                    trimmed, "#else",
                    "extra tokens on `#else` line: {line:?}\n{swift}"
                );
                else_count += 1;
            }
            if trimmed.contains("#endif") {
                assert_eq!(
                    trimmed, "#endif",
                    "extra tokens on `#endif` line: {line:?}\n{swift}"
                );
                endif_count += 1;
            }
        }
        assert_eq!(if_count, 11, "expected 11 #if directives:\n{swift}");
        assert_eq!(else_count, 11, "expected 11 #else directives:\n{swift}");
        assert_eq!(endif_count, 11, "expected 11 #endif directives:\n{swift}");
        assert_eq!(swift.matches("#if os(macOS)").count(), 8, "{swift}");
        assert_eq!(swift.matches("#if os(iOS)").count(), 2, "{swift}");
        assert_eq!(swift.matches("#if os(tvOS) || os(watchOS)").count(), 1, "{swift}");
        assert!(swift.contains("private var finePointer: Bool"), "{swift}");
        assert!(swift.contains("private var coarsePointer: Bool"), "{swift}");
        assert!(swift.contains("private var noPointer: Bool"), "{swift}");
        assert!(swift.contains("private var canHover: Bool"), "{swift}");
        assert!(swift.contains("private var hoverShorthand: Bool"), "{swift}");
        assert!(swift.contains("private var noHover: Bool"), "{swift}");
        assert!(swift.contains("private var notHoverable: Bool"), "{swift}");
        assert!(swift.contains("private var desktopMouse: Bool"), "{swift}");
        assert!(swift.contains("private var touchOrNoHover: Bool"), "{swift}");
        // `noHover` must be complementary to `canHover` (false on macOS, true elsewhere).
        let no_hover_start = swift.find("private var noHover: Bool").expect("noHover");
        let no_hover_slice = &swift[no_hover_start..no_hover_start + 160];
        assert!(
            no_hover_slice.contains("#if os(macOS)") && no_hover_slice.contains("return false"),
            "noHover must return false on macOS:\n{no_hover_slice}"
        );

        assert_swiftc_typechecks("dotwork_swiftui_input_pointer_hover_proof.swift", swift);
    }

    #[test]
    fn swiftui_lowers_string_optional_numeric_array_and_member_prop_triggers_to_valid_swift6() {
        let src = r#"
target swiftui

token zeroGap = 0px
token defaultFlag = false

public type Subtitle = string
public type Leaf = {
  title: string
}
public type CardMeta = {
  subtitle: string
  note?: string
  leaf: Leaf
}

public component Row {
  prop detail: string = ""
  prop untyped = ""
  prop gap = var(zeroGap)
  prop flag = var(defaultFlag)
  prop note?: string
  prop tyOptNote: string?
  prop active: bool = false
  prop optActive?: bool
  prop count: int = 0
  prop optCount?: int
  prop tags: string[]
  prop optTags?: string[]
  prop aliasSub: Subtitle = ""
  prop meta: CardMeta = { subtitle: "", leaf: { title: "" } }
  prop optMeta?: CardMeta

  variant hasDetail trigger { detail }
  variant hasUntyped trigger { untyped }
  variant hasGap trigger { gap }
  variant isFlag trigger { flag }
  variant hasNote trigger { note }
  variant hasTyOptNote trigger { tyOptNote }
  variant isActive trigger { active }
  variant isOptActive trigger { optActive }
  variant hasCount trigger { count }
  variant hasOptCount trigger { optCount }
  variant hasTags trigger { tags }
  variant hasOptTags trigger { optTags }
  variant hasAliasSub trigger { aliasSub }
  variant hasMetaSub trigger { meta.subtitle }
  variant hasMetaNote trigger { meta.note }
  variant hasOptMetaSub trigger { optMeta.subtitle }
  variant hasOptMetaLeafTitle trigger { optMeta.leaf.title }
  variant detailAndActive trigger { detail + active }

  render VStack root {
    Text words {
      style { opacity: 0.5 }
      style variant hasDetail { opacity: 1 }
      text detail
    }
  }
}
"#;
        let loader = MemoryFileLoader::default().with_file("row.pc", src);
        let graph = PcGraph::load("row.pc", &loader).expect("load row.pc");
        let out = compile_swiftui_with_options(
            &graph,
            &SwiftUiOptions {
                emit_previews: false,
                ..Default::default()
            },
        )
        .expect("compile swiftui");
        let swift = &out.swift;

        assert!(swift.contains("private var hasDetail: Bool { !detail.isEmpty }"), "{swift}");
        assert!(swift.contains("private var hasUntyped: Bool { !untyped.isEmpty }"), "{swift}");
        assert!(swift.contains("private var hasGap: Bool { gap != 0 }"), "{swift}");
        assert!(swift.contains("private var isFlag: Bool { flag }"), "{swift}");
        assert!(swift.contains(r#"private var hasNote: Bool { !(note ?? "").isEmpty }"#), "{swift}");
        assert!(swift.contains(r#"private var hasTyOptNote: Bool { !(tyOptNote ?? "").isEmpty }"#), "{swift}");
        assert!(swift.contains("private var isActive: Bool { active }"), "{swift}");
        assert!(swift.contains("private var isOptActive: Bool { optActive == true }"), "{swift}");
        assert!(swift.contains("private var hasCount: Bool { count != 0 }"), "{swift}");
        assert!(swift.contains("private var hasOptCount: Bool { (optCount ?? 0) != 0 }"), "{swift}");
        assert!(swift.contains("private var hasTags: Bool { !tags.isEmpty }"), "{swift}");
        assert!(swift.contains("private var hasOptTags: Bool { !(optTags ?? []).isEmpty }"), "{swift}");
        assert!(swift.contains("private var hasAliasSub: Bool { !aliasSub.isEmpty }"), "{swift}");
        assert!(swift.contains("private var hasMetaSub: Bool { !meta.subtitle.isEmpty }"), "{swift}");
        assert!(swift.contains(r#"private var hasMetaNote: Bool { !(meta.note ?? "").isEmpty }"#), "{swift}");
        assert!(swift.contains(r#"private var hasOptMetaSub: Bool { !(optMeta?.subtitle ?? "").isEmpty }"#), "{swift}");
        assert!(swift.contains(r#"private var hasOptMetaLeafTitle: Bool { !(optMeta?.leaf.title ?? "").isEmpty }"#), "{swift}");
        assert!(swift.contains("private var detailAndActive: Bool { !detail.isEmpty && active }"), "{swift}");

        assert_swiftc_typechecks("dotwork_swiftui_string_trigger_proof.swift", swift);
    }

    #[test]
    fn swiftui_lowers_stack_align_items_across_hstack_vstack_lazy_zstack_mixins_and_variants() {
        let src = r#"
target swiftui

public token topAlign = flex-start

public style bottomAlignedRow {
  align-items: flex-end
}

public component StackAlignmentMatrix {
  prop trailing?: string
  variant topAligned
  variant rightAligned
  variant pinnedTop
  variant stretched

  render VStack root {
    style { alignItems: leading; gap: 12px }
    style variant rightAligned { alignItems: trailing }

    HStack topRow {
      style { gap: 8px; alignItems: flex-start }
      Text a { text "One" }
      Text b { text "Two" }
    }

    VStack centeredCol {
      style { gap: 12px; alignItems: center }
      Text c { text "Centered" }
    }

    HStack mixinRow {
      style extends bottomAlignedRow { gap: 6px }
      Text d { text "Bottom" }
    }

    HStack overriddenMixinRow {
      style extends bottomAlignedRow {
        alignItems: flex-start
        gap: 6px
      }
      Text e { text "Local camelCase overrides mixin kebab-case" }
    }

    HStack baselineRow {
      style { alignItems: baseline }
      Text f { text "Baseline" }
    }

    HStack lastBaselineRow {
      style { align-items: last-baseline }
      Text g { text "LastBaseline" }
    }

    HStack variantRow {
      style { alignItems: center; gap: 4px }
      style variant topAligned { alignItems: flex-start }
      Text h { text "Variant" }
    }

    HStack stretchResetRow {
      style { alignItems: flex-start; gap: 4px }
      style variant stretched { alignItems: stretch }
      Text s { text "StretchReset" }
    }

    HStack tokenRow {
      style { alignItems: var(topAlign) }
      Text i { text "Token" }
    }

    HStack defaultRow {
      style { gap: 8px }
      Text j { text "Default" }
    }

    LazyHStack lazyRow {
      style { alignItems: flex-start; gap: 8px }
      Text { text "LazyH" }
    }

    LazyVStack lazyCol {
      style { alignItems: flex-end; gap: 4px }
      Text { text "LazyV" }
    }

    ZStack overlay {
      style { alignItems: flex-start; justifyContent: flex-end }
      Text { text "TopTrailing" }
    }

    ZStack variantOverlay {
      style { alignItems: center; justifyContent: flex-end }
      style variant pinnedTop { alignItems: flex-start }
      Text { text "VariantZStack" }
    }

    ZStack defaultOverlay {
      Text { text "Centered" }
    }
  }
}
"#;
        let loader = MemoryFileLoader::default().with_file("row.pc", src);
        let graph = PcGraph::load("row.pc", &loader).expect("load row.pc");
        let out = compile_swiftui_with_options(
            &graph,
            &SwiftUiOptions {
                emit_previews: false,
                ..Default::default()
            },
        )
        .expect("compile swiftui");
        let swift = &out.swift;

        assert!(
            swift.contains("VStack(alignment: (rightAligned ? .trailing : .leading), spacing: CGFloat(12))"),
            "optional prop named `trailing?` must not drop variant `alignItems: trailing`:\n{swift}"
        );
        assert!(
            swift.contains("HStack(alignment: .top, spacing: CGFloat(8))"),
            "expected HStack alignItems: flex-start -> .top:\n{swift}"
        );
        assert!(
            swift.contains("VStack(alignment: .center, spacing: CGFloat(12))"),
            "expected VStack alignItems: center -> .center:\n{swift}"
        );
        assert!(
            swift.contains("HStack(alignment: .bottom, spacing: CGFloat(6))"),
            "expected HStack extended mixin align-items: flex-end -> .bottom:\n{swift}"
        );
        assert!(
            swift.contains("HStack(alignment: .top, spacing: CGFloat(6))"),
            "local camelCase alignItems must override inherited kebab-case mixin:\n{swift}"
        );
        assert!(
            swift.contains("HStack(alignment: .firstTextBaseline)"),
            "expected HStack alignItems: baseline -> .firstTextBaseline:\n{swift}"
        );
        assert!(
            swift.contains("HStack(alignment: .lastTextBaseline)"),
            "expected HStack align-items: last-baseline -> .lastTextBaseline:\n{swift}"
        );
        assert!(
            swift.contains("HStack(alignment: (topAligned ? .top : .center), spacing: CGFloat(4))"),
            "expected variant HStack alignment ternary:\n{swift}"
        );
        assert!(
            swift.contains("HStack(alignment: (stretched ? .center : .top), spacing: CGFloat(4))"),
            "expected stretch variant reset back to .center:\n{swift}"
        );
        assert!(
            swift.contains("HStack(alignment: .top)"),
            "expected token-referenced HStack alignment -> .top:\n{swift}"
        );
        assert!(
            swift.contains("HStack(alignment: .center, spacing: CGFloat(8))"),
            "expected default HStack alignment -> .center:\n{swift}"
        );
        assert!(
            swift.contains("LazyHStack(alignment: .top, spacing: CGFloat(8))"),
            "expected LazyHStack alignItems: flex-start -> .top:\n{swift}"
        );
        assert!(
            swift.contains("LazyVStack(alignment: .trailing, spacing: CGFloat(4))"),
            "expected LazyVStack alignItems: flex-end -> .trailing:\n{swift}"
        );
        assert!(
            swift.contains("ZStack(alignment: .topTrailing)"),
            "expected ZStack alignItems/justifyContent -> .topTrailing:\n{swift}"
        );
        assert!(
            swift.contains("ZStack(alignment: (pinnedTop ? .topTrailing : .trailing))"),
            "expected ZStack variant alignment preserving orthogonal justifyContent axis:\n{swift}"
        );
        assert!(
            swift.contains("ZStack {\n"),
            "expected default ZStack without explicit alignment arg:\n{swift}"
        );

        assert_swiftc_typechecks("dotwork_swiftui_stack_alignment_proof.swift", swift);
    }

    #[test]
    fn swiftui_stack_alignment_supports_element_args_and_css_keyword_variants() {
        assert_eq!(swift_vertical_alignment("flex-start"), Some(".top"));
        assert_eq!(swift_vertical_alignment("flex-end"), Some(".bottom"));
        assert_eq!(swift_vertical_alignment("center"), Some(".center"));
        assert_eq!(swift_vertical_alignment("first baseline"), Some(".firstTextBaseline"));
        assert_eq!(swift_vertical_alignment("last-baseline"), Some(".lastTextBaseline"));
        assert_eq!(swift_vertical_alignment("stretch"), None);

        assert_eq!(swift_horizontal_alignment("flex-start"), Some(".leading"));
        assert_eq!(swift_horizontal_alignment("center"), Some(".center"));
        assert_eq!(swift_horizontal_alignment("flex-end"), Some(".trailing"));
        assert_eq!(swift_horizontal_alignment("stretch"), None);

        assert_eq!(swift_zstack_alignment(Some("flex-start"), None), Some(".top"));
        assert_eq!(
            swift_zstack_alignment(Some("flex-end"), Some("flex-start")),
            Some(".bottomLeading")
        );
        assert_eq!(swift_zstack_alignment(Some("topLeading"), None), Some(".topLeading"));
        assert_eq!(swift_zstack_alignment(Some("stretch"), None), None);

        let src = r#"
target swiftui

public component ArgAlignments {
  render VStack(alignment: "trailing") {
    HStack(alignment: "bottom") {
      Text { text "ArgBottom" }
    }
    HStack(alignment: "bottom") {
      style { alignItems: flex-start }
      Text { text "StyleWins" }
    }
    ZStack(alignment: "bottomLeading") {
      Text { text "ZArg" }
    }
  }
}
"#;
        let loader = MemoryFileLoader::default().with_file("args.pc", src);
        let graph = PcGraph::load("args.pc", &loader).expect("load args.pc");
        let out = compile_swiftui_with_options(
            &graph,
            &SwiftUiOptions {
                emit_previews: false,
                ..Default::default()
            },
        )
        .expect("compile swiftui");
        let swift = &out.swift;
        assert!(swift.contains("VStack(alignment: .trailing)"), "{swift}");
        assert!(swift.contains("HStack(alignment: .bottom)"), "{swift}");
        assert!(swift.contains("HStack(alignment: .top)"), "{swift}");
        assert!(swift.contains("ZStack(alignment: .bottomLeading)"), "{swift}");
    }

    #[test]
    fn swift_button_style_resolver_maps_aliases_passes_custom_and_rejects_invalid() {
        assert_eq!(resolve_swift_button_style("borderedProminent"), Some(".borderedProminent".to_string()));
        assert_eq!(resolve_swift_button_style("prominent"), Some(".borderedProminent".to_string()));
        assert_eq!(resolve_swift_button_style("primary"), Some(".borderedProminent".to_string()));
        assert_eq!(resolve_swift_button_style("bordered"), Some(".bordered".to_string()));
        assert_eq!(resolve_swift_button_style("secondary"), Some(".bordered".to_string()));
        assert_eq!(resolve_swift_button_style("borderless"), Some(".borderless".to_string()));
        assert_eq!(resolve_swift_button_style("plain"), Some(".plain".to_string()));
        assert_eq!(resolve_swift_button_style("automatic"), Some(".automatic".to_string()));
        assert_eq!(resolve_swift_button_style("link"), Some(".link".to_string()));
        assert_eq!(resolve_swift_button_style("brandPrimary"), Some(".brandPrimary".to_string()));
        assert_eq!(resolve_swift_button_style(".brandPrimary"), Some(".brandPrimary".to_string()));
        assert_eq!(resolve_swift_button_style("brand-primary"), Some(".brandPrimary".to_string()));
        assert_eq!(resolve_swift_button_style("default"), Some(".`default`".to_string()));
        // Explicit dot-prefixed Swift static members bypass portable semantic aliases.
        assert_eq!(resolve_swift_button_style(".primary"), Some(".primary".to_string()));
        assert_eq!(resolve_swift_button_style(".secondary"), Some(".secondary".to_string()));
        // Invalid Swift static-member syntax must be rejected.
        assert_eq!(resolve_swift_button_style(""), None);
        assert_eq!(resolve_swift_button_style("   "), None);
        assert_eq!(resolve_swift_button_style("_"), None);
        assert_eq!(resolve_swift_button_style("_-1"), Some("._1".to_string()));
        assert_eq!(resolve_swift_button_style("-bad"), None);
        assert_eq!(resolve_swift_button_style("123bad"), None);
        assert_eq!(resolve_swift_button_style("brand primary"), None);
        assert_eq!(resolve_swift_button_style("brand()"), None);
    }

    #[test]
    fn swiftui_button_emits_accessibility_modifiers_and_custom_button_styles_with_swift6_proof() {
        let src = r#"
target swiftui

public component Bar {
  prop dynamicLabel: string = "Previous"
  prop optionalLabel?: string
  variant decorative
  signal next
  signal prev

  render HStack root {
    Button nextButton(
      accessibilityLabel: "Next page",
      accessibilityHint: "Advances to the next page",
      accessibilityIdentifier: "bar.next",
      buttonStyle: "brandPrimary"
    ) {
      on press -> next
      Image icon(systemName: "chevron.right", accessibilityHidden: decorative)
    }
    Button prevButton(
      accessibilityLabel: dynamicLabel,
      buttonStyle: ".primary"
    ) {
      on press -> prev
      Image backIcon(systemName: "chevron.left", accessibilityHidden: true)
    }
    Button optButton(
      accessibilityLabel: optionalLabel,
      buttonStyle: "borderedProminent"
    ) {
      Text { text "Save" }
    }
  }
}
"#;
        let loader = MemoryFileLoader::default().with_file("bar.pc", src);
        let graph = PcGraph::load("bar.pc", &loader).expect("load bar.pc");
        let out = compile_swiftui_with_options(
            &graph,
            &SwiftUiOptions {
                emit_previews: false,
                ..Default::default()
            },
        )
        .expect("compile swiftui");
        let swift = &out.swift;

        assert!(swift.contains(".buttonStyle(.brandPrimary)"), "custom buttonStyle missing:\n{swift}");
        assert!(swift.contains(".buttonStyle(.primary)"), "explicit dot-prefixed .primary must not be rewritten:\n{swift}");
        assert!(swift.contains(".buttonStyle(.borderedProminent)"), "built-in buttonStyle missing:\n{swift}");
        assert!(swift.contains(".accessibilityLabel(\"Next page\")"), "accessibilityLabel missing:\n{swift}");
        assert!(swift.contains(".accessibilityHint(\"Advances to the next page\")"), "accessibilityHint missing:\n{swift}");
        assert!(swift.contains(".accessibilityIdentifier(\"bar.next\")"), "accessibilityIdentifier missing:\n{swift}");
        assert!(swift.contains(".accessibilityLabel(dynamicLabel)"), "dynamic accessibilityLabel missing:\n{swift}");
        assert!(
            swift.contains("._pcOptAccessibility(optionalLabel) { $0.accessibilityLabel($1) }"),
            "optional accessibilityLabel must apply conditionally instead of coalescing to empty string:\n{swift}"
        );
        assert!(
            swift.contains(".accessibilityHidden(decorative)"),
            "boolean variant accessibilityHidden must emit Bool ident:\n{swift}"
        );
        assert!(
            swift.contains(".accessibilityHidden(true)"),
            "boolean literal accessibilityHidden missing:\n{swift}"
        );

        let swift_with_custom_styles = format!(
            "{swift}\n\nstruct BrandPrimaryButtonStyle: ButtonStyle {{\n    func makeBody(configuration: Configuration) -> some View {{ configuration.label }}\n}}\nextension ButtonStyle where Self == BrandPrimaryButtonStyle {{\n    static var brandPrimary: BrandPrimaryButtonStyle {{ BrandPrimaryButtonStyle() }}\n}}\nstruct PrimaryButtonStyle: ButtonStyle {{\n    func makeBody(configuration: Configuration) -> some View {{ configuration.label }}\n}}\nextension ButtonStyle where Self == PrimaryButtonStyle {{\n    static var primary: PrimaryButtonStyle {{ PrimaryButtonStyle() }}\n}}\n"
        );
        assert_swiftc_typechecks("dotwork_swiftui_button_a11y_style_proof.swift", &swift_with_custom_styles);
    }

    #[test]
    fn swiftui_rejects_invalid_and_dynamic_button_styles_and_non_typed_a11y_args() {
        for (name, src) in [
            (
                "empty buttonStyle",
                r#"target swiftui
public component Bad { render HStack { Button b(buttonStyle: "") { Text { text "X" } } } }"#,
            ),
            (
                "underscore buttonStyle",
                r#"target swiftui
public component Bad { render HStack { Button b(buttonStyle: "_") { Text { text "X" } } } }"#,
            ),
            (
                "leading-hyphen buttonStyle",
                r#"target swiftui
public component Bad { render HStack { Button b(buttonStyle: "-bad") { Text { text "X" } } } }"#,
            ),
            (
                "dynamic prop buttonStyle",
                r#"target swiftui
public component Bad {
  prop styleName: string = "plain"
  render HStack { Button b(buttonStyle: styleName) { Text { text "X" } } }
}"#,
            ),
            (
                "numeric accessibilityLabel",
                r#"target swiftui
public component Bad { render HStack { Button b(accessibilityLabel: 42) { Text { text "X" } } } }"#,
            ),
            (
                "invalid accessibilityHidden",
                r#"target swiftui
public component Bad { render HStack { Image i(systemName: "star", accessibilityHidden: "maybe") } }"#,
            ),
        ] {
            let loader = MemoryFileLoader::default().with_file("bad.pc", src);
            let graph = PcGraph::load("bad.pc", &loader).expect("load bad.pc");
            let err = compile_swiftui_with_options(
                &graph,
                &SwiftUiOptions {
                    emit_previews: false,
                    ..Default::default()
                },
            )
            .expect_err(&format!("expected compile error for {name}"));
            assert!(
                err.contains("buttonStyle") || err.contains("accessibility"),
                "unexpected error for {name}: {err}"
            );
        }
    }

    #[test]
    fn swiftui_emits_accessibility_modifiers_across_views_and_slot_button_styles() {
        let src = r#"
target swiftui

public token customStyle = "brandSecondary"

public component Shell {
  render VStack root(accessibilityLabel: "Container") {
    CustomPicker picker(accessibilityLabel: "Due date")
    slot actions {
      style global "Button" {
        buttonStyle: var(customStyle)
      }
      Button fallback { Text { text "Go" } }
    }
  }
}
"#;
        let loader = MemoryFileLoader::default().with_file("shell.pc", src);
        let graph = PcGraph::load("shell.pc", &loader).expect("load shell.pc");
        let out = compile_swiftui_with_options(
            &graph,
            &SwiftUiOptions {
                emit_previews: false,
                ..Default::default()
            },
        )
        .expect("compile swiftui");
        let swift = &out.swift;

        assert!(swift.contains(".accessibilityLabel(\"Container\")"), "{swift}");
        assert!(swift.contains("CustomPicker()"), "passthrough view must not receive accessibilityLabel as init arg:\n{swift}");
        assert!(swift.contains(".accessibilityLabel(\"Due date\")"), "{swift}");
        assert!(swift.contains(".buttonStyle(.brandSecondary)"), "slot global Button should resolve token buttonStyle:\n{swift}");
    }
}
