import React from "react";
import "./tokens.pc.css";
import "./right-sections.pc.css";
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

export type BaseMsChipProps = {
  label?: string;
  badge?: string;
  soloTitle?: string;
  removeAria?: string;
  hasBadge?: boolean;
  onSoloClicked?: () => void;
  soloClickedDisabled?: boolean;
  onRemoveClicked?: () => void;
  removeClickedDisabled?: boolean;
  badgeEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  labelBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  removeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "badge" | "badgeEl" | "children" | "className" | "hasBadge" | "label" | "labelBtn" | "onRemoveClicked" | "onSoloClicked" | "pcStyle" | "removeAria" | "removeBtn" | "removeClickedDisabled" | "root" | "soloClickedDisabled" | "soloTitle" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _MsChip = React.forwardRef<HTMLElement, BaseMsChipProps>(function _MsChip(props, ref) {
  const _badgeElTag = (props.badgeEl?.as ?? "span") as React.ElementType;
  const _labelBtnTag = (props.labelBtn?.as ?? "button") as React.ElementType;
  const _removeBtnTag = (props.removeBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_MsChip_div_3c8c89bf_0", props.hasBadge ? "v-hasBadge" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "badge", "badgeEl", "children", "className", "hasBadge", "label", "labelBtn", "onRemoveClicked", "onSoloClicked", "pcStyle", "removeAria", "removeBtn", "removeClickedDisabled", "root", "soloClickedDisabled", "soloTitle", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_labelBtnTag title={props.soloTitle ?? ""} type="button" onClick={() => { if (!props.soloClickedDisabled) props.onSoloClicked?.(); }} disabled={Boolean(props.soloClickedDisabled)} {..._omit(props.labelBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_MsChip_button_9a0a73fe_0", props.labelBtn?.className].filter(Boolean).join(" ")}>
          {props.labelBtn?.children !== undefined ? props.labelBtn.children : (<>
            {props.label ?? ""}
          </>)}
        </_labelBtnTag>
        <_badgeElTag {..._omit(props.badgeEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_MsChip_span_764e23e2_0", props.badgeEl?.className].filter(Boolean).join(" ")}>
          {props.badgeEl?.children !== undefined ? props.badgeEl.children : (<>
            {props.badge ?? ""}
          </>)}
        </_badgeElTag>
        <_removeBtnTag aria-label={props.removeAria ?? ""} type="button" onClick={() => { if (!props.removeClickedDisabled) props.onRemoveClicked?.(); }} disabled={Boolean(props.removeClickedDisabled)} {..._omit(props.removeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_MsChip_button_deffcd3c_0", props.removeBtn?.className].filter(Boolean).join(" ")}>
          {props.removeBtn?.children !== undefined ? props.removeBtn.children : (<>
            <icons.IconClose $$scopeClassName="_pc_inst_4b1430d8_0" size="xs" />
          </>)}
        </_removeBtnTag>
      </>)}
    </_rootTag>
  );
});

export type MsChipProps = BaseMsChipProps;
export const MsChip = React.memo(_MsChip);

export type BaseMultiSelectionViewProps = {
  countText?: string;
  askAiLabel?: string;
  duplicateLabel?: string;
  deleteLabel?: string;
  hintText?: string;
  showAskAi?: boolean;
  showBatchRow?: boolean;
  showDuplicate?: boolean;
  showDelete?: boolean;
  chipsSlot?: React.ReactNode;
  onClearClicked?: () => void;
  clearClickedDisabled?: boolean;
  onAskAiClicked?: () => void;
  askAiClickedDisabled?: boolean;
  onDuplicateClicked?: () => void;
  duplicateClickedDisabled?: boolean;
  onDeleteClicked?: () => void;
  deleteClickedDisabled?: boolean;
  actions?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  askAiBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  batchRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chips?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  clearBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  delBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  dupBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  hint?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  title?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "askAiBtn" | "askAiClickedDisabled" | "askAiLabel" | "batchRow" | "children" | "chips" | "chipsSlot" | "className" | "clearBtn" | "clearClickedDisabled" | "countText" | "delBtn" | "deleteClickedDisabled" | "deleteLabel" | "dupBtn" | "duplicateClickedDisabled" | "duplicateLabel" | "head" | "hint" | "hintText" | "onAskAiClicked" | "onClearClicked" | "onDeleteClicked" | "onDuplicateClicked" | "pcStyle" | "root" | "showAskAi" | "showBatchRow" | "showDelete" | "showDuplicate" | "style" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _MultiSelectionView = React.forwardRef<HTMLElement, BaseMultiSelectionViewProps>(function _MultiSelectionView(props, ref) {
  const _actionsTag = (props.actions?.as ?? "div") as React.ElementType;
  const _askAiBtnTag = (props.askAiBtn?.as ?? "button") as React.ElementType;
  const _batchRowTag = (props.batchRow?.as ?? "div") as React.ElementType;
  const _chipsTag = (props.chips?.as ?? "div") as React.ElementType;
  const _clearBtnTag = (props.clearBtn?.as ?? "button") as React.ElementType;
  const _delBtnTag = (props.delBtn?.as ?? "button") as React.ElementType;
  const _dupBtnTag = (props.dupBtn?.as ?? "button") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _hintTag = (props.hint?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _titleTag = (props.title?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_MultiSelectionView_div_64f543ad_0", props.showAskAi ? "v-showAskAi" : "", props.showBatchRow ? "v-showBatchRow" : "", props.showDuplicate ? "v-showDuplicate" : "", props.showDelete ? "v-showDelete" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid="multi-selection-panel" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "askAiBtn", "askAiClickedDisabled", "askAiLabel", "batchRow", "children", "chips", "chipsSlot", "className", "clearBtn", "clearClickedDisabled", "countText", "delBtn", "deleteClickedDisabled", "deleteLabel", "dupBtn", "duplicateClickedDisabled", "duplicateLabel", "head", "hint", "hintText", "onAskAiClicked", "onClearClicked", "onDeleteClicked", "onDuplicateClicked", "pcStyle", "root", "showAskAi", "showBatchRow", "showDelete", "showDuplicate", "style", "title"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_MultiSelectionView_div_61e32b08_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_titleTag {..._omit(props.title as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_MultiSelectionView_span_6820ea1c_0", props.title?.className].filter(Boolean).join(" ")}>
              {props.title?.children !== undefined ? props.title.children : (<>
                {props.countText ?? "0 items selected"}
              </>)}
            </_titleTag>
            <_clearBtnTag type="button" onClick={() => { if (!props.clearClickedDisabled) props.onClearClicked?.(); }} disabled={Boolean(props.clearClickedDisabled)} {..._omit(props.clearBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_MultiSelectionView_button_8627cf21_0", props.clearBtn?.className].filter(Boolean).join(" ")}>
              {props.clearBtn?.children !== undefined ? props.clearBtn.children : (<>
                Clear
              </>)}
            </_clearBtnTag>
          </>)}
        </_headTag>
        <_chipsTag {..._omit(props.chips as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_MultiSelectionView_div_1a034d65_0", props.chips?.className].filter(Boolean).join(" ")}>
          {props.chips?.children !== undefined ? props.chips.children : (<>
            {props.chipsSlot}
          </>)}
        </_chipsTag>
        <_actionsTag {..._omit(props.actions as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_MultiSelectionView_div_989cfe35_0", props.actions?.className].filter(Boolean).join(" ")}>
          {props.actions?.children !== undefined ? props.actions.children : (<>
            <_askAiBtnTag data-testid="multi-select-ask-ai" type="button" onClick={() => { if (!props.askAiClickedDisabled) props.onAskAiClicked?.(); }} disabled={Boolean(props.askAiClickedDisabled)} {..._omit(props.askAiBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_MultiSelectionView_button_70f016e4_0", props.askAiBtn?.className].filter(Boolean).join(" ")}>
              {props.askAiBtn?.children !== undefined ? props.askAiBtn.children : (<>
                {props.askAiLabel ?? "Ask AI"}
              </>)}
            </_askAiBtnTag>
            <_batchRowTag {..._omit(props.batchRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_MultiSelectionView_div_cd5a2408_0", props.batchRow?.className].filter(Boolean).join(" ")}>
              {props.batchRow?.children !== undefined ? props.batchRow.children : (<>
                <_dupBtnTag data-testid="multi-select-duplicate" type="button" onClick={() => { if (!props.duplicateClickedDisabled) props.onDuplicateClicked?.(); }} disabled={Boolean(props.duplicateClickedDisabled)} {..._omit(props.dupBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_MultiSelectionView_button_b668a6f9_0", props.dupBtn?.className].filter(Boolean).join(" ")}>
                  {props.dupBtn?.children !== undefined ? props.dupBtn.children : (<>
                    {props.duplicateLabel ?? "Duplicate"}
                  </>)}
                </_dupBtnTag>
                <_delBtnTag data-testid="multi-select-delete" type="button" onClick={() => { if (!props.deleteClickedDisabled) props.onDeleteClicked?.(); }} disabled={Boolean(props.deleteClickedDisabled)} {..._omit(props.delBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_MultiSelectionView_button_d05c7605_0", props.delBtn?.className].filter(Boolean).join(" ")}>
                  {props.delBtn?.children !== undefined ? props.delBtn.children : (<>
                    {props.deleteLabel ?? "Delete"}
                  </>)}
                </_delBtnTag>
              </>)}
            </_batchRowTag>
            <_hintTag {..._omit(props.hint as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_MultiSelectionView_span_25ded2e8_0", props.hint?.className].filter(Boolean).join(" ")}>
              {props.hint?.children !== undefined ? props.hint.children : (<>
                {props.hintText ?? ""}
              </>)}
            </_hintTag>
          </>)}
        </_actionsTag>
      </>)}
    </_rootTag>
  );
});

export type MultiSelectionViewProps = BaseMultiSelectionViewProps;
export const MultiSelectionView = React.memo(_MultiSelectionView);

export type BaseTransitionSectionViewProps = {
  title?: string;
  summary?: string;
  visible?: boolean;
  open?: boolean;
  hasSummary?: boolean;
  inherited?: boolean;
  singleSection?: boolean;
  inspectorSlot?: React.ReactNode;
  onToggleClicked?: () => void;
  toggleClickedDisabled?: boolean;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chevClosed?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chevOpen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  summaryEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  toggleBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "body" | "chevClosed" | "chevOpen" | "children" | "className" | "hasSummary" | "inherited" | "inspectorSlot" | "left" | "onToggleClicked" | "open" | "pcStyle" | "root" | "singleSection" | "style" | "summary" | "summaryEl" | "title" | "titleEl" | "toggleBtn" | "toggleClickedDisabled" | "visible"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _TransitionSectionView = React.forwardRef<HTMLElement, BaseTransitionSectionViewProps>(function _TransitionSectionView(props, ref) {
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _chevClosedTag = (props.chevClosed?.as ?? "span") as React.ElementType;
  const _chevOpenTag = (props.chevOpen?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "section") as React.ElementType;
  const _summaryElTag = (props.summaryEl?.as ?? "span") as React.ElementType;
  const _titleElTag = (props.titleEl?.as ?? "span") as React.ElementType;
  const _toggleBtnTag = (props.toggleBtn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_TransitionSectionView_section_b8318da2_0", props.visible ? "v-visible" : "", props.open ? "v-open" : "", props.hasSummary ? "v-hasSummary" : "", props.inherited ? "v-inherited" : "", props.singleSection ? "v-singleSection" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid="transition-section" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "body", "chevClosed", "chevOpen", "children", "className", "hasSummary", "inherited", "inspectorSlot", "left", "onToggleClicked", "open", "pcStyle", "root", "singleSection", "style", "summary", "summaryEl", "title", "titleEl", "toggleBtn", "toggleClickedDisabled", "visible"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_toggleBtnTag data-testid="toggle-transition-section" type="button" onClick={() => { if (!props.toggleClickedDisabled) props.onToggleClicked?.(); }} disabled={Boolean(props.toggleClickedDisabled)} {..._omit(props.toggleBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TransitionSectionView_button_2ada8b4e_0", props.toggleBtn?.className].filter(Boolean).join(" ")}>
          {props.toggleBtn?.children !== undefined ? props.toggleBtn.children : (<>
            <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TransitionSectionView_div_9b9274c7_0", props.left?.className].filter(Boolean).join(" ")}>
              {props.left?.children !== undefined ? props.left.children : (<>
                <_chevClosedTag {..._omit(props.chevClosed as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TransitionSectionView_span_e0c61a1e_0", props.chevClosed?.className].filter(Boolean).join(" ")}>
                  {props.chevClosed?.children !== undefined ? props.chevClosed.children : (<>
                    <icons.IconChevronRight $$scopeClassName="_pc_inst_a5dded87_0" size="xs" />
                  </>)}
                </_chevClosedTag>
                <_chevOpenTag {..._omit(props.chevOpen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TransitionSectionView_span_4f73081a_0", props.chevOpen?.className].filter(Boolean).join(" ")}>
                  {props.chevOpen?.children !== undefined ? props.chevOpen.children : (<>
                    <icons.IconChevronDown $$scopeClassName="_pc_inst_41d01455_0" size="xs" />
                  </>)}
                </_chevOpenTag>
                <_titleElTag {..._omit(props.titleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TransitionSectionView_span_e97e2139_0", props.titleEl?.className].filter(Boolean).join(" ")}>
                  {props.titleEl?.children !== undefined ? props.titleEl.children : (<>
                    {props.title ?? "Transition"}
                  </>)}
                </_titleElTag>
              </>)}
            </_leftTag>
            <_summaryElTag {..._omit(props.summaryEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TransitionSectionView_span_bb57f004_0", props.summaryEl?.className].filter(Boolean).join(" ")}>
              {props.summaryEl?.children !== undefined ? props.summaryEl.children : (<>
                {props.summary ?? ""}
              </>)}
            </_summaryElTag>
          </>)}
        </_toggleBtnTag>
        <_bodyTag data-testid="transition-section-content" {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TransitionSectionView_div_43f8cbfd_0", props.body?.className].filter(Boolean).join(" ")}>
          {props.body?.children !== undefined ? props.body.children : (<>
            {props.inspectorSlot}
          </>)}
        </_bodyTag>
      </>)}
    </_rootTag>
  );
});

export type TransitionSectionViewProps = BaseTransitionSectionViewProps;
export const TransitionSectionView = React.memo(_TransitionSectionView);

export type BaseTpDriverRowProps = {
  label?: string;
  pctText?: string;
  valueStr?: string;
  testId?: string;
  crossingFlash?: boolean;
  onValueInput?: (value: string) => void;
  valueInputDisabled?: boolean;
  dot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  labelRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  labelWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  slider?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  val?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "crossingFlash" | "dot" | "label" | "labelRow" | "labelWrap" | "lbl" | "onValueInput" | "pcStyle" | "pctText" | "root" | "slider" | "style" | "testId" | "val" | "valueInputDisabled" | "valueStr"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _TpDriverRow = React.forwardRef<HTMLElement, BaseTpDriverRowProps>(function _TpDriverRow(props, ref) {
  const _dotTag = (props.dot?.as ?? "span") as React.ElementType;
  const _labelRowTag = (props.labelRow?.as ?? "div") as React.ElementType;
  const _labelWrapTag = (props.labelWrap?.as ?? "div") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _sliderTag = (props.slider?.as ?? "input") as React.ElementType;
  const _valTag = (props.val?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_TpDriverRow_div_d44fbbb3_0", props.crossingFlash ? "v-crossingFlash" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "crossingFlash", "dot", "label", "labelRow", "labelWrap", "lbl", "onValueInput", "pcStyle", "pctText", "root", "slider", "style", "testId", "val", "valueInputDisabled", "valueStr"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_labelRowTag {..._omit(props.labelRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TpDriverRow_div_513bfabc_0", props.labelRow?.className].filter(Boolean).join(" ")}>
          {props.labelRow?.children !== undefined ? props.labelRow.children : (<>
            <_labelWrapTag {..._omit(props.labelWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TpDriverRow_div_77720c61_0", props.labelWrap?.className].filter(Boolean).join(" ")}>
              {props.labelWrap?.children !== undefined ? props.labelWrap.children : (<>
                <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TpDriverRow_span_9d2ee83f_0", props.lbl?.className].filter(Boolean).join(" ")}>
                  {props.lbl?.children !== undefined ? props.lbl.children : (<>
                    {props.label ?? ""}
                  </>)}
                </_lblTag>
                <_dotTag title="Driver threshold crossed" {..._omit(props.dot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_TpDriverRow_span_408b4522_0", props.dot?.className].filter(Boolean).join(" ")} />
              </>)}
            </_labelWrapTag>
            <_valTag {..._omit(props.val as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TpDriverRow_span_3f3e83fd_0", props.val?.className].filter(Boolean).join(" ")}>
              {props.val?.children !== undefined ? props.val.children : (<>
                {props.pctText ?? "0%"}
              </>)}
            </_valTag>
          </>)}
        </_labelRowTag>
        <_sliderTag aria-label={props.label ?? ""} data-testid={props.testId ?? ""} max="1" min="0" step="0.01" type="range" value={props.valueStr ?? "0"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.valueInputDisabled) props.onValueInput?.(e.currentTarget.value); }} disabled={Boolean(props.valueInputDisabled)} {..._omit(props.slider as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_TpDriverRow_input_d5ab2416_0", props.slider?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type TpDriverRowProps = BaseTpDriverRowProps;
export const TpDriverRow = React.memo(_TpDriverRow);

export type BaseTpCueBtnProps = {
  label?: string;
  testId?: string;
  flashed?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "clickedDisabled" | "flashed" | "label" | "onClicked" | "pcStyle" | "root" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _TpCueBtn = React.forwardRef<HTMLButtonElement, BaseTpCueBtnProps>(function _TpCueBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_TpCueBtn_button_9414d655_0", props.flashed ? "v-flashed" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clickedDisabled", "flashed", "label", "onClicked", "pcStyle", "root", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type TpCueBtnProps = BaseTpCueBtnProps;
export const TpCueBtn = React.memo(_TpCueBtn);

export type BaseTriggersPlaybackViewProps = {
  countText?: string;
  visible?: boolean;
  open?: boolean;
  hasStateSections?: boolean;
  hasDriversOrCues?: boolean;
  hasCues?: boolean;
  cuesSlot?: React.ReactNode;
  driversSlot?: React.ReactNode;
  inspectorSlot?: React.ReactNode;
  onToggleClicked?: () => void;
  toggleClickedDisabled?: boolean;
  badge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chevClosed?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chevOpen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  controlsWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  cuesRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  driversList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stateWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  toggleBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "badge" | "body" | "chevClosed" | "chevOpen" | "children" | "className" | "controlsWrap" | "countText" | "cuesRow" | "cuesSlot" | "driversList" | "driversSlot" | "hasCues" | "hasDriversOrCues" | "hasStateSections" | "inspectorSlot" | "left" | "onToggleClicked" | "open" | "pcStyle" | "root" | "stateWrap" | "style" | "titleEl" | "toggleBtn" | "toggleClickedDisabled" | "visible"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _TriggersPlaybackView = React.forwardRef<HTMLElement, BaseTriggersPlaybackViewProps>(function _TriggersPlaybackView(props, ref) {
  const _badgeTag = (props.badge?.as ?? "span") as React.ElementType;
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _chevClosedTag = (props.chevClosed?.as ?? "span") as React.ElementType;
  const _chevOpenTag = (props.chevOpen?.as ?? "span") as React.ElementType;
  const _controlsWrapTag = (props.controlsWrap?.as ?? "div") as React.ElementType;
  const _cuesRowTag = (props.cuesRow?.as ?? "div") as React.ElementType;
  const _driversListTag = (props.driversList?.as ?? "div") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "section") as React.ElementType;
  const _stateWrapTag = (props.stateWrap?.as ?? "div") as React.ElementType;
  const _titleElTag = (props.titleEl?.as ?? "span") as React.ElementType;
  const _toggleBtnTag = (props.toggleBtn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_TriggersPlaybackView_section_dd001e90_0", props.visible ? "v-visible" : "", props.open ? "v-open" : "", props.hasStateSections ? "v-hasStateSections" : "", props.hasDriversOrCues ? "v-hasDriversOrCues" : "", props.hasCues ? "v-hasCues" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid="design-triggers-section" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "badge", "body", "chevClosed", "chevOpen", "children", "className", "controlsWrap", "countText", "cuesRow", "cuesSlot", "driversList", "driversSlot", "hasCues", "hasDriversOrCues", "hasStateSections", "inspectorSlot", "left", "onToggleClicked", "open", "pcStyle", "root", "stateWrap", "style", "titleEl", "toggleBtn", "toggleClickedDisabled", "visible"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_toggleBtnTag data-testid="toggle-triggers-section" type="button" onClick={() => { if (!props.toggleClickedDisabled) props.onToggleClicked?.(); }} disabled={Boolean(props.toggleClickedDisabled)} {..._omit(props.toggleBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TriggersPlaybackView_button_43a288f2_0", props.toggleBtn?.className].filter(Boolean).join(" ")}>
          {props.toggleBtn?.children !== undefined ? props.toggleBtn.children : (<>
            <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TriggersPlaybackView_div_aefa9cfa_0", props.left?.className].filter(Boolean).join(" ")}>
              {props.left?.children !== undefined ? props.left.children : (<>
                <_chevClosedTag {..._omit(props.chevClosed as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TriggersPlaybackView_span_e4f3566e_0", props.chevClosed?.className].filter(Boolean).join(" ")}>
                  {props.chevClosed?.children !== undefined ? props.chevClosed.children : (<>
                    <icons.IconChevronRight $$scopeClassName="_pc_inst_094bc927_0" size="xs" />
                  </>)}
                </_chevClosedTag>
                <_chevOpenTag {..._omit(props.chevOpen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TriggersPlaybackView_span_fe2b43aa_0", props.chevOpen?.className].filter(Boolean).join(" ")}>
                  {props.chevOpen?.children !== undefined ? props.chevOpen.children : (<>
                    <icons.IconChevronDown $$scopeClassName="_pc_inst_0d4c779d_0" size="xs" />
                  </>)}
                </_chevOpenTag>
                <_titleElTag {..._omit(props.titleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TriggersPlaybackView_span_a14656e9_0", props.titleEl?.className].filter(Boolean).join(" ")}>
                  {props.titleEl?.children !== undefined ? props.titleEl.children : (<>
                    Triggers &amp; Playback
                  </>)}
                </_titleElTag>
              </>)}
            </_leftTag>
            <_badgeTag {..._omit(props.badge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TriggersPlaybackView_span_a065e9fb_0", props.badge?.className].filter(Boolean).join(" ")}>
              {props.badge?.children !== undefined ? props.badge.children : (<>
                {props.countText ?? "0"}
              </>)}
            </_badgeTag>
          </>)}
        </_toggleBtnTag>
        <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TriggersPlaybackView_div_94f3cac9_0", props.body?.className].filter(Boolean).join(" ")}>
          {props.body?.children !== undefined ? props.body.children : (<>
            <_stateWrapTag {..._omit(props.stateWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TriggersPlaybackView_div_ab36c734_0", props.stateWrap?.className].filter(Boolean).join(" ")}>
              {props.stateWrap?.children !== undefined ? props.stateWrap.children : (<>
                {props.inspectorSlot}
              </>)}
            </_stateWrapTag>
            <_controlsWrapTag {..._omit(props.controlsWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TriggersPlaybackView_div_79f47e31_0", props.controlsWrap?.className].filter(Boolean).join(" ")}>
              {props.controlsWrap?.children !== undefined ? props.controlsWrap.children : (<>
                <_driversListTag {..._omit(props.driversList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TriggersPlaybackView_div_8a0860b0_0", props.driversList?.className].filter(Boolean).join(" ")}>
                  {props.driversList?.children !== undefined ? props.driversList.children : (<>
                    {props.driversSlot}
                  </>)}
                </_driversListTag>
                <_cuesRowTag {..._omit(props.cuesRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_TriggersPlaybackView_div_11192cb3_0", props.cuesRow?.className].filter(Boolean).join(" ")}>
                  {props.cuesRow?.children !== undefined ? props.cuesRow.children : (<>
                    {props.cuesSlot}
                  </>)}
                </_cuesRowTag>
              </>)}
            </_controlsWrapTag>
          </>)}
        </_bodyTag>
      </>)}
    </_rootTag>
  );
});

export type TriggersPlaybackViewProps = BaseTriggersPlaybackViewProps;
export const TriggersPlaybackView = React.memo(_TriggersPlaybackView);

export type BaseDpRollModeBtnProps = {
  label?: string;
  titleText?: string;
  testId?: string;
  active?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "clickedDisabled" | "label" | "onClicked" | "pcStyle" | "root" | "style" | "testId" | "titleText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DpRollModeBtn = React.forwardRef<HTMLButtonElement, BaseDpRollModeBtnProps>(function _DpRollModeBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_DpRollModeBtn_button_043fd5c6_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} role="radio" title={props.titleText ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "clickedDisabled", "label", "onClicked", "pcStyle", "root", "style", "testId", "titleText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type DpRollModeBtnProps = BaseDpRollModeBtnProps;
export const DpRollModeBtn = React.memo(_DpRollModeBtn);

export type BaseDpCandRowProps = {
  badge?: string;
  takeLabel?: string;
  titleText?: string;
  previewTestId?: string;
  pickTestId?: string;
  applyTestId?: string;
  saveTestId?: string;
  active?: boolean;
  picking?: boolean;
  hasPatches?: boolean;
  canSave?: boolean;
  onPreviewClicked?: () => void;
  previewClickedDisabled?: boolean;
  onPickClicked?: () => void;
  pickClickedDisabled?: boolean;
  onApplyClicked?: () => void;
  applyClickedDisabled?: boolean;
  onSaveClicked?: () => void;
  saveClickedDisabled?: boolean;
  actions?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  applyBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  badgeEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pickBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  previewBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  saveBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "active" | "applyBtn" | "applyClickedDisabled" | "applyTestId" | "badge" | "badgeEl" | "canSave" | "children" | "className" | "hasPatches" | "lbl" | "onApplyClicked" | "onPickClicked" | "onPreviewClicked" | "onSaveClicked" | "pcStyle" | "pickBtn" | "pickClickedDisabled" | "pickTestId" | "picking" | "previewBtn" | "previewClickedDisabled" | "previewTestId" | "root" | "saveBtn" | "saveClickedDisabled" | "saveTestId" | "style" | "takeLabel" | "titleText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DpCandRow = React.forwardRef<HTMLElement, BaseDpCandRowProps>(function _DpCandRow(props, ref) {
  const _actionsTag = (props.actions?.as ?? "div") as React.ElementType;
  const _applyBtnTag = (props.applyBtn?.as ?? "button") as React.ElementType;
  const _badgeElTag = (props.badgeEl?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _pickBtnTag = (props.pickBtn?.as ?? "button") as React.ElementType;
  const _previewBtnTag = (props.previewBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _saveBtnTag = (props.saveBtn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_DpCandRow_div_6672e733_0", props.active ? "v-active" : "", props.picking ? "v-picking" : "", props.hasPatches ? "v-hasPatches" : "", props.canSave ? "v-canSave" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "active", "applyBtn", "applyClickedDisabled", "applyTestId", "badge", "badgeEl", "canSave", "children", "className", "hasPatches", "lbl", "onApplyClicked", "onPickClicked", "onPreviewClicked", "onSaveClicked", "pcStyle", "pickBtn", "pickClickedDisabled", "pickTestId", "picking", "previewBtn", "previewClickedDisabled", "previewTestId", "root", "saveBtn", "saveClickedDisabled", "saveTestId", "style", "takeLabel", "titleText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_previewBtnTag data-testid={props.previewTestId ?? ""} title={props.titleText ?? ""} type="button" onClick={() => { if (!props.previewClickedDisabled) props.onPreviewClicked?.(); }} disabled={Boolean(props.previewClickedDisabled)} {..._omit(props.previewBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DpCandRow_button_aa679d35_0", props.previewBtn?.className].filter(Boolean).join(" ")}>
          {props.previewBtn?.children !== undefined ? props.previewBtn.children : (<>
            <_badgeElTag {..._omit(props.badgeEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DpCandRow_span_1e785f23_0", props.badgeEl?.className].filter(Boolean).join(" ")}>
              {props.badgeEl?.children !== undefined ? props.badgeEl.children : (<>
                {props.badge ?? "A"}
              </>)}
            </_badgeElTag>
            <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DpCandRow_span_968aeaab_0", props.lbl?.className].filter(Boolean).join(" ")}>
              {props.lbl?.children !== undefined ? props.lbl.children : (<>
                {props.takeLabel ?? "Take 1"}
              </>)}
            </_lblTag>
          </>)}
        </_previewBtnTag>
        <_actionsTag {..._omit(props.actions as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DpCandRow_div_de0a8f0b_0", props.actions?.className].filter(Boolean).join(" ")}>
          {props.actions?.children !== undefined ? props.actions.children : (<>
            <_pickBtnTag data-testid={props.pickTestId ?? ""} type="button" onClick={() => { if (!props.pickClickedDisabled) props.onPickClicked?.(); }} disabled={Boolean(props.pickClickedDisabled)} {..._omit(props.pickBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DpCandRow_button_1fa602ea_0", props.pickBtn?.className].filter(Boolean).join(" ")}>
              {props.pickBtn?.children !== undefined ? props.pickBtn.children : (<>
                Pick
              </>)}
            </_pickBtnTag>
            <_applyBtnTag data-testid={props.applyTestId ?? ""} type="button" onClick={() => { if (!props.applyClickedDisabled) props.onApplyClicked?.(); }} disabled={Boolean(props.applyClickedDisabled)} {..._omit(props.applyBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DpCandRow_button_b07c447f_0", props.applyBtn?.className].filter(Boolean).join(" ")}>
              {props.applyBtn?.children !== undefined ? props.applyBtn.children : (<>
                Apply
              </>)}
            </_applyBtnTag>
            <_saveBtnTag data-testid={props.saveTestId ?? ""} title="Save as permanent State" type="button" onClick={() => { if (!props.saveClickedDisabled) props.onSaveClicked?.(); }} disabled={Boolean(props.saveClickedDisabled)} {..._omit(props.saveBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DpCandRow_button_87ebd152_0", props.saveBtn?.className].filter(Boolean).join(" ")}>
              {props.saveBtn?.children !== undefined ? props.saveBtn.children : (<>
                Save
              </>)}
            </_saveBtnTag>
          </>)}
        </_actionsTag>
      </>)}
    </_rootTag>
  );
});

export type DpCandRowProps = BaseDpCandRowProps;
export const DpCandRow = React.memo(_DpCandRow);

export type BaseDpPickParamRowProps = {
  label?: string;
  valueText?: string;
  testId?: string;
  checked?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  box?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chkIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  val?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "box" | "checked" | "children" | "chkIcon" | "className" | "clickedDisabled" | "label" | "lbl" | "onClicked" | "pcStyle" | "root" | "style" | "testId" | "val" | "valueText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DpPickParamRow = React.forwardRef<HTMLButtonElement, BaseDpPickParamRowProps>(function _DpPickParamRow(props, ref) {
  const _boxTag = (props.box?.as ?? "span") as React.ElementType;
  const _chkIconTag = (props.chkIcon?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const _valTag = (props.val?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_DpPickParamRow_button_a51d4e1c_0", props.checked ? "v-checked" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} role="checkbox" type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "box", "checked", "children", "chkIcon", "className", "clickedDisabled", "label", "lbl", "onClicked", "pcStyle", "root", "style", "testId", "val", "valueText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_boxTag {..._omit(props.box as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DpPickParamRow_span_6dcef2f5_0", props.box?.className].filter(Boolean).join(" ")}>
          {props.box?.children !== undefined ? props.box.children : (<>
            <_chkIconTag {..._omit(props.chkIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DpPickParamRow_span_007a2aea_0", props.chkIcon?.className].filter(Boolean).join(" ")}>
              {props.chkIcon?.children !== undefined ? props.chkIcon.children : (<>
                <icons.IconCheck $$scopeClassName="_pc_inst_99578210_0" size="xs" />
              </>)}
            </_chkIconTag>
          </>)}
        </_boxTag>
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DpPickParamRow_span_8341adee_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.label ?? ""}
          </>)}
        </_lblTag>
        <_valTag {..._omit(props.val as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DpPickParamRow_span_d3d6e693_0", props.val?.className].filter(Boolean).join(" ")}>
          {props.val?.children !== undefined ? props.val.children : (<>
            {props.valueText ?? ""}
          </>)}
        </_valTag>
      </>)}
    </_rootTag>
  );
});

export type DpPickParamRowProps = BaseDpPickParamRowProps;
export const DpPickParamRow = React.memo(_DpPickParamRow);

export type BaseDesignPopoverViewProps = {
  kindAttr?: string;
  ariaLabel?: string;
  title?: string;
  pickTitle?: string;
  pickApplyLabel?: string;
  pickApplyDisabledFlag?: boolean;
  morphPctText?: string;
  morphValueStr?: string;
  isTransition?: boolean;
  isExplore?: boolean;
  supportsRoll?: boolean;
  hasCandidates?: boolean;
  showEmptyHint?: boolean;
  showPickBox?: boolean;
  pickApplyDisabled?: boolean;
  hasMorphPair?: boolean;
  hasPreviewing?: boolean;
  supportsSave?: boolean;
  candidatesSlot?: React.ReactNode;
  inspectorSlot?: React.ReactNode;
  pickParamsSlot?: React.ReactNode;
  rollModesSlot?: React.ReactNode;
  onCloseClicked?: () => void;
  closeClickedDisabled?: boolean;
  onRollClicked?: () => void;
  rollClickedDisabled?: boolean;
  onSweepClicked?: () => void;
  sweepClickedDisabled?: boolean;
  onPickAllClicked?: () => void;
  pickAllClickedDisabled?: boolean;
  onPickNoneClicked?: () => void;
  pickNoneClickedDisabled?: boolean;
  onPickApplyClicked?: () => void;
  pickApplyClickedDisabled?: boolean;
  onMorphInput?: (value: string) => void;
  morphInputDisabled?: boolean;
  onExitPreviewClicked?: () => void;
  exitPreviewClickedDisabled?: boolean;
  onSaveCurrentClicked?: () => void;
  saveCurrentClickedDisabled?: boolean;
  allBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  btnRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  candList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  candsWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  closeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  exitPreviewBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  exploreWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  hintEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modeRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  morphHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  morphLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  morphRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  morphSlider?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  morphVal?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  noneBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  pickApplyBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  pickBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pickHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pickLinks?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pickList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pickTitleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rangeLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rollBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  saveStateBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  saveStateLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  segBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sweepBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  titleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  transitionWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "allBtn" | "ariaLabel" | "body" | "btnRow" | "candList" | "candidatesSlot" | "candsWrap" | "children" | "className" | "closeBtn" | "closeClickedDisabled" | "exitPreviewBtn" | "exitPreviewClickedDisabled" | "exploreWrap" | "hasCandidates" | "hasMorphPair" | "hasPreviewing" | "head" | "hintEl" | "inspectorSlot" | "isExplore" | "isTransition" | "kindAttr" | "modeRow" | "morphHead" | "morphInputDisabled" | "morphLbl" | "morphPctText" | "morphRow" | "morphSlider" | "morphVal" | "morphValueStr" | "noneBtn" | "onCloseClicked" | "onExitPreviewClicked" | "onMorphInput" | "onPickAllClicked" | "onPickApplyClicked" | "onPickNoneClicked" | "onRollClicked" | "onSaveCurrentClicked" | "onSweepClicked" | "pcStyle" | "pickAllClickedDisabled" | "pickApplyBtn" | "pickApplyClickedDisabled" | "pickApplyDisabled" | "pickApplyDisabledFlag" | "pickApplyLabel" | "pickBox" | "pickHead" | "pickLinks" | "pickList" | "pickNoneClickedDisabled" | "pickParamsSlot" | "pickTitle" | "pickTitleEl" | "rangeLbl" | "rollBtn" | "rollClickedDisabled" | "rollModesSlot" | "root" | "saveCurrentClickedDisabled" | "saveStateBtn" | "saveStateLbl" | "segBar" | "showEmptyHint" | "showPickBox" | "style" | "supportsRoll" | "supportsSave" | "sweepBtn" | "sweepClickedDisabled" | "title" | "titleEl" | "transitionWrap"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesignPopoverView = React.forwardRef<HTMLElement, BaseDesignPopoverViewProps>(function _DesignPopoverView(props, ref) {
  const _allBtnTag = (props.allBtn?.as ?? "button") as React.ElementType;
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _btnRowTag = (props.btnRow?.as ?? "div") as React.ElementType;
  const _candListTag = (props.candList?.as ?? "div") as React.ElementType;
  const _candsWrapTag = (props.candsWrap?.as ?? "div") as React.ElementType;
  const _closeBtnTag = (props.closeBtn?.as ?? "button") as React.ElementType;
  const _exitPreviewBtnTag = (props.exitPreviewBtn?.as ?? "button") as React.ElementType;
  const _exploreWrapTag = (props.exploreWrap?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _hintElTag = (props.hintEl?.as ?? "p") as React.ElementType;
  const _modeRowTag = (props.modeRow?.as ?? "div") as React.ElementType;
  const _morphHeadTag = (props.morphHead?.as ?? "div") as React.ElementType;
  const _morphLblTag = (props.morphLbl?.as ?? "span") as React.ElementType;
  const _morphRowTag = (props.morphRow?.as ?? "div") as React.ElementType;
  const _morphSliderTag = (props.morphSlider?.as ?? "input") as React.ElementType;
  const _morphValTag = (props.morphVal?.as ?? "span") as React.ElementType;
  const _noneBtnTag = (props.noneBtn?.as ?? "button") as React.ElementType;
  const _pickApplyBtnTag = (props.pickApplyBtn?.as ?? "button") as React.ElementType;
  const _pickBoxTag = (props.pickBox?.as ?? "div") as React.ElementType;
  const _pickHeadTag = (props.pickHead?.as ?? "div") as React.ElementType;
  const _pickLinksTag = (props.pickLinks?.as ?? "div") as React.ElementType;
  const _pickListTag = (props.pickList?.as ?? "div") as React.ElementType;
  const _pickTitleElTag = (props.pickTitleEl?.as ?? "span") as React.ElementType;
  const _rangeLblTag = (props.rangeLbl?.as ?? "span") as React.ElementType;
  const _rollBtnTag = (props.rollBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "aside") as React.ElementType;
  const _saveStateBtnTag = (props.saveStateBtn?.as ?? "button") as React.ElementType;
  const _saveStateLblTag = (props.saveStateLbl?.as ?? "span") as React.ElementType;
  const _segBarTag = (props.segBar?.as ?? "div") as React.ElementType;
  const _sweepBtnTag = (props.sweepBtn?.as ?? "button") as React.ElementType;
  const _titleElTag = (props.titleEl?.as ?? "span") as React.ElementType;
  const _transitionWrapTag = (props.transitionWrap?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesignPopoverView_aside_eaf2a4fe_0", props.isTransition ? "v-isTransition" : "", props.isExplore ? "v-isExplore" : "", props.supportsRoll ? "v-supportsRoll" : "", props.hasCandidates ? "v-hasCandidates" : "", props.showEmptyHint ? "v-showEmptyHint" : "", props.showPickBox ? "v-showPickBox" : "", props.pickApplyDisabled ? "v-pickApplyDisabled" : "", props.hasMorphPair ? "v-hasMorphPair" : "", props.hasPreviewing ? "v-hasPreviewing" : "", props.supportsSave ? "v-supportsSave" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-label={props.ariaLabel ?? "Explore variations"} data-popover-kind={props.kindAttr ?? "explore"} data-testid="design-popover" role="dialog" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "allBtn", "ariaLabel", "body", "btnRow", "candList", "candidatesSlot", "candsWrap", "children", "className", "closeBtn", "closeClickedDisabled", "exitPreviewBtn", "exitPreviewClickedDisabled", "exploreWrap", "hasCandidates", "hasMorphPair", "hasPreviewing", "head", "hintEl", "inspectorSlot", "isExplore", "isTransition", "kindAttr", "modeRow", "morphHead", "morphInputDisabled", "morphLbl", "morphPctText", "morphRow", "morphSlider", "morphVal", "morphValueStr", "noneBtn", "onCloseClicked", "onExitPreviewClicked", "onMorphInput", "onPickAllClicked", "onPickApplyClicked", "onPickNoneClicked", "onRollClicked", "onSaveCurrentClicked", "onSweepClicked", "pcStyle", "pickAllClickedDisabled", "pickApplyBtn", "pickApplyClickedDisabled", "pickApplyDisabled", "pickApplyDisabledFlag", "pickApplyLabel", "pickBox", "pickHead", "pickLinks", "pickList", "pickNoneClickedDisabled", "pickParamsSlot", "pickTitle", "pickTitleEl", "rangeLbl", "rollBtn", "rollClickedDisabled", "rollModesSlot", "root", "saveCurrentClickedDisabled", "saveStateBtn", "saveStateLbl", "segBar", "showEmptyHint", "showPickBox", "style", "supportsRoll", "supportsSave", "sweepBtn", "sweepClickedDisabled", "title", "titleEl", "transitionWrap"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_div_3836ab8b_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_titleElTag {..._omit(props.titleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_span_56259dd2_0", props.titleEl?.className].filter(Boolean).join(" ")}>
              {props.titleEl?.children !== undefined ? props.titleEl.children : (<>
                {props.title ?? "Explore"}
              </>)}
            </_titleElTag>
            <_closeBtnTag aria-label="Close popover" data-testid="close-design-popover" title="Close (Esc)" type="button" onClick={() => { if (!props.closeClickedDisabled) props.onCloseClicked?.(); }} disabled={Boolean(props.closeClickedDisabled)} {..._omit(props.closeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_button_67d333a3_0", props.closeBtn?.className].filter(Boolean).join(" ")}>
              {props.closeBtn?.children !== undefined ? props.closeBtn.children : (<>
                <icons.IconClose $$scopeClassName="_pc_inst_cfae4493_0" size="xs" />
              </>)}
            </_closeBtnTag>
          </>)}
        </_headTag>
        <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_div_8d5fe24d_0", props.body?.className].filter(Boolean).join(" ")}>
          {props.body?.children !== undefined ? props.body.children : (<>
            <_transitionWrapTag data-testid="popover-transition-content" {..._omit(props.transitionWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_div_7ff1d47a_0", props.transitionWrap?.className].filter(Boolean).join(" ")}>
              {props.transitionWrap?.children !== undefined ? props.transitionWrap.children : (<>
                {props.inspectorSlot}
              </>)}
            </_transitionWrapTag>
            <_exploreWrapTag data-testid="popover-explore-content" {..._omit(props.exploreWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_div_17d8a00c_0", props.exploreWrap?.className].filter(Boolean).join(" ")}>
              {props.exploreWrap?.children !== undefined ? props.exploreWrap.children : (<>
                <_modeRowTag {..._omit(props.modeRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_div_f28baafa_0", props.modeRow?.className].filter(Boolean).join(" ")}>
                  {props.modeRow?.children !== undefined ? props.modeRow.children : (<>
                    <_rangeLblTag {..._omit(props.rangeLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_span_2e373bc8_0", props.rangeLbl?.className].filter(Boolean).join(" ")}>
                      {props.rangeLbl?.children !== undefined ? props.rangeLbl.children : (<>
                        Range
                      </>)}
                    </_rangeLblTag>
                    <_segBarTag aria-label="Roll tightness" role="radiogroup" {..._omit(props.segBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_div_061db62e_0", props.segBar?.className].filter(Boolean).join(" ")}>
                      {props.segBar?.children !== undefined ? props.segBar.children : (<>
                        {props.rollModesSlot}
                      </>)}
                    </_segBarTag>
                  </>)}
                </_modeRowTag>
                <_btnRowTag {..._omit(props.btnRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_div_e670a889_0", props.btnRow?.className].filter(Boolean).join(" ")}>
                  {props.btnRow?.children !== undefined ? props.btnRow.children : (<>
                    <_rollBtnTag data-testid="design-roll" title="Roll unlocked dials (respects locked controls)" type="button" onClick={() => { if (!props.rollClickedDisabled) props.onRollClicked?.(); }} disabled={Boolean(props.rollClickedDisabled)} {..._omit(props.rollBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_button_43b9c035_0", props.rollBtn?.className].filter(Boolean).join(" ")}>
                      {props.rollBtn?.children !== undefined ? props.rollBtn.children : (<>
                        Roll
                      </>)}
                    </_rollBtnTag>
                    <_sweepBtnTag data-testid="design-sweep" title="Generate 4 bounded look candidates" type="button" onClick={() => { if (!props.sweepClickedDisabled) props.onSweepClicked?.(); }} disabled={Boolean(props.sweepClickedDisabled)} {..._omit(props.sweepBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_button_2a6dad54_0", props.sweepBtn?.className].filter(Boolean).join(" ")}>
                      {props.sweepBtn?.children !== undefined ? props.sweepBtn.children : (<>
                        Sweep 4
                      </>)}
                    </_sweepBtnTag>
                  </>)}
                </_btnRowTag>
                <_candsWrapTag data-testid="design-candidates" {..._omit(props.candsWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_div_c1255988_0", props.candsWrap?.className].filter(Boolean).join(" ")}>
                  {props.candsWrap?.children !== undefined ? props.candsWrap.children : (<>
                    <_candListTag {..._omit(props.candList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_div_a6170368_0", props.candList?.className].filter(Boolean).join(" ")}>
                      {props.candList?.children !== undefined ? props.candList.children : (<>
                        {props.candidatesSlot}
                      </>)}
                    </_candListTag>
                    <_pickBoxTag data-testid="candidate-pick-popover" {..._omit(props.pickBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_div_7bfa2190_0", props.pickBox?.className].filter(Boolean).join(" ")}>
                      {props.pickBox?.children !== undefined ? props.pickBox.children : (<>
                        <_pickHeadTag {..._omit(props.pickHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_div_2f0ed7d7_0", props.pickHead?.className].filter(Boolean).join(" ")}>
                          {props.pickHead?.children !== undefined ? props.pickHead.children : (<>
                            <_pickTitleElTag {..._omit(props.pickTitleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_span_af31298e_0", props.pickTitleEl?.className].filter(Boolean).join(" ")}>
                              {props.pickTitleEl?.children !== undefined ? props.pickTitleEl.children : (<>
                                {props.pickTitle ?? ""}
                              </>)}
                            </_pickTitleElTag>
                            <_pickLinksTag {..._omit(props.pickLinks as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_div_94b62b0d_0", props.pickLinks?.className].filter(Boolean).join(" ")}>
                              {props.pickLinks?.children !== undefined ? props.pickLinks.children : (<>
                                <_allBtnTag type="button" onClick={() => { if (!props.pickAllClickedDisabled) props.onPickAllClicked?.(); }} disabled={Boolean(props.pickAllClickedDisabled)} {..._omit(props.allBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_button_2e654b44_0", props.allBtn?.className].filter(Boolean).join(" ")}>
                                  {props.allBtn?.children !== undefined ? props.allBtn.children : (<>
                                    All
                                  </>)}
                                </_allBtnTag>
                                <_noneBtnTag type="button" onClick={() => { if (!props.pickNoneClickedDisabled) props.onPickNoneClicked?.(); }} disabled={Boolean(props.pickNoneClickedDisabled)} {..._omit(props.noneBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_button_2dfb7db9_0", props.noneBtn?.className].filter(Boolean).join(" ")}>
                                  {props.noneBtn?.children !== undefined ? props.noneBtn.children : (<>
                                    None
                                  </>)}
                                </_noneBtnTag>
                              </>)}
                            </_pickLinksTag>
                          </>)}
                        </_pickHeadTag>
                        <_pickListTag {..._omit(props.pickList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_div_7559f6c5_0", props.pickList?.className].filter(Boolean).join(" ")}>
                          {props.pickList?.children !== undefined ? props.pickList.children : (<>
                            {props.pickParamsSlot}
                          </>)}
                        </_pickListTag>
                        <_pickApplyBtnTag data-testid="candidate-pick-apply" disabled={Boolean(props.pickApplyDisabledFlag ?? false) || Boolean(props.pickApplyClickedDisabled)} type="button" onClick={() => { if (!props.pickApplyClickedDisabled) props.onPickApplyClicked?.(); }} {..._omit(props.pickApplyBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_button_8f005bb4_0", props.pickApplyBtn?.className].filter(Boolean).join(" ")}>
                          {props.pickApplyBtn?.children !== undefined ? props.pickApplyBtn.children : (<>
                            {props.pickApplyLabel ?? "Apply (0)"}
                          </>)}
                        </_pickApplyBtnTag>
                      </>)}
                    </_pickBoxTag>
                    <_morphRowTag {..._omit(props.morphRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_div_5ccfaebc_0", props.morphRow?.className].filter(Boolean).join(" ")}>
                      {props.morphRow?.children !== undefined ? props.morphRow.children : (<>
                        <_morphHeadTag {..._omit(props.morphHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_div_93146cac_0", props.morphHead?.className].filter(Boolean).join(" ")}>
                          {props.morphHead?.children !== undefined ? props.morphHead.children : (<>
                            <_morphLblTag {..._omit(props.morphLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_span_bc64ae0d_0", props.morphLbl?.className].filter(Boolean).join(" ")}>
                              {props.morphLbl?.children !== undefined ? props.morphLbl.children : (<>
                                Morph A ↔ B
                              </>)}
                            </_morphLblTag>
                            <_morphValTag {..._omit(props.morphVal as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_span_28fe8ff4_0", props.morphVal?.className].filter(Boolean).join(" ")}>
                              {props.morphVal?.children !== undefined ? props.morphVal.children : (<>
                                {props.morphPctText ?? "0%"}
                              </>)}
                            </_morphValTag>
                          </>)}
                        </_morphHeadTag>
                        <_morphSliderTag aria-label="Morph between candidate A and B" data-testid="candidate-morph-slider" max="1" min="0" step="0.005" type="range" value={props.morphValueStr ?? "0"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.morphInputDisabled) props.onMorphInput?.(e.currentTarget.value); }} disabled={Boolean(props.morphInputDisabled)} {..._omit(props.morphSlider as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesignPopoverView_input_266c8560_0", props.morphSlider?.className].filter(Boolean).join(" ")} />
                      </>)}
                    </_morphRowTag>
                    <_exitPreviewBtnTag data-testid="candidate-exit-preview" type="button" onClick={() => { if (!props.exitPreviewClickedDisabled) props.onExitPreviewClicked?.(); }} disabled={Boolean(props.exitPreviewClickedDisabled)} {..._omit(props.exitPreviewBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_button_acf419fb_0", props.exitPreviewBtn?.className].filter(Boolean).join(" ")}>
                      {props.exitPreviewBtn?.children !== undefined ? props.exitPreviewBtn.children : (<>
                        Exit Preview
                      </>)}
                    </_exitPreviewBtnTag>
                  </>)}
                </_candsWrapTag>
                <_hintElTag {..._omit(props.hintEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_p_5f79fbf4_0", props.hintEl?.className].filter(Boolean).join(" ")}>
                  {props.hintEl?.children !== undefined ? props.hintEl.children : (<>
                    Roll unlocked dials live, or Sweep 4 to compare, pick individual dials, and morph between takes.
                  </>)}
                </_hintElTag>
                <_saveStateBtnTag data-testid="popover-save-state" type="button" onClick={() => { if (!props.saveCurrentClickedDisabled) props.onSaveCurrentClicked?.(); }} disabled={Boolean(props.saveCurrentClickedDisabled)} {..._omit(props.saveStateBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_button_9c3d767c_0", props.saveStateBtn?.className].filter(Boolean).join(" ")}>
                  {props.saveStateBtn?.children !== undefined ? props.saveStateBtn.children : (<>
                    <icons.IconPlus $$scopeClassName="_pc_inst_408ef838_0" size="xs" />
                    <_saveStateLblTag {..._omit(props.saveStateLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesignPopoverView_span_eb9c020e_0", props.saveStateLbl?.className].filter(Boolean).join(" ")}>
                      {props.saveStateLbl?.children !== undefined ? props.saveStateLbl.children : (<>
                        Save Current as State
                      </>)}
                    </_saveStateLblTag>
                  </>)}
                </_saveStateBtnTag>
              </>)}
            </_exploreWrapTag>
          </>)}
        </_bodyTag>
      </>)}
    </_rootTag>
  );
});

export type DesignPopoverViewProps = BaseDesignPopoverViewProps;
export const DesignPopoverView = React.memo(_DesignPopoverView);

export type BaseSsEntityOptionBtnProps = {
  label?: string;
  testId?: string;
  active?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "clickedDisabled" | "label" | "onClicked" | "pcStyle" | "root" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SsEntityOptionBtn = React.forwardRef<HTMLButtonElement, BaseSsEntityOptionBtnProps>(function _SsEntityOptionBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_SsEntityOptionBtn_button_d8750186_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} role="radio" type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "clickedDisabled", "label", "onClicked", "pcStyle", "root", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type SsEntityOptionBtnProps = BaseSsEntityOptionBtnProps;
export const SsEntityOptionBtn = React.memo(_SsEntityOptionBtn);

export type BaseSsEntityMenuItemProps = {
  label?: string;
  testId?: string;
  active?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  chk?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "chk" | "className" | "clickedDisabled" | "label" | "lbl" | "onClicked" | "pcStyle" | "root" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SsEntityMenuItem = React.forwardRef<HTMLButtonElement, BaseSsEntityMenuItemProps>(function _SsEntityMenuItem(props, ref) {
  const _chkTag = (props.chk?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_SsEntityMenuItem_button_7b25965d_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} role="option" type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "chk", "className", "clickedDisabled", "label", "lbl", "onClicked", "pcStyle", "root", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsEntityMenuItem_span_f2916725_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.label ?? ""}
          </>)}
        </_lblTag>
        <_chkTag {..._omit(props.chk as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsEntityMenuItem_span_ae3341ff_0", props.chk?.className].filter(Boolean).join(" ")}>
          {props.chk?.children !== undefined ? props.chk.children : (<>
            <icons.IconCheck $$scopeClassName="_pc_inst_faff7cc4_0" size="xs" />
          </>)}
        </_chkTag>
      </>)}
    </_rootTag>
  );
});

export type SsEntityMenuItemProps = BaseSsEntityMenuItemProps;
export const SsEntityMenuItem = React.memo(_SsEntityMenuItem);

export type BaseSsActiveLabelPillProps = {
  label?: string;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "label" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SsActiveLabelPill = React.forwardRef<HTMLElement, BaseSsActiveLabelPillProps>(function _SsActiveLabelPill(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_SsActiveLabelPill_span_3724cbb1_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "label", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type SsActiveLabelPillProps = BaseSsActiveLabelPillProps;
export const SsActiveLabelPill = React.memo(_SsActiveLabelPill);

export type BaseSsGroupOptionBtnProps = {
  label?: string;
  testId?: string;
  active?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "clickedDisabled" | "label" | "onClicked" | "pcStyle" | "root" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SsGroupOptionBtn = React.forwardRef<HTMLButtonElement, BaseSsGroupOptionBtnProps>(function _SsGroupOptionBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_SsGroupOptionBtn_button_9875daae_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} role="radio" type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "clickedDisabled", "label", "onClicked", "pcStyle", "root", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type SsGroupOptionBtnProps = BaseSsGroupOptionBtnProps;
export const SsGroupOptionBtn = React.memo(_SsGroupOptionBtn);

export type BaseSsGroupRowProps = {
  groupName?: string;
  testId?: string;
  optionsSlot?: React.ReactNode;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  opts?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "groupName" | "lbl" | "optionsSlot" | "opts" | "pcStyle" | "root" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SsGroupRow = React.forwardRef<HTMLElement, BaseSsGroupRowProps>(function _SsGroupRow(props, ref) {
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _optsTag = (props.opts?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_SsGroupRow_div_18bd4dd2_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "groupName", "lbl", "optionsSlot", "opts", "pcStyle", "root", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsGroupRow_span_66fbc570_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.groupName ?? ""}
          </>)}
        </_lblTag>
        <_optsTag aria-label={props.groupName ?? ""} role="radiogroup" {..._omit(props.opts as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsGroupRow_div_ebf757ef_0", props.opts?.className].filter(Boolean).join(" ")}>
          {props.opts?.children !== undefined ? props.opts.children : (<>
            {props.optionsSlot}
          </>)}
        </_optsTag>
      </>)}
    </_rootTag>
  );
});

export type SsGroupRowProps = BaseSsGroupRowProps;
export const SsGroupRow = React.memo(_SsGroupRow);

export type BaseSsVariantRowProps = {
  label?: string;
  titleText?: string;
  rowTestId?: string;
  flagTestId?: string;
  renameTestId?: string;
  triggerTestId?: string;
  triggerDetailTestId?: string;
  stackTestId?: string;
  spawnTestId?: string;
  removeTestId?: string;
  renameDraft?: string;
  triggerTitle?: string;
  triggerSummary?: string;
  stackTitle?: string;
  active?: boolean;
  modified?: boolean;
  isRenaming?: boolean;
  hasTriggers?: boolean;
  showingTrigger?: boolean;
  showStackBtn?: boolean;
  showSoloCheck?: boolean;
  canSpawn?: boolean;
  canRemove?: boolean;
  onRowClicked?: (stack: boolean) => void;
  rowClickedDisabled?: boolean;
  onRowDblClicked?: () => void;
  rowDblClickedDisabled?: boolean;
  onRenameChanged?: (value: string) => void;
  renameChangedDisabled?: boolean;
  onRenameCommitted?: () => void;
  renameCommittedDisabled?: boolean;
  onRenameCancelled?: () => void;
  renameCancelledDisabled?: boolean;
  onTriggerClicked?: () => void;
  triggerClickedDisabled?: boolean;
  onStackClicked?: () => void;
  stackClickedDisabled?: boolean;
  onSpawnClicked?: () => void;
  spawnClickedDisabled?: boolean;
  onRemoveClicked?: () => void;
  removeClickedDisabled?: boolean;
  actions?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chkBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chkBoxIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  flagBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  remBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  renameIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  soloChk?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  spawnBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  stackBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  stackCheck?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stackPlus?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  trigBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  trigDetail?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  trigKicker?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  trigText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  wrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "active" | "canRemove" | "canSpawn" | "children" | "chkBox" | "chkBoxIcon" | "className" | "flagBtn" | "flagTestId" | "hasTriggers" | "isRenaming" | "label" | "lbl" | "modDot" | "modified" | "onRemoveClicked" | "onRenameCancelled" | "onRenameChanged" | "onRenameCommitted" | "onRowClicked" | "onRowDblClicked" | "onSpawnClicked" | "onStackClicked" | "onTriggerClicked" | "pcStyle" | "remBtn" | "removeClickedDisabled" | "removeTestId" | "renameCancelledDisabled" | "renameChangedDisabled" | "renameCommittedDisabled" | "renameDraft" | "renameIn" | "renameTestId" | "row" | "rowClickedDisabled" | "rowDblClickedDisabled" | "rowTestId" | "showSoloCheck" | "showStackBtn" | "showingTrigger" | "soloChk" | "spawnBtn" | "spawnClickedDisabled" | "spawnTestId" | "stackBtn" | "stackCheck" | "stackClickedDisabled" | "stackPlus" | "stackTestId" | "stackTitle" | "style" | "titleText" | "trigBtn" | "trigDetail" | "trigKicker" | "trigText" | "triggerClickedDisabled" | "triggerDetailTestId" | "triggerSummary" | "triggerTestId" | "triggerTitle" | "wrap"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SsVariantRow = React.forwardRef<HTMLElement, BaseSsVariantRowProps>(function _SsVariantRow(props, ref) {
  const _actionsTag = (props.actions?.as ?? "div") as React.ElementType;
  const _chkBoxTag = (props.chkBox?.as ?? "span") as React.ElementType;
  const _chkBoxIconTag = (props.chkBoxIcon?.as ?? "span") as React.ElementType;
  const _flagBtnTag = (props.flagBtn?.as ?? "button") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _modDotTag = (props.modDot?.as ?? "span") as React.ElementType;
  const _remBtnTag = (props.remBtn?.as ?? "button") as React.ElementType;
  const _renameInTag = (props.renameIn?.as ?? "input") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const _soloChkTag = (props.soloChk?.as ?? "span") as React.ElementType;
  const _spawnBtnTag = (props.spawnBtn?.as ?? "button") as React.ElementType;
  const _stackBtnTag = (props.stackBtn?.as ?? "button") as React.ElementType;
  const _stackCheckTag = (props.stackCheck?.as ?? "span") as React.ElementType;
  const _stackPlusTag = (props.stackPlus?.as ?? "span") as React.ElementType;
  const _trigBtnTag = (props.trigBtn?.as ?? "button") as React.ElementType;
  const _trigDetailTag = (props.trigDetail?.as ?? "div") as React.ElementType;
  const _trigKickerTag = (props.trigKicker?.as ?? "span") as React.ElementType;
  const _trigTextTag = (props.trigText?.as ?? "span") as React.ElementType;
  const _wrapTag = (props.wrap?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_SsVariantRow_div_cc262ee8_0", props.active ? "v-active" : "", props.modified ? "v-modified" : "", props.isRenaming ? "v-isRenaming" : "", props.hasTriggers ? "v-hasTriggers" : "", props.showingTrigger ? "v-showingTrigger" : "", props.showStackBtn ? "v-showStackBtn" : "", props.showSoloCheck ? "v-showSoloCheck" : "", props.canSpawn ? "v-canSpawn" : "", props.canRemove ? "v-canRemove" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.wrap?.className, props.className].filter(Boolean).join(" ");
  return (
    <_wrapTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "active", "canRemove", "canSpawn", "children", "chkBox", "chkBoxIcon", "className", "flagBtn", "flagTestId", "hasTriggers", "isRenaming", "label", "lbl", "modDot", "modified", "onRemoveClicked", "onRenameCancelled", "onRenameChanged", "onRenameCommitted", "onRowClicked", "onRowDblClicked", "onSpawnClicked", "onStackClicked", "onTriggerClicked", "pcStyle", "remBtn", "removeClickedDisabled", "removeTestId", "renameCancelledDisabled", "renameChangedDisabled", "renameCommittedDisabled", "renameDraft", "renameIn", "renameTestId", "row", "rowClickedDisabled", "rowDblClickedDisabled", "rowTestId", "showSoloCheck", "showStackBtn", "showingTrigger", "soloChk", "spawnBtn", "spawnClickedDisabled", "spawnTestId", "stackBtn", "stackCheck", "stackClickedDisabled", "stackPlus", "stackTestId", "stackTitle", "style", "titleText", "trigBtn", "trigDetail", "trigKicker", "trigText", "triggerClickedDisabled", "triggerDetailTestId", "triggerSummary", "triggerTestId", "triggerTitle", "wrap"])} {..._omit(props.wrap as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.wrap?.style, ...props.style }}>
      {props.wrap?.children !== undefined ? props.wrap.children : (<>
        <_rowTag data-testid={props.rowTestId ?? ""} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsVariantRow_div_b059e2b4_0", props.row?.className].filter(Boolean).join(" ")}>
          {props.row?.children !== undefined ? props.row.children : (<>
            <_renameInTag data-testid={props.renameTestId ?? ""} type="text" value={props.renameDraft ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.renameChangedDisabled) props.onRenameChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.renameCancelledDisabled) props.onRenameCancelled?.(); } }} disabled={Boolean(props.renameChangedDisabled && props.renameCommittedDisabled && props.renameCancelledDisabled)} {..._omit(props.renameIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_SsVariantRow_input_638d6edf_0", props.renameIn?.className].filter(Boolean).join(" ")} />
            <_flagBtnTag data-testid={props.flagTestId ?? ""} role="option" title={props.titleText ?? ""} type="button" onClick={(e: React.MouseEvent) => { if (!props.rowClickedDisabled) props.onRowClicked?.(Boolean(e.shiftKey || e.metaKey || e.ctrlKey)); }} onDoubleClick={() => { if (!props.rowDblClickedDisabled) props.onRowDblClicked?.(); }} disabled={Boolean(props.rowClickedDisabled && props.rowDblClickedDisabled)} {..._omit(props.flagBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsVariantRow_button_c2c2b66e_0", props.flagBtn?.className].filter(Boolean).join(" ")}>
              {props.flagBtn?.children !== undefined ? props.flagBtn.children : (<>
                <_chkBoxTag {..._omit(props.chkBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsVariantRow_span_ba8ed21e_0", props.chkBox?.className].filter(Boolean).join(" ")}>
                  {props.chkBox?.children !== undefined ? props.chkBox.children : (<>
                    <_chkBoxIconTag {..._omit(props.chkBoxIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsVariantRow_span_2277d7f7_0", props.chkBoxIcon?.className].filter(Boolean).join(" ")}>
                      {props.chkBoxIcon?.children !== undefined ? props.chkBoxIcon.children : (<>
                        <icons.IconCheck $$scopeClassName="_pc_inst_bca5ed17_0" size="xs" />
                      </>)}
                    </_chkBoxIconTag>
                  </>)}
                </_chkBoxTag>
                <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsVariantRow_span_731df4fb_0", props.lbl?.className].filter(Boolean).join(" ")}>
                  {props.lbl?.children !== undefined ? props.lbl.children : (<>
                    {props.label ?? ""}
                  </>)}
                </_lblTag>
                <_modDotTag title="Has custom overrides" {..._omit(props.modDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_SsVariantRow_span_92a0cdf4_0", props.modDot?.className].filter(Boolean).join(" ")} />
              </>)}
            </_flagBtnTag>
            <_actionsTag {..._omit(props.actions as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsVariantRow_div_257df252_0", props.actions?.className].filter(Boolean).join(" ")}>
              {props.actions?.children !== undefined ? props.actions.children : (<>
                <_trigBtnTag data-testid={props.triggerTestId ?? ""} title={props.triggerTitle ?? ""} type="button" onClick={() => { if (!props.triggerClickedDisabled) props.onTriggerClicked?.(); }} disabled={Boolean(props.triggerClickedDisabled)} {..._omit(props.trigBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsVariantRow_button_3bb4d053_0", props.trigBtn?.className].filter(Boolean).join(" ")}>
                  {props.trigBtn?.children !== undefined ? props.trigBtn.children : (<>
                    <icons.IconZap $$scopeClassName="_pc_inst_c964c8bd_0" size="xs" />
                  </>)}
                </_trigBtnTag>
                <_stackBtnTag data-testid={props.stackTestId ?? ""} title={props.stackTitle ?? ""} type="button" onClick={() => { if (!props.stackClickedDisabled) props.onStackClicked?.(); }} disabled={Boolean(props.stackClickedDisabled)} {..._omit(props.stackBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsVariantRow_button_45aa8d47_0", props.stackBtn?.className].filter(Boolean).join(" ")}>
                  {props.stackBtn?.children !== undefined ? props.stackBtn.children : (<>
                    <_stackPlusTag {..._omit(props.stackPlus as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsVariantRow_span_4ab0a81b_0", props.stackPlus?.className].filter(Boolean).join(" ")}>
                      {props.stackPlus?.children !== undefined ? props.stackPlus.children : (<>
                        <icons.IconPlus $$scopeClassName="_pc_inst_ab45191c_0" size="xs" />
                      </>)}
                    </_stackPlusTag>
                    <_stackCheckTag {..._omit(props.stackCheck as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsVariantRow_span_0c788389_0", props.stackCheck?.className].filter(Boolean).join(" ")}>
                      {props.stackCheck?.children !== undefined ? props.stackCheck.children : (<>
                        <icons.IconCheck $$scopeClassName="_pc_inst_f015b71d_0" size="xs" />
                      </>)}
                    </_stackCheckTag>
                  </>)}
                </_stackBtnTag>
                <_soloChkTag {..._omit(props.soloChk as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsVariantRow_span_45d3879c_0", props.soloChk?.className].filter(Boolean).join(" ")}>
                  {props.soloChk?.children !== undefined ? props.soloChk.children : (<>
                    <icons.IconCheck $$scopeClassName="_pc_inst_a18d07b6_0" size="xs" />
                  </>)}
                </_soloChkTag>
                <_spawnBtnTag data-testid={props.spawnTestId ?? ""} title="Open as canvas" type="button" onClick={() => { if (!props.spawnClickedDisabled) props.onSpawnClicked?.(); }} disabled={Boolean(props.spawnClickedDisabled)} {..._omit(props.spawnBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsVariantRow_button_0486f3b2_0", props.spawnBtn?.className].filter(Boolean).join(" ")}>
                  {props.spawnBtn?.children !== undefined ? props.spawnBtn.children : (<>
                    <icons.IconCopy $$scopeClassName="_pc_inst_2ea69dfd_0" size="xs" />
                  </>)}
                </_spawnBtnTag>
                <_remBtnTag data-testid={props.removeTestId ?? ""} title="Remove variant" type="button" onClick={() => { if (!props.removeClickedDisabled) props.onRemoveClicked?.(); }} disabled={Boolean(props.removeClickedDisabled)} {..._omit(props.remBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsVariantRow_button_02f91a1f_0", props.remBtn?.className].filter(Boolean).join(" ")}>
                  {props.remBtn?.children !== undefined ? props.remBtn.children : (<>
                    <icons.IconClose $$scopeClassName="_pc_inst_4bfdf791_0" size="xs" />
                  </>)}
                </_remBtnTag>
              </>)}
            </_actionsTag>
          </>)}
        </_rowTag>
        <_trigDetailTag data-testid={props.triggerDetailTestId ?? ""} {..._omit(props.trigDetail as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsVariantRow_div_d71ddc5b_0", props.trigDetail?.className].filter(Boolean).join(" ")}>
          {props.trigDetail?.children !== undefined ? props.trigDetail.children : (<>
            <_trigKickerTag {..._omit(props.trigKicker as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsVariantRow_span_bfde4366_0", props.trigKicker?.className].filter(Boolean).join(" ")}>
              {props.trigKicker?.children !== undefined ? props.trigKicker.children : (<>
                TRIGGER RULE
              </>)}
            </_trigKickerTag>
            <_trigTextTag {..._omit(props.trigText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsVariantRow_span_f89d5f60_0", props.trigText?.className].filter(Boolean).join(" ")}>
              {props.trigText?.children !== undefined ? props.trigText.children : (<>
                {props.triggerSummary ?? "Manual toggle (no automatic trigger)"}
              </>)}
            </_trigTextTag>
          </>)}
        </_trigDetailTag>
      </>)}
    </_wrapTag>
  );
});

export type SsVariantRowProps = BaseSsVariantRowProps;
export const SsVariantRow = React.memo(_SsVariantRow);

export type BaseSsComboPillProps = {
  label?: string;
  countText?: string;
  pillTestId?: string;
  removeTestId?: string;
  active?: boolean;
  canRemove?: boolean;
  onSelectClicked?: () => void;
  selectClickedDisabled?: boolean;
  onRemoveClicked?: () => void;
  removeClickedDisabled?: boolean;
  cnt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  remBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  selectBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "canRemove" | "children" | "className" | "cnt" | "countText" | "label" | "lbl" | "onRemoveClicked" | "onSelectClicked" | "pcStyle" | "pillTestId" | "remBtn" | "removeClickedDisabled" | "removeTestId" | "root" | "selectBtn" | "selectClickedDisabled" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SsComboPill = React.forwardRef<HTMLElement, BaseSsComboPillProps>(function _SsComboPill(props, ref) {
  const _cntTag = (props.cnt?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _remBtnTag = (props.remBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _selectBtnTag = (props.selectBtn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_SsComboPill_div_5d36f89a_0", props.active ? "v-active" : "", props.canRemove ? "v-canRemove" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.pillTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "canRemove", "children", "className", "cnt", "countText", "label", "lbl", "onRemoveClicked", "onSelectClicked", "pcStyle", "pillTestId", "remBtn", "removeClickedDisabled", "removeTestId", "root", "selectBtn", "selectClickedDisabled", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_selectBtnTag type="button" onClick={() => { if (!props.selectClickedDisabled) props.onSelectClicked?.(); }} disabled={Boolean(props.selectClickedDisabled)} {..._omit(props.selectBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsComboPill_button_87bfda03_0", props.selectBtn?.className].filter(Boolean).join(" ")}>
          {props.selectBtn?.children !== undefined ? props.selectBtn.children : (<>
            <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsComboPill_span_1e9e09fc_0", props.lbl?.className].filter(Boolean).join(" ")}>
              {props.lbl?.children !== undefined ? props.lbl.children : (<>
                {props.label ?? ""}
              </>)}
            </_lblTag>
            <_cntTag {..._omit(props.cnt as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsComboPill_span_8505f389_0", props.cnt?.className].filter(Boolean).join(" ")}>
              {props.cnt?.children !== undefined ? props.cnt.children : (<>
                {props.countText ?? "0"}
              </>)}
            </_cntTag>
          </>)}
        </_selectBtnTag>
        <_remBtnTag aria-label="Remove saved combination" data-testid={props.removeTestId ?? ""} type="button" onClick={() => { if (!props.removeClickedDisabled) props.onRemoveClicked?.(); }} disabled={Boolean(props.removeClickedDisabled)} {..._omit(props.remBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_SsComboPill_button_29ecde49_0", props.remBtn?.className].filter(Boolean).join(" ")}>
          {props.remBtn?.children !== undefined ? props.remBtn.children : (<>
            <icons.IconClose $$scopeClassName="_pc_inst_eeedbb6e_0" size="xs" />
          </>)}
        </_remBtnTag>
      </>)}
    </_rootTag>
  );
});

export type SsComboPillProps = BaseSsComboPillProps;
export const SsComboPill = React.memo(_SsComboPill);

export type BaseSsEnvOptionProps = {
  value?: string;
  label?: string;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "label" | "pcStyle" | "root" | "style" | "value"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SsEnvOption = React.forwardRef<HTMLElement, BaseSsEnvOptionProps>(function _SsEnvOption(props, ref) {
  const _rootTag = (props.root?.as ?? "option") as React.ElementType;
  const rootClasses = ["_pc_SsEnvOption_option_ee1a5999_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} value={props.value ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "label", "pcStyle", "root", "style", "value"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type SsEnvOptionProps = BaseSsEnvOptionProps;
export const SsEnvOption = React.memo(_SsEnvOption);

export type BaseStatesSectionViewProps = {
  entityOnlySecTestId?: string;
  entityFormsSecTestId?: string;
  variantBarSecTestId?: string;
  entityOnlyGoBtnTestId?: string;
  entityFormsGoBtnTestId?: string;
  instCardGoBtnTestId?: string;
  entityPillsTestId?: string;
  entityMenuTestId?: string;
  entityTitle?: string;
  entityScopeLabel?: string;
  entityCurrentLabel?: string;
  instanceCompName?: string;
  instanceCompBtnLabel?: string;
  instanceCompMeta?: string;
  scopeTitleAttr?: string;
  triggerTitleAttr?: string;
  comboOverrideSuffix?: string;
  comboBadgeText?: string;
  variantQuery?: string;
  addDraftName?: string;
  activePageId?: string;
  activeAccentId?: string;
  showEntityOnlyInstance?: boolean;
  showEntityForms?: boolean;
  entityHasInstanceBtn?: boolean;
  entityUsePills?: boolean;
  entityUseDropdown?: boolean;
  entityMenuOpen?: boolean;
  showInstanceCard?: boolean;
  showVariantBar?: boolean;
  isBaseActive?: boolean;
  isNotBase?: boolean;
  isComboActive?: boolean;
  hasComboOverrideCount?: boolean;
  variantMenuOpen?: boolean;
  showResetBtn?: boolean;
  showVariantFilter?: boolean;
  hasVariantGroups?: boolean;
  hasVariantCombos?: boolean;
  supportsSave?: boolean;
  addingVariant?: boolean;
  notAddingVariant?: boolean;
  supportsExplore?: boolean;
  exploreActive?: boolean;
  showPreviewEnv?: boolean;
  envHasDark?: boolean;
  envIsLight?: boolean;
  envIsDark?: boolean;
  envHasPages?: boolean;
  envHasAccents?: boolean;
  accentOptionsSlot?: React.ReactNode;
  activePillsSlot?: React.ReactNode;
  entityMenuSlot?: React.ReactNode;
  entityPillsSlot?: React.ReactNode;
  pageOptionsSlot?: React.ReactNode;
  variantCombosSlot?: React.ReactNode;
  variantGroupsSlot?: React.ReactNode;
  variantRowsSlot?: React.ReactNode;
  onGoToComponentClicked?: () => void;
  goToComponentClickedDisabled?: boolean;
  onEntityMenuToggled?: () => void;
  entityMenuToggledDisabled?: boolean;
  onCloseMenusClicked?: () => void;
  closeMenusClickedDisabled?: boolean;
  onVariantMenuToggled?: () => void;
  variantMenuToggledDisabled?: boolean;
  onResetVariantsClicked?: () => void;
  resetVariantsClickedDisabled?: boolean;
  onVariantQueryChanged?: (value: string) => void;
  variantQueryChangedDisabled?: boolean;
  onBaseRowClicked?: () => void;
  baseRowClickedDisabled?: boolean;
  onToggleAddingClicked?: () => void;
  toggleAddingClickedDisabled?: boolean;
  onAddDraftChanged?: (value: string) => void;
  addDraftChangedDisabled?: boolean;
  onAddVariantSubmitted?: () => void;
  addVariantSubmittedDisabled?: boolean;
  onAddVariantCancelled?: () => void;
  addVariantCancelledDisabled?: boolean;
  onExploreToggled?: () => void;
  exploreToggledDisabled?: boolean;
  onLightModeClicked?: () => void;
  lightModeClickedDisabled?: boolean;
  onDarkModeClicked?: () => void;
  darkModeClickedDisabled?: boolean;
  onPageEnvChanged?: (value: string) => void;
  pageEnvChangedDisabled?: boolean;
  onAccentEnvChanged?: (value: string) => void;
  accentEnvChangedDisabled?: boolean;
  accentSelect?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SelectHTMLAttributes<HTMLSelectElement> & React.RefAttributes<HTMLSelectElement>;
  activePills?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addConfirmBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  addForm?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  addOpenBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  addOpenLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  backdrop?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  baseBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  baseChk?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  baseLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  baseText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  card?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  comboCnt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  combosHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  combosList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  combosWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  curLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  darkBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  dot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  dropWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  dropdownWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  entityFormsSec?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  entityFormsSec_dropdownWrap_trigger_chev?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  entityOnlySec?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  entityOnlySec_lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  envBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  exploreBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  filterIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  filterWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  glyph?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  goBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  groupsWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  info?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  instBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  instCardSec?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kicker?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lightBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  listWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  mainBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  mainLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  menu?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  metaEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modeGroup?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pageSelect?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SelectHTMLAttributes<HTMLSelectElement> & React.RefAttributes<HTMLSelectElement>;
  pills?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  popHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  popTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  popover?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  resetBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rowsSlotWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  saveWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  scopeTag?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  srComboBadge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  trigger?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  triggerLeft?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  vBackdrop?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  vTrigger?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  variantBarSec?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  variantBarSec_dropWrap_vTrigger_chev?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  variantBarSec_lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "accentEnvChangedDisabled" | "accentOptionsSlot" | "accentSelect" | "activeAccentId" | "activePageId" | "activePills" | "activePillsSlot" | "addConfirmBtn" | "addDraftChangedDisabled" | "addDraftName" | "addForm" | "addIn" | "addOpenBtn" | "addOpenLbl" | "addVariantCancelledDisabled" | "addVariantSubmittedDisabled" | "addingVariant" | "backdrop" | "baseBtn" | "baseChk" | "baseLbl" | "baseRowClickedDisabled" | "baseText" | "card" | "children" | "className" | "closeMenusClickedDisabled" | "comboBadgeText" | "comboCnt" | "comboOverrideSuffix" | "combosHead" | "combosList" | "combosWrap" | "curLbl" | "darkBtn" | "darkModeClickedDisabled" | "dot" | "dropWrap" | "dropdownWrap" | "entityCurrentLabel" | "entityFormsGoBtnTestId" | "entityFormsSec" | "entityFormsSecTestId" | "entityFormsSec_dropdownWrap_trigger_chev" | "entityHasInstanceBtn" | "entityMenuOpen" | "entityMenuSlot" | "entityMenuTestId" | "entityMenuToggledDisabled" | "entityOnlyGoBtnTestId" | "entityOnlySec" | "entityOnlySecTestId" | "entityOnlySec_lbl" | "entityPillsSlot" | "entityPillsTestId" | "entityScopeLabel" | "entityTitle" | "entityUseDropdown" | "entityUsePills" | "envBar" | "envHasAccents" | "envHasDark" | "envHasPages" | "envIsDark" | "envIsLight" | "exploreActive" | "exploreBtn" | "exploreToggledDisabled" | "filterIn" | "filterWrap" | "glyph" | "goBtn" | "goToComponentClickedDisabled" | "groupsWrap" | "hasComboOverrideCount" | "hasVariantCombos" | "hasVariantGroups" | "head" | "info" | "instBtn" | "instCardGoBtnTestId" | "instCardSec" | "instanceCompBtnLabel" | "instanceCompMeta" | "instanceCompName" | "isBaseActive" | "isComboActive" | "isNotBase" | "kicker" | "lightBtn" | "lightModeClickedDisabled" | "listWrap" | "mainBtn" | "mainLbl" | "menu" | "metaEl" | "modeGroup" | "nameEl" | "notAddingVariant" | "onAccentEnvChanged" | "onAddDraftChanged" | "onAddVariantCancelled" | "onAddVariantSubmitted" | "onBaseRowClicked" | "onCloseMenusClicked" | "onDarkModeClicked" | "onEntityMenuToggled" | "onExploreToggled" | "onGoToComponentClicked" | "onLightModeClicked" | "onPageEnvChanged" | "onResetVariantsClicked" | "onToggleAddingClicked" | "onVariantMenuToggled" | "onVariantQueryChanged" | "pageEnvChangedDisabled" | "pageOptionsSlot" | "pageSelect" | "pcStyle" | "pills" | "popHead" | "popTitle" | "popover" | "resetBtn" | "resetVariantsClickedDisabled" | "root" | "rowsSlotWrap" | "saveWrap" | "scopeTag" | "scopeTitleAttr" | "showEntityForms" | "showEntityOnlyInstance" | "showInstanceCard" | "showPreviewEnv" | "showResetBtn" | "showVariantBar" | "showVariantFilter" | "srComboBadge" | "style" | "supportsExplore" | "supportsSave" | "titleEl" | "toggleAddingClickedDisabled" | "trigger" | "triggerLeft" | "triggerTitleAttr" | "vBackdrop" | "vTrigger" | "variantBarSec" | "variantBarSecTestId" | "variantBarSec_dropWrap_vTrigger_chev" | "variantBarSec_lbl" | "variantCombosSlot" | "variantGroupsSlot" | "variantMenuOpen" | "variantMenuToggledDisabled" | "variantQuery" | "variantQueryChangedDisabled" | "variantRowsSlot"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StatesSectionView = React.forwardRef<HTMLElement, BaseStatesSectionViewProps>(function _StatesSectionView(props, ref) {
  const _accentSelectTag = (props.accentSelect?.as ?? "select") as React.ElementType;
  const _activePillsTag = (props.activePills?.as ?? "div") as React.ElementType;
  const _addConfirmBtnTag = (props.addConfirmBtn?.as ?? "button") as React.ElementType;
  const _addFormTag = (props.addForm?.as ?? "div") as React.ElementType;
  const _addInTag = (props.addIn?.as ?? "input") as React.ElementType;
  const _addOpenBtnTag = (props.addOpenBtn?.as ?? "button") as React.ElementType;
  const _addOpenLblTag = (props.addOpenLbl?.as ?? "span") as React.ElementType;
  const _backdropTag = (props.backdrop?.as ?? "div") as React.ElementType;
  const _baseBtnTag = (props.baseBtn?.as ?? "button") as React.ElementType;
  const _baseChkTag = (props.baseChk?.as ?? "span") as React.ElementType;
  const _baseLblTag = (props.baseLbl?.as ?? "span") as React.ElementType;
  const _baseTextTag = (props.baseText?.as ?? "span") as React.ElementType;
  const _cardTag = (props.card?.as ?? "div") as React.ElementType;
  const _comboCntTag = (props.comboCnt?.as ?? "span") as React.ElementType;
  const _combosHeadTag = (props.combosHead?.as ?? "span") as React.ElementType;
  const _combosListTag = (props.combosList?.as ?? "div") as React.ElementType;
  const _combosWrapTag = (props.combosWrap?.as ?? "div") as React.ElementType;
  const _curLblTag = (props.curLbl?.as ?? "span") as React.ElementType;
  const _darkBtnTag = (props.darkBtn?.as ?? "button") as React.ElementType;
  const _dotTag = (props.dot?.as ?? "span") as React.ElementType;
  const _dropWrapTag = (props.dropWrap?.as ?? "div") as React.ElementType;
  const _dropdownWrapTag = (props.dropdownWrap?.as ?? "div") as React.ElementType;
  const _entityFormsSecTag = (props.entityFormsSec?.as ?? "section") as React.ElementType;
  const _entityFormsSec_dropdownWrap_trigger_chevTag = (props.entityFormsSec_dropdownWrap_trigger_chev?.as ?? "span") as React.ElementType;
  const _entityOnlySecTag = (props.entityOnlySec?.as ?? "section") as React.ElementType;
  const _entityOnlySec_lblTag = (props.entityOnlySec_lbl?.as ?? "span") as React.ElementType;
  const _envBarTag = (props.envBar?.as ?? "div") as React.ElementType;
  const _exploreBtnTag = (props.exploreBtn?.as ?? "button") as React.ElementType;
  const _filterInTag = (props.filterIn?.as ?? "input") as React.ElementType;
  const _filterWrapTag = (props.filterWrap?.as ?? "div") as React.ElementType;
  const _glyphTag = (props.glyph?.as ?? "span") as React.ElementType;
  const _goBtnTag = (props.goBtn?.as ?? "button") as React.ElementType;
  const _groupsWrapTag = (props.groupsWrap?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _infoTag = (props.info?.as ?? "div") as React.ElementType;
  const _instBtnTag = (props.instBtn?.as ?? "button") as React.ElementType;
  const _instCardSecTag = (props.instCardSec?.as ?? "section") as React.ElementType;
  const _kickerTag = (props.kicker?.as ?? "span") as React.ElementType;
  const _lightBtnTag = (props.lightBtn?.as ?? "button") as React.ElementType;
  const _listWrapTag = (props.listWrap?.as ?? "div") as React.ElementType;
  const _mainBtnTag = (props.mainBtn?.as ?? "button") as React.ElementType;
  const _mainLblTag = (props.mainLbl?.as ?? "span") as React.ElementType;
  const _menuTag = (props.menu?.as ?? "div") as React.ElementType;
  const _metaElTag = (props.metaEl?.as ?? "span") as React.ElementType;
  const _modeGroupTag = (props.modeGroup?.as ?? "div") as React.ElementType;
  const _nameElTag = (props.nameEl?.as ?? "span") as React.ElementType;
  const _pageSelectTag = (props.pageSelect?.as ?? "select") as React.ElementType;
  const _pillsTag = (props.pills?.as ?? "div") as React.ElementType;
  const _popHeadTag = (props.popHead?.as ?? "div") as React.ElementType;
  const _popTitleTag = (props.popTitle?.as ?? "span") as React.ElementType;
  const _popoverTag = (props.popover?.as ?? "div") as React.ElementType;
  const _resetBtnTag = (props.resetBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _rowsSlotWrapTag = (props.rowsSlotWrap?.as ?? "div") as React.ElementType;
  const _saveWrapTag = (props.saveWrap?.as ?? "div") as React.ElementType;
  const _scopeTagTag = (props.scopeTag?.as ?? "span") as React.ElementType;
  const _srComboBadgeTag = (props.srComboBadge?.as ?? "span") as React.ElementType;
  const _titleElTag = (props.titleEl?.as ?? "span") as React.ElementType;
  const _triggerTag = (props.trigger?.as ?? "button") as React.ElementType;
  const _triggerLeftTag = (props.triggerLeft?.as ?? "div") as React.ElementType;
  const _vBackdropTag = (props.vBackdrop?.as ?? "div") as React.ElementType;
  const _vTriggerTag = (props.vTrigger?.as ?? "button") as React.ElementType;
  const _variantBarSecTag = (props.variantBarSec?.as ?? "section") as React.ElementType;
  const _variantBarSec_dropWrap_vTrigger_chevTag = (props.variantBarSec_dropWrap_vTrigger_chev?.as ?? "span") as React.ElementType;
  const _variantBarSec_lblTag = (props.variantBarSec_lbl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_StatesSectionView_div_0035d101_0", props.showEntityOnlyInstance ? "v-showEntityOnlyInstance" : "", props.showEntityForms ? "v-showEntityForms" : "", props.entityHasInstanceBtn ? "v-entityHasInstanceBtn" : "", props.entityUsePills ? "v-entityUsePills" : "", props.entityUseDropdown ? "v-entityUseDropdown" : "", props.entityMenuOpen ? "v-entityMenuOpen" : "", props.showInstanceCard ? "v-showInstanceCard" : "", props.showVariantBar ? "v-showVariantBar" : "", props.isBaseActive ? "v-isBaseActive" : "", props.isNotBase ? "v-isNotBase" : "", props.isComboActive ? "v-isComboActive" : "", props.hasComboOverrideCount ? "v-hasComboOverrideCount" : "", props.variantMenuOpen ? "v-variantMenuOpen" : "", props.showResetBtn ? "v-showResetBtn" : "", props.showVariantFilter ? "v-showVariantFilter" : "", props.hasVariantGroups ? "v-hasVariantGroups" : "", props.hasVariantCombos ? "v-hasVariantCombos" : "", props.supportsSave ? "v-supportsSave" : "", props.addingVariant ? "v-addingVariant" : "", props.notAddingVariant ? "v-notAddingVariant" : "", props.supportsExplore ? "v-supportsExplore" : "", props.exploreActive ? "v-exploreActive" : "", props.showPreviewEnv ? "v-showPreviewEnv" : "", props.envHasDark ? "v-envHasDark" : "", props.envIsLight ? "v-envIsLight" : "", props.envIsDark ? "v-envIsDark" : "", props.envHasPages ? "v-envHasPages" : "", props.envHasAccents ? "v-envHasAccents" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "accentEnvChangedDisabled", "accentOptionsSlot", "accentSelect", "activeAccentId", "activePageId", "activePills", "activePillsSlot", "addConfirmBtn", "addDraftChangedDisabled", "addDraftName", "addForm", "addIn", "addOpenBtn", "addOpenLbl", "addVariantCancelledDisabled", "addVariantSubmittedDisabled", "addingVariant", "backdrop", "baseBtn", "baseChk", "baseLbl", "baseRowClickedDisabled", "baseText", "card", "children", "className", "closeMenusClickedDisabled", "comboBadgeText", "comboCnt", "comboOverrideSuffix", "combosHead", "combosList", "combosWrap", "curLbl", "darkBtn", "darkModeClickedDisabled", "dot", "dropWrap", "dropdownWrap", "entityCurrentLabel", "entityFormsGoBtnTestId", "entityFormsSec", "entityFormsSecTestId", "entityFormsSec_dropdownWrap_trigger_chev", "entityHasInstanceBtn", "entityMenuOpen", "entityMenuSlot", "entityMenuTestId", "entityMenuToggledDisabled", "entityOnlyGoBtnTestId", "entityOnlySec", "entityOnlySecTestId", "entityOnlySec_lbl", "entityPillsSlot", "entityPillsTestId", "entityScopeLabel", "entityTitle", "entityUseDropdown", "entityUsePills", "envBar", "envHasAccents", "envHasDark", "envHasPages", "envIsDark", "envIsLight", "exploreActive", "exploreBtn", "exploreToggledDisabled", "filterIn", "filterWrap", "glyph", "goBtn", "goToComponentClickedDisabled", "groupsWrap", "hasComboOverrideCount", "hasVariantCombos", "hasVariantGroups", "head", "info", "instBtn", "instCardGoBtnTestId", "instCardSec", "instanceCompBtnLabel", "instanceCompMeta", "instanceCompName", "isBaseActive", "isComboActive", "isNotBase", "kicker", "lightBtn", "lightModeClickedDisabled", "listWrap", "mainBtn", "mainLbl", "menu", "metaEl", "modeGroup", "nameEl", "notAddingVariant", "onAccentEnvChanged", "onAddDraftChanged", "onAddVariantCancelled", "onAddVariantSubmitted", "onBaseRowClicked", "onCloseMenusClicked", "onDarkModeClicked", "onEntityMenuToggled", "onExploreToggled", "onGoToComponentClicked", "onLightModeClicked", "onPageEnvChanged", "onResetVariantsClicked", "onToggleAddingClicked", "onVariantMenuToggled", "onVariantQueryChanged", "pageEnvChangedDisabled", "pageOptionsSlot", "pageSelect", "pcStyle", "pills", "popHead", "popTitle", "popover", "resetBtn", "resetVariantsClickedDisabled", "root", "rowsSlotWrap", "saveWrap", "scopeTag", "scopeTitleAttr", "showEntityForms", "showEntityOnlyInstance", "showInstanceCard", "showPreviewEnv", "showResetBtn", "showVariantBar", "showVariantFilter", "srComboBadge", "style", "supportsExplore", "supportsSave", "titleEl", "toggleAddingClickedDisabled", "trigger", "triggerLeft", "triggerTitleAttr", "vBackdrop", "vTrigger", "variantBarSec", "variantBarSecTestId", "variantBarSec_dropWrap_vTrigger_chev", "variantBarSec_lbl", "variantCombosSlot", "variantGroupsSlot", "variantMenuOpen", "variantMenuToggledDisabled", "variantQuery", "variantQueryChangedDisabled", "variantRowsSlot"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_entityOnlySecTag data-testid={props.entityOnlySecTestId ?? ""} {..._omit(props.entityOnlySec as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_section_7f5d5aa9_0", props.entityOnlySec?.className].filter(Boolean).join(" ")}>
          {props.entityOnlySec?.children !== undefined ? props.entityOnlySec.children : (<>
            <_entityOnlySec_lblTag {..._omit(props.entityOnlySec_lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_89b8561c_0", props.entityOnlySec_lbl?.className].filter(Boolean).join(" ")}>
              {props.entityOnlySec_lbl?.children !== undefined ? props.entityOnlySec_lbl.children : (<>
                Component
              </>)}
            </_entityOnlySec_lblTag>
            <_goBtnTag data-testid={props.entityOnlyGoBtnTestId ?? ""} type="button" onClick={() => { if (!props.goToComponentClickedDisabled) props.onGoToComponentClicked?.(); }} disabled={Boolean(props.goToComponentClickedDisabled)} {..._omit(props.goBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_button_a9cdb608_0", props.goBtn?.className].filter(Boolean).join(" ")}>
              {props.goBtn?.children !== undefined ? props.goBtn.children : (<>
                {props.instanceCompBtnLabel ?? ""}
              </>)}
            </_goBtnTag>
          </>)}
        </_entityOnlySecTag>
        <_entityFormsSecTag data-testid={props.entityFormsSecTestId ?? ""} {..._omit(props.entityFormsSec as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_section_b1daf1f2_0", props.entityFormsSec?.className].filter(Boolean).join(" ")}>
          {props.entityFormsSec?.children !== undefined ? props.entityFormsSec.children : (<>
            <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_db1558dc_0", props.head?.className].filter(Boolean).join(" ")}>
              {props.head?.children !== undefined ? props.head.children : (<>
                <_titleElTag {..._omit(props.titleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_6edd2500_0", props.titleEl?.className].filter(Boolean).join(" ")}>
                  {props.titleEl?.children !== undefined ? props.titleEl.children : (<>
                    {props.entityTitle ?? "State"}
                  </>)}
                </_titleElTag>
                <_instBtnTag data-testid={props.entityFormsGoBtnTestId ?? ""} type="button" onClick={() => { if (!props.goToComponentClickedDisabled) props.onGoToComponentClicked?.(); }} disabled={Boolean(props.goToComponentClickedDisabled)} {..._omit(props.instBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_button_207a3cbf_0", props.instBtn?.className].filter(Boolean).join(" ")}>
                  {props.instBtn?.children !== undefined ? props.instBtn.children : (<>
                    {props.instanceCompBtnLabel ?? ""}
                  </>)}
                </_instBtnTag>
                <_scopeTagTag {..._omit(props.scopeTag as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_e3109191_0", props.scopeTag?.className].filter(Boolean).join(" ")}>
                  {props.scopeTag?.children !== undefined ? props.scopeTag.children : (<>
                    {props.entityScopeLabel ?? ""}
                  </>)}
                </_scopeTagTag>
              </>)}
            </_headTag>
            <_pillsTag data-testid={props.entityPillsTestId ?? ""} role="radiogroup" {..._omit(props.pills as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_176b98aa_0", props.pills?.className].filter(Boolean).join(" ")}>
              {props.pills?.children !== undefined ? props.pills.children : (<>
                {props.entityPillsSlot}
              </>)}
            </_pillsTag>
            <_dropdownWrapTag {..._omit(props.dropdownWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_2c7aebc3_0", props.dropdownWrap?.className].filter(Boolean).join(" ")}>
              {props.dropdownWrap?.children !== undefined ? props.dropdownWrap.children : (<>
                <_backdropTag onClick={() => { if (!props.closeMenusClickedDisabled) props.onCloseMenusClicked?.(); }} {..._omit(props.backdrop as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StatesSectionView_div_0671a1d4_0", props.backdrop?.className].filter(Boolean).join(" ")} />
                <_triggerTag data-testid="states-dropdown-trigger" type="button" onClick={() => { if (!props.entityMenuToggledDisabled) props.onEntityMenuToggled?.(); }} disabled={Boolean(props.entityMenuToggledDisabled)} {..._omit(props.trigger as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_button_c5903c29_0", props.trigger?.className].filter(Boolean).join(" ")}>
                  {props.trigger?.children !== undefined ? props.trigger.children : (<>
                    <_curLblTag {..._omit(props.curLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_be9cc9af_0", props.curLbl?.className].filter(Boolean).join(" ")}>
                      {props.curLbl?.children !== undefined ? props.curLbl.children : (<>
                        {props.entityCurrentLabel ?? "Default"}
                      </>)}
                    </_curLblTag>
                    <_entityFormsSec_dropdownWrap_trigger_chevTag {..._omit(props.entityFormsSec_dropdownWrap_trigger_chev as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_a4456033_0", props.entityFormsSec_dropdownWrap_trigger_chev?.className].filter(Boolean).join(" ")}>
                      {props.entityFormsSec_dropdownWrap_trigger_chev?.children !== undefined ? props.entityFormsSec_dropdownWrap_trigger_chev.children : (<>
                        <icons.IconChevronDown $$scopeClassName="_pc_inst_470c2db2_0" size="xs" />
                      </>)}
                    </_entityFormsSec_dropdownWrap_trigger_chevTag>
                  </>)}
                </_triggerTag>
                <_menuTag data-testid={props.entityMenuTestId ?? ""} role="listbox" {..._omit(props.menu as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_2a987271_0", props.menu?.className].filter(Boolean).join(" ")}>
                  {props.menu?.children !== undefined ? props.menu.children : (<>
                    {props.entityMenuSlot}
                  </>)}
                </_menuTag>
              </>)}
            </_dropdownWrapTag>
          </>)}
        </_entityFormsSecTag>
        <_instCardSecTag data-testid="instance-component-section" {..._omit(props.instCardSec as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_section_14189a54_0", props.instCardSec?.className].filter(Boolean).join(" ")}>
          {props.instCardSec?.children !== undefined ? props.instCardSec.children : (<>
            <_kickerTag {..._omit(props.kicker as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_748f901a_0", props.kicker?.className].filter(Boolean).join(" ")}>
              {props.kicker?.children !== undefined ? props.kicker.children : (<>
                Component
              </>)}
            </_kickerTag>
            <_cardTag {..._omit(props.card as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_40dc4658_0", props.card?.className].filter(Boolean).join(" ")}>
              {props.card?.children !== undefined ? props.card.children : (<>
                <_glyphTag {..._omit(props.glyph as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_d18981a7_0", props.glyph?.className].filter(Boolean).join(" ")}>
                  {props.glyph?.children !== undefined ? props.glyph.children : (<>
                    <icons.IconComponent $$scopeClassName="_pc_inst_7be1a5b1_0" size="sm" />
                  </>)}
                </_glyphTag>
                <_infoTag {..._omit(props.info as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_32be77a6_0", props.info?.className].filter(Boolean).join(" ")}>
                  {props.info?.children !== undefined ? props.info.children : (<>
                    <_nameElTag {..._omit(props.nameEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_f0670420_0", props.nameEl?.className].filter(Boolean).join(" ")}>
                      {props.nameEl?.children !== undefined ? props.nameEl.children : (<>
                        {props.instanceCompName ?? ""}
                      </>)}
                    </_nameElTag>
                    <_metaElTag {..._omit(props.metaEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_dc5fcc4e_0", props.metaEl?.className].filter(Boolean).join(" ")}>
                      {props.metaEl?.children !== undefined ? props.metaEl.children : (<>
                        {props.instanceCompMeta ?? ""}
                      </>)}
                    </_metaElTag>
                  </>)}
                </_infoTag>
                <_mainBtnTag data-testid={props.instCardGoBtnTestId ?? ""} type="button" onClick={() => { if (!props.goToComponentClickedDisabled) props.onGoToComponentClicked?.(); }} disabled={Boolean(props.goToComponentClickedDisabled)} {..._omit(props.mainBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_button_a7c6599a_0", props.mainBtn?.className].filter(Boolean).join(" ")}>
                  {props.mainBtn?.children !== undefined ? props.mainBtn.children : (<>
                    <_mainLblTag {..._omit(props.mainLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_5550edb3_0", props.mainLbl?.className].filter(Boolean).join(" ")}>
                      {props.mainLbl?.children !== undefined ? props.mainLbl.children : (<>
                        Main
                      </>)}
                    </_mainLblTag>
                    <icons.IconArrowUpRight $$scopeClassName="_pc_inst_dec773ea_0" size="xs" />
                  </>)}
                </_mainBtnTag>
              </>)}
            </_cardTag>
          </>)}
        </_instCardSecTag>
        <_variantBarSecTag data-testid={props.variantBarSecTestId ?? ""} {..._omit(props.variantBarSec as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_section_12d7fcf8_0", props.variantBarSec?.className].filter(Boolean).join(" ")}>
          {props.variantBarSec?.children !== undefined ? props.variantBarSec.children : (<>
            <_variantBarSec_lblTag title={props.scopeTitleAttr ?? "Variant"} {..._omit(props.variantBarSec_lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_b0f06573_0", props.variantBarSec_lbl?.className].filter(Boolean).join(" ")}>
              {props.variantBarSec_lbl?.children !== undefined ? props.variantBarSec_lbl.children : (<>
                Variant
              </>)}
            </_variantBarSec_lblTag>
            <_dropWrapTag {..._omit(props.dropWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_e60f216f_0", props.dropWrap?.className].filter(Boolean).join(" ")}>
              {props.dropWrap?.children !== undefined ? props.dropWrap.children : (<>
                <_vBackdropTag onClick={() => { if (!props.closeMenusClickedDisabled) props.onCloseMenusClicked?.(); }} {..._omit(props.vBackdrop as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StatesSectionView_div_dfde4164_0", props.vBackdrop?.className].filter(Boolean).join(" ")} />
                <_vTriggerTag aria-haspopup="listbox" data-testid="variants-dropdown-trigger" title={props.triggerTitleAttr ?? "Switch or combine variants"} type="button" onClick={() => { if (!props.variantMenuToggledDisabled) props.onVariantMenuToggled?.(); }} disabled={Boolean(props.variantMenuToggledDisabled)} {..._omit(props.vTrigger as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_button_bf2a8e9b_0", props.vTrigger?.className].filter(Boolean).join(" ")}>
                  {props.vTrigger?.children !== undefined ? props.vTrigger.children : (<>
                    <_triggerLeftTag {..._omit(props.triggerLeft as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_90a14818_0", props.triggerLeft?.className].filter(Boolean).join(" ")}>
                      {props.triggerLeft?.children !== undefined ? props.triggerLeft.children : (<>
                        <_dotTag {..._omit(props.dot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StatesSectionView_span_781e6001_0", props.dot?.className].filter(Boolean).join(" ")} />
                        <_baseLblTag {..._omit(props.baseLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_b714262f_0", props.baseLbl?.className].filter(Boolean).join(" ")}>
                          {props.baseLbl?.children !== undefined ? props.baseLbl.children : (<>
                            Base
                          </>)}
                        </_baseLblTag>
                        <_activePillsTag {..._omit(props.activePills as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_710fb9d5_0", props.activePills?.className].filter(Boolean).join(" ")}>
                          {props.activePills?.children !== undefined ? props.activePills.children : (<>
                            {props.activePillsSlot}
                          </>)}
                        </_activePillsTag>
                        <_comboCntTag {..._omit(props.comboCnt as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_c209efaf_0", props.comboCnt?.className].filter(Boolean).join(" ")}>
                          {props.comboCnt?.children !== undefined ? props.comboCnt.children : (<>
                            {props.comboOverrideSuffix ?? ""}
                          </>)}
                        </_comboCntTag>
                      </>)}
                    </_triggerLeftTag>
                    <_variantBarSec_dropWrap_vTrigger_chevTag {..._omit(props.variantBarSec_dropWrap_vTrigger_chev as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_d7f965bc_0", props.variantBarSec_dropWrap_vTrigger_chev?.className].filter(Boolean).join(" ")}>
                      {props.variantBarSec_dropWrap_vTrigger_chev?.children !== undefined ? props.variantBarSec_dropWrap_vTrigger_chev.children : (<>
                        <icons.IconChevronDown $$scopeClassName="_pc_inst_ffc9d94f_0" size="xs" />
                      </>)}
                    </_variantBarSec_dropWrap_vTrigger_chevTag>
                  </>)}
                </_vTriggerTag>
                <_popoverTag aria-label="Variants" data-testid="variant-flags-list" role="dialog" {..._omit(props.popover as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_92d4a0e1_0", props.popover?.className].filter(Boolean).join(" ")}>
                  {props.popover?.children !== undefined ? props.popover.children : (<>
                    <_popHeadTag {..._omit(props.popHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_5daf78fb_0", props.popHead?.className].filter(Boolean).join(" ")}>
                      {props.popHead?.children !== undefined ? props.popHead.children : (<>
                        <_popTitleTag {..._omit(props.popTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_33876ee9_0", props.popTitle?.className].filter(Boolean).join(" ")}>
                          {props.popTitle?.children !== undefined ? props.popTitle.children : (<>
                            Variants
                          </>)}
                        </_popTitleTag>
                        <_resetBtnTag data-testid="variants-reset-btn" type="button" onClick={() => { if (!props.resetVariantsClickedDisabled) props.onResetVariantsClicked?.(); }} disabled={Boolean(props.resetVariantsClickedDisabled)} {..._omit(props.resetBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_button_79315df3_0", props.resetBtn?.className].filter(Boolean).join(" ")}>
                          {props.resetBtn?.children !== undefined ? props.resetBtn.children : (<>
                            Reset
                          </>)}
                        </_resetBtnTag>
                      </>)}
                    </_popHeadTag>
                    <_filterWrapTag {..._omit(props.filterWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_9da33bbc_0", props.filterWrap?.className].filter(Boolean).join(" ")}>
                      {props.filterWrap?.children !== undefined ? props.filterWrap.children : (<>
                        <_filterInTag aria-label="Filter variants" data-testid="variant-filter-input" placeholder="Filter variants…" type="text" value={props.variantQuery ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.variantQueryChangedDisabled) props.onVariantQueryChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.closeMenusClickedDisabled) props.onCloseMenusClicked?.(); } }} disabled={Boolean(props.variantQueryChangedDisabled && props.closeMenusClickedDisabled)} {..._omit(props.filterIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StatesSectionView_input_58084c93_0", props.filterIn?.className].filter(Boolean).join(" ")} />
                      </>)}
                    </_filterWrapTag>
                    <_groupsWrapTag data-testid="variant-groups" {..._omit(props.groupsWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_45b67112_0", props.groupsWrap?.className].filter(Boolean).join(" ")}>
                      {props.groupsWrap?.children !== undefined ? props.groupsWrap.children : (<>
                        {props.variantGroupsSlot}
                      </>)}
                    </_groupsWrapTag>
                    <_listWrapTag aria-label="Variants" role="listbox" {..._omit(props.listWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_3bee6efe_0", props.listWrap?.className].filter(Boolean).join(" ")}>
                      {props.listWrap?.children !== undefined ? props.listWrap.children : (<>
                        <_baseBtnTag data-testid="variant-base-row" role="option" type="button" onClick={() => { if (!props.baseRowClickedDisabled) props.onBaseRowClicked?.(); }} disabled={Boolean(props.baseRowClickedDisabled)} {..._omit(props.baseBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_button_ae54f97f_0", props.baseBtn?.className].filter(Boolean).join(" ")}>
                          {props.baseBtn?.children !== undefined ? props.baseBtn.children : (<>
                            <_baseTextTag {..._omit(props.baseText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_4841cf1b_0", props.baseText?.className].filter(Boolean).join(" ")}>
                              {props.baseText?.children !== undefined ? props.baseText.children : (<>
                                Base (Default)
                              </>)}
                            </_baseTextTag>
                            <_baseChkTag {..._omit(props.baseChk as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_daac6ebc_0", props.baseChk?.className].filter(Boolean).join(" ")}>
                              {props.baseChk?.children !== undefined ? props.baseChk.children : (<>
                                <icons.IconCheck $$scopeClassName="_pc_inst_1ef39b46_0" size="xs" />
                              </>)}
                            </_baseChkTag>
                          </>)}
                        </_baseBtnTag>
                        <_rowsSlotWrapTag {..._omit(props.rowsSlotWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_7477d6fa_0", props.rowsSlotWrap?.className].filter(Boolean).join(" ")}>
                          {props.rowsSlotWrap?.children !== undefined ? props.rowsSlotWrap.children : (<>
                            {props.variantRowsSlot}
                          </>)}
                        </_rowsSlotWrapTag>
                      </>)}
                    </_listWrapTag>
                    <_combosWrapTag data-testid="variant-combos-list" {..._omit(props.combosWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_4c697459_0", props.combosWrap?.className].filter(Boolean).join(" ")}>
                      {props.combosWrap?.children !== undefined ? props.combosWrap.children : (<>
                        <_combosHeadTag {..._omit(props.combosHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_91f500c3_0", props.combosHead?.className].filter(Boolean).join(" ")}>
                          {props.combosHead?.children !== undefined ? props.combosHead.children : (<>
                            Saved combinations
                          </>)}
                        </_combosHeadTag>
                        <_combosListTag {..._omit(props.combosList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_4e6b9742_0", props.combosList?.className].filter(Boolean).join(" ")}>
                          {props.combosList?.children !== undefined ? props.combosList.children : (<>
                            {props.variantCombosSlot}
                          </>)}
                        </_combosListTag>
                      </>)}
                    </_combosWrapTag>
                    <_saveWrapTag {..._omit(props.saveWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_38ac2efb_0", props.saveWrap?.className].filter(Boolean).join(" ")}>
                      {props.saveWrap?.children !== undefined ? props.saveWrap.children : (<>
                        <_addFormTag data-testid="save-variant-form" {..._omit(props.addForm as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_e38d5447_0", props.addForm?.className].filter(Boolean).join(" ")}>
                          {props.addForm?.children !== undefined ? props.addForm.children : (<>
                            <_addInTag data-testid="save-variant-input" placeholder="Variant name (e.g. Dusk, Storm)…" type="text" value={props.addDraftName ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.addDraftChangedDisabled) props.onAddDraftChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.addVariantCancelledDisabled) props.onAddVariantCancelled?.(); } }} disabled={Boolean(props.addDraftChangedDisabled && props.addVariantSubmittedDisabled && props.addVariantCancelledDisabled)} {..._omit(props.addIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StatesSectionView_input_a9fdfbef_0", props.addIn?.className].filter(Boolean).join(" ")} />
                            <_addConfirmBtnTag data-testid="save-variant-confirm" type="button" onClick={() => { if (!props.addVariantSubmittedDisabled) props.onAddVariantSubmitted?.(); }} disabled={Boolean(props.addVariantSubmittedDisabled)} {..._omit(props.addConfirmBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_button_dc14fe60_0", props.addConfirmBtn?.className].filter(Boolean).join(" ")}>
                              {props.addConfirmBtn?.children !== undefined ? props.addConfirmBtn.children : (<>
                                Add
                              </>)}
                            </_addConfirmBtnTag>
                          </>)}
                        </_addFormTag>
                        <_addOpenBtnTag data-testid="save-current-variant" type="button" onClick={() => { if (!props.toggleAddingClickedDisabled) props.onToggleAddingClicked?.(); }} disabled={Boolean(props.toggleAddingClickedDisabled)} {..._omit(props.addOpenBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_button_7d9aac96_0", props.addOpenBtn?.className].filter(Boolean).join(" ")}>
                          {props.addOpenBtn?.children !== undefined ? props.addOpenBtn.children : (<>
                            <icons.IconPlus $$scopeClassName="_pc_inst_50bfa863_0" size="xs" />
                            <_addOpenLblTag {..._omit(props.addOpenLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_5e0913cc_0", props.addOpenLbl?.className].filter(Boolean).join(" ")}>
                              {props.addOpenLbl?.children !== undefined ? props.addOpenLbl.children : (<>
                                New variant…
                              </>)}
                            </_addOpenLblTag>
                          </>)}
                        </_addOpenBtnTag>
                      </>)}
                    </_saveWrapTag>
                  </>)}
                </_popoverTag>
              </>)}
            </_dropWrapTag>
            <_exploreBtnTag aria-label="Explore variations" data-testid="toggle-explore-popover" title="Explore variations (Roll, Sweep, Morph)" type="button" onClick={() => { if (!props.exploreToggledDisabled) props.onExploreToggled?.(); }} disabled={Boolean(props.exploreToggledDisabled)} {..._omit(props.exploreBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_button_13909c02_0", props.exploreBtn?.className].filter(Boolean).join(" ")}>
              {props.exploreBtn?.children !== undefined ? props.exploreBtn.children : (<>
                <icons.IconSparkles $$scopeClassName="_pc_inst_534a8875_0" size="sm" />
              </>)}
            </_exploreBtnTag>
            <_srComboBadgeTag data-testid="variants-combo-badge" {..._omit(props.srComboBadge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_span_63edc4eb_0", props.srComboBadge?.className].filter(Boolean).join(" ")}>
              {props.srComboBadge?.children !== undefined ? props.srComboBadge.children : (<>
                {props.comboBadgeText ?? ""}
              </>)}
            </_srComboBadgeTag>
          </>)}
        </_variantBarSecTag>
        <_envBarTag data-testid="preview-environment-bar" {..._omit(props.envBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_83148a35_0", props.envBar?.className].filter(Boolean).join(" ")}>
          {props.envBar?.children !== undefined ? props.envBar.children : (<>
            <_modeGroupTag aria-label="Appearance" role="group" {..._omit(props.modeGroup as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_div_dfb953c4_0", props.modeGroup?.className].filter(Boolean).join(" ")}>
              {props.modeGroup?.children !== undefined ? props.modeGroup.children : (<>
                <_lightBtnTag data-testid="preview-mode-light" type="button" onClick={() => { if (!props.lightModeClickedDisabled) props.onLightModeClicked?.(); }} disabled={Boolean(props.lightModeClickedDisabled)} {..._omit(props.lightBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_button_e10ef849_0", props.lightBtn?.className].filter(Boolean).join(" ")}>
                  {props.lightBtn?.children !== undefined ? props.lightBtn.children : (<>
                    Light
                  </>)}
                </_lightBtnTag>
                <_darkBtnTag data-testid="preview-mode-dark" type="button" onClick={() => { if (!props.darkModeClickedDisabled) props.onDarkModeClicked?.(); }} disabled={Boolean(props.darkModeClickedDisabled)} {..._omit(props.darkBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_button_5d98f9f3_0", props.darkBtn?.className].filter(Boolean).join(" ")}>
                  {props.darkBtn?.children !== undefined ? props.darkBtn.children : (<>
                    Dark
                  </>)}
                </_darkBtnTag>
              </>)}
            </_modeGroupTag>
            <_pageSelectTag aria-label="Page Color" data-testid="preview-page-color" value={props.activePageId ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.pageEnvChangedDisabled) props.onPageEnvChanged?.(e.currentTarget.value); }} disabled={Boolean(props.pageEnvChangedDisabled)} {..._omit(props.pageSelect as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_select_5bcc2bd4_0", props.pageSelect?.className].filter(Boolean).join(" ")}>
              {props.pageSelect?.children !== undefined ? props.pageSelect.children : (<>
                {props.pageOptionsSlot}
              </>)}
            </_pageSelectTag>
            <_accentSelectTag aria-label="Accent Color" data-testid="preview-accent-color" value={props.activeAccentId ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.accentEnvChangedDisabled) props.onAccentEnvChanged?.(e.currentTarget.value); }} disabled={Boolean(props.accentEnvChangedDisabled)} {..._omit(props.accentSelect as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StatesSectionView_select_3127db1d_0", props.accentSelect?.className].filter(Boolean).join(" ")}>
              {props.accentSelect?.children !== undefined ? props.accentSelect.children : (<>
                {props.accentOptionsSlot}
              </>)}
            </_accentSelectTag>
          </>)}
        </_envBarTag>
      </>)}
    </_rootTag>
  );
});

export type StatesSectionViewProps = BaseStatesSectionViewProps;
export const StatesSectionView = React.memo(_StatesSectionView);

