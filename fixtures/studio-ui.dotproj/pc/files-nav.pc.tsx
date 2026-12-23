import React from "react";
import "./tokens.pc.css";
import "./files-nav.pc.css";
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

export type BaseFnFolderRowProps = {
  name?: string;
  depth?: number;
  expanded?: boolean;
  hovered?: boolean;
  onToggled?: () => void;
  toggledDisabled?: boolean;
  chev?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  closedIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  openIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "chev" | "children" | "className" | "closedIcon" | "depth" | "expanded" | "hovered" | "lbl" | "name" | "onToggled" | "openIcon" | "pcStyle" | "root" | "style" | "toggledDisabled"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _FnFolderRow = React.forwardRef<HTMLButtonElement, BaseFnFolderRowProps>(function _FnFolderRow(props, ref) {
  const _chevTag = (props.chev?.as ?? "span") as React.ElementType;
  const _closedIconTag = (props.closedIcon?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _openIconTag = (props.openIcon?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_FnFolderRow_button_4b0ca9c0_0", props.expanded ? "v-expanded" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.depth !== undefined ? { "--pc-depth": props.depth } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-expanded={props.expanded ? "true" : "false"} type="button" onClick={() => { if (!props.toggledDisabled) props.onToggled?.(); }} disabled={Boolean(props.toggledDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "chev", "children", "className", "closedIcon", "depth", "expanded", "hovered", "lbl", "name", "onToggled", "openIcon", "pcStyle", "root", "style", "toggledDisabled"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_chevTag {..._omit(props.chev as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnFolderRow_span_6a33a6ea_0", props.chev?.className].filter(Boolean).join(" ")}>
          {props.chev?.children !== undefined ? props.chev.children : (<>
            <icons.IconChevronRight $$scopeClassName="_pc_inst_08742d75_0" size="xs" />
          </>)}
        </_chevTag>
        <_closedIconTag {..._omit(props.closedIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnFolderRow_span_eee8c477_0", props.closedIcon?.className].filter(Boolean).join(" ")}>
          {props.closedIcon?.children !== undefined ? props.closedIcon.children : (<>
            <icons.IconFolder $$scopeClassName="_pc_inst_070a7eaa_0" size="xs" />
          </>)}
        </_closedIconTag>
        <_openIconTag {..._omit(props.openIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnFolderRow_span_e122e80b_0", props.openIcon?.className].filter(Boolean).join(" ")}>
          {props.openIcon?.children !== undefined ? props.openIcon.children : (<>
            <icons.IconFolderOpen $$scopeClassName="_pc_inst_89b146d1_0" size="xs" />
          </>)}
        </_openIconTag>
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnFolderRow_span_786e1b80_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.name ?? "folder"}
          </>)}
        </_lblTag>
      </>)}
    </_rootTag>
  );
});

export type FnFolderRowProps = BaseFnFolderRowProps;
export const FnFolderRow = React.memo(_FnFolderRow);

