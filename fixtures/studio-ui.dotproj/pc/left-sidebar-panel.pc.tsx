import React from "react";
import "./tokens.pc.css";
import "./left-sidebar-panel.pc.css";
import * as icons from "./kit-icons.pc.tsx";

export type PcStyle = Readonly<Record<string, string>>;
export type PcStyleInput = PcStyle | string | false | null | undefined | readonly PcStyleInput[];

export function pcStyle(...inputs: PcStyleInput[]): string {
const slots: Record<string, string> = {};
const extra: string[] = [];
const visit = (item: PcStyleInput): void => {
if (!item) return;
if (typeof item === "string") {
if (item.trim()) extra.push(item.trim());
return;
}
if (Array.isArray(item)) {
for (const sub of item) visit(sub);
return;
}
for (const k of Object.keys(item)) {
const v = (item as PcStyle)[k];
if (v) slots[k] = v;
}
};
for (const inp of inputs) visit(inp);
return [...Object.values(slots), ...extra].join(" ");
}

function _omit<T extends Record<string, unknown>>(obj: T | undefined, keys: readonly string[]): Record<string, unknown> {
if (!obj) return {};
const next: Record<string, unknown> = {};
for (const key of Object.keys(obj)) {
if (!keys.includes(key)) next[key] = obj[key];
}
return next;
}

