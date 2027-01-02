use super::*;

mod multi_slot_tests {
    use super::*;
    use paperclip::MemoryFileLoader;

    #[test]
    fn compose_emits_distinct_composable_params_for_multi_named_slots() {
        let src = r#"
target compose
public component ModalShell {
  prop title: string = "Confirm"
  render Column root {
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
        let kt = compile_compose(&graph).unwrap().kotlin;
        assert!(kt.contains("header: @Composable () -> Unit = {}"), "missing header slot:\n{kt}");
        assert!(kt.contains("footer: @Composable () -> Unit = {}"), "missing footer slot:\n{kt}");
        assert!(kt.contains("content: @Composable () -> Unit = {}"), "missing content slot:\n{kt}");
        assert!(kt.contains("header()"));
        assert!(kt.contains("footer()"));
        assert!(kt.contains("content()"));
    }

    #[test]
    fn compose_wires_component_signals_into_button_textfield_and_containers() {
        let src = r#"
target compose

public component SearchRow {
  prop query: string = ""
  signal queryChanged(value: string)
  signal queryCommitted(value: string)
  signal deleted
  signal rowTapped

  render Row root {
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
        let kt = compile_compose(&graph).expect("compile compose").kotlin;
        assert!(kt.contains("onQueryChanged: ((String) -> Unit)? = null"), "missing signal param:\n{kt}");
        assert!(kt.contains("onValueChange = { onQueryChanged?.invoke(it) }"), "TextField onValueChange missing:\n{kt}");
        assert!(kt.contains("keyboardActions = KeyboardActions(onAny = { onQueryCommitted?.invoke(query) })"), "TextField submit missing:\n{kt}");
        assert!(kt.contains("onClick = { onDeleted?.invoke() }"), "Button onClick missing:\n{kt}");
        assert!(kt.contains("enabled = !(deletedDisabled)"), "Button enabled missing:\n{kt}");
        assert!(kt.contains(".clickable(enabled = !(rowTappedDisabled)) { onRowTapped?.invoke() }"), "Container clickable missing:\n{kt}");
        assert!(!kt.contains("onDelBtnClick"), "must not emit duplicate legacy button callback:\n{kt}");
    }

    #[test]
    fn compose_lowers_string_optional_numeric_array_and_member_prop_triggers_to_valid_kotlin() {
        let src = r#"
target compose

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
  prop untypedBool = false
  prop untypedNum = 0
  prop note?: string
  prop tyOptNote: string?
  prop active: bool = false
  prop optActive?: bool
  prop count: int = 0
  prop optCount?: int
  prop tags: string[]
  prop meta: CardMeta = { subtitle: "", leaf: { title: "" } }
  prop optMeta?: CardMeta

  variant hasDetail trigger { detail }
  variant isUntypedBool trigger { untypedBool }
  variant hasUntypedNum trigger { untypedNum }
  variant hasNote trigger { note }
  variant hasTyOptNote trigger { tyOptNote }
  variant isActive trigger { active }
  variant isOptActive trigger { optActive }
  variant hasCount trigger { count }
  variant hasOptCount trigger { optCount }
  variant hasTags trigger { tags }
  variant hasMetaSub trigger { meta.subtitle }
  variant hasMetaNote trigger { meta.note }
  variant hasOptMetaSub trigger { optMeta.subtitle }
  variant hasOptMetaLeafTitle trigger { optMeta.leaf.title }

  render Column root {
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
        let kt = compile_compose(&graph).expect("compile compose").kotlin;

        assert!(kt.contains("untypedBool: Boolean = false"), "{kt}");
        assert!(kt.contains("untypedNum: Float = 0f"), "{kt}");
        assert!(kt.contains("val hasDetail = detail.isNotEmpty()"), "{kt}");
        assert!(kt.contains("val isUntypedBool = untypedBool"), "{kt}");
        assert!(kt.contains("val hasUntypedNum = untypedNum != 0f"), "{kt}");
        assert!(kt.contains("val hasNote = !note.isNullOrEmpty()"), "{kt}");
        assert!(kt.contains("val hasTyOptNote = !tyOptNote.isNullOrEmpty()"), "{kt}");
        assert!(kt.contains("val isActive = active"), "{kt}");
        assert!(kt.contains("val isOptActive = optActive == true"), "{kt}");
        assert!(kt.contains("val hasCount = count != 0"), "{kt}");
        assert!(kt.contains("val hasOptCount = (optCount ?: 0) != 0"), "{kt}");
        assert!(kt.contains("val hasTags = tags.isNotEmpty()"), "{kt}");
        assert!(kt.contains("val hasMetaSub = meta.subtitle.isNotEmpty()"), "{kt}");
        assert!(kt.contains("val hasMetaNote = !meta.note.isNullOrEmpty()"), "{kt}");
        assert!(kt.contains("val hasOptMetaSub = !optMeta?.subtitle.isNullOrEmpty()"), "{kt}");
        assert!(kt.contains("val hasOptMetaLeafTitle = !optMeta?.leaf?.title.isNullOrEmpty()"), "{kt}");
    }
}