export type BaseFnFileRowProps = {
  name?: string;
  targetBadge?: string;
  depth?: number;
  active?: boolean;
  hasBadge?: boolean;
  hasOutline?: boolean;
  outlineExpanded?: boolean;
  isToken?: boolean;
  canRename?: boolean;
  canDelete?: boolean;
  hovered?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  onDblClicked?: () => void;
  dblClickedDisabled?: boolean;
  onToggleOutline?: () => void;
  toggleOutlineDisabled?: boolean;
  onStartRename?: () => void;
  startRenameDisabled?: boolean;
  onRequestDelete?: () => void;
  requestDeleteDisabled?: boolean;
  badge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  deleteBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  fileIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  outlineBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  outlineSpacer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  renameBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  right?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tokFileIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "badge" | "canDelete" | "canRename" | "children" | "className" | "dblClickedDisabled" | "deleteBtn" | "depth" | "fileIcon" | "hasBadge" | "hasOutline" | "hovered" | "isToken" | "lbl" | "left" | "name" | "onDblClicked" | "onRequestDelete" | "onSelected" | "onStartRename" | "onToggleOutline" | "outlineBtn" | "outlineExpanded" | "outlineSpacer" | "pcStyle" | "renameBtn" | "requestDeleteDisabled" | "right" | "root" | "selectedDisabled" | "startRenameDisabled" | "style" | "targetBadge" | "toggleOutlineDisabled" | "tokFileIcon"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _FnFileRow = React.forwardRef<HTMLElement, BaseFnFileRowProps>(function _FnFileRow(props, ref) {
  const _badgeTag = (props.badge?.as ?? "span") as React.ElementType;
  const _deleteBtnTag = (props.deleteBtn?.as ?? "button") as React.ElementType;
  const _fileIconTag = (props.fileIcon?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _outlineBtnTag = (props.outlineBtn?.as ?? "button") as React.ElementType;
  const _outlineSpacerTag = (props.outlineSpacer?.as ?? "span") as React.ElementType;
  const _renameBtnTag = (props.renameBtn?.as ?? "button") as React.ElementType;
  const _rightTag = (props.right?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _tokFileIconTag = (props.tokFileIcon?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_FnFileRow_div_8bfafb19_0", props.active ? "v-active" : "", props.hasBadge ? "v-hasBadge" : "", props.hasOutline ? "v-hasOutline" : "", props.outlineExpanded ? "v-outlineExpanded" : "", props.isToken ? "v-isToken" : "", props.canRename ? "v-canRename" : "", props.canDelete ? "v-canDelete" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.depth !== undefined ? { "--pc-depth": props.depth } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-selected={props.active ? "true" : "false"} role="treeitem" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} onDoubleClick={() => { if (!props.dblClickedDisabled) props.onDblClicked?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "badge", "canDelete", "canRename", "children", "className", "dblClickedDisabled", "deleteBtn", "depth", "fileIcon", "hasBadge", "hasOutline", "hovered", "isToken", "lbl", "left", "name", "onDblClicked", "onRequestDelete", "onSelected", "onStartRename", "onToggleOutline", "outlineBtn", "outlineExpanded", "outlineSpacer", "pcStyle", "renameBtn", "requestDeleteDisabled", "right", "root", "selectedDisabled", "startRenameDisabled", "style", "targetBadge", "toggleOutlineDisabled", "tokFileIcon"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnFileRow_div_b5e01ff5_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            <_outlineBtnTag aria-expanded={props.outlineExpanded ? "true" : "false"} aria-label="Toggle file exports" title="Toggle file exports" type="button" onClick={() => { if (!props.toggleOutlineDisabled) props.onToggleOutline?.(); }} disabled={Boolean(props.toggleOutlineDisabled)} {..._omit(props.outlineBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnFileRow_button_dcd9fc97_0", props.outlineBtn?.className].filter(Boolean).join(" ")}>
              {props.outlineBtn?.children !== undefined ? props.outlineBtn.children : (<>
                <icons.IconChevronRight $$scopeClassName="_pc_inst_09a6a189_0" size="xs" />
              </>)}
            </_outlineBtnTag>
            <_outlineSpacerTag aria-hidden="true" {..._omit(props.outlineSpacer as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_FnFileRow_span_6083a3c9_0", props.outlineSpacer?.className].filter(Boolean).join(" ")} />
            <_tokFileIconTag {..._omit(props.tokFileIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnFileRow_span_d6683646_0", props.tokFileIcon?.className].filter(Boolean).join(" ")}>
              {props.tokFileIcon?.children !== undefined ? props.tokFileIcon.children : (<>
                <icons.IconToken $$scopeClassName="_pc_inst_35d07235_0" size="xs" />
              </>)}
            </_tokFileIconTag>
            <_fileIconTag {..._omit(props.fileIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnFileRow_span_f33500f6_0", props.fileIcon?.className].filter(Boolean).join(" ")}>
              {props.fileIcon?.children !== undefined ? props.fileIcon.children : (<>
                <icons.IconFile $$scopeClassName="_pc_inst_49c9185e_0" size="xs" />
              </>)}
            </_fileIconTag>
            <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnFileRow_span_86f5c229_0", props.lbl?.className].filter(Boolean).join(" ")}>
              {props.lbl?.children !== undefined ? props.lbl.children : (<>
                {props.name ?? "page.pc"}
              </>)}
            </_lblTag>
          </>)}
        </_leftTag>
        <_rightTag {..._omit(props.right as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnFileRow_div_ce755c0e_0", props.right?.className].filter(Boolean).join(" ")}>
          {props.right?.children !== undefined ? props.right.children : (<>
            <_badgeTag {..._omit(props.badge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnFileRow_span_91dfee91_0", props.badge?.className].filter(Boolean).join(" ")}>
              {props.badge?.children !== undefined ? props.badge.children : (<>
                {props.targetBadge ?? ""}
              </>)}
            </_badgeTag>
            <_renameBtnTag aria-label="Rename file" title="Rename file" type="button" onClick={() => { if (!props.startRenameDisabled) props.onStartRename?.(); }} disabled={Boolean(props.startRenameDisabled)} {..._omit(props.renameBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnFileRow_button_b276a114_0", props.renameBtn?.className].filter(Boolean).join(" ")}>
              {props.renameBtn?.children !== undefined ? props.renameBtn.children : (<>
                <icons.IconPencil $$scopeClassName="_pc_inst_5df1c7bf_0" size="xs" />
              </>)}
            </_renameBtnTag>
            <_deleteBtnTag aria-label="Delete file" title="Delete file" type="button" onClick={() => { if (!props.requestDeleteDisabled) props.onRequestDelete?.(); }} disabled={Boolean(props.requestDeleteDisabled)} {..._omit(props.deleteBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnFileRow_button_022c01f7_0", props.deleteBtn?.className].filter(Boolean).join(" ")}>
              {props.deleteBtn?.children !== undefined ? props.deleteBtn.children : (<>
                <icons.IconTrash $$scopeClassName="_pc_inst_8889405d_0" size="xs" />
              </>)}
            </_deleteBtnTag>
          </>)}
        </_rightTag>
      </>)}
    </_rootTag>
  );
});

export type FnFileRowProps = BaseFnFileRowProps;
export const FnFileRow = React.memo(_FnFileRow);

export type BaseFnRenamingFileRowProps = {
  draft?: string;
  depth?: number;
  onDraftChanged?: (value: string) => void;
  draftChangedDisabled?: boolean;
  onCommitted?: (value: string) => void;
  committedDisabled?: boolean;
  onCancelled?: () => void;
  cancelledDisabled?: boolean;
  fileIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  renameInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "cancelledDisabled" | "children" | "className" | "committedDisabled" | "depth" | "draft" | "draftChangedDisabled" | "fileIcon" | "onCancelled" | "onCommitted" | "onDraftChanged" | "pcStyle" | "renameInput" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _FnRenamingFileRow = React.forwardRef<HTMLElement, BaseFnRenamingFileRowProps>(function _FnRenamingFileRow(props, ref) {
  const _fileIconTag = (props.fileIcon?.as ?? "span") as React.ElementType;
  const _renameInputTag = (props.renameInput?.as ?? "input") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_FnRenamingFileRow_div_41e90b0e_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.depth !== undefined ? { "--pc-depth": props.depth } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "cancelledDisabled", "children", "className", "committedDisabled", "depth", "draft", "draftChangedDisabled", "fileIcon", "onCancelled", "onCommitted", "onDraftChanged", "pcStyle", "renameInput", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_fileIconTag {..._omit(props.fileIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnRenamingFileRow_span_a3b3c6aa_0", props.fileIcon?.className].filter(Boolean).join(" ")}>
          {props.fileIcon?.children !== undefined ? props.fileIcon.children : (<>
            <icons.IconFile $$scopeClassName="_pc_inst_4d7bd6a9_0" size="xs" />
          </>)}
        </_fileIconTag>
        <_renameInputTag aria-label="Rename file" autofocus="true" type="text" value={props.draft ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.draftChangedDisabled) props.onDraftChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.cancelledDisabled) props.onCancelled?.(); } }} disabled={Boolean(props.draftChangedDisabled && props.committedDisabled && props.cancelledDisabled)} {..._omit(props.renameInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_FnRenamingFileRow_input_ccfa654d_0", props.renameInput?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type FnRenamingFileRowProps = BaseFnRenamingFileRowProps;
export const FnRenamingFileRow = React.memo(_FnRenamingFileRow);

export type BaseFnOutlineRowProps = {
  name?: string;
  kindLabel?: string;
  depth?: number;
  isComponent?: boolean;
  isToken?: boolean;
  isMixin?: boolean;
  hovered?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  compIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kindTag?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  mixinIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tokIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "compIcon" | "depth" | "hovered" | "isComponent" | "isMixin" | "isToken" | "kindLabel" | "kindTag" | "lbl" | "left" | "mixinIcon" | "name" | "onSelected" | "pcStyle" | "root" | "selectedDisabled" | "style" | "tokIcon"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _FnOutlineRow = React.forwardRef<HTMLElement, BaseFnOutlineRowProps>(function _FnOutlineRow(props, ref) {
  const _compIconTag = (props.compIcon?.as ?? "span") as React.ElementType;
  const _kindTagTag = (props.kindTag?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _mixinIconTag = (props.mixinIcon?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _tokIconTag = (props.tokIcon?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_FnOutlineRow_div_2a35d7a9_0", props.isComponent ? "v-isComponent" : "", props.isToken ? "v-isToken" : "", props.isMixin ? "v-isMixin" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.depth !== undefined ? { "--pc-depth": props.depth } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} role="treeitem" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "compIcon", "depth", "hovered", "isComponent", "isMixin", "isToken", "kindLabel", "kindTag", "lbl", "left", "mixinIcon", "name", "onSelected", "pcStyle", "root", "selectedDisabled", "style", "tokIcon"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnOutlineRow_div_a43fe6ca_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            <_compIconTag {..._omit(props.compIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnOutlineRow_span_670b1e6b_0", props.compIcon?.className].filter(Boolean).join(" ")}>
              {props.compIcon?.children !== undefined ? props.compIcon.children : (<>
                <icons.IconComponent $$scopeClassName="_pc_inst_70e1efa7_0" size="xs" />
              </>)}
            </_compIconTag>
            <_tokIconTag {..._omit(props.tokIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnOutlineRow_span_623da6c4_0", props.tokIcon?.className].filter(Boolean).join(" ")}>
              {props.tokIcon?.children !== undefined ? props.tokIcon.children : (<>
                <icons.IconToken $$scopeClassName="_pc_inst_975b09f9_0" size="xs" />
              </>)}
            </_tokIconTag>
            <_mixinIconTag {..._omit(props.mixinIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnOutlineRow_span_6fedd05b_0", props.mixinIcon?.className].filter(Boolean).join(" ")}>
              {props.mixinIcon?.children !== undefined ? props.mixinIcon.children : (<>
                <icons.IconPalette $$scopeClassName="_pc_inst_1ba74bfc_0" size="xs" />
              </>)}
            </_mixinIconTag>
            <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnOutlineRow_span_babfe9b1_0", props.lbl?.className].filter(Boolean).join(" ")}>
              {props.lbl?.children !== undefined ? props.lbl.children : (<>
                {props.name ?? "Button"}
              </>)}
            </_lblTag>
          </>)}
        </_leftTag>
        <_kindTagTag {..._omit(props.kindTag as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnOutlineRow_span_f44017ea_0", props.kindTag?.className].filter(Boolean).join(" ")}>
          {props.kindTag?.children !== undefined ? props.kindTag.children : (<>
            {props.kindLabel ?? "comp"}
          </>)}
        </_kindTagTag>
      </>)}
    </_rootTag>
  );
});

export type FnOutlineRowProps = BaseFnOutlineRowProps;
export const FnOutlineRow = React.memo(_FnOutlineRow);

export type BaseFnSymbolRowProps = {
  name?: string;
  pathLabel?: string;
  kindLabel?: string;
  active?: boolean;
  isComponent?: boolean;
  isToken?: boolean;
  isMixin?: boolean;
  hovered?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  onHovered?: () => void;
  hoveredDisabled?: boolean;
  compIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fileIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  mixinIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pathText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tokIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "children" | "className" | "compIcon" | "fileIcon" | "hovered" | "hoveredDisabled" | "isComponent" | "isMixin" | "isToken" | "kindLabel" | "lbl" | "left" | "mixinIcon" | "name" | "onHovered" | "onSelected" | "pathLabel" | "pathText" | "pcStyle" | "root" | "selectedDisabled" | "style" | "tokIcon"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _FnSymbolRow = React.forwardRef<HTMLElement, BaseFnSymbolRowProps>(function _FnSymbolRow(props, ref) {
  const _compIconTag = (props.compIcon?.as ?? "span") as React.ElementType;
  const _fileIconTag = (props.fileIcon?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _mixinIconTag = (props.mixinIcon?.as ?? "span") as React.ElementType;
  const _pathTextTag = (props.pathText?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _tokIconTag = (props.tokIcon?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_FnSymbolRow_div_c4fd94b3_0", props.active ? "v-active" : "", props.isComponent ? "v-isComponent" : "", props.isToken ? "v-isToken" : "", props.isMixin ? "v-isMixin" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-selected={props.active ? "true" : "false"} role="option" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "compIcon", "fileIcon", "hovered", "hoveredDisabled", "isComponent", "isMixin", "isToken", "kindLabel", "lbl", "left", "mixinIcon", "name", "onHovered", "onSelected", "pathLabel", "pathText", "pcStyle", "root", "selectedDisabled", "style", "tokIcon"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnSymbolRow_div_4d4e24b1_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            <_compIconTag {..._omit(props.compIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnSymbolRow_span_70a3ab29_0", props.compIcon?.className].filter(Boolean).join(" ")}>
              {props.compIcon?.children !== undefined ? props.compIcon.children : (<>
                <icons.IconComponent $$scopeClassName="_pc_inst_cfc04673_0" size="xs" />
              </>)}
            </_compIconTag>
            <_tokIconTag {..._omit(props.tokIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnSymbolRow_span_a3c16506_0", props.tokIcon?.className].filter(Boolean).join(" ")}>
              {props.tokIcon?.children !== undefined ? props.tokIcon.children : (<>
                <icons.IconToken $$scopeClassName="_pc_inst_21837e83_0" size="xs" />
              </>)}
            </_tokIconTag>
            <_mixinIconTag {..._omit(props.mixinIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnSymbolRow_span_d1518229_0", props.mixinIcon?.className].filter(Boolean).join(" ")}>
              {props.mixinIcon?.children !== undefined ? props.mixinIcon.children : (<>
                <icons.IconPalette $$scopeClassName="_pc_inst_9a16b6da_0" size="xs" />
              </>)}
            </_mixinIconTag>
            <_fileIconTag {..._omit(props.fileIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnSymbolRow_span_f82df520_0", props.fileIcon?.className].filter(Boolean).join(" ")}>
              {props.fileIcon?.children !== undefined ? props.fileIcon.children : (<>
                <icons.IconFile $$scopeClassName="_pc_inst_6b1dad84_0" size="xs" />
              </>)}
            </_fileIconTag>
            <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnSymbolRow_span_7653cadb_0", props.lbl?.className].filter(Boolean).join(" ")}>
              {props.lbl?.children !== undefined ? props.lbl.children : (<>
                {props.name ?? "Button"}
              </>)}
            </_lblTag>
          </>)}
        </_leftTag>
        <_pathTextTag {..._omit(props.pathText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnSymbolRow_span_3b27f3f1_0", props.pathText?.className].filter(Boolean).join(" ")}>
          {props.pathText?.children !== undefined ? props.pathText.children : (<>
            {props.pathLabel ?? "buttons.pc"}
          </>)}
        </_pathTextTag>
      </>)}
    </_rootTag>
  );
});

export type FnSymbolRowProps = BaseFnSymbolRowProps;
export const FnSymbolRow = React.memo(_FnSymbolRow);

export type BaseFnCreateBarProps = {
  draft?: string;
  onDraftChanged?: (value: string) => void;
  draftChangedDisabled?: boolean;
  onSubmitted?: (value: string) => void;
  submittedDisabled?: boolean;
  onCancelled?: () => void;
  cancelledDisabled?: boolean;
  cancelBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  icon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "cancelBtn" | "cancelledDisabled" | "children" | "className" | "draft" | "draftChangedDisabled" | "icon" | "nameInput" | "onCancelled" | "onDraftChanged" | "onSubmitted" | "pcStyle" | "root" | "style" | "submittedDisabled"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _FnCreateBar = React.forwardRef<HTMLElement, BaseFnCreateBarProps>(function _FnCreateBar(props, ref) {
  const _cancelBtnTag = (props.cancelBtn?.as ?? "button") as React.ElementType;
  const _iconTag = (props.icon?.as ?? "span") as React.ElementType;
  const _nameInputTag = (props.nameInput?.as ?? "input") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_FnCreateBar_div_1e6606de_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "cancelBtn", "cancelledDisabled", "children", "className", "draft", "draftChangedDisabled", "icon", "nameInput", "onCancelled", "onDraftChanged", "onSubmitted", "pcStyle", "root", "style", "submittedDisabled"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_iconTag {..._omit(props.icon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnCreateBar_span_17267b85_0", props.icon?.className].filter(Boolean).join(" ")}>
          {props.icon?.children !== undefined ? props.icon.children : (<>
            <icons.IconFilePlus $$scopeClassName="_pc_inst_ee0fbd36_0" size="xs" />
          </>)}
        </_iconTag>
        <_nameInputTag aria-label="New Paperclip file path" autofocus="true" placeholder="components/card.pc" type="text" value={props.draft ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.draftChangedDisabled) props.onDraftChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.cancelledDisabled) props.onCancelled?.(); } }} disabled={Boolean(props.draftChangedDisabled && props.submittedDisabled && props.cancelledDisabled)} {..._omit(props.nameInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_FnCreateBar_input_6d5613e3_0", props.nameInput?.className].filter(Boolean).join(" ")} />
        <_cancelBtnTag aria-label="Cancel new file" type="button" onClick={() => { if (!props.cancelledDisabled) props.onCancelled?.(); }} disabled={Boolean(props.cancelledDisabled)} {..._omit(props.cancelBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnCreateBar_button_18ccd60e_0", props.cancelBtn?.className].filter(Boolean).join(" ")}>
          {props.cancelBtn?.children !== undefined ? props.cancelBtn.children : (<>
            <icons.IconClose $$scopeClassName="_pc_inst_dfa05498_0" size="xs" />
          </>)}
        </_cancelBtnTag>
      </>)}
    </_rootTag>
  );
});

export type FnCreateBarProps = BaseFnCreateBarProps;
export const FnCreateBar = React.memo(_FnCreateBar);

export type BaseFnRefactorNoticeProps = {
  title?: string;
  summary?: string;
  primaryLabel?: string;
  isDelete?: boolean;
  isError?: boolean;
  onConfirmPrimary?: () => void;
  confirmPrimaryDisabled?: boolean;
  onConfirmCascade?: () => void;
  confirmCascadeDisabled?: boolean;
  onConfirmLeaveRef?: () => void;
  confirmLeaveRefDisabled?: boolean;
  onCancelled?: () => void;
  cancelledDisabled?: boolean;
  actions?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  cancelBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  cascadeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  heading?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  leaveRefBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  primaryBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "body" | "cancelBtn" | "cancelledDisabled" | "cascadeBtn" | "children" | "className" | "confirmCascadeDisabled" | "confirmLeaveRefDisabled" | "confirmPrimaryDisabled" | "heading" | "isDelete" | "isError" | "leaveRefBtn" | "onCancelled" | "onConfirmCascade" | "onConfirmLeaveRef" | "onConfirmPrimary" | "pcStyle" | "primaryBtn" | "primaryLabel" | "root" | "style" | "summary" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _FnRefactorNotice = React.forwardRef<HTMLElement, BaseFnRefactorNoticeProps>(function _FnRefactorNotice(props, ref) {
  const _actionsTag = (props.actions?.as ?? "div") as React.ElementType;
  const _bodyTag = (props.body?.as ?? "span") as React.ElementType;
  const _cancelBtnTag = (props.cancelBtn?.as ?? "button") as React.ElementType;
  const _cascadeBtnTag = (props.cascadeBtn?.as ?? "button") as React.ElementType;
  const _headingTag = (props.heading?.as ?? "span") as React.ElementType;
  const _leaveRefBtnTag = (props.leaveRefBtn?.as ?? "button") as React.ElementType;
  const _primaryBtnTag = (props.primaryBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_FnRefactorNotice_div_a3dbb771_0", props.isDelete ? "v-isDelete" : "", props.isError ? "v-isError" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "body", "cancelBtn", "cancelledDisabled", "cascadeBtn", "children", "className", "confirmCascadeDisabled", "confirmLeaveRefDisabled", "confirmPrimaryDisabled", "heading", "isDelete", "isError", "leaveRefBtn", "onCancelled", "onConfirmCascade", "onConfirmLeaveRef", "onConfirmPrimary", "pcStyle", "primaryBtn", "primaryLabel", "root", "style", "summary", "title"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headingTag {..._omit(props.heading as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnRefactorNotice_span_8f8c25dd_0", props.heading?.className].filter(Boolean).join(" ")}>
          {props.heading?.children !== undefined ? props.heading.children : (<>
            {props.title ?? "Refactor impact"}
          </>)}
        </_headingTag>
        <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnRefactorNotice_span_85c6211d_0", props.body?.className].filter(Boolean).join(" ")}>
          {props.body?.children !== undefined ? props.body.children : (<>
            {props.summary ?? ""}
          </>)}
        </_bodyTag>
        <_actionsTag {..._omit(props.actions as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnRefactorNotice_div_8e2eb297_0", props.actions?.className].filter(Boolean).join(" ")}>
          {props.actions?.children !== undefined ? props.actions.children : (<>
            <_primaryBtnTag type="button" onClick={() => { if (!props.confirmPrimaryDisabled) props.onConfirmPrimary?.(); }} disabled={Boolean(props.confirmPrimaryDisabled)} {..._omit(props.primaryBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnRefactorNotice_button_0ae56db7_0", props.primaryBtn?.className].filter(Boolean).join(" ")}>
              {props.primaryBtn?.children !== undefined ? props.primaryBtn.children : (<>
                {props.primaryLabel ?? "Confirm"}
              </>)}
            </_primaryBtnTag>
            <_cascadeBtnTag type="button" onClick={() => { if (!props.confirmCascadeDisabled) props.onConfirmCascade?.(); }} disabled={Boolean(props.confirmCascadeDisabled)} {..._omit(props.cascadeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnRefactorNotice_button_9515dcc3_0", props.cascadeBtn?.className].filter(Boolean).join(" ")}>
              {props.cascadeBtn?.children !== undefined ? props.cascadeBtn.children : (<>
                Delete usages
              </>)}
            </_cascadeBtnTag>
            <_leaveRefBtnTag type="button" onClick={() => { if (!props.confirmLeaveRefDisabled) props.onConfirmLeaveRef?.(); }} disabled={Boolean(props.confirmLeaveRefDisabled)} {..._omit(props.leaveRefBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnRefactorNotice_button_a0d42ae3_0", props.leaveRefBtn?.className].filter(Boolean).join(" ")}>
              {props.leaveRefBtn?.children !== undefined ? props.leaveRefBtn.children : (<>
                Leave Ref
              </>)}
            </_leaveRefBtnTag>
            <_cancelBtnTag type="button" onClick={() => { if (!props.cancelledDisabled) props.onCancelled?.(); }} disabled={Boolean(props.cancelledDisabled)} {..._omit(props.cancelBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FnRefactorNotice_button_1f563c85_0", props.cancelBtn?.className].filter(Boolean).join(" ")}>
              {props.cancelBtn?.children !== undefined ? props.cancelBtn.children : (<>
                Cancel
              </>)}
            </_cancelBtnTag>
          </>)}
        </_actionsTag>
      </>)}
    </_rootTag>
  );
});

export type FnRefactorNoticeProps = BaseFnRefactorNoticeProps;
export const FnRefactorNotice = React.memo(_FnRefactorNotice);

export type BaseFilesNavPanelProps = {
  query?: string;
  fileCountLabel?: string;
  emptyText?: string;
  focusSeq?: number;
  canCreate?: boolean;
  hasQuery?: boolean;
  embedded?: boolean;
  createSlot?: React.ReactNode;
  noticeSlot?: React.ReactNode;
  rows?: React.ReactNode;
  onQueryChanged?: (value: string) => void;
  queryChangedDisabled?: boolean;
  onSearchActivated?: (value: string) => void;
  searchActivatedDisabled?: boolean;
  onQueryCleared?: () => void;
  queryClearedDisabled?: boolean;
  onMovedNext?: () => void;
  movedNextDisabled?: boolean;
  onMovedPrev?: () => void;
  movedPrevDisabled?: boolean;
  onStartCreate?: () => void;
  startCreateDisabled?: boolean;
  clearBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  createSlotWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  newFileBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  noticeSlotWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  searchBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  searchIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  searchInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  topBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  treeScroll?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "canCreate" | "children" | "className" | "clearBtn" | "createSlot" | "createSlotWrap" | "embedded" | "emptyText" | "fileCountLabel" | "focusSeq" | "hasQuery" | "movedNextDisabled" | "movedPrevDisabled" | "newFileBtn" | "noticeSlot" | "noticeSlotWrap" | "onMovedNext" | "onMovedPrev" | "onQueryChanged" | "onQueryCleared" | "onSearchActivated" | "onStartCreate" | "pcStyle" | "query" | "queryChangedDisabled" | "queryClearedDisabled" | "root" | "rows" | "searchActivatedDisabled" | "searchBox" | "searchIcon" | "searchInput" | "startCreateDisabled" | "style" | "topBar" | "treeScroll"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _FilesNavPanel = React.forwardRef<HTMLElement, BaseFilesNavPanelProps>(function _FilesNavPanel(props, ref) {
  const _clearBtnTag = (props.clearBtn?.as ?? "button") as React.ElementType;
  const _createSlotWrapTag = (props.createSlotWrap?.as ?? "div") as React.ElementType;
  const _newFileBtnTag = (props.newFileBtn?.as ?? "button") as React.ElementType;
  const _noticeSlotWrapTag = (props.noticeSlotWrap?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _searchBoxTag = (props.searchBox?.as ?? "div") as React.ElementType;
  const _searchIconTag = (props.searchIcon?.as ?? "span") as React.ElementType;
  const _searchInputTag = (props.searchInput?.as ?? "input") as React.ElementType;
  const _topBarTag = (props.topBar?.as ?? "div") as React.ElementType;
  const _treeScrollTag = (props.treeScroll?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_FilesNavPanel_div_a4d2b459_0", props.canCreate ? "v-canCreate" : "", props.hasQuery ? "v-hasQuery" : "", props.embedded ? "v-embedded" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid="left-files-navigator" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "canCreate", "children", "className", "clearBtn", "createSlot", "createSlotWrap", "embedded", "emptyText", "fileCountLabel", "focusSeq", "hasQuery", "movedNextDisabled", "movedPrevDisabled", "newFileBtn", "noticeSlot", "noticeSlotWrap", "onMovedNext", "onMovedPrev", "onQueryChanged", "onQueryCleared", "onSearchActivated", "onStartCreate", "pcStyle", "query", "queryChangedDisabled", "queryClearedDisabled", "root", "rows", "searchActivatedDisabled", "searchBox", "searchIcon", "searchInput", "startCreateDisabled", "style", "topBar", "treeScroll"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_topBarTag {..._omit(props.topBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FilesNavPanel_div_885d15b6_0", props.topBar?.className].filter(Boolean).join(" ")}>
          {props.topBar?.children !== undefined ? props.topBar.children : (<>
            <_searchBoxTag {..._omit(props.searchBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FilesNavPanel_div_362d3ccc_0", props.searchBox?.className].filter(Boolean).join(" ")}>
              {props.searchBox?.children !== undefined ? props.searchBox.children : (<>
                <_searchIconTag {..._omit(props.searchIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FilesNavPanel_span_ad984bd0_0", props.searchIcon?.className].filter(Boolean).join(" ")}>
                  {props.searchIcon?.children !== undefined ? props.searchIcon.children : (<>
                    <icons.IconSearch $$scopeClassName="_pc_inst_1c6ca14d_0" size="xs" />
                  </>)}
                </_searchIconTag>
                <_searchInputTag aria-label="Filter files and symbols" data-focus-seq={props.focusSeq ?? "0"} data-testid="files-nav-search" placeholder="Filter files &amp; symbols…" type="text" value={props.query ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.queryChangedDisabled) props.onQueryChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.queryClearedDisabled) props.onQueryCleared?.(); } }} disabled={Boolean(props.queryChangedDisabled && props.searchActivatedDisabled && props.queryClearedDisabled && props.movedNextDisabled && props.movedPrevDisabled)} {..._omit(props.searchInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_FilesNavPanel_input_932b652f_0", props.searchInput?.className].filter(Boolean).join(" ")} />
                <_clearBtnTag aria-label="Clear search" type="button" onClick={() => { if (!props.queryClearedDisabled) props.onQueryCleared?.(); }} disabled={Boolean(props.queryClearedDisabled)} {..._omit(props.clearBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FilesNavPanel_button_a76aed66_0", props.clearBtn?.className].filter(Boolean).join(" ")}>
                  {props.clearBtn?.children !== undefined ? props.clearBtn.children : (<>
                    <icons.IconClose $$scopeClassName="_pc_inst_17e1774d_0" size="xs" />
                  </>)}
                </_clearBtnTag>
              </>)}
            </_searchBoxTag>
            <_newFileBtnTag aria-label="New Paperclip file" data-testid="files-nav-new-btn" title="New Paperclip file" type="button" onClick={() => { if (!props.startCreateDisabled) props.onStartCreate?.(); }} disabled={Boolean(props.startCreateDisabled)} {..._omit(props.newFileBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FilesNavPanel_button_440e9bcc_0", props.newFileBtn?.className].filter(Boolean).join(" ")}>
              {props.newFileBtn?.children !== undefined ? props.newFileBtn.children : (<>
                <icons.IconPlus $$scopeClassName="_pc_inst_923c6d10_0" size="xs" />
              </>)}
            </_newFileBtnTag>
          </>)}
        </_topBarTag>
        <_createSlotWrapTag {..._omit(props.createSlotWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FilesNavPanel_div_24b5a08a_0", props.createSlotWrap?.className].filter(Boolean).join(" ")}>
          {props.createSlotWrap?.children !== undefined ? props.createSlotWrap.children : (<>
            {props.createSlot}
          </>)}
        </_createSlotWrapTag>
        <_noticeSlotWrapTag {..._omit(props.noticeSlotWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FilesNavPanel_div_c40c4e6e_0", props.noticeSlotWrap?.className].filter(Boolean).join(" ")}>
          {props.noticeSlotWrap?.children !== undefined ? props.noticeSlotWrap.children : (<>
            {props.noticeSlot}
          </>)}
        </_noticeSlotWrapTag>
        <_treeScrollTag aria-label="Project files" data-testid="files-nav-tree" role="tree" {..._omit(props.treeScroll as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FilesNavPanel_div_bff7a32b_0", props.treeScroll?.className].filter(Boolean).join(" ")}>
          {props.treeScroll?.children !== undefined ? props.treeScroll.children : (<>
            {props.rows}
          </>)}
        </_treeScrollTag>
      </>)}
    </_rootTag>
  );
});

export type FilesNavPanelProps = BaseFilesNavPanelProps;
export const FilesNavPanel = React.memo(_FilesNavPanel);

