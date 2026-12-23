import React from "react";
import "./tokens.pc.css";
import "./studio-modals.pc.css";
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

export type BaseSmEmptyProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SmEmpty = React.forwardRef<HTMLElement, BaseSmEmptyProps>(function _SmEmpty(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_SmEmpty_div_cff5e88a_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }} />
  );
});

export type SmEmptyProps = BaseSmEmptyProps;
export const SmEmpty = React.memo(_SmEmpty);

export type BaseSmShortcutRowProps = {
  label?: string;
  whenLabel?: string;
  shortcut?: string;
  contextual?: boolean;
  hasWhen?: boolean;
  labelEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  labelWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  shortcutKey?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  whenEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "contextual" | "hasWhen" | "label" | "labelEl" | "labelWrap" | "pcStyle" | "root" | "shortcut" | "shortcutKey" | "style" | "whenEl" | "whenLabel"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SmShortcutRow = React.forwardRef<HTMLElement, BaseSmShortcutRowProps>(function _SmShortcutRow(props, ref) {
  const _labelElTag = (props.labelEl?.as ?? "span") as React.ElementType;
  const _labelWrapTag = (props.labelWrap?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _shortcutKeyTag = (props.shortcutKey?.as ?? "kbd") as React.ElementType;
  const _whenElTag = (props.whenEl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_SmShortcutRow_div_bc6d5a01_0", props.contextual ? "v-contextual" : "", props.hasWhen ? "v-hasWhen" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "contextual", "hasWhen", "label", "labelEl", "labelWrap", "pcStyle", "root", "shortcut", "shortcutKey", "style", "whenEl", "whenLabel"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_labelWrapTag {..._omit(props.labelWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmShortcutRow_span_12aab4ac_0", props.labelWrap?.className].filter(Boolean).join(" ")}>
          {props.labelWrap?.children !== undefined ? props.labelWrap.children : (<>
            <_labelElTag {..._omit(props.labelEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmShortcutRow_span_277361ea_0", props.labelEl?.className].filter(Boolean).join(" ")}>
              {props.labelEl?.children !== undefined ? props.labelEl.children : (<>
                {props.label ?? ""}
              </>)}
            </_labelElTag>
            <_whenElTag {..._omit(props.whenEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmShortcutRow_span_4e223cbe_0", props.whenEl?.className].filter(Boolean).join(" ")}>
              {props.whenEl?.children !== undefined ? props.whenEl.children : (<>
                {props.whenLabel ?? ""}
              </>)}
            </_whenElTag>
          </>)}
        </_labelWrapTag>
        <_shortcutKeyTag {..._omit(props.shortcutKey as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmShortcutRow_kbd_1f67030e_0", props.shortcutKey?.className].filter(Boolean).join(" ")}>
          {props.shortcutKey?.children !== undefined ? props.shortcutKey.children : (<>
            {props.shortcut ?? ""}
          </>)}
        </_shortcutKeyTag>
      </>)}
    </_rootTag>
  );
});

export type SmShortcutRowProps = BaseSmShortcutRowProps;
export const SmShortcutRow = React.memo(_SmShortcutRow);

export type BaseSmShortcutGroupProps = {
  category?: string;
  items?: React.ReactNode;
  heading?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  list?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "category" | "children" | "className" | "heading" | "items" | "list" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SmShortcutGroup = React.forwardRef<HTMLElement, BaseSmShortcutGroupProps>(function _SmShortcutGroup(props, ref) {
  const _headingTag = (props.heading?.as ?? "span") as React.ElementType;
  const _listTag = (props.list?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_SmShortcutGroup_div_1e904476_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "category", "children", "className", "heading", "items", "list", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headingTag {..._omit(props.heading as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmShortcutGroup_span_53bcafbb_0", props.heading?.className].filter(Boolean).join(" ")}>
          {props.heading?.children !== undefined ? props.heading.children : (<>
            {props.category ?? ""}
          </>)}
        </_headingTag>
        <_listTag {..._omit(props.list as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmShortcutGroup_div_8257c16a_0", props.list?.className].filter(Boolean).join(" ")}>
          {props.list?.children !== undefined ? props.list.children : (<>
            {props.items}
          </>)}
        </_listTag>
      </>)}
    </_rootTag>
  );
});

export type SmShortcutGroupProps = BaseSmShortcutGroupProps;
export const SmShortcutGroup = React.memo(_SmShortcutGroup);

export type BaseSmNewProjectModalProps = {
  draft?: string;
  canSubmit?: boolean;
  onDraftChanged?: (value: string) => void;
  draftChangedDisabled?: boolean;
  onSubmitted?: (value: string) => void;
  submittedDisabled?: boolean;
  onCreateClicked?: () => void;
  createClickedDisabled?: boolean;
  onClosed?: () => void;
  closedDisabled?: boolean;
  backdrop?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  cancelBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  closeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  createBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  dialog?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  footer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  header?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "backdrop" | "canSubmit" | "cancelBtn" | "children" | "className" | "closeBtn" | "closedDisabled" | "createBtn" | "createClickedDisabled" | "dialog" | "draft" | "draftChangedDisabled" | "footer" | "header" | "onClosed" | "onCreateClicked" | "onDraftChanged" | "onSubmitted" | "pcStyle" | "style" | "submittedDisabled" | "titleEl" | "titleInput"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SmNewProjectModal = React.forwardRef<HTMLElement, BaseSmNewProjectModalProps>(function _SmNewProjectModal(props, ref) {
  const _backdropTag = (props.backdrop?.as ?? "div") as React.ElementType;
  const _cancelBtnTag = (props.cancelBtn?.as ?? "button") as React.ElementType;
  const _closeBtnTag = (props.closeBtn?.as ?? "button") as React.ElementType;
  const _createBtnTag = (props.createBtn?.as ?? "button") as React.ElementType;
  const _dialogTag = (props.dialog?.as ?? "div") as React.ElementType;
  const _footerTag = (props.footer?.as ?? "div") as React.ElementType;
  const _headerTag = (props.header?.as ?? "div") as React.ElementType;
  const _titleElTag = (props.titleEl?.as ?? "strong") as React.ElementType;
  const _titleInputTag = (props.titleInput?.as ?? "input") as React.ElementType;
  const rootClasses = ["_pc_SmNewProjectModal_div_ddb3bd41_0", props.canSubmit ? "v-canSubmit" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.backdrop?.className, props.className].filter(Boolean).join(" ");
  return (
    <_backdropTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "backdrop", "canSubmit", "cancelBtn", "children", "className", "closeBtn", "closedDisabled", "createBtn", "createClickedDisabled", "dialog", "draft", "draftChangedDisabled", "footer", "header", "onClosed", "onCreateClicked", "onDraftChanged", "onSubmitted", "pcStyle", "style", "submittedDisabled", "titleEl", "titleInput"])} {..._omit(props.backdrop as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.backdrop?.style, ...props.style }}>
      {props.backdrop?.children !== undefined ? props.backdrop.children : (<>
        <_dialogTag aria-label="New Study" aria-modal="true" role="dialog" {..._omit(props.dialog as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmNewProjectModal_div_055e69a5_0", props.dialog?.className].filter(Boolean).join(" ")}>
          {props.dialog?.children !== undefined ? props.dialog.children : (<>
            <_headerTag {..._omit(props.header as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmNewProjectModal_div_7e0448ba_0", props.header?.className].filter(Boolean).join(" ")}>
              {props.header?.children !== undefined ? props.header.children : (<>
                <_titleElTag {..._omit(props.titleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmNewProjectModal_strong_dc24af1d_0", props.titleEl?.className].filter(Boolean).join(" ")}>
                  {props.titleEl?.children !== undefined ? props.titleEl.children : (<>
                    New Study
                  </>)}
                </_titleElTag>
                <_closeBtnTag aria-label="Close" type="button" onClick={() => { if (!props.closedDisabled) props.onClosed?.(); }} disabled={Boolean(props.closedDisabled)} {..._omit(props.closeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmNewProjectModal_button_c906dd7b_0", props.closeBtn?.className].filter(Boolean).join(" ")}>
                  {props.closeBtn?.children !== undefined ? props.closeBtn.children : (<>
                    <icons.IconClose $$scopeClassName="_pc_inst_a4b25896_0" size="xs" />
                  </>)}
                </_closeBtnTag>
              </>)}
            </_headerTag>
            <_titleInputTag autofocus="true" placeholder="Study title…" type="text" value={props.draft ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.draftChangedDisabled) props.onDraftChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.closedDisabled) props.onClosed?.(); } }} disabled={Boolean(props.draftChangedDisabled && props.submittedDisabled && props.closedDisabled)} {..._omit(props.titleInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_SmNewProjectModal_input_03c14360_0", props.titleInput?.className].filter(Boolean).join(" ")} />
            <_footerTag {..._omit(props.footer as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmNewProjectModal_div_f69820d0_0", props.footer?.className].filter(Boolean).join(" ")}>
              {props.footer?.children !== undefined ? props.footer.children : (<>
                <_cancelBtnTag type="button" onClick={() => { if (!props.closedDisabled) props.onClosed?.(); }} disabled={Boolean(props.closedDisabled)} {..._omit(props.cancelBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmNewProjectModal_button_04b7d3cd_0", props.cancelBtn?.className].filter(Boolean).join(" ")}>
                  {props.cancelBtn?.children !== undefined ? props.cancelBtn.children : (<>
                    Cancel
                  </>)}
                </_cancelBtnTag>
                <_createBtnTag type="button" onClick={() => { if (!props.createClickedDisabled) props.onCreateClicked?.(); }} disabled={Boolean(props.createClickedDisabled)} {..._omit(props.createBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmNewProjectModal_button_afb30953_0", props.createBtn?.className].filter(Boolean).join(" ")}>
                  {props.createBtn?.children !== undefined ? props.createBtn.children : (<>
                    Create
                  </>)}
                </_createBtnTag>
              </>)}
            </_footerTag>
          </>)}
        </_dialogTag>
      </>)}
    </_backdropTag>
  );
});

export type SmNewProjectModalProps = BaseSmNewProjectModalProps;
export const SmNewProjectModal = React.memo(_SmNewProjectModal);

export type BaseSmShortcutsModalProps = {
  groups?: React.ReactNode;
  onClosed?: () => void;
  closedDisabled?: boolean;
  backdrop?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  closeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  dialog?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  header?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "backdrop" | "body" | "children" | "className" | "closeBtn" | "closedDisabled" | "dialog" | "groups" | "header" | "onClosed" | "pcStyle" | "style" | "titleEl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SmShortcutsModal = React.forwardRef<HTMLElement, BaseSmShortcutsModalProps>(function _SmShortcutsModal(props, ref) {
  const _backdropTag = (props.backdrop?.as ?? "div") as React.ElementType;
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _closeBtnTag = (props.closeBtn?.as ?? "button") as React.ElementType;
  const _dialogTag = (props.dialog?.as ?? "div") as React.ElementType;
  const _headerTag = (props.header?.as ?? "div") as React.ElementType;
  const _titleElTag = (props.titleEl?.as ?? "strong") as React.ElementType;
  const rootClasses = ["_pc_SmShortcutsModal_div_5ab4441d_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.backdrop?.className, props.className].filter(Boolean).join(" ");
  return (
    <_backdropTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "backdrop", "body", "children", "className", "closeBtn", "closedDisabled", "dialog", "groups", "header", "onClosed", "pcStyle", "style", "titleEl"])} {..._omit(props.backdrop as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.backdrop?.style, ...props.style }}>
      {props.backdrop?.children !== undefined ? props.backdrop.children : (<>
        <_dialogTag aria-label="Keyboard Shortcuts" aria-modal="true" role="dialog" {..._omit(props.dialog as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmShortcutsModal_div_ba362f76_0", props.dialog?.className].filter(Boolean).join(" ")}>
          {props.dialog?.children !== undefined ? props.dialog.children : (<>
            <_headerTag {..._omit(props.header as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmShortcutsModal_div_e64b7134_0", props.header?.className].filter(Boolean).join(" ")}>
              {props.header?.children !== undefined ? props.header.children : (<>
                <_titleElTag {..._omit(props.titleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmShortcutsModal_strong_b146ea60_0", props.titleEl?.className].filter(Boolean).join(" ")}>
                  {props.titleEl?.children !== undefined ? props.titleEl.children : (<>
                    Keyboard Shortcuts
                  </>)}
                </_titleElTag>
                <_closeBtnTag aria-label="Close" type="button" onClick={() => { if (!props.closedDisabled) props.onClosed?.(); }} disabled={Boolean(props.closedDisabled)} {..._omit(props.closeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmShortcutsModal_button_7db4787c_0", props.closeBtn?.className].filter(Boolean).join(" ")}>
                  {props.closeBtn?.children !== undefined ? props.closeBtn.children : (<>
                    <icons.IconClose $$scopeClassName="_pc_inst_8a3ab79e_0" size="xs" />
                  </>)}
                </_closeBtnTag>
              </>)}
            </_headerTag>
            <_bodyTag data-testid="shortcuts-modal-body" {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmShortcutsModal_div_11ec7ec1_0", props.body?.className].filter(Boolean).join(" ")}>
              {props.body?.children !== undefined ? props.body.children : (<>
                {props.groups}
              </>)}
            </_bodyTag>
          </>)}
        </_dialogTag>
      </>)}
    </_backdropTag>
  );
});

export type SmShortcutsModalProps = BaseSmShortcutsModalProps;
export const SmShortcutsModal = React.memo(_SmShortcutsModal);

export type BaseSmDoodleModalProps = {
  title?: string;
  canvasSlot?: React.ReactNode;
  onTitleChanged?: (value: string) => void;
  titleChangedDisabled?: boolean;
  onClearPressed?: () => void;
  clearPressedDisabled?: boolean;
  onSavePressed?: () => void;
  savePressedDisabled?: boolean;
  onClosed?: () => void;
  closedDisabled?: boolean;
  actions?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  backdrop?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  canvasWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  clearBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  closeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  dialog?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  header?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  saveBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  titleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "backdrop" | "canvasSlot" | "canvasWrap" | "children" | "className" | "clearBtn" | "clearPressedDisabled" | "closeBtn" | "closedDisabled" | "dialog" | "header" | "onClearPressed" | "onClosed" | "onSavePressed" | "onTitleChanged" | "pcStyle" | "saveBtn" | "savePressedDisabled" | "style" | "title" | "titleChangedDisabled" | "titleEl" | "titleInput"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SmDoodleModal = React.forwardRef<HTMLElement, BaseSmDoodleModalProps>(function _SmDoodleModal(props, ref) {
  const _actionsTag = (props.actions?.as ?? "div") as React.ElementType;
  const _backdropTag = (props.backdrop?.as ?? "div") as React.ElementType;
  const _canvasWrapTag = (props.canvasWrap?.as ?? "div") as React.ElementType;
  const _clearBtnTag = (props.clearBtn?.as ?? "button") as React.ElementType;
  const _closeBtnTag = (props.closeBtn?.as ?? "button") as React.ElementType;
  const _dialogTag = (props.dialog?.as ?? "div") as React.ElementType;
  const _headerTag = (props.header?.as ?? "div") as React.ElementType;
  const _saveBtnTag = (props.saveBtn?.as ?? "button") as React.ElementType;
  const _titleElTag = (props.titleEl?.as ?? "strong") as React.ElementType;
  const _titleInputTag = (props.titleInput?.as ?? "input") as React.ElementType;
  const rootClasses = ["_pc_SmDoodleModal_div_4fd755e3_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.backdrop?.className, props.className].filter(Boolean).join(" ");
  return (
    <_backdropTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "backdrop", "canvasSlot", "canvasWrap", "children", "className", "clearBtn", "clearPressedDisabled", "closeBtn", "closedDisabled", "dialog", "header", "onClearPressed", "onClosed", "onSavePressed", "onTitleChanged", "pcStyle", "saveBtn", "savePressedDisabled", "style", "title", "titleChangedDisabled", "titleEl", "titleInput"])} {..._omit(props.backdrop as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.backdrop?.style, ...props.style }}>
      {props.backdrop?.children !== undefined ? props.backdrop.children : (<>
        <_dialogTag aria-label="Doodle" aria-modal="true" role="dialog" {..._omit(props.dialog as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmDoodleModal_div_b5a36298_0", props.dialog?.className].filter(Boolean).join(" ")}>
          {props.dialog?.children !== undefined ? props.dialog.children : (<>
            <_headerTag {..._omit(props.header as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmDoodleModal_div_93292fab_0", props.header?.className].filter(Boolean).join(" ")}>
              {props.header?.children !== undefined ? props.header.children : (<>
                <_titleElTag {..._omit(props.titleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmDoodleModal_strong_9c8d652d_0", props.titleEl?.className].filter(Boolean).join(" ")}>
                  {props.titleEl?.children !== undefined ? props.titleEl.children : (<>
                    Doodle
                  </>)}
                </_titleElTag>
                <_closeBtnTag aria-label="Close" type="button" onClick={() => { if (!props.closedDisabled) props.onClosed?.(); }} disabled={Boolean(props.closedDisabled)} {..._omit(props.closeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmDoodleModal_button_bc87b9eb_0", props.closeBtn?.className].filter(Boolean).join(" ")}>
                  {props.closeBtn?.children !== undefined ? props.closeBtn.children : (<>
                    <icons.IconClose $$scopeClassName="_pc_inst_658b9be7_0" size="xs" />
                  </>)}
                </_closeBtnTag>
              </>)}
            </_headerTag>
            <_canvasWrapTag {..._omit(props.canvasWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmDoodleModal_div_85d4bd82_0", props.canvasWrap?.className].filter(Boolean).join(" ")}>
              {props.canvasWrap?.children !== undefined ? props.canvasWrap.children : (<>
                {props.canvasSlot}
              </>)}
            </_canvasWrapTag>
            <_actionsTag {..._omit(props.actions as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmDoodleModal_div_79f9cb49_0", props.actions?.className].filter(Boolean).join(" ")}>
              {props.actions?.children !== undefined ? props.actions.children : (<>
                <_titleInputTag placeholder="Sketch title…" type="text" value={props.title ?? "Quick Sketch"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.titleChangedDisabled) props.onTitleChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.closedDisabled) props.onClosed?.(); } }} disabled={Boolean(props.titleChangedDisabled && props.savePressedDisabled && props.closedDisabled)} {..._omit(props.titleInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_SmDoodleModal_input_4e61c7d0_0", props.titleInput?.className].filter(Boolean).join(" ")} />
                <_clearBtnTag type="button" onClick={() => { if (!props.clearPressedDisabled) props.onClearPressed?.(); }} disabled={Boolean(props.clearPressedDisabled)} {..._omit(props.clearBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmDoodleModal_button_45c040f3_0", props.clearBtn?.className].filter(Boolean).join(" ")}>
                  {props.clearBtn?.children !== undefined ? props.clearBtn.children : (<>
                    Clear
                  </>)}
                </_clearBtnTag>
                <_saveBtnTag type="button" onClick={() => { if (!props.savePressedDisabled) props.onSavePressed?.(); }} disabled={Boolean(props.savePressedDisabled)} {..._omit(props.saveBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SmDoodleModal_button_a6d813bb_0", props.saveBtn?.className].filter(Boolean).join(" ")}>
                  {props.saveBtn?.children !== undefined ? props.saveBtn.children : (<>
                    Attach to chat
                  </>)}
                </_saveBtnTag>
              </>)}
            </_actionsTag>
          </>)}
        </_dialogTag>
      </>)}
    </_backdropTag>
  );
});

export type SmDoodleModalProps = BaseSmDoodleModalProps;
export const SmDoodleModal = React.memo(_SmDoodleModal);

export type BaseStudioModalsViewProps = {
  activeModal?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "activeModal" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StudioModalsView = React.forwardRef<HTMLElement, BaseStudioModalsViewProps>(function _StudioModalsView(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_StudioModalsView_div_deb7b8b2_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "activeModal", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.activeModal}
      </>)}
    </_rootTag>
  );
});

export type StudioModalsViewProps = BaseStudioModalsViewProps;
export const StudioModalsView = React.memo(_StudioModalsView);