export type BaseLsMenuOptionProps = {
  label?: string;
  metaText?: string;
  testId?: string;
  hasMeta?: boolean;
  danger?: boolean;
  hovered?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  compGlyph?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  leftWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  meta?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "compGlyph" | "danger" | "hasMeta" | "hovered" | "label" | "lbl" | "leftWrap" | "meta" | "metaText" | "onSelected" | "pcStyle" | "root" | "selectedDisabled" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _LsMenuOption = React.forwardRef<HTMLButtonElement, BaseLsMenuOptionProps>(function _LsMenuOption(props, ref) {
  const _compGlyphTag = (props.compGlyph?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _leftWrapTag = (props.leftWrap?.as ?? "span") as React.ElementType;
  const _metaTag = (props.meta?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_LsMenuOption_button_bf327a71_0", props.hasMeta ? "v-hasMeta" : "", props.danger ? "v-danger" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} role="menuitem" type="button" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} disabled={Boolean(props.selectedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "compGlyph", "danger", "hasMeta", "hovered", "label", "lbl", "leftWrap", "meta", "metaText", "onSelected", "pcStyle", "root", "selectedDisabled", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftWrapTag {..._omit(props.leftWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsMenuOption_span_ef3a29dd_0", props.leftWrap?.className].filter(Boolean).join(" ")}>
          {props.leftWrap?.children !== undefined ? props.leftWrap.children : (<>
            <_compGlyphTag aria-hidden="true" {..._omit(props.compGlyph as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsMenuOption_span_994157cd_0", props.compGlyph?.className].filter(Boolean).join(" ")}>
              {props.compGlyph?.children !== undefined ? props.compGlyph.children : (<>
                <icons.IconComponent $$scopeClassName="_pc_inst_f6114711_0" size="xs" />
              </>)}
            </_compGlyphTag>
            <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsMenuOption_span_7eb20250_0", props.lbl?.className].filter(Boolean).join(" ")}>
              {props.lbl?.children !== undefined ? props.lbl.children : (<>
                {props.label ?? "Item"}
              </>)}
            </_lblTag>
          </>)}
        </_leftWrapTag>
        <_metaTag {..._omit(props.meta as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsMenuOption_span_d20a4799_0", props.meta?.className].filter(Boolean).join(" ")}>
          {props.meta?.children !== undefined ? props.meta.children : (<>
            {props.metaText ?? ""}
          </>)}
        </_metaTag>
      </>)}
    </_rootTag>
  );
});

export type LsMenuOptionProps = BaseLsMenuOptionProps;
export const LsMenuOption = React.memo(_LsMenuOption);

export type BaseLsEngineOptionProps = {
  label?: string;
  testId?: string;
  active?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  check?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  dot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "check" | "children" | "className" | "dot" | "label" | "lbl" | "left" | "onSelected" | "pcStyle" | "root" | "selectedDisabled" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _LsEngineOption = React.forwardRef<HTMLButtonElement, BaseLsEngineOptionProps>(function _LsEngineOption(props, ref) {
  const _checkTag = (props.check?.as ?? "span") as React.ElementType;
  const _dotTag = (props.dot?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_LsEngineOption_button_d46d8782_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} role="option" type="button" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} disabled={Boolean(props.selectedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "check", "children", "className", "dot", "label", "lbl", "left", "onSelected", "pcStyle", "root", "selectedDisabled", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsEngineOption_span_eb871288_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            <_dotTag {..._omit(props.dot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_LsEngineOption_span_70a8f7cf_0", props.dot?.className].filter(Boolean).join(" ")} />
            <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsEngineOption_span_218b04e2_0", props.lbl?.className].filter(Boolean).join(" ")}>
              {props.lbl?.children !== undefined ? props.lbl.children : (<>
                {props.label ?? "Engine"}
              </>)}
            </_lblTag>
          </>)}
        </_leftTag>
        <_checkTag {..._omit(props.check as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsEngineOption_span_6d3c7b7f_0", props.check?.className].filter(Boolean).join(" ")}>
          {props.check?.children !== undefined ? props.check.children : (<>
            <icons.IconCheck $$scopeClassName="_pc_inst_edccf25d_0" size="xs" />
          </>)}
        </_checkTag>
      </>)}
    </_rootTag>
  );
});

export type LsEngineOptionProps = BaseLsEngineOptionProps;
export const LsEngineOption = React.memo(_LsEngineOption);

export type BaseLsSectionItemRowProps = {
  indexLabel?: string;
  label?: string;
  testId?: string;
  spawnTestId?: string;
  active?: boolean;
  modified?: boolean;
  canSpawn?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  onSpawnClicked?: () => void;
  spawnClickedDisabled?: boolean;
  idx?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  spawnBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "canSpawn" | "children" | "className" | "idx" | "indexLabel" | "label" | "modDot" | "modified" | "nameEl" | "onSelected" | "onSpawnClicked" | "pcStyle" | "root" | "selectedDisabled" | "spawnBtn" | "spawnClickedDisabled" | "spawnTestId" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _LsSectionItemRow = React.forwardRef<HTMLElement, BaseLsSectionItemRowProps>(function _LsSectionItemRow(props, ref) {
  const _idxTag = (props.idx?.as ?? "span") as React.ElementType;
  const _modDotTag = (props.modDot?.as ?? "span") as React.ElementType;
  const _nameElTag = (props.nameEl?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _spawnBtnTag = (props.spawnBtn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_LsSectionItemRow_div_c7bbc0f2_0", props.active ? "v-active" : "", props.modified ? "v-modified" : "", props.canSpawn ? "v-canSpawn" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} role="option" tabindex="0" title={props.label ?? "Item"} onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "canSpawn", "children", "className", "idx", "indexLabel", "label", "modDot", "modified", "nameEl", "onSelected", "onSpawnClicked", "pcStyle", "root", "selectedDisabled", "spawnBtn", "spawnClickedDisabled", "spawnTestId", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_idxTag {..._omit(props.idx as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsSectionItemRow_span_030cf63d_0", props.idx?.className].filter(Boolean).join(" ")}>
          {props.idx?.children !== undefined ? props.idx.children : (<>
            {props.indexLabel ?? "1"}
          </>)}
        </_idxTag>
        <_nameElTag {..._omit(props.nameEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsSectionItemRow_span_da629a80_0", props.nameEl?.className].filter(Boolean).join(" ")}>
          {props.nameEl?.children !== undefined ? props.nameEl.children : (<>
            {props.label ?? "Item"}
          </>)}
        </_nameElTag>
        <_modDotTag {..._omit(props.modDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_LsSectionItemRow_span_68f45ae5_0", props.modDot?.className].filter(Boolean).join(" ")} />
        <_spawnBtnTag data-testid={props.spawnTestId ?? ""} title="Open as sibling canvas" type="button" onClick={() => { if (!props.spawnClickedDisabled) props.onSpawnClicked?.(); }} disabled={Boolean(props.spawnClickedDisabled)} {..._omit(props.spawnBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsSectionItemRow_button_821f4d7b_0", props.spawnBtn?.className].filter(Boolean).join(" ")}>
          {props.spawnBtn?.children !== undefined ? props.spawnBtn.children : (<>
            <icons.IconCopy $$scopeClassName="_pc_inst_17a62e3d_0" size="xs" />
          </>)}
        </_spawnBtnTag>
      </>)}
    </_rootTag>
  );
});

export type LsSectionItemRowProps = BaseLsSectionItemRowProps;
export const LsSectionItemRow = React.memo(_LsSectionItemRow);

export type BaseLsSectionGroupProps = {
  title?: string;
  testId?: string;
  listTestId?: string;
  collapsed?: boolean;
  itemsSlot?: React.ReactNode;
  onToggled?: () => void;
  toggledDisabled?: boolean;
  chevClosed?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chevOpen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  headBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  list?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "chevClosed" | "chevOpen" | "children" | "className" | "collapsed" | "headBtn" | "itemsSlot" | "list" | "listTestId" | "onToggled" | "pcStyle" | "root" | "style" | "testId" | "title" | "titleEl" | "toggledDisabled"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _LsSectionGroup = React.forwardRef<HTMLElement, BaseLsSectionGroupProps>(function _LsSectionGroup(props, ref) {
  const _chevClosedTag = (props.chevClosed?.as ?? "span") as React.ElementType;
  const _chevOpenTag = (props.chevOpen?.as ?? "span") as React.ElementType;
  const _headBtnTag = (props.headBtn?.as ?? "button") as React.ElementType;
  const _listTag = (props.list?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "section") as React.ElementType;
  const _titleElTag = (props.titleEl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_LsSectionGroup_section_139b5018_0", props.collapsed ? "v-collapsed" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-label={props.title ?? "Section"} data-testid={props.testId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "chevClosed", "chevOpen", "children", "className", "collapsed", "headBtn", "itemsSlot", "list", "listTestId", "onToggled", "pcStyle", "root", "style", "testId", "title", "titleEl", "toggledDisabled"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headBtnTag type="button" onClick={() => { if (!props.toggledDisabled) props.onToggled?.(); }} disabled={Boolean(props.toggledDisabled)} {..._omit(props.headBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsSectionGroup_button_7716490c_0", props.headBtn?.className].filter(Boolean).join(" ")}>
          {props.headBtn?.children !== undefined ? props.headBtn.children : (<>
            <_chevOpenTag {..._omit(props.chevOpen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsSectionGroup_span_f713ac23_0", props.chevOpen?.className].filter(Boolean).join(" ")}>
              {props.chevOpen?.children !== undefined ? props.chevOpen.children : (<>
                <icons.IconChevronDown $$scopeClassName="_pc_inst_3ffd8d70_0" size="xs" />
              </>)}
            </_chevOpenTag>
            <_chevClosedTag {..._omit(props.chevClosed as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsSectionGroup_span_b52cdcb3_0", props.chevClosed?.className].filter(Boolean).join(" ")}>
              {props.chevClosed?.children !== undefined ? props.chevClosed.children : (<>
                <icons.IconChevronRight $$scopeClassName="_pc_inst_c838a79e_0" size="xs" />
              </>)}
            </_chevClosedTag>
            <_titleElTag {..._omit(props.titleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsSectionGroup_span_e6536dfe_0", props.titleEl?.className].filter(Boolean).join(" ")}>
              {props.titleEl?.children !== undefined ? props.titleEl.children : (<>
                {props.title ?? "Section"}
              </>)}
            </_titleElTag>
          </>)}
        </_headBtnTag>
        <_listTag aria-label={props.title ?? "Section"} data-testid={props.listTestId ?? ""} role="listbox" {..._omit(props.list as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsSectionGroup_div_d8d343f9_0", props.list?.className].filter(Boolean).join(" ")}>
          {props.list?.children !== undefined ? props.list.children : (<>
            {props.itemsSlot}
          </>)}
        </_listTag>
      </>)}
    </_rootTag>
  );
});

export type LsSectionGroupProps = BaseLsSectionGroupProps;
export const LsSectionGroup = React.memo(_LsSectionGroup);

export type BaseLsUsedInChipProps = {
  label?: string;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "clickedDisabled" | "label" | "onClicked" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _LsUsedInChip = React.forwardRef<HTMLButtonElement, BaseLsUsedInChipProps>(function _LsUsedInChip(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_LsUsedInChip_button_b4ad27a7_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clickedDisabled", "label", "onClicked", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type LsUsedInChipProps = BaseLsUsedInChipProps;
export const LsUsedInChip = React.memo(_LsUsedInChip);

export type BaseLsCanvasFrameRowProps = {
  title?: string;
  testId?: string;
  canRemoveTestId?: string;
  active?: boolean;
  collapsed?: boolean;
  canDuplicate?: boolean;
  canRemove?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  onCollapseToggled?: () => void;
  collapseToggledDisabled?: boolean;
  onDuplicateClicked?: () => void;
  duplicateClickedDisabled?: boolean;
  onRemoveClicked?: () => void;
  removeClickedDisabled?: boolean;
  chevBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  chevClosed?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chevOpen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  dupBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  frameIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rmBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "canDuplicate" | "canRemove" | "canRemoveTestId" | "chevBtn" | "chevClosed" | "chevOpen" | "children" | "className" | "collapseToggledDisabled" | "collapsed" | "dupBtn" | "duplicateClickedDisabled" | "frameIcon" | "onCollapseToggled" | "onDuplicateClicked" | "onRemoveClicked" | "onSelected" | "pcStyle" | "removeClickedDisabled" | "rmBtn" | "root" | "selectedDisabled" | "style" | "testId" | "title" | "titleEl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _LsCanvasFrameRow = React.forwardRef<HTMLElement, BaseLsCanvasFrameRowProps>(function _LsCanvasFrameRow(props, ref) {
  const _chevBtnTag = (props.chevBtn?.as ?? "button") as React.ElementType;
  const _chevClosedTag = (props.chevClosed?.as ?? "span") as React.ElementType;
  const _chevOpenTag = (props.chevOpen?.as ?? "span") as React.ElementType;
  const _dupBtnTag = (props.dupBtn?.as ?? "button") as React.ElementType;
  const _frameIconTag = (props.frameIcon?.as ?? "span") as React.ElementType;
  const _rmBtnTag = (props.rmBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _titleElTag = (props.titleEl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_LsCanvasFrameRow_div_9c85e331_0", props.active ? "v-active" : "", props.collapsed ? "v-collapsed" : "", props.canDuplicate ? "v-canDuplicate" : "", props.canRemove ? "v-canRemove" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} role="treeitem" tabindex="0" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "canDuplicate", "canRemove", "canRemoveTestId", "chevBtn", "chevClosed", "chevOpen", "children", "className", "collapseToggledDisabled", "collapsed", "dupBtn", "duplicateClickedDisabled", "frameIcon", "onCollapseToggled", "onDuplicateClicked", "onRemoveClicked", "onSelected", "pcStyle", "removeClickedDisabled", "rmBtn", "root", "selectedDisabled", "style", "testId", "title", "titleEl"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_chevBtnTag aria-label="Toggle canvas layers" type="button" onClick={() => { if (!props.collapseToggledDisabled) props.onCollapseToggled?.(); }} disabled={Boolean(props.collapseToggledDisabled)} {..._omit(props.chevBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsCanvasFrameRow_button_fd153cdd_0", props.chevBtn?.className].filter(Boolean).join(" ")}>
          {props.chevBtn?.children !== undefined ? props.chevBtn.children : (<>
            <_chevOpenTag {..._omit(props.chevOpen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsCanvasFrameRow_span_bcd07fd7_0", props.chevOpen?.className].filter(Boolean).join(" ")}>
              {props.chevOpen?.children !== undefined ? props.chevOpen.children : (<>
                <icons.IconChevronDown $$scopeClassName="_pc_inst_8eee22ad_0" size="xs" />
              </>)}
            </_chevOpenTag>
            <_chevClosedTag {..._omit(props.chevClosed as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsCanvasFrameRow_span_56bd518f_0", props.chevClosed?.className].filter(Boolean).join(" ")}>
              {props.chevClosed?.children !== undefined ? props.chevClosed.children : (<>
                <icons.IconChevronRight $$scopeClassName="_pc_inst_f712e183_0" size="xs" />
              </>)}
            </_chevClosedTag>
          </>)}
        </_chevBtnTag>
        <_frameIconTag {..._omit(props.frameIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsCanvasFrameRow_span_2ac0ca55_0", props.frameIcon?.className].filter(Boolean).join(" ")}>
          {props.frameIcon?.children !== undefined ? props.frameIcon.children : (<>
            <icons.IconFrame $$scopeClassName="_pc_inst_35cd116a_0" size="xs" />
          </>)}
        </_frameIconTag>
        <_titleElTag {..._omit(props.titleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsCanvasFrameRow_span_3d00369e_0", props.titleEl?.className].filter(Boolean).join(" ")}>
          {props.titleEl?.children !== undefined ? props.titleEl.children : (<>
            {props.title ?? "Canvas"}
          </>)}
        </_titleElTag>
        <_dupBtnTag title="Duplicate canvas" type="button" onClick={() => { if (!props.duplicateClickedDisabled) props.onDuplicateClicked?.(); }} disabled={Boolean(props.duplicateClickedDisabled)} {..._omit(props.dupBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsCanvasFrameRow_button_816cc23c_0", props.dupBtn?.className].filter(Boolean).join(" ")}>
          {props.dupBtn?.children !== undefined ? props.dupBtn.children : (<>
            <icons.IconCopy $$scopeClassName="_pc_inst_d9238b67_0" size="xs" />
          </>)}
        </_dupBtnTag>
        <_rmBtnTag data-testid={props.canRemoveTestId ?? ""} title="Remove canvas" type="button" onClick={() => { if (!props.removeClickedDisabled) props.onRemoveClicked?.(); }} disabled={Boolean(props.removeClickedDisabled)} {..._omit(props.rmBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsCanvasFrameRow_button_ac8187e2_0", props.rmBtn?.className].filter(Boolean).join(" ")}>
          {props.rmBtn?.children !== undefined ? props.rmBtn.children : (<>
            <icons.IconTrash $$scopeClassName="_pc_inst_80ba2402_0" size="xs" />
          </>)}
        </_rmBtnTag>
      </>)}
    </_rootTag>
  );
});

export type LsCanvasFrameRowProps = BaseLsCanvasFrameRowProps;
export const LsCanvasFrameRow = React.memo(_LsCanvasFrameRow);

export type BaseLsLayerRowProps = {
  depth?: number;
  name?: string;
  titleText?: string;
  swatchColor?: string;
  badgeText?: string;
  testId?: string;
  layerIdAttr?: string;
  frameIdAttr?: string;
  sourceIdAttr?: string;
  layerKindAttr?: string;
  canDragAttr?: string;
  ariaSelectedAttr?: string;
  previewTestId?: string;
  fillSlotTestId?: string;
  fillSlotInstanceAttr?: string;
  fillSlotNameAttr?: string;
  toggleVisTestId?: string;
  deleteTestId?: string;
  selected?: boolean;
  activeCanvas?: boolean;
  emptySlot?: boolean;
  dim?: boolean;
  fallbackPreview?: boolean;
  topGap?: boolean;
  dropBefore?: boolean;
  dropInside?: boolean;
  dropAfter?: boolean;
  hasAnyNested?: boolean;
  hasChildren?: boolean;
  expanded?: boolean;
  isComponent?: boolean;
  isSlot?: boolean;
  kindScene?: boolean;
  kindComponent?: boolean;
  kindInstance?: boolean;
  kindSlot?: boolean;
  kindImage?: boolean;
  kindText?: boolean;
  kindState?: boolean;
  kindColorDot?: boolean;
  kindBox?: boolean;
  hasScript?: boolean;
  modified?: boolean;
  hasBadge?: boolean;
  canPreview?: boolean;
  canFillSlot?: boolean;
  toggleable?: boolean;
  hiddenLayer?: boolean;
  deletable?: boolean;
  hovered?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  onDoubleClicked?: () => void;
  doubleClickedDisabled?: boolean;
  onHoverEntered?: () => void;
  hoverEnteredDisabled?: boolean;
  onHoverLeft?: () => void;
  hoverLeftDisabled?: boolean;
  onCollapseToggled?: () => void;
  collapseToggledDisabled?: boolean;
  onPreviewClicked?: () => void;
  previewClickedDisabled?: boolean;
  onVisibilityToggled?: () => void;
  visibilityToggledDisabled?: boolean;
  onDeleteClicked?: () => void;
  deleteClickedDisabled?: boolean;
  activeDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  badgePill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chevBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  chevDown?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chevRight?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chevSpacer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  delBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  eyeOff?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  eyeOn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fillSlotBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  kBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kComp?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kImg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kInst?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kScene?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kSlot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kState?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kTxt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kindIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  previewBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rowActions?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  scriptBadge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  visBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "activeCanvas" | "activeDot" | "ariaSelectedAttr" | "badgePill" | "badgeText" | "canDragAttr" | "canFillSlot" | "canPreview" | "chevBtn" | "chevDown" | "chevRight" | "chevSpacer" | "children" | "className" | "clickedDisabled" | "collapseToggledDisabled" | "delBtn" | "deletable" | "deleteClickedDisabled" | "deleteTestId" | "depth" | "dim" | "doubleClickedDisabled" | "dropAfter" | "dropBefore" | "dropInside" | "emptySlot" | "expanded" | "eyeOff" | "eyeOn" | "fallbackPreview" | "fillSlotBtn" | "fillSlotInstanceAttr" | "fillSlotNameAttr" | "fillSlotTestId" | "frameIdAttr" | "hasAnyNested" | "hasBadge" | "hasChildren" | "hasScript" | "hiddenLayer" | "hoverEnteredDisabled" | "hoverLeftDisabled" | "hovered" | "isComponent" | "isSlot" | "kBox" | "kComp" | "kDot" | "kImg" | "kInst" | "kScene" | "kSlot" | "kState" | "kTxt" | "kindBox" | "kindColorDot" | "kindComponent" | "kindIcon" | "kindImage" | "kindInstance" | "kindScene" | "kindSlot" | "kindState" | "kindText" | "layerIdAttr" | "layerKindAttr" | "modDot" | "modified" | "name" | "nameText" | "onClicked" | "onCollapseToggled" | "onDeleteClicked" | "onDoubleClicked" | "onHoverEntered" | "onHoverLeft" | "onPreviewClicked" | "onVisibilityToggled" | "pcStyle" | "previewBtn" | "previewClickedDisabled" | "previewTestId" | "root" | "rowActions" | "scriptBadge" | "selected" | "sourceIdAttr" | "style" | "swatchColor" | "testId" | "titleText" | "toggleVisTestId" | "toggleable" | "topGap" | "visBtn" | "visibilityToggledDisabled"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _LsLayerRow = React.forwardRef<HTMLElement, BaseLsLayerRowProps>(function _LsLayerRow(props, ref) {
  const _activeDotTag = (props.activeDot?.as ?? "span") as React.ElementType;
  const _badgePillTag = (props.badgePill?.as ?? "span") as React.ElementType;
  const _chevBtnTag = (props.chevBtn?.as ?? "button") as React.ElementType;
  const _chevDownTag = (props.chevDown?.as ?? "span") as React.ElementType;
  const _chevRightTag = (props.chevRight?.as ?? "span") as React.ElementType;
  const _chevSpacerTag = (props.chevSpacer?.as ?? "span") as React.ElementType;
  const _delBtnTag = (props.delBtn?.as ?? "button") as React.ElementType;
  const _eyeOffTag = (props.eyeOff?.as ?? "span") as React.ElementType;
  const _eyeOnTag = (props.eyeOn?.as ?? "span") as React.ElementType;
  const _fillSlotBtnTag = (props.fillSlotBtn?.as ?? "button") as React.ElementType;
  const _kBoxTag = (props.kBox?.as ?? "span") as React.ElementType;
  const _kCompTag = (props.kComp?.as ?? "span") as React.ElementType;
  const _kDotTag = (props.kDot?.as ?? "span") as React.ElementType;
  const _kImgTag = (props.kImg?.as ?? "span") as React.ElementType;
  const _kInstTag = (props.kInst?.as ?? "span") as React.ElementType;
  const _kSceneTag = (props.kScene?.as ?? "span") as React.ElementType;
  const _kSlotTag = (props.kSlot?.as ?? "span") as React.ElementType;
  const _kStateTag = (props.kState?.as ?? "span") as React.ElementType;
  const _kTxtTag = (props.kTxt?.as ?? "span") as React.ElementType;
  const _kindIconTag = (props.kindIcon?.as ?? "span") as React.ElementType;
  const _modDotTag = (props.modDot?.as ?? "span") as React.ElementType;
  const _nameTextTag = (props.nameText?.as ?? "span") as React.ElementType;
  const _previewBtnTag = (props.previewBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _rowActionsTag = (props.rowActions?.as ?? "div") as React.ElementType;
  const _scriptBadgeTag = (props.scriptBadge?.as ?? "span") as React.ElementType;
  const _visBtnTag = (props.visBtn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_LsLayerRow_div_c68a0c25_0", props.selected ? "v-selected" : "", props.activeCanvas ? "v-activeCanvas" : "", props.emptySlot ? "v-emptySlot" : "", props.dim ? "v-dim" : "", props.fallbackPreview ? "v-fallbackPreview" : "", props.topGap ? "v-topGap" : "", props.dropBefore ? "v-dropBefore" : "", props.dropInside ? "v-dropInside" : "", props.dropAfter ? "v-dropAfter" : "", props.hasAnyNested ? "v-hasAnyNested" : "", props.hasChildren ? "v-hasChildren" : "", props.expanded ? "v-expanded" : "", props.isComponent ? "v-isComponent" : "", props.isSlot ? "v-isSlot" : "", props.kindScene ? "v-kindScene" : "", props.kindComponent ? "v-kindComponent" : "", props.kindInstance ? "v-kindInstance" : "", props.kindSlot ? "v-kindSlot" : "", props.kindImage ? "v-kindImage" : "", props.kindText ? "v-kindText" : "", props.kindState ? "v-kindState" : "", props.kindColorDot ? "v-kindColorDot" : "", props.kindBox ? "v-kindBox" : "", props.hasScript ? "v-hasScript" : "", props.modified ? "v-modified" : "", props.hasBadge ? "v-hasBadge" : "", props.canPreview ? "v-canPreview" : "", props.canFillSlot ? "v-canFillSlot" : "", props.toggleable ? "v-toggleable" : "", props.hiddenLayer ? "v-hiddenLayer" : "", props.deletable ? "v-deletable" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.depth !== undefined ? { "--pc-depth": props.depth } : {}),
    ...(props.swatchColor !== undefined ? { "--pc-swatchColor": props.swatchColor } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-selected={props.ariaSelectedAttr ? "true" : "false"} data-can-drag={props.canDragAttr ?? "false"} data-frame-id={props.frameIdAttr ?? ""} data-layer-id={props.layerIdAttr ?? ""} data-layer-kind={props.layerKindAttr ?? "element"} data-source-id={props.sourceIdAttr ?? ""} data-testid={props.testId ?? ""} draggable={props.canDragAttr ?? "false"} role="treeitem" tabindex="0" title={props.titleText ?? ""} onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} onDoubleClick={() => { if (!props.doubleClickedDisabled) props.onDoubleClicked?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "activeCanvas", "activeDot", "ariaSelectedAttr", "badgePill", "badgeText", "canDragAttr", "canFillSlot", "canPreview", "chevBtn", "chevDown", "chevRight", "chevSpacer", "children", "className", "clickedDisabled", "collapseToggledDisabled", "delBtn", "deletable", "deleteClickedDisabled", "deleteTestId", "depth", "dim", "doubleClickedDisabled", "dropAfter", "dropBefore", "dropInside", "emptySlot", "expanded", "eyeOff", "eyeOn", "fallbackPreview", "fillSlotBtn", "fillSlotInstanceAttr", "fillSlotNameAttr", "fillSlotTestId", "frameIdAttr", "hasAnyNested", "hasBadge", "hasChildren", "hasScript", "hiddenLayer", "hoverEnteredDisabled", "hoverLeftDisabled", "hovered", "isComponent", "isSlot", "kBox", "kComp", "kDot", "kImg", "kInst", "kScene", "kSlot", "kState", "kTxt", "kindBox", "kindColorDot", "kindComponent", "kindIcon", "kindImage", "kindInstance", "kindScene", "kindSlot", "kindState", "kindText", "layerIdAttr", "layerKindAttr", "modDot", "modified", "name", "nameText", "onClicked", "onCollapseToggled", "onDeleteClicked", "onDoubleClicked", "onHoverEntered", "onHoverLeft", "onPreviewClicked", "onVisibilityToggled", "pcStyle", "previewBtn", "previewClickedDisabled", "previewTestId", "root", "rowActions", "scriptBadge", "selected", "sourceIdAttr", "style", "swatchColor", "testId", "titleText", "toggleVisTestId", "toggleable", "topGap", "visBtn", "visibilityToggledDisabled"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_chevBtnTag aria-label="Toggle children" type="button" onClick={() => { if (!props.collapseToggledDisabled) props.onCollapseToggled?.(); }} disabled={Boolean(props.collapseToggledDisabled)} {..._omit(props.chevBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_button_1faa157c_0", props.chevBtn?.className].filter(Boolean).join(" ")}>
          {props.chevBtn?.children !== undefined ? props.chevBtn.children : (<>
            <_chevDownTag {..._omit(props.chevDown as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_span_ba746ae3_0", props.chevDown?.className].filter(Boolean).join(" ")}>
              {props.chevDown?.children !== undefined ? props.chevDown.children : (<>
                <icons.IconChevronDown $$scopeClassName="_pc_inst_06b591ad_0" size="xs" />
              </>)}
            </_chevDownTag>
            <_chevRightTag {..._omit(props.chevRight as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_span_d9529013_0", props.chevRight?.className].filter(Boolean).join(" ")}>
              {props.chevRight?.children !== undefined ? props.chevRight.children : (<>
                <icons.IconChevronRight $$scopeClassName="_pc_inst_0ec89563_0" size="xs" />
              </>)}
            </_chevRightTag>
          </>)}
        </_chevBtnTag>
        <_chevSpacerTag aria-hidden="true" {..._omit(props.chevSpacer as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_LsLayerRow_span_f288cc0c_0", props.chevSpacer?.className].filter(Boolean).join(" ")} />
        <_kindIconTag aria-hidden="true" {..._omit(props.kindIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_span_00172063_0", props.kindIcon?.className].filter(Boolean).join(" ")}>
          {props.kindIcon?.children !== undefined ? props.kindIcon.children : (<>
            <_kSceneTag {..._omit(props.kScene as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_span_9c9d37d0_0", props.kScene?.className].filter(Boolean).join(" ")}>
              {props.kScene?.children !== undefined ? props.kScene.children : (<>
                <icons.IconFrame $$scopeClassName="_pc_inst_c9e7317b_0" size="xs" />
              </>)}
            </_kSceneTag>
            <_kCompTag {..._omit(props.kComp as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_span_7ceda57f_0", props.kComp?.className].filter(Boolean).join(" ")}>
              {props.kComp?.children !== undefined ? props.kComp.children : (<>
                <icons.IconComponent $$scopeClassName="_pc_inst_3e0d8198_0" size="xs" />
              </>)}
            </_kCompTag>
            <_kInstTag {..._omit(props.kInst as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_span_888a4438_0", props.kInst?.className].filter(Boolean).join(" ")}>
              {props.kInst?.children !== undefined ? props.kInst.children : (<>
                <icons.IconDiamond $$scopeClassName="_pc_inst_4dc772af_0" size="xs" />
              </>)}
            </_kInstTag>
            <_kSlotTag {..._omit(props.kSlot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_span_497afb54_0", props.kSlot?.className].filter(Boolean).join(" ")}>
              {props.kSlot?.children !== undefined ? props.kSlot.children : (<>
                <icons.IconSlot $$scopeClassName="_pc_inst_51825fef_0" size="xs" />
              </>)}
            </_kSlotTag>
            <_kImgTag {..._omit(props.kImg as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_span_abf89847_0", props.kImg?.className].filter(Boolean).join(" ")}>
              {props.kImg?.children !== undefined ? props.kImg.children : (<>
                <icons.IconImage $$scopeClassName="_pc_inst_8fb0e3e9_0" size="xs" />
              </>)}
            </_kImgTag>
            <_kTxtTag {..._omit(props.kTxt as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_span_051db010_0", props.kTxt?.className].filter(Boolean).join(" ")}>
              {props.kTxt?.children !== undefined ? props.kTxt.children : (<>
                <icons.IconType $$scopeClassName="_pc_inst_9bd6e538_0" size="xs" />
              </>)}
            </_kTxtTag>
            <_kStateTag {..._omit(props.kState as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_span_b01fd42d_0", props.kState?.className].filter(Boolean).join(" ")}>
              {props.kState?.children !== undefined ? props.kState.children : (<>
                <icons.IconSliders $$scopeClassName="_pc_inst_0c28c67c_0" size="xs" />
              </>)}
            </_kStateTag>
            <_kDotTag {..._omit(props.kDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_LsLayerRow_span_3976e57f_0", props.kDot?.className].filter(Boolean).join(" ")} />
            <_kBoxTag {..._omit(props.kBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_span_663a2961_0", props.kBox?.className].filter(Boolean).join(" ")}>
              {props.kBox?.children !== undefined ? props.kBox.children : (<>
                <icons.IconBox $$scopeClassName="_pc_inst_17bd301e_0" size="xs" />
              </>)}
            </_kBoxTag>
          </>)}
        </_kindIconTag>
        <_nameTextTag {..._omit(props.nameText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_span_bced8c08_0", props.nameText?.className].filter(Boolean).join(" ")}>
          {props.nameText?.children !== undefined ? props.nameText.children : (<>
            {props.name ?? "Layer"}
          </>)}
        </_nameTextTag>
        <_scriptBadgeTag title="Has attached script" {..._omit(props.scriptBadge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_span_36b0b50e_0", props.scriptBadge?.className].filter(Boolean).join(" ")}>
          {props.scriptBadge?.children !== undefined ? props.scriptBadge.children : (<>
            <icons.IconCode $$scopeClassName="_pc_inst_ab808c3a_0" size="xs" />
          </>)}
        </_scriptBadgeTag>
        <_activeDotTag title="Active Canvas" {..._omit(props.activeDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_LsLayerRow_span_8e16b00d_0", props.activeDot?.className].filter(Boolean).join(" ")} />
        <_modDotTag data-testid="layer-modified-dot" title="Has declarative .pc overrides" {..._omit(props.modDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_LsLayerRow_span_55b3c82f_0", props.modDot?.className].filter(Boolean).join(" ")} />
        <_badgePillTag {..._omit(props.badgePill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_span_b520cc04_0", props.badgePill?.className].filter(Boolean).join(" ")}>
          {props.badgePill?.children !== undefined ? props.badgePill.children : (<>
            {props.badgeText ?? ""}
          </>)}
        </_badgePillTag>
        <_rowActionsTag {..._omit(props.rowActions as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_div_b3e4a6e4_0", props.rowActions?.className].filter(Boolean).join(" ")}>
          {props.rowActions?.children !== undefined ? props.rowActions.children : (<>
            <_previewBtnTag data-testid={props.previewTestId ?? ""} title="Preview Canvas (⌘P)" type="button" onClick={() => { if (!props.previewClickedDisabled) props.onPreviewClicked?.(); }} disabled={Boolean(props.previewClickedDisabled)} {..._omit(props.previewBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_button_669e2488_0", props.previewBtn?.className].filter(Boolean).join(" ")}>
              {props.previewBtn?.children !== undefined ? props.previewBtn.children : (<>
                <icons.IconPlay $$scopeClassName="_pc_inst_7936eda4_0" size="xs" />
              </>)}
            </_previewBtnTag>
            <_fillSlotBtnTag data-slot-fill-instance={props.fillSlotInstanceAttr ?? ""} data-slot-fill-name={props.fillSlotNameAttr ?? ""} data-testid={props.fillSlotTestId ?? ""} title="Insert into slot" type="button" {..._omit(props.fillSlotBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_button_c24502a3_0", props.fillSlotBtn?.className].filter(Boolean).join(" ")}>
              {props.fillSlotBtn?.children !== undefined ? props.fillSlotBtn.children : (<>
                <icons.IconPlus $$scopeClassName="_pc_inst_9031ef4a_0" size="xs" />
              </>)}
            </_fillSlotBtnTag>
            <_visBtnTag data-testid={props.toggleVisTestId ?? ""} title="Toggle visibility" type="button" onClick={() => { if (!props.visibilityToggledDisabled) props.onVisibilityToggled?.(); }} disabled={Boolean(props.visibilityToggledDisabled)} {..._omit(props.visBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_button_4c7067ae_0", props.visBtn?.className].filter(Boolean).join(" ")}>
              {props.visBtn?.children !== undefined ? props.visBtn.children : (<>
                <_eyeOnTag {..._omit(props.eyeOn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_span_c0b9009f_0", props.eyeOn?.className].filter(Boolean).join(" ")}>
                  {props.eyeOn?.children !== undefined ? props.eyeOn.children : (<>
                    <icons.IconEye $$scopeClassName="_pc_inst_8b35cb4b_0" size="xs" />
                  </>)}
                </_eyeOnTag>
                <_eyeOffTag {..._omit(props.eyeOff as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_span_4c4ff683_0", props.eyeOff?.className].filter(Boolean).join(" ")}>
                  {props.eyeOff?.children !== undefined ? props.eyeOff.children : (<>
                    <icons.IconEyeOff $$scopeClassName="_pc_inst_7bed77bb_0" size="xs" />
                  </>)}
                </_eyeOffTag>
              </>)}
            </_visBtnTag>
            <_delBtnTag data-testid={props.deleteTestId ?? ""} title="Delete layer" type="button" onClick={() => { if (!props.deleteClickedDisabled) props.onDeleteClicked?.(); }} disabled={Boolean(props.deleteClickedDisabled)} {..._omit(props.delBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsLayerRow_button_6fd2b543_0", props.delBtn?.className].filter(Boolean).join(" ")}>
              {props.delBtn?.children !== undefined ? props.delBtn.children : (<>
                <icons.IconTrash $$scopeClassName="_pc_inst_570af55a_0" size="xs" />
              </>)}
            </_delBtnTag>
          </>)}
        </_rowActionsTag>
      </>)}
    </_rootTag>
  );
});

export type LsLayerRowProps = BaseLsLayerRowProps;
export const LsLayerRow = React.memo(_LsLayerRow);

export type BaseLsRenamingLayerRowProps = {
  depth?: number;
  renameDraft?: string;
  testId?: string;
  layerIdAttr?: string;
  frameIdAttr?: string;
  isComponent?: boolean;
  isSlot?: boolean;
  hasAnyNested?: boolean;
  onRenameDraftChanged?: (value: string) => void;
  renameDraftChangedDisabled?: boolean;
  onRenameSubmitted?: (value: string) => void;
  renameSubmittedDisabled?: boolean;
  onRenameCancelled?: () => void;
  renameCancelledDisabled?: boolean;
  onRenameBlurred?: () => void;
  renameBlurredDisabled?: boolean;
  chevSpacer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kindIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  renameInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "chevSpacer" | "children" | "className" | "depth" | "frameIdAttr" | "hasAnyNested" | "isComponent" | "isSlot" | "kindIcon" | "layerIdAttr" | "onRenameBlurred" | "onRenameCancelled" | "onRenameDraftChanged" | "onRenameSubmitted" | "pcStyle" | "renameBlurredDisabled" | "renameCancelledDisabled" | "renameDraft" | "renameDraftChangedDisabled" | "renameInput" | "renameSubmittedDisabled" | "root" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _LsRenamingLayerRow = React.forwardRef<HTMLElement, BaseLsRenamingLayerRowProps>(function _LsRenamingLayerRow(props, ref) {
  const _chevSpacerTag = (props.chevSpacer?.as ?? "span") as React.ElementType;
  const _kindIconTag = (props.kindIcon?.as ?? "span") as React.ElementType;
  const _renameInputTag = (props.renameInput?.as ?? "input") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_LsRenamingLayerRow_div_3eb3837c_0", props.isComponent ? "v-isComponent" : "", props.isSlot ? "v-isSlot" : "", props.hasAnyNested ? "v-hasAnyNested" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.depth !== undefined ? { "--pc-depth": props.depth } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-selected="true" data-frame-id={props.frameIdAttr ?? ""} data-layer-id={props.layerIdAttr ?? ""} data-testid={props.testId ?? ""} role="treeitem" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "chevSpacer", "children", "className", "depth", "frameIdAttr", "hasAnyNested", "isComponent", "isSlot", "kindIcon", "layerIdAttr", "onRenameBlurred", "onRenameCancelled", "onRenameDraftChanged", "onRenameSubmitted", "pcStyle", "renameBlurredDisabled", "renameCancelledDisabled", "renameDraft", "renameDraftChangedDisabled", "renameInput", "renameSubmittedDisabled", "root", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_chevSpacerTag aria-hidden="true" {..._omit(props.chevSpacer as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_LsRenamingLayerRow_span_101e5ca7_0", props.chevSpacer?.className].filter(Boolean).join(" ")} />
        <_kindIconTag aria-hidden="true" {..._omit(props.kindIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LsRenamingLayerRow_span_1a49d084_0", props.kindIcon?.className].filter(Boolean).join(" ")}>
          {props.kindIcon?.children !== undefined ? props.kindIcon.children : (<>
            <icons.IconPencil $$scopeClassName="_pc_inst_48237d85_0" size="xs" />
          </>)}
        </_kindIconTag>
        <_renameInputTag aria-label="Rename layer" autofocus="true" type="text" value={props.renameDraft ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.renameDraftChangedDisabled) props.onRenameDraftChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.renameCancelledDisabled) props.onRenameCancelled?.(); } }} disabled={Boolean(props.renameDraftChangedDisabled && props.renameSubmittedDisabled && props.renameCancelledDisabled && props.renameBlurredDisabled)} {..._omit(props.renameInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_LsRenamingLayerRow_input_e653bb5b_0", props.renameInput?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type LsRenamingLayerRowProps = BaseLsRenamingLayerRowProps;
export const LsRenamingLayerRow = React.memo(_LsRenamingLayerRow);

export type BaseLeftSidebarViewProps = {
  panelWidth?: number;
  projectTitle?: string;
  focusedText?: string;
  drillTitle?: string;
  drillDocText?: string;
  addCompDraft?: string;
  addSlotDraft?: string;
  insertCompHeading?: string;
  activeEngineLabel?: string;
  footerPath?: string;
  footerCount?: string;
  slotFillHeading?: string;
  menuX?: number;
  menuY?: number;
  ctxGoToMainLabel?: string;
  ctxInsertHeading?: string;
  simpleAddCanvasTestId?: string;
  menuAddCanvasTestId?: string;
  showHome?: boolean;
  showQuickFind?: boolean;
  tabLayers?: boolean;
  tabFiles?: boolean;
  hasFilesNav?: boolean;
  hasFocusBanner?: boolean;
  showLayersHeader?: boolean;
  hasAstAddMenu?: boolean;
  showSimpleAddCanvas?: boolean;
  addMenuOpen?: boolean;
  addModeMain?: boolean;
  addModeComponent?: boolean;
  addModeSlot?: boolean;
  canCreateComp?: boolean;
  canAddSlot?: boolean;
  canInsertElement?: boolean;
  canAddCanvas?: boolean;
  hasAddInsertComps?: boolean;
  isDrilling?: boolean;
  drillCanAddSlot?: boolean;
  hasDrillDocCard?: boolean;
  hasDrillDocText?: boolean;
  hasDrillUsedIn?: boolean;
  hasEngines?: boolean;
  engineMenuOpen?: boolean;
  hasFooterCount?: boolean;
  slotFillOpen?: boolean;
  contextMenuOpen?: boolean;
  ctxCanCenter?: boolean;
  ctxCanCreateComp?: boolean;
  ctxCanConvertSlot?: boolean;
  ctxCanAddSlot?: boolean;
  ctxCanUnwrapSlot?: boolean;
  ctxCanGoToMain?: boolean;
  ctxCanDetach?: boolean;
  ctxHasInsertComps?: boolean;
  ctxCanDuplicate?: boolean;
  ctxCanRename?: boolean;
  ctxCanDelete?: boolean;
  addMenuCompsSlot?: React.ReactNode;
  ctxInsertCompsSlot?: React.ReactNode;
  drillUsedInSlot?: React.ReactNode;
  enginesSlot?: React.ReactNode;
  filesNavSlot?: React.ReactNode;
  layerInteractionsSlot?: React.ReactNode;
  resizeGripSlot?: React.ReactNode;
  sectionsSlot?: React.ReactNode;
  slotFillOptionsSlot?: React.ReactNode;
  treeRowsSlot?: React.ReactNode;
  onHomeClicked?: () => void;
  homeClickedDisabled?: boolean;
  onQuickFindClicked?: () => void;
  quickFindClickedDisabled?: boolean;
  onCollapseClicked?: () => void;
  collapseClickedDisabled?: boolean;
  onLayersTabClicked?: () => void;
  layersTabClickedDisabled?: boolean;
  onFilesTabClicked?: () => void;
  filesTabClickedDisabled?: boolean;
  onExitFocusClicked?: () => void;
  exitFocusClickedDisabled?: boolean;
  onToggleAddMenuClicked?: () => void;
  toggleAddMenuClickedDisabled?: boolean;
  onCloseMenusClicked?: () => void;
  closeMenusClickedDisabled?: boolean;
  onAddCanvasClicked?: () => void;
  addCanvasClickedDisabled?: boolean;
  onOpenAddCompMode?: () => void;
  openAddCompModeDisabled?: boolean;
  onOpenAddSlotMode?: () => void;
  openAddSlotModeDisabled?: boolean;
  onBackToAddMainMode?: () => void;
  backToAddMainModeDisabled?: boolean;
  onAddCompDraftChanged?: (value: string) => void;
  addCompDraftChangedDisabled?: boolean;
  onAddCompSubmitted?: (value: string) => void;
  addCompSubmittedDisabled?: boolean;
  onAddCompConfirmClicked?: () => void;
  addCompConfirmClickedDisabled?: boolean;
  onAddSlotDraftChanged?: (value: string) => void;
  addSlotDraftChangedDisabled?: boolean;
  onAddSlotSubmitted?: (value: string) => void;
  addSlotSubmittedDisabled?: boolean;
  onAddSlotConfirmClicked?: () => void;
  addSlotConfirmClickedDisabled?: boolean;
  onAddElementClicked?: () => void;
  addElementClickedDisabled?: boolean;
  onDrillBackClicked?: () => void;
  drillBackClickedDisabled?: boolean;
  onDrillAddSlotClicked?: () => void;
  drillAddSlotClickedDisabled?: boolean;
  onEngineTriggerClicked?: () => void;
  engineTriggerClickedDisabled?: boolean;
  onCtxCenterClicked?: () => void;
  ctxCenterClickedDisabled?: boolean;
  onCtxCreateCompClicked?: () => void;
  ctxCreateCompClickedDisabled?: boolean;
  onCtxConvertSlotClicked?: () => void;
  ctxConvertSlotClickedDisabled?: boolean;
  onCtxAddSlotClicked?: () => void;
  ctxAddSlotClickedDisabled?: boolean;
  onCtxUnwrapSlotClicked?: () => void;
  ctxUnwrapSlotClickedDisabled?: boolean;
  onCtxGoToMainClicked?: () => void;
  ctxGoToMainClickedDisabled?: boolean;
  onCtxDetachClicked?: () => void;
  ctxDetachClickedDisabled?: boolean;
  onCtxDuplicateClicked?: () => void;
  ctxDuplicateClickedDisabled?: boolean;
  onCtxRenameClicked?: () => void;
  ctxRenameClickedDisabled?: boolean;
  onCtxDeleteClicked?: () => void;
  ctxDeleteClickedDisabled?: boolean;
  addCompActions?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addCompBack?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  addCompInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  addCompLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addCompPane?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addCompSubmit?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  addCvsIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addCvsLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addCvsMenuBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  addElBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  addElIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addElLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addInsertHeading?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addInsertSection?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addLayerBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  addMainPane?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addMenuBackdrop?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addMenuPopover?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addSlotActions?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addSlotBack?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  addSlotBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  addSlotIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addSlotInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  addSlotPane?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addSlotSubmit?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  ctxAddSlotBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  ctxAsIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxAsLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxBackdrop?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxCenterBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  ctxCenterKbd?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxCenterLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxCenterLeft?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxCompIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxCompKbd?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxCompLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxCompLeft?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxConvertSlotBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  ctxCreateCompBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  ctxCvsIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxCvsLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxDelBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  ctxDelLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxDelSep?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxDetachBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  ctxDetachLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxDupBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  ctxDupKbd?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxDupLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxDupLeft?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxGoLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxGoToMainBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  ctxInsertHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxInsertSection?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxPopover?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxRenLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxRenameBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  ctxUnwrapLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctxUnwrapSlotBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  docText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  drillAddSlotBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  drillBackBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  drillBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  drillCompIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  drillDocCard?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  drillName?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  drillSlotLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  engChev?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  engDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  engLeft?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  engText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  engineBackdrop?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  engineLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  engineMenu?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  engineSection?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  engineTrigger?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  filesBody?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  filesLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  filesTab?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  focusBanner?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  focusExitBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  focusLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  footCount?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  footPath?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  footer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  headLeft?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  headRight?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  header?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  hideBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  homeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  layersBody?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  layersBody_layersSection_layersSubhead_addMenuPopover_addMainPane_addSlotBtn_addSlotLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  layersBody_layersSection_layersSubhead_addMenuPopover_addSlotPane_addSlotLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  layersLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  layersSection?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  layersSubhead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  layersTab?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  layersTag?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  newCompBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  newCompIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  newCompLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  projTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  qfBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  scrollHost?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  simpleAddCanvasBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  singleFileEmpty?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  slotFillBackdrop?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  slotFillHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  slotFillPopover?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tabBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  treeScroll?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  usedInRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "activeEngineLabel" | "addCanvasClickedDisabled" | "addCompActions" | "addCompBack" | "addCompConfirmClickedDisabled" | "addCompDraft" | "addCompDraftChangedDisabled" | "addCompInput" | "addCompLbl" | "addCompPane" | "addCompSubmit" | "addCompSubmittedDisabled" | "addCvsIcon" | "addCvsLbl" | "addCvsMenuBtn" | "addElBtn" | "addElIcon" | "addElLbl" | "addElementClickedDisabled" | "addInsertHeading" | "addInsertSection" | "addLayerBtn" | "addMainPane" | "addMenuBackdrop" | "addMenuCompsSlot" | "addMenuOpen" | "addMenuPopover" | "addModeComponent" | "addModeMain" | "addModeSlot" | "addSlotActions" | "addSlotBack" | "addSlotBtn" | "addSlotConfirmClickedDisabled" | "addSlotDraft" | "addSlotDraftChangedDisabled" | "addSlotIcon" | "addSlotInput" | "addSlotPane" | "addSlotSubmit" | "addSlotSubmittedDisabled" | "backToAddMainModeDisabled" | "canAddCanvas" | "canAddSlot" | "canCreateComp" | "canInsertElement" | "children" | "className" | "closeMenusClickedDisabled" | "collapseClickedDisabled" | "contextMenuOpen" | "ctxAddSlotBtn" | "ctxAddSlotClickedDisabled" | "ctxAsIcon" | "ctxAsLbl" | "ctxBackdrop" | "ctxCanAddSlot" | "ctxCanCenter" | "ctxCanConvertSlot" | "ctxCanCreateComp" | "ctxCanDelete" | "ctxCanDetach" | "ctxCanDuplicate" | "ctxCanGoToMain" | "ctxCanRename" | "ctxCanUnwrapSlot" | "ctxCenterBtn" | "ctxCenterClickedDisabled" | "ctxCenterKbd" | "ctxCenterLbl" | "ctxCenterLeft" | "ctxCompIcon" | "ctxCompKbd" | "ctxCompLbl" | "ctxCompLeft" | "ctxConvertSlotBtn" | "ctxConvertSlotClickedDisabled" | "ctxCreateCompBtn" | "ctxCreateCompClickedDisabled" | "ctxCvsIcon" | "ctxCvsLbl" | "ctxDelBtn" | "ctxDelLbl" | "ctxDelSep" | "ctxDeleteClickedDisabled" | "ctxDetachBtn" | "ctxDetachClickedDisabled" | "ctxDetachLbl" | "ctxDupBtn" | "ctxDupKbd" | "ctxDupLbl" | "ctxDupLeft" | "ctxDuplicateClickedDisabled" | "ctxGoLbl" | "ctxGoToMainBtn" | "ctxGoToMainClickedDisabled" | "ctxGoToMainLabel" | "ctxHasInsertComps" | "ctxInsertCompsSlot" | "ctxInsertHead" | "ctxInsertHeading" | "ctxInsertSection" | "ctxPopover" | "ctxRenLbl" | "ctxRenameBtn" | "ctxRenameClickedDisabled" | "ctxUnwrapLbl" | "ctxUnwrapSlotBtn" | "ctxUnwrapSlotClickedDisabled" | "docText" | "drillAddSlotBtn" | "drillAddSlotClickedDisabled" | "drillBackBtn" | "drillBackClickedDisabled" | "drillBar" | "drillCanAddSlot" | "drillCompIcon" | "drillDocCard" | "drillDocText" | "drillName" | "drillSlotLbl" | "drillTitle" | "drillUsedInSlot" | "engChev" | "engDot" | "engLeft" | "engText" | "engineBackdrop" | "engineLbl" | "engineMenu" | "engineMenuOpen" | "engineSection" | "engineTrigger" | "engineTriggerClickedDisabled" | "enginesSlot" | "exitFocusClickedDisabled" | "filesBody" | "filesLbl" | "filesNavSlot" | "filesTab" | "filesTabClickedDisabled" | "focusBanner" | "focusExitBtn" | "focusLbl" | "focusedText" | "footCount" | "footPath" | "footer" | "footerCount" | "footerPath" | "hasAddInsertComps" | "hasAstAddMenu" | "hasDrillDocCard" | "hasDrillDocText" | "hasDrillUsedIn" | "hasEngines" | "hasFilesNav" | "hasFocusBanner" | "hasFooterCount" | "headLeft" | "headRight" | "header" | "hideBtn" | "homeBtn" | "homeClickedDisabled" | "insertCompHeading" | "isDrilling" | "layerInteractionsSlot" | "layersBody" | "layersBody_layersSection_layersSubhead_addMenuPopover_addMainPane_addSlotBtn_addSlotLbl" | "layersBody_layersSection_layersSubhead_addMenuPopover_addSlotPane_addSlotLbl" | "layersLbl" | "layersSection" | "layersSubhead" | "layersTab" | "layersTabClickedDisabled" | "layersTag" | "menuAddCanvasTestId" | "menuX" | "menuY" | "newCompBtn" | "newCompIcon" | "newCompLbl" | "onAddCanvasClicked" | "onAddCompConfirmClicked" | "onAddCompDraftChanged" | "onAddCompSubmitted" | "onAddElementClicked" | "onAddSlotConfirmClicked" | "onAddSlotDraftChanged" | "onAddSlotSubmitted" | "onBackToAddMainMode" | "onCloseMenusClicked" | "onCollapseClicked" | "onCtxAddSlotClicked" | "onCtxCenterClicked" | "onCtxConvertSlotClicked" | "onCtxCreateCompClicked" | "onCtxDeleteClicked" | "onCtxDetachClicked" | "onCtxDuplicateClicked" | "onCtxGoToMainClicked" | "onCtxRenameClicked" | "onCtxUnwrapSlotClicked" | "onDrillAddSlotClicked" | "onDrillBackClicked" | "onEngineTriggerClicked" | "onExitFocusClicked" | "onFilesTabClicked" | "onHomeClicked" | "onLayersTabClicked" | "onOpenAddCompMode" | "onOpenAddSlotMode" | "onQuickFindClicked" | "onToggleAddMenuClicked" | "openAddCompModeDisabled" | "openAddSlotModeDisabled" | "panelWidth" | "pcStyle" | "projTitle" | "projectTitle" | "qfBtn" | "quickFindClickedDisabled" | "resizeGripSlot" | "root" | "scrollHost" | "sectionsSlot" | "showHome" | "showLayersHeader" | "showQuickFind" | "showSimpleAddCanvas" | "simpleAddCanvasBtn" | "simpleAddCanvasTestId" | "singleFileEmpty" | "slotFillBackdrop" | "slotFillHead" | "slotFillHeading" | "slotFillOpen" | "slotFillOptionsSlot" | "slotFillPopover" | "style" | "tabBar" | "tabFiles" | "tabLayers" | "toggleAddMenuClickedDisabled" | "treeRowsSlot" | "treeScroll" | "usedInRow"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _LeftSidebarView = React.forwardRef<HTMLElement, BaseLeftSidebarViewProps>(function _LeftSidebarView(props, ref) {
  const _addCompActionsTag = (props.addCompActions?.as ?? "div") as React.ElementType;
  const _addCompBackTag = (props.addCompBack?.as ?? "button") as React.ElementType;
  const _addCompInputTag = (props.addCompInput?.as ?? "input") as React.ElementType;
  const _addCompLblTag = (props.addCompLbl?.as ?? "div") as React.ElementType;
  const _addCompPaneTag = (props.addCompPane?.as ?? "div") as React.ElementType;
  const _addCompSubmitTag = (props.addCompSubmit?.as ?? "button") as React.ElementType;
  const _addCvsIconTag = (props.addCvsIcon?.as ?? "span") as React.ElementType;
  const _addCvsLblTag = (props.addCvsLbl?.as ?? "span") as React.ElementType;
  const _addCvsMenuBtnTag = (props.addCvsMenuBtn?.as ?? "button") as React.ElementType;
  const _addElBtnTag = (props.addElBtn?.as ?? "button") as React.ElementType;
  const _addElIconTag = (props.addElIcon?.as ?? "span") as React.ElementType;
  const _addElLblTag = (props.addElLbl?.as ?? "span") as React.ElementType;
  const _addInsertHeadingTag = (props.addInsertHeading?.as ?? "div") as React.ElementType;
  const _addInsertSectionTag = (props.addInsertSection?.as ?? "div") as React.ElementType;
  const _addLayerBtnTag = (props.addLayerBtn?.as ?? "button") as React.ElementType;
  const _addMainPaneTag = (props.addMainPane?.as ?? "div") as React.ElementType;
  const _addMenuBackdropTag = (props.addMenuBackdrop?.as ?? "div") as React.ElementType;
  const _addMenuPopoverTag = (props.addMenuPopover?.as ?? "div") as React.ElementType;
  const _addSlotActionsTag = (props.addSlotActions?.as ?? "div") as React.ElementType;
  const _addSlotBackTag = (props.addSlotBack?.as ?? "button") as React.ElementType;
  const _addSlotBtnTag = (props.addSlotBtn?.as ?? "button") as React.ElementType;
  const _addSlotIconTag = (props.addSlotIcon?.as ?? "span") as React.ElementType;
  const _addSlotInputTag = (props.addSlotInput?.as ?? "input") as React.ElementType;
  const _addSlotPaneTag = (props.addSlotPane?.as ?? "div") as React.ElementType;
  const _addSlotSubmitTag = (props.addSlotSubmit?.as ?? "button") as React.ElementType;
  const _ctxAddSlotBtnTag = (props.ctxAddSlotBtn?.as ?? "button") as React.ElementType;
  const _ctxAsIconTag = (props.ctxAsIcon?.as ?? "span") as React.ElementType;
  const _ctxAsLblTag = (props.ctxAsLbl?.as ?? "span") as React.ElementType;
  const _ctxBackdropTag = (props.ctxBackdrop?.as ?? "div") as React.ElementType;
  const _ctxCenterBtnTag = (props.ctxCenterBtn?.as ?? "button") as React.ElementType;
  const _ctxCenterKbdTag = (props.ctxCenterKbd?.as ?? "span") as React.ElementType;
  const _ctxCenterLblTag = (props.ctxCenterLbl?.as ?? "span") as React.ElementType;
  const _ctxCenterLeftTag = (props.ctxCenterLeft?.as ?? "span") as React.ElementType;
  const _ctxCompIconTag = (props.ctxCompIcon?.as ?? "span") as React.ElementType;
  const _ctxCompKbdTag = (props.ctxCompKbd?.as ?? "span") as React.ElementType;
  const _ctxCompLblTag = (props.ctxCompLbl?.as ?? "span") as React.ElementType;
  const _ctxCompLeftTag = (props.ctxCompLeft?.as ?? "span") as React.ElementType;
  const _ctxConvertSlotBtnTag = (props.ctxConvertSlotBtn?.as ?? "button") as React.ElementType;
  const _ctxCreateCompBtnTag = (props.ctxCreateCompBtn?.as ?? "button") as React.ElementType;
  const _ctxCvsIconTag = (props.ctxCvsIcon?.as ?? "span") as React.ElementType;
  const _ctxCvsLblTag = (props.ctxCvsLbl?.as ?? "span") as React.ElementType;
  const _ctxDelBtnTag = (props.ctxDelBtn?.as ?? "button") as React.ElementType;
  const _ctxDelLblTag = (props.ctxDelLbl?.as ?? "span") as React.ElementType;
  const _ctxDelSepTag = (props.ctxDelSep?.as ?? "div") as React.ElementType;
  const _ctxDetachBtnTag = (props.ctxDetachBtn?.as ?? "button") as React.ElementType;
  const _ctxDetachLblTag = (props.ctxDetachLbl?.as ?? "span") as React.ElementType;
  const _ctxDupBtnTag = (props.ctxDupBtn?.as ?? "button") as React.ElementType;
  const _ctxDupKbdTag = (props.ctxDupKbd?.as ?? "span") as React.ElementType;
  const _ctxDupLblTag = (props.ctxDupLbl?.as ?? "span") as React.ElementType;
  const _ctxDupLeftTag = (props.ctxDupLeft?.as ?? "span") as React.ElementType;
  const _ctxGoLblTag = (props.ctxGoLbl?.as ?? "span") as React.ElementType;
  const _ctxGoToMainBtnTag = (props.ctxGoToMainBtn?.as ?? "button") as React.ElementType;
  const _ctxInsertHeadTag = (props.ctxInsertHead?.as ?? "div") as React.ElementType;
  const _ctxInsertSectionTag = (props.ctxInsertSection?.as ?? "div") as React.ElementType;
  const _ctxPopoverTag = (props.ctxPopover?.as ?? "div") as React.ElementType;
  const _ctxRenLblTag = (props.ctxRenLbl?.as ?? "span") as React.ElementType;
  const _ctxRenameBtnTag = (props.ctxRenameBtn?.as ?? "button") as React.ElementType;
  const _ctxUnwrapLblTag = (props.ctxUnwrapLbl?.as ?? "span") as React.ElementType;
  const _ctxUnwrapSlotBtnTag = (props.ctxUnwrapSlotBtn?.as ?? "button") as React.ElementType;
  const _docTextTag = (props.docText?.as ?? "div") as React.ElementType;
  const _drillAddSlotBtnTag = (props.drillAddSlotBtn?.as ?? "button") as React.ElementType;
  const _drillBackBtnTag = (props.drillBackBtn?.as ?? "button") as React.ElementType;
  const _drillBarTag = (props.drillBar?.as ?? "div") as React.ElementType;
  const _drillCompIconTag = (props.drillCompIcon?.as ?? "span") as React.ElementType;
  const _drillDocCardTag = (props.drillDocCard?.as ?? "div") as React.ElementType;
  const _drillNameTag = (props.drillName?.as ?? "span") as React.ElementType;
  const _drillSlotLblTag = (props.drillSlotLbl?.as ?? "span") as React.ElementType;
  const _engChevTag = (props.engChev?.as ?? "span") as React.ElementType;
  const _engDotTag = (props.engDot?.as ?? "span") as React.ElementType;
  const _engLeftTag = (props.engLeft?.as ?? "span") as React.ElementType;
  const _engTextTag = (props.engText?.as ?? "span") as React.ElementType;
  const _engineBackdropTag = (props.engineBackdrop?.as ?? "div") as React.ElementType;
  const _engineLblTag = (props.engineLbl?.as ?? "div") as React.ElementType;
  const _engineMenuTag = (props.engineMenu?.as ?? "div") as React.ElementType;
  const _engineSectionTag = (props.engineSection?.as ?? "section") as React.ElementType;
  const _engineTriggerTag = (props.engineTrigger?.as ?? "button") as React.ElementType;
  const _filesBodyTag = (props.filesBody?.as ?? "div") as React.ElementType;
  const _filesLblTag = (props.filesLbl?.as ?? "span") as React.ElementType;
  const _filesTabTag = (props.filesTab?.as ?? "button") as React.ElementType;
  const _focusBannerTag = (props.focusBanner?.as ?? "div") as React.ElementType;
  const _focusExitBtnTag = (props.focusExitBtn?.as ?? "button") as React.ElementType;
  const _focusLblTag = (props.focusLbl?.as ?? "span") as React.ElementType;
  const _footCountTag = (props.footCount?.as ?? "span") as React.ElementType;
  const _footPathTag = (props.footPath?.as ?? "span") as React.ElementType;
  const _footerTag = (props.footer?.as ?? "div") as React.ElementType;
  const _headLeftTag = (props.headLeft?.as ?? "div") as React.ElementType;
  const _headRightTag = (props.headRight?.as ?? "div") as React.ElementType;
  const _headerTag = (props.header?.as ?? "div") as React.ElementType;
  const _hideBtnTag = (props.hideBtn?.as ?? "button") as React.ElementType;
  const _homeBtnTag = (props.homeBtn?.as ?? "button") as React.ElementType;
  const _layersBodyTag = (props.layersBody?.as ?? "div") as React.ElementType;
  const _layersBody_layersSection_layersSubhead_addMenuPopover_addMainPane_addSlotBtn_addSlotLblTag = (props.layersBody_layersSection_layersSubhead_addMenuPopover_addMainPane_addSlotBtn_addSlotLbl?.as ?? "span") as React.ElementType;
  const _layersBody_layersSection_layersSubhead_addMenuPopover_addSlotPane_addSlotLblTag = (props.layersBody_layersSection_layersSubhead_addMenuPopover_addSlotPane_addSlotLbl?.as ?? "div") as React.ElementType;
  const _layersLblTag = (props.layersLbl?.as ?? "span") as React.ElementType;
  const _layersSectionTag = (props.layersSection?.as ?? "div") as React.ElementType;
  const _layersSubheadTag = (props.layersSubhead?.as ?? "div") as React.ElementType;
  const _layersTabTag = (props.layersTab?.as ?? "button") as React.ElementType;
  const _layersTagTag = (props.layersTag?.as ?? "span") as React.ElementType;
  const _newCompBtnTag = (props.newCompBtn?.as ?? "button") as React.ElementType;
  const _newCompIconTag = (props.newCompIcon?.as ?? "span") as React.ElementType;
  const _newCompLblTag = (props.newCompLbl?.as ?? "span") as React.ElementType;
  const _projTitleTag = (props.projTitle?.as ?? "span") as React.ElementType;
  const _qfBtnTag = (props.qfBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "aside") as React.ElementType;
  const _scrollHostTag = (props.scrollHost?.as ?? "div") as React.ElementType;
  const _simpleAddCanvasBtnTag = (props.simpleAddCanvasBtn?.as ?? "button") as React.ElementType;
  const _singleFileEmptyTag = (props.singleFileEmpty?.as ?? "div") as React.ElementType;
  const _slotFillBackdropTag = (props.slotFillBackdrop?.as ?? "div") as React.ElementType;
  const _slotFillHeadTag = (props.slotFillHead?.as ?? "div") as React.ElementType;
  const _slotFillPopoverTag = (props.slotFillPopover?.as ?? "div") as React.ElementType;
  const _tabBarTag = (props.tabBar?.as ?? "div") as React.ElementType;
  const _treeScrollTag = (props.treeScroll?.as ?? "div") as React.ElementType;
  const _usedInRowTag = (props.usedInRow?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_LeftSidebarView_aside_a7cf68d4_0", props.showHome ? "v-showHome" : "", props.showQuickFind ? "v-showQuickFind" : "", props.tabLayers ? "v-tabLayers" : "", props.tabFiles ? "v-tabFiles" : "", props.hasFilesNav ? "v-hasFilesNav" : "", props.hasFocusBanner ? "v-hasFocusBanner" : "", props.showLayersHeader ? "v-showLayersHeader" : "", props.hasAstAddMenu ? "v-hasAstAddMenu" : "", props.showSimpleAddCanvas ? "v-showSimpleAddCanvas" : "", props.addMenuOpen ? "v-addMenuOpen" : "", props.addModeMain ? "v-addModeMain" : "", props.addModeComponent ? "v-addModeComponent" : "", props.addModeSlot ? "v-addModeSlot" : "", props.canCreateComp ? "v-canCreateComp" : "", props.canAddSlot ? "v-canAddSlot" : "", props.canInsertElement ? "v-canInsertElement" : "", props.canAddCanvas ? "v-canAddCanvas" : "", props.hasAddInsertComps ? "v-hasAddInsertComps" : "", props.isDrilling ? "v-isDrilling" : "", props.drillCanAddSlot ? "v-drillCanAddSlot" : "", props.hasDrillDocCard ? "v-hasDrillDocCard" : "", props.hasDrillDocText ? "v-hasDrillDocText" : "", props.hasDrillUsedIn ? "v-hasDrillUsedIn" : "", props.hasEngines ? "v-hasEngines" : "", props.engineMenuOpen ? "v-engineMenuOpen" : "", props.hasFooterCount ? "v-hasFooterCount" : "", props.slotFillOpen ? "v-slotFillOpen" : "", props.contextMenuOpen ? "v-contextMenuOpen" : "", props.ctxCanCenter ? "v-ctxCanCenter" : "", props.ctxCanCreateComp ? "v-ctxCanCreateComp" : "", props.ctxCanConvertSlot ? "v-ctxCanConvertSlot" : "", props.ctxCanAddSlot ? "v-ctxCanAddSlot" : "", props.ctxCanUnwrapSlot ? "v-ctxCanUnwrapSlot" : "", props.ctxCanGoToMain ? "v-ctxCanGoToMain" : "", props.ctxCanDetach ? "v-ctxCanDetach" : "", props.ctxHasInsertComps ? "v-ctxHasInsertComps" : "", props.ctxCanDuplicate ? "v-ctxCanDuplicate" : "", props.ctxCanRename ? "v-ctxCanRename" : "", props.ctxCanDelete ? "v-ctxCanDelete" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.menuX !== undefined ? { "--pc-menuX": props.menuX } : {}),
    ...(props.menuY !== undefined ? { "--pc-menuY": props.menuY } : {}),
    ...(props.panelWidth !== undefined ? { "--pc-panelWidth": props.panelWidth } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-label="Layers" data-floating-panel="left" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "activeEngineLabel", "addCanvasClickedDisabled", "addCompActions", "addCompBack", "addCompConfirmClickedDisabled", "addCompDraft", "addCompDraftChangedDisabled", "addCompInput", "addCompLbl", "addCompPane", "addCompSubmit", "addCompSubmittedDisabled", "addCvsIcon", "addCvsLbl", "addCvsMenuBtn", "addElBtn", "addElIcon", "addElLbl", "addElementClickedDisabled", "addInsertHeading", "addInsertSection", "addLayerBtn", "addMainPane", "addMenuBackdrop", "addMenuCompsSlot", "addMenuOpen", "addMenuPopover", "addModeComponent", "addModeMain", "addModeSlot", "addSlotActions", "addSlotBack", "addSlotBtn", "addSlotConfirmClickedDisabled", "addSlotDraft", "addSlotDraftChangedDisabled", "addSlotIcon", "addSlotInput", "addSlotPane", "addSlotSubmit", "addSlotSubmittedDisabled", "backToAddMainModeDisabled", "canAddCanvas", "canAddSlot", "canCreateComp", "canInsertElement", "children", "className", "closeMenusClickedDisabled", "collapseClickedDisabled", "contextMenuOpen", "ctxAddSlotBtn", "ctxAddSlotClickedDisabled", "ctxAsIcon", "ctxAsLbl", "ctxBackdrop", "ctxCanAddSlot", "ctxCanCenter", "ctxCanConvertSlot", "ctxCanCreateComp", "ctxCanDelete", "ctxCanDetach", "ctxCanDuplicate", "ctxCanGoToMain", "ctxCanRename", "ctxCanUnwrapSlot", "ctxCenterBtn", "ctxCenterClickedDisabled", "ctxCenterKbd", "ctxCenterLbl", "ctxCenterLeft", "ctxCompIcon", "ctxCompKbd", "ctxCompLbl", "ctxCompLeft", "ctxConvertSlotBtn", "ctxConvertSlotClickedDisabled", "ctxCreateCompBtn", "ctxCreateCompClickedDisabled", "ctxCvsIcon", "ctxCvsLbl", "ctxDelBtn", "ctxDelLbl", "ctxDelSep", "ctxDeleteClickedDisabled", "ctxDetachBtn", "ctxDetachClickedDisabled", "ctxDetachLbl", "ctxDupBtn", "ctxDupKbd", "ctxDupLbl", "ctxDupLeft", "ctxDuplicateClickedDisabled", "ctxGoLbl", "ctxGoToMainBtn", "ctxGoToMainClickedDisabled", "ctxGoToMainLabel", "ctxHasInsertComps", "ctxInsertCompsSlot", "ctxInsertHead", "ctxInsertHeading", "ctxInsertSection", "ctxPopover", "ctxRenLbl", "ctxRenameBtn", "ctxRenameClickedDisabled", "ctxUnwrapLbl", "ctxUnwrapSlotBtn", "ctxUnwrapSlotClickedDisabled", "docText", "drillAddSlotBtn", "drillAddSlotClickedDisabled", "drillBackBtn", "drillBackClickedDisabled", "drillBar", "drillCanAddSlot", "drillCompIcon", "drillDocCard", "drillDocText", "drillName", "drillSlotLbl", "drillTitle", "drillUsedInSlot", "engChev", "engDot", "engLeft", "engText", "engineBackdrop", "engineLbl", "engineMenu", "engineMenuOpen", "engineSection", "engineTrigger", "engineTriggerClickedDisabled", "enginesSlot", "exitFocusClickedDisabled", "filesBody", "filesLbl", "filesNavSlot", "filesTab", "filesTabClickedDisabled", "focusBanner", "focusExitBtn", "focusLbl", "focusedText", "footCount", "footPath", "footer", "footerCount", "footerPath", "hasAddInsertComps", "hasAstAddMenu", "hasDrillDocCard", "hasDrillDocText", "hasDrillUsedIn", "hasEngines", "hasFilesNav", "hasFocusBanner", "hasFooterCount", "headLeft", "headRight", "header", "hideBtn", "homeBtn", "homeClickedDisabled", "insertCompHeading", "isDrilling", "layerInteractionsSlot", "layersBody", "layersBody_layersSection_layersSubhead_addMenuPopover_addMainPane_addSlotBtn_addSlotLbl", "layersBody_layersSection_layersSubhead_addMenuPopover_addSlotPane_addSlotLbl", "layersLbl", "layersSection", "layersSubhead", "layersTab", "layersTabClickedDisabled", "layersTag", "menuAddCanvasTestId", "menuX", "menuY", "newCompBtn", "newCompIcon", "newCompLbl", "onAddCanvasClicked", "onAddCompConfirmClicked", "onAddCompDraftChanged", "onAddCompSubmitted", "onAddElementClicked", "onAddSlotConfirmClicked", "onAddSlotDraftChanged", "onAddSlotSubmitted", "onBackToAddMainMode", "onCloseMenusClicked", "onCollapseClicked", "onCtxAddSlotClicked", "onCtxCenterClicked", "onCtxConvertSlotClicked", "onCtxCreateCompClicked", "onCtxDeleteClicked", "onCtxDetachClicked", "onCtxDuplicateClicked", "onCtxGoToMainClicked", "onCtxRenameClicked", "onCtxUnwrapSlotClicked", "onDrillAddSlotClicked", "onDrillBackClicked", "onEngineTriggerClicked", "onExitFocusClicked", "onFilesTabClicked", "onHomeClicked", "onLayersTabClicked", "onOpenAddCompMode", "onOpenAddSlotMode", "onQuickFindClicked", "onToggleAddMenuClicked", "openAddCompModeDisabled", "openAddSlotModeDisabled", "panelWidth", "pcStyle", "projTitle", "projectTitle", "qfBtn", "quickFindClickedDisabled", "resizeGripSlot", "root", "scrollHost", "sectionsSlot", "showHome", "showLayersHeader", "showQuickFind", "showSimpleAddCanvas", "simpleAddCanvasBtn", "simpleAddCanvasTestId", "singleFileEmpty", "slotFillBackdrop", "slotFillHead", "slotFillHeading", "slotFillOpen", "slotFillOptionsSlot", "slotFillPopover", "style", "tabBar", "tabFiles", "tabLayers", "toggleAddMenuClickedDisabled", "treeRowsSlot", "treeScroll", "usedInRow"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.resizeGripSlot}
        <_headerTag {..._omit(props.header as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_661d4faf_0", props.header?.className].filter(Boolean).join(" ")}>
          {props.header?.children !== undefined ? props.header.children : (<>
            <_headLeftTag {..._omit(props.headLeft as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_bd7a587b_0", props.headLeft?.className].filter(Boolean).join(" ")}>
              {props.headLeft?.children !== undefined ? props.headLeft.children : (<>
                <_homeBtnTag aria-label="Home" data-testid="home-btn" title="Home" type="button" onClick={() => { if (!props.homeClickedDisabled) props.onHomeClicked?.(); }} disabled={Boolean(props.homeClickedDisabled)} {..._omit(props.homeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_48f29c2e_0", props.homeBtn?.className].filter(Boolean).join(" ")}>
                  {props.homeBtn?.children !== undefined ? props.homeBtn.children : (<>
                    <icons.IconHome $$scopeClassName="_pc_inst_0dbc438d_0" size="xs" />
                  </>)}
                </_homeBtnTag>
                <_projTitleTag {..._omit(props.projTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_ab4466c8_0", props.projTitle?.className].filter(Boolean).join(" ")}>
                  {props.projTitle?.children !== undefined ? props.projTitle.children : (<>
                    {props.projectTitle ?? "Project"}
                  </>)}
                </_projTitleTag>
              </>)}
            </_headLeftTag>
            <_headRightTag {..._omit(props.headRight as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_00063b44_0", props.headRight?.className].filter(Boolean).join(" ")}>
              {props.headRight?.children !== undefined ? props.headRight.children : (<>
                <_qfBtnTag aria-label="Quick Find" data-testid="left-panel-quick-find-btn" title="Quick Find (⌘/)" type="button" onClick={() => { if (!props.quickFindClickedDisabled) props.onQuickFindClicked?.(); }} disabled={Boolean(props.quickFindClickedDisabled)} {..._omit(props.qfBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_78ce67ab_0", props.qfBtn?.className].filter(Boolean).join(" ")}>
                  {props.qfBtn?.children !== undefined ? props.qfBtn.children : (<>
                    <icons.IconSearch $$scopeClassName="_pc_inst_fb1ed9c3_0" size="xs" />
                  </>)}
                </_qfBtnTag>
                <_hideBtnTag aria-label="Hide layers" data-testid="toggle-left-panel" title="Hide layers (⌘[)" type="button" onClick={() => { if (!props.collapseClickedDisabled) props.onCollapseClicked?.(); }} disabled={Boolean(props.collapseClickedDisabled)} {..._omit(props.hideBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_dd0f1afa_0", props.hideBtn?.className].filter(Boolean).join(" ")}>
                  {props.hideBtn?.children !== undefined ? props.hideBtn.children : (<>
                    <icons.IconPanelLeft $$scopeClassName="_pc_inst_bdd31864_0" size="xs" />
                  </>)}
                </_hideBtnTag>
              </>)}
            </_headRightTag>
          </>)}
        </_headerTag>
        <_tabBarTag aria-label="Project navigator" data-testid="left-panel-tabs" role="tablist" {..._omit(props.tabBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_b3acd322_0", props.tabBar?.className].filter(Boolean).join(" ")}>
          {props.tabBar?.children !== undefined ? props.tabBar.children : (<>
            <_layersTabTag data-testid="left-panel-tab-layers" role="tab" type="button" onClick={() => { if (!props.layersTabClickedDisabled) props.onLayersTabClicked?.(); }} disabled={Boolean(props.layersTabClickedDisabled)} {..._omit(props.layersTab as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_e1365fb4_0", props.layersTab?.className].filter(Boolean).join(" ")}>
              {props.layersTab?.children !== undefined ? props.layersTab.children : (<>
                <icons.IconLayers $$scopeClassName="_pc_inst_6c7fae31_0" size="xs" />
                <_layersLblTag {..._omit(props.layersLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_8d316929_0", props.layersLbl?.className].filter(Boolean).join(" ")}>
                  {props.layersLbl?.children !== undefined ? props.layersLbl.children : (<>
                    Layers
                  </>)}
                </_layersLblTag>
              </>)}
            </_layersTabTag>
            <_filesTabTag data-testid="left-panel-tab-files" role="tab" type="button" onClick={() => { if (!props.filesTabClickedDisabled) props.onFilesTabClicked?.(); }} disabled={Boolean(props.filesTabClickedDisabled)} {..._omit(props.filesTab as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_1cff0609_0", props.filesTab?.className].filter(Boolean).join(" ")}>
              {props.filesTab?.children !== undefined ? props.filesTab.children : (<>
                <icons.IconFolder $$scopeClassName="_pc_inst_8d3c16b0_0" size="xs" />
                <_filesLblTag {..._omit(props.filesLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_bd201695_0", props.filesLbl?.className].filter(Boolean).join(" ")}>
                  {props.filesLbl?.children !== undefined ? props.filesLbl.children : (<>
                    Files
                  </>)}
                </_filesLblTag>
              </>)}
            </_filesTabTag>
          </>)}
        </_tabBarTag>
        <_focusBannerTag title="Release I to return to the full scene" {..._omit(props.focusBanner as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_20bbd228_0", props.focusBanner?.className].filter(Boolean).join(" ")}>
          {props.focusBanner?.children !== undefined ? props.focusBanner.children : (<>
            <_focusLblTag {..._omit(props.focusLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_b7194c51_0", props.focusLbl?.className].filter(Boolean).join(" ")}>
              {props.focusLbl?.children !== undefined ? props.focusLbl.children : (<>
                {props.focusedText ?? ""}
              </>)}
            </_focusLblTag>
            <_focusExitBtnTag type="button" onClick={() => { if (!props.exitFocusClickedDisabled) props.onExitFocusClicked?.(); }} disabled={Boolean(props.exitFocusClickedDisabled)} {..._omit(props.focusExitBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_a708723b_0", props.focusExitBtn?.className].filter(Boolean).join(" ")}>
              {props.focusExitBtn?.children !== undefined ? props.focusExitBtn.children : (<>
                Exit
              </>)}
            </_focusExitBtnTag>
          </>)}
        </_focusBannerTag>
        <_filesBodyTag {..._omit(props.filesBody as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_2af12741_0", props.filesBody?.className].filter(Boolean).join(" ")}>
          {props.filesBody?.children !== undefined ? props.filesBody.children : (<>
            {props.filesNavSlot}
            <_singleFileEmptyTag {..._omit(props.singleFileEmpty as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_60d8403f_0", props.singleFileEmpty?.className].filter(Boolean).join(" ")}>
              {props.singleFileEmpty?.children !== undefined ? props.singleFileEmpty.children : (<>
                Single-file workspace
              </>)}
            </_singleFileEmptyTag>
          </>)}
        </_filesBodyTag>
        <_layersBodyTag {..._omit(props.layersBody as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_784bd74c_0", props.layersBody?.className].filter(Boolean).join(" ")}>
          {props.layersBody?.children !== undefined ? props.layersBody.children : (<>
            {props.sectionsSlot}
            <_layersSectionTag data-testid="left-layers-section" {..._omit(props.layersSection as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_82b8638a_0", props.layersSection?.className].filter(Boolean).join(" ")}>
              {props.layersSection?.children !== undefined ? props.layersSection.children : (<>
                <_layersSubheadTag {..._omit(props.layersSubhead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_f412b435_0", props.layersSubhead?.className].filter(Boolean).join(" ")}>
                  {props.layersSubhead?.children !== undefined ? props.layersSubhead.children : (<>
                    <_layersTagTag {..._omit(props.layersTag as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_49065a7f_0", props.layersTag?.className].filter(Boolean).join(" ")}>
                      {props.layersTag?.children !== undefined ? props.layersTag.children : (<>
                        LAYERS
                      </>)}
                    </_layersTagTag>
                    <_addLayerBtnTag aria-label="Add layer" data-testid="add-layer-btn" title="Add component, slot, or element" type="button" onClick={() => { if (!props.toggleAddMenuClickedDisabled) props.onToggleAddMenuClicked?.(); }} disabled={Boolean(props.toggleAddMenuClickedDisabled)} {..._omit(props.addLayerBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_8a485885_0", props.addLayerBtn?.className].filter(Boolean).join(" ")}>
                      {props.addLayerBtn?.children !== undefined ? props.addLayerBtn.children : (<>
                        <icons.IconPlus $$scopeClassName="_pc_inst_c2a407e0_0" size="xs" />
                      </>)}
                    </_addLayerBtnTag>
                    <_simpleAddCanvasBtnTag aria-label="Add canvas" data-testid={props.simpleAddCanvasTestId ?? "add-canvas-btn"} title="Add canvas" type="button" onClick={() => { if (!props.addCanvasClickedDisabled) props.onAddCanvasClicked?.(); }} disabled={Boolean(props.addCanvasClickedDisabled)} {..._omit(props.simpleAddCanvasBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_736fb080_0", props.simpleAddCanvasBtn?.className].filter(Boolean).join(" ")}>
                      {props.simpleAddCanvasBtn?.children !== undefined ? props.simpleAddCanvasBtn.children : (<>
                        <icons.IconPlus $$scopeClassName="_pc_inst_43674ccd_0" size="xs" />
                      </>)}
                    </_simpleAddCanvasBtnTag>
                    <_addMenuBackdropTag onClick={() => { if (!props.closeMenusClickedDisabled) props.onCloseMenusClicked?.(); }} {..._omit(props.addMenuBackdrop as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_LeftSidebarView_div_9f4d9d38_0", props.addMenuBackdrop?.className].filter(Boolean).join(" ")} />
                    <_addMenuPopoverTag data-testid="add-layer-menu" role="menu" {..._omit(props.addMenuPopover as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_bd67cc83_0", props.addMenuPopover?.className].filter(Boolean).join(" ")}>
                      {props.addMenuPopover?.children !== undefined ? props.addMenuPopover.children : (<>
                        <_addMainPaneTag {..._omit(props.addMainPane as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_e36af002_0", props.addMainPane?.className].filter(Boolean).join(" ")}>
                          {props.addMainPane?.children !== undefined ? props.addMainPane.children : (<>
                            <_newCompBtnTag data-testid="add-menu-new-component" role="menuitem" type="button" onClick={() => { if (!props.openAddCompModeDisabled) props.onOpenAddCompMode?.(); }} disabled={Boolean(props.openAddCompModeDisabled)} {..._omit(props.newCompBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_c05d05c1_0", props.newCompBtn?.className].filter(Boolean).join(" ")}>
                              {props.newCompBtn?.children !== undefined ? props.newCompBtn.children : (<>
                                <_newCompIconTag {..._omit(props.newCompIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_f8c52303_0", props.newCompIcon?.className].filter(Boolean).join(" ")}>
                                  {props.newCompIcon?.children !== undefined ? props.newCompIcon.children : (<>
                                    <icons.IconComponent $$scopeClassName="_pc_inst_35c478ea_0" size="xs" />
                                  </>)}
                                </_newCompIconTag>
                                <_newCompLblTag {..._omit(props.newCompLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_cd5582f8_0", props.newCompLbl?.className].filter(Boolean).join(" ")}>
                                  {props.newCompLbl?.children !== undefined ? props.newCompLbl.children : (<>
                                    New Component…
                                  </>)}
                                </_newCompLblTag>
                              </>)}
                            </_newCompBtnTag>
                            <_addSlotBtnTag data-testid="add-menu-add-slot" role="menuitem" type="button" onClick={() => { if (!props.openAddSlotModeDisabled) props.onOpenAddSlotMode?.(); }} disabled={Boolean(props.openAddSlotModeDisabled)} {..._omit(props.addSlotBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_f18d739f_0", props.addSlotBtn?.className].filter(Boolean).join(" ")}>
                              {props.addSlotBtn?.children !== undefined ? props.addSlotBtn.children : (<>
                                <_addSlotIconTag {..._omit(props.addSlotIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_196e630c_0", props.addSlotIcon?.className].filter(Boolean).join(" ")}>
                                  {props.addSlotIcon?.children !== undefined ? props.addSlotIcon.children : (<>
                                    <icons.IconSlot $$scopeClassName="_pc_inst_f6c82b31_0" size="xs" />
                                  </>)}
                                </_addSlotIconTag>
                                <_layersBody_layersSection_layersSubhead_addMenuPopover_addMainPane_addSlotBtn_addSlotLblTag {..._omit(props.layersBody_layersSection_layersSubhead_addMenuPopover_addMainPane_addSlotBtn_addSlotLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_b3878939_0", props.layersBody_layersSection_layersSubhead_addMenuPopover_addMainPane_addSlotBtn_addSlotLbl?.className].filter(Boolean).join(" ")}>
                                  {props.layersBody_layersSection_layersSubhead_addMenuPopover_addMainPane_addSlotBtn_addSlotLbl?.children !== undefined ? props.layersBody_layersSection_layersSubhead_addMenuPopover_addMainPane_addSlotBtn_addSlotLbl.children : (<>
                                    Add Slot…
                                  </>)}
                                </_layersBody_layersSection_layersSubhead_addMenuPopover_addMainPane_addSlotBtn_addSlotLblTag>
                              </>)}
                            </_addSlotBtnTag>
                            <_addElBtnTag data-testid="add-menu-add-element" role="menuitem" type="button" onClick={() => { if (!props.addElementClickedDisabled) props.onAddElementClicked?.(); }} disabled={Boolean(props.addElementClickedDisabled)} {..._omit(props.addElBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_dde51220_0", props.addElBtn?.className].filter(Boolean).join(" ")}>
                              {props.addElBtn?.children !== undefined ? props.addElBtn.children : (<>
                                <_addElIconTag {..._omit(props.addElIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_ff614b7a_0", props.addElIcon?.className].filter(Boolean).join(" ")}>
                                  {props.addElIcon?.children !== undefined ? props.addElIcon.children : (<>
                                    <icons.IconBox $$scopeClassName="_pc_inst_90d6e45f_0" size="xs" />
                                  </>)}
                                </_addElIconTag>
                                <_addElLblTag {..._omit(props.addElLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_b5fb87cb_0", props.addElLbl?.className].filter(Boolean).join(" ")}>
                                  {props.addElLbl?.children !== undefined ? props.addElLbl.children : (<>
                                    Add Element
                                  </>)}
                                </_addElLblTag>
                              </>)}
                            </_addElBtnTag>
                            <_addCvsMenuBtnTag data-testid={props.menuAddCanvasTestId ?? ""} role="menuitem" type="button" onClick={() => { if (!props.addCanvasClickedDisabled) props.onAddCanvasClicked?.(); }} disabled={Boolean(props.addCanvasClickedDisabled)} {..._omit(props.addCvsMenuBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_c2a66352_0", props.addCvsMenuBtn?.className].filter(Boolean).join(" ")}>
                              {props.addCvsMenuBtn?.children !== undefined ? props.addCvsMenuBtn.children : (<>
                                <_addCvsIconTag {..._omit(props.addCvsIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_0e3a67ae_0", props.addCvsIcon?.className].filter(Boolean).join(" ")}>
                                  {props.addCvsIcon?.children !== undefined ? props.addCvsIcon.children : (<>
                                    <icons.IconFrame $$scopeClassName="_pc_inst_d007d26d_0" size="xs" />
                                  </>)}
                                </_addCvsIconTag>
                                <_addCvsLblTag {..._omit(props.addCvsLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_0e7f8cc7_0", props.addCvsLbl?.className].filter(Boolean).join(" ")}>
                                  {props.addCvsLbl?.children !== undefined ? props.addCvsLbl.children : (<>
                                    Add Canvas
                                  </>)}
                                </_addCvsLblTag>
                              </>)}
                            </_addCvsMenuBtnTag>
                            <_addInsertSectionTag {..._omit(props.addInsertSection as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_635e8d98_0", props.addInsertSection?.className].filter(Boolean).join(" ")}>
                              {props.addInsertSection?.children !== undefined ? props.addInsertSection.children : (<>
                                <_addInsertHeadingTag {..._omit(props.addInsertHeading as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_e3347f7d_0", props.addInsertHeading?.className].filter(Boolean).join(" ")}>
                                  {props.addInsertHeading?.children !== undefined ? props.addInsertHeading.children : (<>
                                    {props.insertCompHeading ?? "Insert Component"}
                                  </>)}
                                </_addInsertHeadingTag>
                                {props.addMenuCompsSlot}
                              </>)}
                            </_addInsertSectionTag>
                          </>)}
                        </_addMainPaneTag>
                        <_addCompPaneTag {..._omit(props.addCompPane as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_33238598_0", props.addCompPane?.className].filter(Boolean).join(" ")}>
                          {props.addCompPane?.children !== undefined ? props.addCompPane.children : (<>
                            <_addCompLblTag {..._omit(props.addCompLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_3df797a5_0", props.addCompLbl?.className].filter(Boolean).join(" ")}>
                              {props.addCompLbl?.children !== undefined ? props.addCompLbl.children : (<>
                                New Component
                              </>)}
                            </_addCompLblTag>
                            <_addCompInputTag autofocus="true" data-testid="new-component-name-input" placeholder="e.g. GlowOrb" type="text" value={props.addCompDraft ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.addCompDraftChangedDisabled) props.onAddCompDraftChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.closeMenusClickedDisabled) props.onCloseMenusClicked?.(); } }} disabled={Boolean(props.addCompDraftChangedDisabled && props.addCompSubmittedDisabled && props.closeMenusClickedDisabled)} {..._omit(props.addCompInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_LeftSidebarView_input_35cb2c42_0", props.addCompInput?.className].filter(Boolean).join(" ")} />
                            <_addCompActionsTag {..._omit(props.addCompActions as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_f8f25ea4_0", props.addCompActions?.className].filter(Boolean).join(" ")}>
                              {props.addCompActions?.children !== undefined ? props.addCompActions.children : (<>
                                <_addCompBackTag type="button" onClick={() => { if (!props.backToAddMainModeDisabled) props.onBackToAddMainMode?.(); }} disabled={Boolean(props.backToAddMainModeDisabled)} {..._omit(props.addCompBack as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_cc080c46_0", props.addCompBack?.className].filter(Boolean).join(" ")}>
                                  {props.addCompBack?.children !== undefined ? props.addCompBack.children : (<>
                                    Back
                                  </>)}
                                </_addCompBackTag>
                                <_addCompSubmitTag data-testid="confirm-new-component-btn" type="button" onClick={() => { if (!props.addCompConfirmClickedDisabled) props.onAddCompConfirmClicked?.(); }} disabled={Boolean(props.addCompConfirmClickedDisabled)} {..._omit(props.addCompSubmit as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_99f64001_0", props.addCompSubmit?.className].filter(Boolean).join(" ")}>
                                  {props.addCompSubmit?.children !== undefined ? props.addCompSubmit.children : (<>
                                    Create
                                  </>)}
                                </_addCompSubmitTag>
                              </>)}
                            </_addCompActionsTag>
                          </>)}
                        </_addCompPaneTag>
                        <_addSlotPaneTag {..._omit(props.addSlotPane as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_80b05a73_0", props.addSlotPane?.className].filter(Boolean).join(" ")}>
                          {props.addSlotPane?.children !== undefined ? props.addSlotPane.children : (<>
                            <_layersBody_layersSection_layersSubhead_addMenuPopover_addSlotPane_addSlotLblTag {..._omit(props.layersBody_layersSection_layersSubhead_addMenuPopover_addSlotPane_addSlotLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_0b7d340d_0", props.layersBody_layersSection_layersSubhead_addMenuPopover_addSlotPane_addSlotLbl?.className].filter(Boolean).join(" ")}>
                              {props.layersBody_layersSection_layersSubhead_addMenuPopover_addSlotPane_addSlotLbl?.children !== undefined ? props.layersBody_layersSection_layersSubhead_addMenuPopover_addSlotPane_addSlotLbl.children : (<>
                                Add Slot
                              </>)}
                            </_layersBody_layersSection_layersSubhead_addMenuPopover_addSlotPane_addSlotLblTag>
                            <_addSlotInputTag autofocus="true" data-testid="new-slot-name-input" placeholder="e.g. children, header" type="text" value={props.addSlotDraft ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.addSlotDraftChangedDisabled) props.onAddSlotDraftChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.closeMenusClickedDisabled) props.onCloseMenusClicked?.(); } }} disabled={Boolean(props.addSlotDraftChangedDisabled && props.addSlotSubmittedDisabled && props.closeMenusClickedDisabled)} {..._omit(props.addSlotInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_LeftSidebarView_input_2bc72882_0", props.addSlotInput?.className].filter(Boolean).join(" ")} />
                            <_addSlotActionsTag {..._omit(props.addSlotActions as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_77488b1c_0", props.addSlotActions?.className].filter(Boolean).join(" ")}>
                              {props.addSlotActions?.children !== undefined ? props.addSlotActions.children : (<>
                                <_addSlotBackTag type="button" onClick={() => { if (!props.backToAddMainModeDisabled) props.onBackToAddMainMode?.(); }} disabled={Boolean(props.backToAddMainModeDisabled)} {..._omit(props.addSlotBack as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_7f9e54ef_0", props.addSlotBack?.className].filter(Boolean).join(" ")}>
                                  {props.addSlotBack?.children !== undefined ? props.addSlotBack.children : (<>
                                    Back
                                  </>)}
                                </_addSlotBackTag>
                                <_addSlotSubmitTag data-testid="confirm-new-slot-btn" type="button" onClick={() => { if (!props.addSlotConfirmClickedDisabled) props.onAddSlotConfirmClicked?.(); }} disabled={Boolean(props.addSlotConfirmClickedDisabled)} {..._omit(props.addSlotSubmit as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_a4408314_0", props.addSlotSubmit?.className].filter(Boolean).join(" ")}>
                                  {props.addSlotSubmit?.children !== undefined ? props.addSlotSubmit.children : (<>
                                    Add
                                  </>)}
                                </_addSlotSubmitTag>
                              </>)}
                            </_addSlotActionsTag>
                          </>)}
                        </_addSlotPaneTag>
                      </>)}
                    </_addMenuPopoverTag>
                  </>)}
                </_layersSubheadTag>
                <_scrollHostTag {..._omit(props.scrollHost as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_28ec4c52_0", props.scrollHost?.className].filter(Boolean).join(" ")}>
                  {props.scrollHost?.children !== undefined ? props.scrollHost.children : (<>
                    {props.layerInteractionsSlot}
                    <_drillBarTag data-testid="component-drill-bar" {..._omit(props.drillBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_af9bc9a7_0", props.drillBar?.className].filter(Boolean).join(" ")}>
                      {props.drillBar?.children !== undefined ? props.drillBar.children : (<>
                        <_drillBackBtnTag aria-label="Back to Canvases" title="Back to Canvases" type="button" onClick={() => { if (!props.drillBackClickedDisabled) props.onDrillBackClicked?.(); }} disabled={Boolean(props.drillBackClickedDisabled)} {..._omit(props.drillBackBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_4bb9b434_0", props.drillBackBtn?.className].filter(Boolean).join(" ")}>
                          {props.drillBackBtn?.children !== undefined ? props.drillBackBtn.children : (<>
                            <icons.IconArrowLeft $$scopeClassName="_pc_inst_1f4daa82_0" size="xs" />
                          </>)}
                        </_drillBackBtnTag>
                        <_drillCompIconTag aria-hidden="true" {..._omit(props.drillCompIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_aafad5c9_0", props.drillCompIcon?.className].filter(Boolean).join(" ")}>
                          {props.drillCompIcon?.children !== undefined ? props.drillCompIcon.children : (<>
                            <icons.IconComponent $$scopeClassName="_pc_inst_0df6907b_0" size="xs" />
                          </>)}
                        </_drillCompIconTag>
                        <_drillNameTag {..._omit(props.drillName as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_671fd640_0", props.drillName?.className].filter(Boolean).join(" ")}>
                          {props.drillName?.children !== undefined ? props.drillName.children : (<>
                            {props.drillTitle ?? ""}
                          </>)}
                        </_drillNameTag>
                        <_drillAddSlotBtnTag data-testid="drill-add-slot-btn" title="Add a Slot to this Component" type="button" onClick={() => { if (!props.drillAddSlotClickedDisabled) props.onDrillAddSlotClicked?.(); }} disabled={Boolean(props.drillAddSlotClickedDisabled)} {..._omit(props.drillAddSlotBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_fe714f6e_0", props.drillAddSlotBtn?.className].filter(Boolean).join(" ")}>
                          {props.drillAddSlotBtn?.children !== undefined ? props.drillAddSlotBtn.children : (<>
                            <icons.IconPlus $$scopeClassName="_pc_inst_a5139b52_0" size="xs" />
                            <_drillSlotLblTag {..._omit(props.drillSlotLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_62330b91_0", props.drillSlotLbl?.className].filter(Boolean).join(" ")}>
                              {props.drillSlotLbl?.children !== undefined ? props.drillSlotLbl.children : (<>
                                Slot
                              </>)}
                            </_drillSlotLblTag>
                          </>)}
                        </_drillAddSlotBtnTag>
                      </>)}
                    </_drillBarTag>
                    <_drillDocCardTag data-testid="component-doc-card" {..._omit(props.drillDocCard as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_d295280e_0", props.drillDocCard?.className].filter(Boolean).join(" ")}>
                      {props.drillDocCard?.children !== undefined ? props.drillDocCard.children : (<>
                        <_docTextTag {..._omit(props.docText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_d15981ed_0", props.docText?.className].filter(Boolean).join(" ")}>
                          {props.docText?.children !== undefined ? props.docText.children : (<>
                            {props.drillDocText ?? ""}
                          </>)}
                        </_docTextTag>
                        <_usedInRowTag {..._omit(props.usedInRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_ea8a9392_0", props.usedInRow?.className].filter(Boolean).join(" ")}>
                          {props.usedInRow?.children !== undefined ? props.usedInRow.children : (<>
                            {props.drillUsedInSlot}
                          </>)}
                        </_usedInRowTag>
                      </>)}
                    </_drillDocCardTag>
                    <_treeScrollTag aria-label="Layers" data-testid="layers-tree-scroll" role="tree" {..._omit(props.treeScroll as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_54d1da5c_0", props.treeScroll?.className].filter(Boolean).join(" ")}>
                      {props.treeScroll?.children !== undefined ? props.treeScroll.children : (<>
                        {props.treeRowsSlot}
                      </>)}
                    </_treeScrollTag>
                  </>)}
                </_scrollHostTag>
              </>)}
            </_layersSectionTag>
            <_engineSectionTag data-testid="left-engine-section" {..._omit(props.engineSection as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_section_01f6381a_0", props.engineSection?.className].filter(Boolean).join(" ")}>
              {props.engineSection?.children !== undefined ? props.engineSection.children : (<>
                <_engineLblTag {..._omit(props.engineLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_f6ba36c5_0", props.engineLbl?.className].filter(Boolean).join(" ")}>
                  {props.engineLbl?.children !== undefined ? props.engineLbl.children : (<>
                    Engine
                  </>)}
                </_engineLblTag>
                <_engineTriggerTag aria-haspopup="listbox" aria-label="Rendering engine" data-testid="left-engine-trigger" type="button" onClick={() => { if (!props.engineTriggerClickedDisabled) props.onEngineTriggerClicked?.(); }} disabled={Boolean(props.engineTriggerClickedDisabled)} {..._omit(props.engineTrigger as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_d1a58aa6_0", props.engineTrigger?.className].filter(Boolean).join(" ")}>
                  {props.engineTrigger?.children !== undefined ? props.engineTrigger.children : (<>
                    <_engLeftTag {..._omit(props.engLeft as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_0c50704c_0", props.engLeft?.className].filter(Boolean).join(" ")}>
                      {props.engLeft?.children !== undefined ? props.engLeft.children : (<>
                        <_engDotTag aria-hidden="true" {..._omit(props.engDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_LeftSidebarView_span_d3aee9f8_0", props.engDot?.className].filter(Boolean).join(" ")} />
                        <_engTextTag {..._omit(props.engText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_948baa66_0", props.engText?.className].filter(Boolean).join(" ")}>
                          {props.engText?.children !== undefined ? props.engText.children : (<>
                            {props.activeEngineLabel ?? "Engine"}
                          </>)}
                        </_engTextTag>
                      </>)}
                    </_engLeftTag>
                    <_engChevTag aria-hidden="true" {..._omit(props.engChev as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_1b9618b1_0", props.engChev?.className].filter(Boolean).join(" ")}>
                      {props.engChev?.children !== undefined ? props.engChev.children : (<>
                        <icons.IconChevronDown $$scopeClassName="_pc_inst_c6100ccc_0" size="xs" />
                      </>)}
                    </_engChevTag>
                  </>)}
                </_engineTriggerTag>
                <_engineBackdropTag onClick={() => { if (!props.closeMenusClickedDisabled) props.onCloseMenusClicked?.(); }} {..._omit(props.engineBackdrop as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_LeftSidebarView_div_255a82d7_0", props.engineBackdrop?.className].filter(Boolean).join(" ")} />
                <_engineMenuTag aria-label="Rendering engines" data-testid="left-engine-menu" role="listbox" {..._omit(props.engineMenu as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_a5a1171a_0", props.engineMenu?.className].filter(Boolean).join(" ")}>
                  {props.engineMenu?.children !== undefined ? props.engineMenu.children : (<>
                    {props.enginesSlot}
                  </>)}
                </_engineMenuTag>
              </>)}
            </_engineSectionTag>
          </>)}
        </_layersBodyTag>
        <_footerTag {..._omit(props.footer as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_47e7ba89_0", props.footer?.className].filter(Boolean).join(" ")}>
          {props.footer?.children !== undefined ? props.footer.children : (<>
            <_footPathTag title={props.footerPath ?? ""} {..._omit(props.footPath as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_23c1be1f_0", props.footPath?.className].filter(Boolean).join(" ")}>
              {props.footPath?.children !== undefined ? props.footPath.children : (<>
                {props.footerPath ?? ""}
              </>)}
            </_footPathTag>
            <_footCountTag {..._omit(props.footCount as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_5d6043a7_0", props.footCount?.className].filter(Boolean).join(" ")}>
              {props.footCount?.children !== undefined ? props.footCount.children : (<>
                {props.footerCount ?? ""}
              </>)}
            </_footCountTag>
          </>)}
        </_footerTag>
        <_slotFillBackdropTag onClick={() => { if (!props.closeMenusClickedDisabled) props.onCloseMenusClicked?.(); }} {..._omit(props.slotFillBackdrop as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_LeftSidebarView_div_6b0558dd_0", props.slotFillBackdrop?.className].filter(Boolean).join(" ")} />
        <_slotFillPopoverTag data-testid="slot-fill-menu" role="menu" {..._omit(props.slotFillPopover as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_a05b6a58_0", props.slotFillPopover?.className].filter(Boolean).join(" ")}>
          {props.slotFillPopover?.children !== undefined ? props.slotFillPopover.children : (<>
            <_slotFillHeadTag {..._omit(props.slotFillHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_cb8cb9dd_0", props.slotFillHead?.className].filter(Boolean).join(" ")}>
              {props.slotFillHead?.children !== undefined ? props.slotFillHead.children : (<>
                {props.slotFillHeading ?? "Fill slot"}
              </>)}
            </_slotFillHeadTag>
            {props.slotFillOptionsSlot}
          </>)}
        </_slotFillPopoverTag>
        <_ctxBackdropTag onClick={() => { if (!props.closeMenusClickedDisabled) props.onCloseMenusClicked?.(); }} {..._omit(props.ctxBackdrop as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_LeftSidebarView_div_e15fd369_0", props.ctxBackdrop?.className].filter(Boolean).join(" ")} />
        <_ctxPopoverTag data-testid="layer-context-menu" role="menu" {..._omit(props.ctxPopover as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_90d4d8bc_0", props.ctxPopover?.className].filter(Boolean).join(" ")}>
          {props.ctxPopover?.children !== undefined ? props.ctxPopover.children : (<>
            <_ctxCenterBtnTag data-testid="ctx-center-in-canvas" role="menuitem" type="button" onClick={() => { if (!props.ctxCenterClickedDisabled) props.onCtxCenterClicked?.(); }} disabled={Boolean(props.ctxCenterClickedDisabled)} {..._omit(props.ctxCenterBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_e115637b_0", props.ctxCenterBtn?.className].filter(Boolean).join(" ")}>
              {props.ctxCenterBtn?.children !== undefined ? props.ctxCenterBtn.children : (<>
                <_ctxCenterLeftTag {..._omit(props.ctxCenterLeft as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_969d4148_0", props.ctxCenterLeft?.className].filter(Boolean).join(" ")}>
                  {props.ctxCenterLeft?.children !== undefined ? props.ctxCenterLeft.children : (<>
                    <icons.IconExpand $$scopeClassName="_pc_inst_fdcdd09c_0" size="xs" />
                    <_ctxCenterLblTag {..._omit(props.ctxCenterLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_825ba27c_0", props.ctxCenterLbl?.className].filter(Boolean).join(" ")}>
                      {props.ctxCenterLbl?.children !== undefined ? props.ctxCenterLbl.children : (<>
                        Center in Canvas
                      </>)}
                    </_ctxCenterLblTag>
                  </>)}
                </_ctxCenterLeftTag>
                <_ctxCenterKbdTag {..._omit(props.ctxCenterKbd as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_e580327c_0", props.ctxCenterKbd?.className].filter(Boolean).join(" ")}>
                  {props.ctxCenterKbd?.children !== undefined ? props.ctxCenterKbd.children : (<>
                    ⌘2
                  </>)}
                </_ctxCenterKbdTag>
              </>)}
            </_ctxCenterBtnTag>
            <_ctxCreateCompBtnTag data-testid="ctx-create-component" role="menuitem" type="button" onClick={() => { if (!props.ctxCreateCompClickedDisabled) props.onCtxCreateCompClicked?.(); }} disabled={Boolean(props.ctxCreateCompClickedDisabled)} {..._omit(props.ctxCreateCompBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_1c4e8e21_0", props.ctxCreateCompBtn?.className].filter(Boolean).join(" ")}>
              {props.ctxCreateCompBtn?.children !== undefined ? props.ctxCreateCompBtn.children : (<>
                <_ctxCompLeftTag {..._omit(props.ctxCompLeft as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_c7d1b7f9_0", props.ctxCompLeft?.className].filter(Boolean).join(" ")}>
                  {props.ctxCompLeft?.children !== undefined ? props.ctxCompLeft.children : (<>
                    <_ctxCompIconTag {..._omit(props.ctxCompIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_bb20f5e6_0", props.ctxCompIcon?.className].filter(Boolean).join(" ")}>
                      {props.ctxCompIcon?.children !== undefined ? props.ctxCompIcon.children : (<>
                        <icons.IconComponent $$scopeClassName="_pc_inst_9360ce9c_0" size="xs" />
                      </>)}
                    </_ctxCompIconTag>
                    <_ctxCompLblTag {..._omit(props.ctxCompLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_3b841fbf_0", props.ctxCompLbl?.className].filter(Boolean).join(" ")}>
                      {props.ctxCompLbl?.children !== undefined ? props.ctxCompLbl.children : (<>
                        Create Component
                      </>)}
                    </_ctxCompLblTag>
                  </>)}
                </_ctxCompLeftTag>
                <_ctxCompKbdTag {..._omit(props.ctxCompKbd as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_db580c5f_0", props.ctxCompKbd?.className].filter(Boolean).join(" ")}>
                  {props.ctxCompKbd?.children !== undefined ? props.ctxCompKbd.children : (<>
                    ⌥⌘K
                  </>)}
                </_ctxCompKbdTag>
              </>)}
            </_ctxCreateCompBtnTag>
            <_ctxConvertSlotBtnTag data-testid="ctx-convert-to-slot" role="menuitem" type="button" onClick={() => { if (!props.ctxConvertSlotClickedDisabled) props.onCtxConvertSlotClicked?.(); }} disabled={Boolean(props.ctxConvertSlotClickedDisabled)} {..._omit(props.ctxConvertSlotBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_f1d64879_0", props.ctxConvertSlotBtn?.className].filter(Boolean).join(" ")}>
              {props.ctxConvertSlotBtn?.children !== undefined ? props.ctxConvertSlotBtn.children : (<>
                <_ctxCvsIconTag {..._omit(props.ctxCvsIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_e3641ba4_0", props.ctxCvsIcon?.className].filter(Boolean).join(" ")}>
                  {props.ctxCvsIcon?.children !== undefined ? props.ctxCvsIcon.children : (<>
                    <icons.IconSlot $$scopeClassName="_pc_inst_3e215116_0" size="xs" />
                  </>)}
                </_ctxCvsIconTag>
                <_ctxCvsLblTag {..._omit(props.ctxCvsLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_131d0891_0", props.ctxCvsLbl?.className].filter(Boolean).join(" ")}>
                  {props.ctxCvsLbl?.children !== undefined ? props.ctxCvsLbl.children : (<>
                    Convert to Slot
                  </>)}
                </_ctxCvsLblTag>
              </>)}
            </_ctxConvertSlotBtnTag>
            <_ctxAddSlotBtnTag data-testid="ctx-add-slot" role="menuitem" type="button" onClick={() => { if (!props.ctxAddSlotClickedDisabled) props.onCtxAddSlotClicked?.(); }} disabled={Boolean(props.ctxAddSlotClickedDisabled)} {..._omit(props.ctxAddSlotBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_4258961d_0", props.ctxAddSlotBtn?.className].filter(Boolean).join(" ")}>
              {props.ctxAddSlotBtn?.children !== undefined ? props.ctxAddSlotBtn.children : (<>
                <_ctxAsIconTag {..._omit(props.ctxAsIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_1fd23c9e_0", props.ctxAsIcon?.className].filter(Boolean).join(" ")}>
                  {props.ctxAsIcon?.children !== undefined ? props.ctxAsIcon.children : (<>
                    <icons.IconPlus $$scopeClassName="_pc_inst_707abead_0" size="xs" />
                  </>)}
                </_ctxAsIconTag>
                <_ctxAsLblTag {..._omit(props.ctxAsLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_7c3d3a57_0", props.ctxAsLbl?.className].filter(Boolean).join(" ")}>
                  {props.ctxAsLbl?.children !== undefined ? props.ctxAsLbl.children : (<>
                    Add Slot
                  </>)}
                </_ctxAsLblTag>
              </>)}
            </_ctxAddSlotBtnTag>
            <_ctxUnwrapSlotBtnTag data-testid="ctx-unwrap-slot" role="menuitem" type="button" onClick={() => { if (!props.ctxUnwrapSlotClickedDisabled) props.onCtxUnwrapSlotClicked?.(); }} disabled={Boolean(props.ctxUnwrapSlotClickedDisabled)} {..._omit(props.ctxUnwrapSlotBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_6d8b50bd_0", props.ctxUnwrapSlotBtn?.className].filter(Boolean).join(" ")}>
              {props.ctxUnwrapSlotBtn?.children !== undefined ? props.ctxUnwrapSlotBtn.children : (<>
                <icons.IconSlot $$scopeClassName="_pc_inst_ca1fddb6_0" size="xs" />
                <_ctxUnwrapLblTag {..._omit(props.ctxUnwrapLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_d92067a8_0", props.ctxUnwrapLbl?.className].filter(Boolean).join(" ")}>
                  {props.ctxUnwrapLbl?.children !== undefined ? props.ctxUnwrapLbl.children : (<>
                    Unwrap Slot
                  </>)}
                </_ctxUnwrapLblTag>
              </>)}
            </_ctxUnwrapSlotBtnTag>
            <_ctxGoToMainBtnTag data-testid="ctx-go-to-main" role="menuitem" type="button" onClick={() => { if (!props.ctxGoToMainClickedDisabled) props.onCtxGoToMainClicked?.(); }} disabled={Boolean(props.ctxGoToMainClickedDisabled)} {..._omit(props.ctxGoToMainBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_2e4b822e_0", props.ctxGoToMainBtn?.className].filter(Boolean).join(" ")}>
              {props.ctxGoToMainBtn?.children !== undefined ? props.ctxGoToMainBtn.children : (<>
                <icons.IconComponent $$scopeClassName="_pc_inst_75b8eaa8_0" size="xs" />
                <_ctxGoLblTag {..._omit(props.ctxGoLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_482139ae_0", props.ctxGoLbl?.className].filter(Boolean).join(" ")}>
                  {props.ctxGoLbl?.children !== undefined ? props.ctxGoLbl.children : (<>
                    {props.ctxGoToMainLabel ?? "Go to Component"}
                  </>)}
                </_ctxGoLblTag>
              </>)}
            </_ctxGoToMainBtnTag>
            <_ctxDetachBtnTag data-testid="ctx-detach-instance" role="menuitem" type="button" onClick={() => { if (!props.ctxDetachClickedDisabled) props.onCtxDetachClicked?.(); }} disabled={Boolean(props.ctxDetachClickedDisabled)} {..._omit(props.ctxDetachBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_8010db65_0", props.ctxDetachBtn?.className].filter(Boolean).join(" ")}>
              {props.ctxDetachBtn?.children !== undefined ? props.ctxDetachBtn.children : (<>
                <icons.IconDiamond $$scopeClassName="_pc_inst_8fdffe2d_0" size="xs" />
                <_ctxDetachLblTag {..._omit(props.ctxDetachLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_0092f707_0", props.ctxDetachLbl?.className].filter(Boolean).join(" ")}>
                  {props.ctxDetachLbl?.children !== undefined ? props.ctxDetachLbl.children : (<>
                    Detach Instance
                  </>)}
                </_ctxDetachLblTag>
              </>)}
            </_ctxDetachBtnTag>
            <_ctxInsertSectionTag {..._omit(props.ctxInsertSection as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_37051315_0", props.ctxInsertSection?.className].filter(Boolean).join(" ")}>
              {props.ctxInsertSection?.children !== undefined ? props.ctxInsertSection.children : (<>
                <_ctxInsertHeadTag {..._omit(props.ctxInsertHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_div_5c15bd57_0", props.ctxInsertHead?.className].filter(Boolean).join(" ")}>
                  {props.ctxInsertHead?.children !== undefined ? props.ctxInsertHead.children : (<>
                    {props.ctxInsertHeading ?? "Insert Component"}
                  </>)}
                </_ctxInsertHeadTag>
                {props.ctxInsertCompsSlot}
              </>)}
            </_ctxInsertSectionTag>
            <_ctxDupBtnTag data-testid="ctx-duplicate" role="menuitem" type="button" onClick={() => { if (!props.ctxDuplicateClickedDisabled) props.onCtxDuplicateClicked?.(); }} disabled={Boolean(props.ctxDuplicateClickedDisabled)} {..._omit(props.ctxDupBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_6eb2e273_0", props.ctxDupBtn?.className].filter(Boolean).join(" ")}>
              {props.ctxDupBtn?.children !== undefined ? props.ctxDupBtn.children : (<>
                <_ctxDupLeftTag {..._omit(props.ctxDupLeft as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_e34683d2_0", props.ctxDupLeft?.className].filter(Boolean).join(" ")}>
                  {props.ctxDupLeft?.children !== undefined ? props.ctxDupLeft.children : (<>
                    <icons.IconCopy $$scopeClassName="_pc_inst_e267328b_0" size="xs" />
                    <_ctxDupLblTag {..._omit(props.ctxDupLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_6752675c_0", props.ctxDupLbl?.className].filter(Boolean).join(" ")}>
                      {props.ctxDupLbl?.children !== undefined ? props.ctxDupLbl.children : (<>
                        Duplicate
                      </>)}
                    </_ctxDupLblTag>
                  </>)}
                </_ctxDupLeftTag>
                <_ctxDupKbdTag {..._omit(props.ctxDupKbd as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_2c6f95a6_0", props.ctxDupKbd?.className].filter(Boolean).join(" ")}>
                  {props.ctxDupKbd?.children !== undefined ? props.ctxDupKbd.children : (<>
                    ⌘D
                  </>)}
                </_ctxDupKbdTag>
              </>)}
            </_ctxDupBtnTag>
            <_ctxRenameBtnTag data-testid="ctx-rename" role="menuitem" type="button" onClick={() => { if (!props.ctxRenameClickedDisabled) props.onCtxRenameClicked?.(); }} disabled={Boolean(props.ctxRenameClickedDisabled)} {..._omit(props.ctxRenameBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_d05e5e4e_0", props.ctxRenameBtn?.className].filter(Boolean).join(" ")}>
              {props.ctxRenameBtn?.children !== undefined ? props.ctxRenameBtn.children : (<>
                <icons.IconPencil $$scopeClassName="_pc_inst_9a8f585f_0" size="xs" />
                <_ctxRenLblTag {..._omit(props.ctxRenLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_e2e55af4_0", props.ctxRenLbl?.className].filter(Boolean).join(" ")}>
                  {props.ctxRenLbl?.children !== undefined ? props.ctxRenLbl.children : (<>
                    Rename
                  </>)}
                </_ctxRenLblTag>
              </>)}
            </_ctxRenameBtnTag>
            <_ctxDelSepTag role="separator" {..._omit(props.ctxDelSep as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_LeftSidebarView_div_b46b1598_0", props.ctxDelSep?.className].filter(Boolean).join(" ")} />
            <_ctxDelBtnTag data-testid="ctx-delete" role="menuitem" type="button" onClick={() => { if (!props.ctxDeleteClickedDisabled) props.onCtxDeleteClicked?.(); }} disabled={Boolean(props.ctxDeleteClickedDisabled)} {..._omit(props.ctxDelBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_button_d8122b4f_0", props.ctxDelBtn?.className].filter(Boolean).join(" ")}>
              {props.ctxDelBtn?.children !== undefined ? props.ctxDelBtn.children : (<>
                <icons.IconTrash $$scopeClassName="_pc_inst_bb61f276_0" size="xs" />
                <_ctxDelLblTag {..._omit(props.ctxDelLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LeftSidebarView_span_fd5ba58a_0", props.ctxDelLbl?.className].filter(Boolean).join(" ")}>
                  {props.ctxDelLbl?.children !== undefined ? props.ctxDelLbl.children : (<>
                    Delete
                  </>)}
                </_ctxDelLblTag>
              </>)}
            </_ctxDelBtnTag>
          </>)}
        </_ctxPopoverTag>
      </>)}
    </_rootTag>
  );
});

export type LeftSidebarViewProps = BaseLeftSidebarViewProps;
export const LeftSidebarView = React.memo(_LeftSidebarView);

