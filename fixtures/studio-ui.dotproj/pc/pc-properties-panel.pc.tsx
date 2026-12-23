import React from "react";
import "./tokens.pc.css";
import "./pc-properties-panel.pc.css";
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

export type BasePcpTokenOptionProps = {
  value?: string;
  opt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "opt" | "pcStyle" | "style" | "value"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PcpTokenOption = React.forwardRef<HTMLElement, BasePcpTokenOptionProps>(function _PcpTokenOption(props, ref) {
  const _optTag = (props.opt?.as ?? "option") as React.ElementType;
  const rootClasses = ["_pc_PcpTokenOption_option_1ea2825a_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.opt?.className, props.className].filter(Boolean).join(" ");
  return (
    <_optTag ref={ref as React.Ref<never>} value={props.value ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "opt", "pcStyle", "style", "value"])} {..._omit(props.opt as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.opt?.style, ...props.style }} />
  );
});

export type PcpTokenOptionProps = BasePcpTokenOptionProps;
export const PcpTokenOption = React.memo(_PcpTokenOption);

export type BasePcpModeOptionProps = {
  value?: string;
  label?: string;
  opt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "label" | "opt" | "pcStyle" | "style" | "value"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PcpModeOption = React.forwardRef<HTMLElement, BasePcpModeOptionProps>(function _PcpModeOption(props, ref) {
  const _optTag = (props.opt?.as ?? "option") as React.ElementType;
  const rootClasses = ["_pc_PcpModeOption_option_18f617bc_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.opt?.className, props.className].filter(Boolean).join(" ");
  return (
    <_optTag ref={ref as React.Ref<never>} value={props.value ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "label", "opt", "pcStyle", "style", "value"])} {..._omit(props.opt as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.opt?.style, ...props.style }}>
      {props.opt?.children !== undefined ? props.opt.children : (<>
        {props.label ?? ""}
      </>)}
    </_optTag>
  );
});

export type PcpModeOptionProps = BasePcpModeOptionProps;
export const PcpModeOption = React.memo(_PcpModeOption);

export type BasePcpTargetSiblingBtnProps = {
  label?: string;
  errorText?: string;
  testId?: string;
  active?: boolean;
  hasErrors?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  btn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  errBadge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "btn" | "children" | "className" | "clickedDisabled" | "errBadge" | "errorText" | "hasErrors" | "label" | "lbl" | "onClicked" | "pcStyle" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PcpTargetSiblingBtn = React.forwardRef<HTMLButtonElement, BasePcpTargetSiblingBtnProps>(function _PcpTargetSiblingBtn(props, ref) {
  const _btnTag = (props.btn?.as ?? "button") as React.ElementType;
  const _errBadgeTag = (props.errBadge?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_PcpTargetSiblingBtn_button_0e00ff71_0", props.active ? "v-active" : "", props.hasErrors ? "v-hasErrors" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.btn?.className, props.className].filter(Boolean).join(" ");
  return (
    <_btnTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "btn", "children", "className", "clickedDisabled", "errBadge", "errorText", "hasErrors", "label", "lbl", "onClicked", "pcStyle", "style", "testId"])} {..._omit(props.btn as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.btn?.style, ...props.style }}>
      {props.btn?.children !== undefined ? props.btn.children : (<>
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpTargetSiblingBtn_span_89e1d322_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.label ?? ""}
          </>)}
        </_lblTag>
        <_errBadgeTag {..._omit(props.errBadge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpTargetSiblingBtn_span_5205fac6_0", props.errBadge?.className].filter(Boolean).join(" ")}>
          {props.errBadge?.children !== undefined ? props.errBadge.children : (<>
            {props.errorText ?? ""}
          </>)}
        </_errBadgeTag>
      </>)}
    </_btnTag>
  );
});

export type PcpTargetSiblingBtnProps = BasePcpTargetSiblingBtnProps;
export const PcpTargetSiblingBtn = React.memo(_PcpTargetSiblingBtn);

export type BasePcpActiveModeChipProps = {
  label?: string;
  testId?: string;
  disabled?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  chip?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "chip" | "className" | "clickedDisabled" | "disabled" | "label" | "onClicked" | "pcStyle" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PcpActiveModeChip = React.forwardRef<HTMLButtonElement, BasePcpActiveModeChipProps>(function _PcpActiveModeChip(props, ref) {
  const _chipTag = (props.chip?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_PcpActiveModeChip_button_cf9d3f0d_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.chip?.className, props.className].filter(Boolean).join(" ");
  return (
    <_chipTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} disabled={Boolean(props.disabled ?? false) || Boolean(props.clickedDisabled)} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "chip", "className", "clickedDisabled", "disabled", "label", "onClicked", "pcStyle", "style", "testId"])} {..._omit(props.chip as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.chip?.style, ...props.style }}>
      {props.chip?.children !== undefined ? props.chip.children : (<>
        {props.label ?? ""}
      </>)}
    </_chipTag>
  );
});

export type PcpActiveModeChipProps = BasePcpActiveModeChipProps;
export const PcpActiveModeChip = React.memo(_PcpActiveModeChip);

export type BasePcpDeclRowProps = {
  property?: string;
  displayValue?: string;
  originSummary?: string;
  pillTestId?: string;
  removeTestId?: string;
  removeTitle?: string;
  wrapTestId?: string;
  diagTestId?: string;
  diagMessage?: string;
  listId?: string;
  inputDisabled?: boolean;
  isOverridden?: boolean;
  isToken?: boolean;
  canRemove?: boolean;
  hasDiag?: boolean;
  diagError?: boolean;
  onPillClicked?: () => void;
  pillClickedDisabled?: boolean;
  onValueCommitted?: (value: string) => void;
  valueCommittedDisabled?: boolean;
  onRemoveClicked?: () => void;
  removeClickedDisabled?: boolean;
  delBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  diagEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  valIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  wrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "canRemove" | "children" | "className" | "delBtn" | "diagEl" | "diagError" | "diagMessage" | "diagTestId" | "displayValue" | "hasDiag" | "inputDisabled" | "isOverridden" | "isToken" | "listId" | "onPillClicked" | "onRemoveClicked" | "onValueCommitted" | "originSummary" | "pcStyle" | "pill" | "pillClickedDisabled" | "pillTestId" | "property" | "removeClickedDisabled" | "removeTestId" | "removeTitle" | "row" | "style" | "valIn" | "valueCommittedDisabled" | "wrap" | "wrapTestId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PcpDeclRow = React.forwardRef<HTMLElement, BasePcpDeclRowProps>(function _PcpDeclRow(props, ref) {
  const _delBtnTag = (props.delBtn?.as ?? "button") as React.ElementType;
  const _diagElTag = (props.diagEl?.as ?? "div") as React.ElementType;
  const _pillTag = (props.pill?.as ?? "button") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const _valInTag = (props.valIn?.as ?? "input") as React.ElementType;
  const _wrapTag = (props.wrap?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_PcpDeclRow_div_1d65cedd_0", props.isOverridden ? "v-isOverridden" : "", props.isToken ? "v-isToken" : "", props.canRemove ? "v-canRemove" : "", props.hasDiag ? "v-hasDiag" : "", props.diagError ? "v-diagError" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.wrap?.className, props.className].filter(Boolean).join(" ");
  return (
    <_wrapTag ref={ref as React.Ref<never>} data-testid={props.wrapTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "canRemove", "children", "className", "delBtn", "diagEl", "diagError", "diagMessage", "diagTestId", "displayValue", "hasDiag", "inputDisabled", "isOverridden", "isToken", "listId", "onPillClicked", "onRemoveClicked", "onValueCommitted", "originSummary", "pcStyle", "pill", "pillClickedDisabled", "pillTestId", "property", "removeClickedDisabled", "removeTestId", "removeTitle", "row", "style", "valIn", "valueCommittedDisabled", "wrap", "wrapTestId"])} {..._omit(props.wrap as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.wrap?.style, ...props.style }}>
      {props.wrap?.children !== undefined ? props.wrap.children : (<>
        <_rowTag {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpDeclRow_div_eec8bcbb_0", props.row?.className].filter(Boolean).join(" ")}>
          {props.row?.children !== undefined ? props.row.children : (<>
            <_pillTag data-testid={props.pillTestId ?? ""} title={props.originSummary ?? ""} type="button" onClick={() => { if (!props.pillClickedDisabled) props.onPillClicked?.(); }} disabled={Boolean(props.pillClickedDisabled)} {..._omit(props.pill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpDeclRow_button_546f9883_0", props.pill?.className].filter(Boolean).join(" ")}>
              {props.pill?.children !== undefined ? props.pill.children : (<>
                {props.property ?? ""}
              </>)}
            </_pillTag>
            <_valInTag disabled={Boolean(props.inputDisabled ?? false) || Boolean(props.valueCommittedDisabled)} list={props.listId ?? ""} type="text" value={props.displayValue ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); }} {..._omit(props.valIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcpDeclRow_input_01c7a8f6_0", props.valIn?.className].filter(Boolean).join(" ")} />
            <_delBtnTag aria-label={props.removeTitle ?? ""} data-testid={props.removeTestId ?? ""} title={props.removeTitle ?? ""} type="button" onClick={() => { if (!props.removeClickedDisabled) props.onRemoveClicked?.(); }} disabled={Boolean(props.removeClickedDisabled)} {..._omit(props.delBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpDeclRow_button_f3724b6f_0", props.delBtn?.className].filter(Boolean).join(" ")}>
              {props.delBtn?.children !== undefined ? props.delBtn.children : (<>
                <icons.IconClose $$scopeClassName="_pc_inst_834f5772_0" size="xs" />
              </>)}
            </_delBtnTag>
          </>)}
        </_rowTag>
        <_diagElTag data-testid={props.diagTestId ?? ""} {..._omit(props.diagEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpDeclRow_div_fba9de07_0", props.diagEl?.className].filter(Boolean).join(" ")}>
          {props.diagEl?.children !== undefined ? props.diagEl.children : (<>
            {props.diagMessage ?? ""}
          </>)}
        </_diagElTag>
      </>)}
    </_wrapTag>
  );
});

export type PcpDeclRowProps = BasePcpDeclRowProps;
export const PcpDeclRow = React.memo(_PcpDeclRow);

export type BasePcpProvHeaderRowProps = {
  testId?: string;
  heading?: string;
  renderedText?: string;
  clampedText?: string;
  ineffectiveText?: string;
  summaryText?: string;
  hasHeading?: boolean;
  hasRendered?: boolean;
  hasClamped?: boolean;
  hasIneffective?: boolean;
  hasSummary?: boolean;
  box?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  clamped?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  inef?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rendered?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  summary?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "box" | "children" | "clamped" | "clampedText" | "className" | "hasClamped" | "hasHeading" | "hasIneffective" | "hasRendered" | "hasSummary" | "head" | "heading" | "inef" | "ineffectiveText" | "pcStyle" | "rendered" | "renderedText" | "style" | "summary" | "summaryText" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PcpProvHeaderRow = React.forwardRef<HTMLElement, BasePcpProvHeaderRowProps>(function _PcpProvHeaderRow(props, ref) {
  const _boxTag = (props.box?.as ?? "div") as React.ElementType;
  const _clampedTag = (props.clamped?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _inefTag = (props.inef?.as ?? "div") as React.ElementType;
  const _renderedTag = (props.rendered?.as ?? "div") as React.ElementType;
  const _summaryTag = (props.summary?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_PcpProvHeaderRow_div_e83f8adc_0", props.hasHeading ? "v-hasHeading" : "", props.hasRendered ? "v-hasRendered" : "", props.hasClamped ? "v-hasClamped" : "", props.hasIneffective ? "v-hasIneffective" : "", props.hasSummary ? "v-hasSummary" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.box?.className, props.className].filter(Boolean).join(" ");
  return (
    <_boxTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "box", "children", "clamped", "clampedText", "className", "hasClamped", "hasHeading", "hasIneffective", "hasRendered", "hasSummary", "head", "heading", "inef", "ineffectiveText", "pcStyle", "rendered", "renderedText", "style", "summary", "summaryText", "testId"])} {..._omit(props.box as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.box?.style, ...props.style }}>
      {props.box?.children !== undefined ? props.box.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpProvHeaderRow_div_0cf8fa27_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            {props.heading ?? ""}
          </>)}
        </_headTag>
        <_renderedTag {..._omit(props.rendered as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpProvHeaderRow_div_a4ad8648_0", props.rendered?.className].filter(Boolean).join(" ")}>
          {props.rendered?.children !== undefined ? props.rendered.children : (<>
            {props.renderedText ?? ""}
          </>)}
        </_renderedTag>
        <_clampedTag {..._omit(props.clamped as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpProvHeaderRow_div_73b0fe69_0", props.clamped?.className].filter(Boolean).join(" ")}>
          {props.clamped?.children !== undefined ? props.clamped.children : (<>
            {props.clampedText ?? ""}
          </>)}
        </_clampedTag>
        <_inefTag {..._omit(props.inef as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpProvHeaderRow_div_035fb341_0", props.inef?.className].filter(Boolean).join(" ")}>
          {props.inef?.children !== undefined ? props.inef.children : (<>
            {props.ineffectiveText ?? ""}
          </>)}
        </_inefTag>
        <_summaryTag {..._omit(props.summary as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpProvHeaderRow_div_4afa3fa7_0", props.summary?.className].filter(Boolean).join(" ")}>
          {props.summary?.children !== undefined ? props.summary.children : (<>
            {props.summaryText ?? ""}
          </>)}
        </_summaryTag>
      </>)}
    </_boxTag>
  );
});

export type PcpProvHeaderRowProps = BasePcpProvHeaderRowProps;
export const PcpProvHeaderRow = React.memo(_PcpProvHeaderRow);

export type BasePcpProvLayerRowProps = {
  label?: string;
  jumpLabel?: string;
  swatchColor?: string | number;
  hasSwatch?: boolean;
  active?: boolean;
  overridden?: boolean;
  canJump?: boolean;
  onJumpClicked?: () => void;
  jumpClickedDisabled?: boolean;
  jLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  jumpBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  statusDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  swatch?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "canJump" | "children" | "className" | "hasSwatch" | "jLbl" | "jumpBtn" | "jumpClickedDisabled" | "jumpLabel" | "label" | "lbl" | "left" | "onJumpClicked" | "overridden" | "pcStyle" | "row" | "statusDot" | "style" | "swatch" | "swatchColor"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PcpProvLayerRow = React.forwardRef<HTMLElement, BasePcpProvLayerRowProps>(function _PcpProvLayerRow(props, ref) {
  const _jLblTag = (props.jLbl?.as ?? "span") as React.ElementType;
  const _jumpBtnTag = (props.jumpBtn?.as ?? "button") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const _statusDotTag = (props.statusDot?.as ?? "span") as React.ElementType;
  const _swatchTag = (props.swatch?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_PcpProvLayerRow_div_e2547777_0", props.hasSwatch ? "v-hasSwatch" : "", props.active ? "v-active" : "", props.overridden ? "v-overridden" : "", props.canJump ? "v-canJump" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.swatchColor !== undefined ? { "--pc-swatchColor": props.swatchColor } : {}),
    ...props.row?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rowTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "canJump", "children", "className", "hasSwatch", "jLbl", "jumpBtn", "jumpClickedDisabled", "jumpLabel", "label", "lbl", "left", "onJumpClicked", "overridden", "pcStyle", "row", "statusDot", "style", "swatch", "swatchColor"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpProvLayerRow_div_2a49987a_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            <_statusDotTag {..._omit(props.statusDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcpProvLayerRow_span_15c19faa_0", props.statusDot?.className].filter(Boolean).join(" ")} />
            <_swatchTag {..._omit(props.swatch as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcpProvLayerRow_span_b9b96bc9_0", props.swatch?.className].filter(Boolean).join(" ")} />
            <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpProvLayerRow_span_8c57b645_0", props.lbl?.className].filter(Boolean).join(" ")}>
              {props.lbl?.children !== undefined ? props.lbl.children : (<>
                {props.label ?? ""}
              </>)}
            </_lblTag>
          </>)}
        </_leftTag>
        <_jumpBtnTag type="button" onClick={() => { if (!props.jumpClickedDisabled) props.onJumpClicked?.(); }} disabled={Boolean(props.jumpClickedDisabled)} {..._omit(props.jumpBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpProvLayerRow_button_87743090_0", props.jumpBtn?.className].filter(Boolean).join(" ")}>
          {props.jumpBtn?.children !== undefined ? props.jumpBtn.children : (<>
            <_jLblTag {..._omit(props.jLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpProvLayerRow_span_528d9914_0", props.jLbl?.className].filter(Boolean).join(" ")}>
              {props.jLbl?.children !== undefined ? props.jLbl.children : (<>
                {props.jumpLabel ?? ""}
              </>)}
            </_jLblTag>
            <icons.IconArrowUpRight $$scopeClassName="_pc_inst_d54a473c_0" size="xs" />
          </>)}
        </_jumpBtnTag>
      </>)}
    </_rowTag>
  );
});

export type PcpProvLayerRowProps = BasePcpProvLayerRowProps;
export const PcpProvLayerRow = React.memo(_PcpProvLayerRow);

export type BasePcpProvInactiveRowProps = {
  label?: string;
  canActivate?: boolean;
  onActivateClicked?: () => void;
  activateClickedDisabled?: boolean;
  actBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actBtn" | "activateClickedDisabled" | "canActivate" | "children" | "className" | "label" | "lbl" | "onActivateClicked" | "pcStyle" | "row" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PcpProvInactiveRow = React.forwardRef<HTMLElement, BasePcpProvInactiveRowProps>(function _PcpProvInactiveRow(props, ref) {
  const _actBtnTag = (props.actBtn?.as ?? "button") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_PcpProvInactiveRow_div_7500eef1_0", props.canActivate ? "v-canActivate" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actBtn", "activateClickedDisabled", "canActivate", "children", "className", "label", "lbl", "onActivateClicked", "pcStyle", "row", "style"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpProvInactiveRow_span_8be48675_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.label ?? ""}
          </>)}
        </_lblTag>
        <_actBtnTag type="button" onClick={() => { if (!props.activateClickedDisabled) props.onActivateClicked?.(); }} disabled={Boolean(props.activateClickedDisabled)} {..._omit(props.actBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpProvInactiveRow_button_b17f49cd_0", props.actBtn?.className].filter(Boolean).join(" ")}>
          {props.actBtn?.children !== undefined ? props.actBtn.children : (<>
            Activate
          </>)}
        </_actBtnTag>
      </>)}
    </_rowTag>
  );
});

export type PcpProvInactiveRowProps = BasePcpProvInactiveRowProps;
export const PcpProvInactiveRow = React.memo(_PcpProvInactiveRow);

export type BasePcpGroupHeaderRowProps = {
  label?: string;
  testId?: string;
  warn?: boolean;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "head" | "label" | "pcStyle" | "style" | "testId" | "warn"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PcpGroupHeaderRow = React.forwardRef<HTMLElement, BasePcpGroupHeaderRowProps>(function _PcpGroupHeaderRow(props, ref) {
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_PcpGroupHeaderRow_div_adf42ed9_0", props.warn ? "v-warn" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.head?.className, props.className].filter(Boolean).join(" ");
  return (
    <_headTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "head", "label", "pcStyle", "style", "testId", "warn"])} {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.head?.style, ...props.style }}>
      {props.head?.children !== undefined ? props.head.children : (<>
        {props.label ?? ""}
      </>)}
    </_headTag>
  );
});

export type PcpGroupHeaderRowProps = BasePcpGroupHeaderRowProps;
export const PcpGroupHeaderRow = React.memo(_PcpGroupHeaderRow);

export type BasePcpKeyValRowProps = {
  name?: string;
  nameTitle?: string;
  displayValue?: string;
  removeTestId?: string;
  inputDisabled?: boolean;
  canRemove?: boolean;
  onValueCommitted?: (value: string) => void;
  valueCommittedDisabled?: boolean;
  onRemoveClicked?: () => void;
  removeClickedDisabled?: boolean;
  delBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  valIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "canRemove" | "children" | "className" | "delBtn" | "displayValue" | "inputDisabled" | "lbl" | "name" | "nameTitle" | "onRemoveClicked" | "onValueCommitted" | "pcStyle" | "removeClickedDisabled" | "removeTestId" | "row" | "style" | "valIn" | "valueCommittedDisabled"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PcpKeyValRow = React.forwardRef<HTMLElement, BasePcpKeyValRowProps>(function _PcpKeyValRow(props, ref) {
  const _delBtnTag = (props.delBtn?.as ?? "button") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const _valInTag = (props.valIn?.as ?? "input") as React.ElementType;
  const rootClasses = ["_pc_PcpKeyValRow_div_fb640f51_0", props.canRemove ? "v-canRemove" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "canRemove", "children", "className", "delBtn", "displayValue", "inputDisabled", "lbl", "name", "nameTitle", "onRemoveClicked", "onValueCommitted", "pcStyle", "removeClickedDisabled", "removeTestId", "row", "style", "valIn", "valueCommittedDisabled"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <_lblTag title={props.nameTitle ?? ""} {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpKeyValRow_span_9a9ce9b8_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.name ?? ""}
          </>)}
        </_lblTag>
        <_valInTag disabled={Boolean(props.inputDisabled ?? false) || Boolean(props.valueCommittedDisabled)} type="text" value={props.displayValue ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); }} {..._omit(props.valIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcpKeyValRow_input_86b842ac_0", props.valIn?.className].filter(Boolean).join(" ")} />
        <_delBtnTag aria-label="Remove" data-testid={props.removeTestId ?? ""} type="button" onClick={() => { if (!props.removeClickedDisabled) props.onRemoveClicked?.(); }} disabled={Boolean(props.removeClickedDisabled)} {..._omit(props.delBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpKeyValRow_button_e7ccac15_0", props.delBtn?.className].filter(Boolean).join(" ")}>
          {props.delBtn?.children !== undefined ? props.delBtn.children : (<>
            <icons.IconClose $$scopeClassName="_pc_inst_90bee4a4_0" size="xs" />
          </>)}
        </_delBtnTag>
      </>)}
    </_rowTag>
  );
});

export type PcpKeyValRowProps = BasePcpKeyValRowProps;
export const PcpKeyValRow = React.memo(_PcpKeyValRow);

export type BasePcpUsedByRowProps = {
  label?: string;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  btn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "btn" | "children" | "className" | "clickedDisabled" | "label" | "onClicked" | "pcStyle" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PcpUsedByRow = React.forwardRef<HTMLButtonElement, BasePcpUsedByRowProps>(function _PcpUsedByRow(props, ref) {
  const _btnTag = (props.btn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_PcpUsedByRow_button_76b06caa_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.btn?.className, props.className].filter(Boolean).join(" ");
  return (
    <_btnTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "btn", "children", "className", "clickedDisabled", "label", "onClicked", "pcStyle", "style"])} {..._omit(props.btn as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.btn?.style, ...props.style }}>
      {props.btn?.children !== undefined ? props.btn.children : (<>
        {props.label ?? ""}
      </>)}
    </_btnTag>
  );
});

export type PcpUsedByRowProps = BasePcpUsedByRowProps;
export const PcpUsedByRow = React.memo(_PcpUsedByRow);

export type BasePcpMixinStateBtnProps = {
  label?: string;
  testId?: string;
  active?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  btn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "btn" | "children" | "className" | "clickedDisabled" | "label" | "onClicked" | "pcStyle" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PcpMixinStateBtn = React.forwardRef<HTMLButtonElement, BasePcpMixinStateBtnProps>(function _PcpMixinStateBtn(props, ref) {
  const _btnTag = (props.btn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_PcpMixinStateBtn_button_6f7a442c_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.btn?.className, props.className].filter(Boolean).join(" ");
  return (
    <_btnTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "btn", "children", "className", "clickedDisabled", "label", "onClicked", "pcStyle", "style", "testId"])} {..._omit(props.btn as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.btn?.style, ...props.style }}>
      {props.btn?.children !== undefined ? props.btn.children : (<>
        {props.label ?? ""}
      </>)}
    </_btnTag>
  );
});

export type PcpMixinStateBtnProps = BasePcpMixinStateBtnProps;
export const PcpMixinStateBtn = React.memo(_PcpMixinStateBtn);

export type BasePcpMixinPickBtnProps = {
  label?: string;
  testId?: string;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  btn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "btn" | "children" | "className" | "clickedDisabled" | "label" | "onClicked" | "pcStyle" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PcpMixinPickBtn = React.forwardRef<HTMLButtonElement, BasePcpMixinPickBtnProps>(function _PcpMixinPickBtn(props, ref) {
  const _btnTag = (props.btn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_PcpMixinPickBtn_button_ea0adb3a_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.btn?.className, props.className].filter(Boolean).join(" ");
  return (
    <_btnTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "btn", "children", "className", "clickedDisabled", "label", "onClicked", "pcStyle", "style", "testId"])} {..._omit(props.btn as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.btn?.style, ...props.style }}>
      {props.btn?.children !== undefined ? props.btn.children : (<>
        {props.label ?? ""}
      </>)}
    </_btnTag>
  );
});

export type PcpMixinPickBtnProps = BasePcpMixinPickBtnProps;
export const PcpMixinPickBtn = React.memo(_PcpMixinPickBtn);

export type BasePcpArtboardRowProps = {
  name?: string;
  dimsText?: string;
  hasDims?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  dimsEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "clickedDisabled" | "dimsEl" | "dimsText" | "hasDims" | "name" | "nameEl" | "onClicked" | "pcStyle" | "row" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PcpArtboardRow = React.forwardRef<HTMLButtonElement, BasePcpArtboardRowProps>(function _PcpArtboardRow(props, ref) {
  const _dimsElTag = (props.dimsEl?.as ?? "span") as React.ElementType;
  const _nameElTag = (props.nameEl?.as ?? "span") as React.ElementType;
  const _rowTag = (props.row?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_PcpArtboardRow_button_3f63dc87_0", props.hasDims ? "v-hasDims" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clickedDisabled", "dimsEl", "dimsText", "hasDims", "name", "nameEl", "onClicked", "pcStyle", "row", "style"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <_nameElTag {..._omit(props.nameEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpArtboardRow_span_35b721e3_0", props.nameEl?.className].filter(Boolean).join(" ")}>
          {props.nameEl?.children !== undefined ? props.nameEl.children : (<>
            {props.name ?? ""}
          </>)}
        </_nameElTag>
        <_dimsElTag {..._omit(props.dimsEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcpArtboardRow_span_ba906df3_0", props.dimsEl?.className].filter(Boolean).join(" ")}>
          {props.dimsEl?.children !== undefined ? props.dimsEl.children : (<>
            {props.dimsText ?? ""}
          </>)}
        </_dimsElTag>
      </>)}
    </_rowTag>
  );
});

export type PcpArtboardRowProps = BasePcpArtboardRowProps;
export const PcpArtboardRow = React.memo(_PcpArtboardRow);

export type BasePcpSwatchDotProps = {
  swatchColor?: string | number;
  title?: string;
  dot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "dot" | "pcStyle" | "style" | "swatchColor" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PcpSwatchDot = React.forwardRef<HTMLElement, BasePcpSwatchDotProps>(function _PcpSwatchDot(props, ref) {
  const _dotTag = (props.dot?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_PcpSwatchDot_span_458126be_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.dot?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.swatchColor !== undefined ? { "--pc-swatchColor": props.swatchColor } : {}),
    ...props.dot?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_dotTag ref={ref as React.Ref<never>} title={props.title ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "dot", "pcStyle", "style", "swatchColor", "title"])} {..._omit(props.dot as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={rootStyle} />
  );
});

export type PcpSwatchDotProps = BasePcpSwatchDotProps;
export const PcpSwatchDot = React.memo(_PcpSwatchDot);

export type BasePcPropertiesViewProps = {
  tokenListId?: string;
  nodeName?: string;
  nodeTag?: string;
  identityDisabled?: boolean;
  externalText?: string;
  slotTitle?: string;
  implementsContract?: string;
  frameX?: string;
  frameY?: string;
  frameW?: string;
  frameH?: string;
  frameBoundsDisabled?: boolean;
  textValue?: string;
  textDisabled?: boolean;
  stylesHeading?: string;
  stylesCountText?: string;
  activeVariantLabel?: string;
  inheritedToggleLabel?: string;
  pseudoHeading?: string;
  pseudoCountText?: string;
  globalHeading?: string;
  globalCountText?: string;
  attrsHeading?: string;
  attrsCountText?: string;
  usedByHeading?: string;
  addStyleProp?: string;
  addStyleVal?: string;
  addPseudoSel?: string;
  addPseudoProp?: string;
  addPseudoVal?: string;
  addGlobalTarget?: string;
  addGlobalTargetPlaceholder?: string;
  addGlobalProp?: string;
  addGlobalVal?: string;
  addAttrName?: string;
  addAttrVal?: string;
  mixinName?: string;
  mixinBadge?: string;
  mixinTarget?: string;
  mixinExtendsText?: string;
  mixinFileLabel?: string;
  mixinReuseText?: string;
  mixinSwatchText?: string;
  swatchBg?: string | number;
  swatchColor?: string | number;
  swatchBorder?: string | number;
  swatchBorderColor?: string | number;
  swatchBorderWidth?: string | number;
  swatchBorderStyle?: string | number;
  swatchRadius?: string | number;
  swatchShadow?: string | number;
  swatchFontSize?: string | number;
  swatchFontWeight?: string | number;
  swatchLetterSpacing?: string | number;
  swatchLineHeight?: string | number;
  swatchOpacity?: string | number;
  swatchPadding?: string | number;
  overviewFileLabel?: string;
  overviewArtboardsLabel?: string;
  overviewSwatchesLabel?: string;
  showMixin?: boolean;
  showEditor?: boolean;
  showOverview?: boolean;
  showIdentity?: boolean;
  hasNodeTag?: boolean;
  hasExternal?: boolean;
  hasSlotBanner?: boolean;
  canOverrideSlot?: boolean;
  canResetSlot?: boolean;
  hasImplements?: boolean;
  hasFrameModes?: boolean;
  hasActiveModes?: boolean;
  canResetModes?: boolean;
  canAddFrameMode?: boolean;
  hasFrameBounds?: boolean;
  frameBoundsOpen?: boolean;
  hasTextEditor?: boolean;
  showStylesSection?: boolean;
  canAddStyle?: boolean;
  stylesOpen?: boolean;
  addingStyle?: boolean;
  hasActiveVariantBadge?: boolean;
  hasInherited?: boolean;
  showInherited?: boolean;
  showPseudoSection?: boolean;
  canAddPseudo?: boolean;
  pseudoOpen?: boolean;
  addingPseudo?: boolean;
  showGlobalSection?: boolean;
  canAddGlobal?: boolean;
  globalOpen?: boolean;
  addingGlobal?: boolean;
  showAttrsSection?: boolean;
  canAddAttr?: boolean;
  attrsOpen?: boolean;
  addingAttr?: boolean;
  showUsedBySection?: boolean;
  usedByOpen?: boolean;
  mixinDefaultActive?: boolean;
  hasMixinTarget?: boolean;
  hasMixinExtends?: boolean;
  mixinReuseWarn?: boolean;
  canAddMixinState?: boolean;
  mixinPickerOpen?: boolean;
  hasOverviewArtboards?: boolean;
  hasOverviewSwatches?: boolean;
  activeModesSlot?: React.ReactNode;
  artboardRowsSlot?: React.ReactNode;
  attrRowsSlot?: React.ReactNode;
  availableModesSlot?: React.ReactNode;
  globalRowsSlot?: React.ReactNode;
  inheritedRowsSlot?: React.ReactNode;
  mixinPickSlot?: React.ReactNode;
  mixinStatesSlot?: React.ReactNode;
  pseudoRowsSlot?: React.ReactNode;
  styleRowsSlot?: React.ReactNode;
  swatchRowsSlot?: React.ReactNode;
  targetSiblingsSlot?: React.ReactNode;
  tokenOptsSlot?: React.ReactNode;
  usedByRowsSlot?: React.ReactNode;
  onNodeNameCommitted?: (value: string) => void;
  nodeNameCommittedDisabled?: boolean;
  onOverrideSlotClicked?: () => void;
  overrideSlotClickedDisabled?: boolean;
  onResetSlotClicked?: () => void;
  resetSlotClickedDisabled?: boolean;
  onResetModesClicked?: () => void;
  resetModesClickedDisabled?: boolean;
  onFrameModeAdded?: (value: string) => void;
  frameModeAddedDisabled?: boolean;
  onFrameBoundsToggleClicked?: () => void;
  frameBoundsToggleClickedDisabled?: boolean;
  onFrameXChanged?: (value: string) => void;
  frameXChangedDisabled?: boolean;
  onFrameYChanged?: (value: string) => void;
  frameYChangedDisabled?: boolean;
  onFrameWChanged?: (value: string) => void;
  frameWChangedDisabled?: boolean;
  onFrameHChanged?: (value: string) => void;
  frameHChangedDisabled?: boolean;
  onTextValueChanged?: (value: string) => void;
  textValueChangedDisabled?: boolean;
  onCancelAddingClicked?: () => void;
  cancelAddingClickedDisabled?: boolean;
  onStylesToggleClicked?: () => void;
  stylesToggleClickedDisabled?: boolean;
  onStylesAddToggleClicked?: () => void;
  stylesAddToggleClickedDisabled?: boolean;
  onAddStylePropInput?: (value: string) => void;
  addStylePropInputDisabled?: boolean;
  onAddStyleValInput?: (value: string) => void;
  addStyleValInputDisabled?: boolean;
  onAddStyleSubmitted?: () => void;
  addStyleSubmittedDisabled?: boolean;
  onInheritedToggleClicked?: () => void;
  inheritedToggleClickedDisabled?: boolean;
  onPseudoToggleClicked?: () => void;
  pseudoToggleClickedDisabled?: boolean;
  onPseudoAddToggleClicked?: () => void;
  pseudoAddToggleClickedDisabled?: boolean;
  onAddPseudoSelChanged?: (value: string) => void;
  addPseudoSelChangedDisabled?: boolean;
  onAddPseudoPropInput?: (value: string) => void;
  addPseudoPropInputDisabled?: boolean;
  onAddPseudoValInput?: (value: string) => void;
  addPseudoValInputDisabled?: boolean;
  onAddPseudoSubmitted?: () => void;
  addPseudoSubmittedDisabled?: boolean;
  onGlobalToggleClicked?: () => void;
  globalToggleClickedDisabled?: boolean;
  onGlobalAddToggleClicked?: () => void;
  globalAddToggleClickedDisabled?: boolean;
  onAddGlobalTargetInput?: (value: string) => void;
  addGlobalTargetInputDisabled?: boolean;
  onAddGlobalPropInput?: (value: string) => void;
  addGlobalPropInputDisabled?: boolean;
  onAddGlobalValInput?: (value: string) => void;
  addGlobalValInputDisabled?: boolean;
  onAddGlobalSubmitted?: () => void;
  addGlobalSubmittedDisabled?: boolean;
  onAttrsToggleClicked?: () => void;
  attrsToggleClickedDisabled?: boolean;
  onAttrsAddToggleClicked?: () => void;
  attrsAddToggleClickedDisabled?: boolean;
  onAddAttrNameInput?: (value: string) => void;
  addAttrNameInputDisabled?: boolean;
  onAddAttrValInput?: (value: string) => void;
  addAttrValInputDisabled?: boolean;
  onAddAttrSubmitted?: () => void;
  addAttrSubmittedDisabled?: boolean;
  onUsedByToggleClicked?: () => void;
  usedByToggleClickedDisabled?: boolean;
  onMixinCloseClicked?: () => void;
  mixinCloseClickedDisabled?: boolean;
  onMixinDefaultClicked?: () => void;
  mixinDefaultClickedDisabled?: boolean;
  onMixinAddStateToggleClicked?: () => void;
  mixinAddStateToggleClickedDisabled?: boolean;
  onFitAllClicked?: () => void;
  fitAllClickedDisabled?: boolean;
  activeModesRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addAttrBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  addAttrForm?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addGlobalBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  addGlobalForm?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addGlobalRow2?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addPseudoBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  addPseudoForm?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addPseudoRow2?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addStateBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  addStyleBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  addStyleForm?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  atChevClosed?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  atChevOpen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  atCnt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  atLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  attrsAddBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  attrsBody?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  attrsHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  attrsSec?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  attrsToggle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  badgeEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  boundsRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  boundsSec?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  boundsToggle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  closeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  defaultBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  extBanner?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  extendsChip?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fbChevClosed?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fbChevOpen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fbTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fileEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fitBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  glChevClosed?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  glChevOpen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  glCnt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  glLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  globalAddBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  globalBody?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  globalHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  globalSec?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  globalToggle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  hBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.LabelHTMLAttributes<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>;
  hIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  hLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  idInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  idLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  identityRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  implLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  implPills?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  implRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  inhBody?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  inhChevClosed?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  inhChevOpen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  inhLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  inhToggle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  inhWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  mixinBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  mixinHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  mixinHeadRight?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  mixinMeta?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  mixinStatesHost?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  mixinTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modeSelect?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SelectHTMLAttributes<HTMLSelectElement> & React.RefAttributes<HTMLSelectElement>;
  modesAutoBadge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modesHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modesResetBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  modesTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modesWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  newAttrName?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  newAttrVal?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  newGlobalProp?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  newGlobalTarget?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  newGlobalVal?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  newPseudoProp?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  newPseudoVal?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  newStyleProp?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  newStyleVal?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  o1?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  o2?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  o3?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  o4?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  o5?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  o6?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  o7?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  o8?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ovArtLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ovArtboards?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ovFile?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ovHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ovKicker?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ovSwLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ovSwWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ovSwatches?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ovTitleWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  overrideBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  overviewRoot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  panelRoot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  previewStage?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  previewSwatch?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  psChevClosed?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  psChevOpen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  psCnt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  psLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pseudoAddBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  pseudoBody?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pseudoHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pseudoSec?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pseudoSel?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SelectHTMLAttributes<HTMLSelectElement> & React.RefAttributes<HTMLSelectElement>;
  pseudoToggle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  resetBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  reuseChip?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  slotBanner?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  slotBannerBtns?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  slotBannerTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stChevClosed?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stChevOpen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stCnt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stVarPill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stateBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stateMenu?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stylesAddBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  stylesBody?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stylesHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stylesSec?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stylesToggle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  tagBadge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  targetChip?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  textArea?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.TextareaHTMLAttributes<HTMLTextAreaElement> & React.RefAttributes<HTMLTextAreaElement>;
  textLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  textSec?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tokenList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ubChevClosed?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ubChevOpen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ubLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  usedByBody?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  usedBySec?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  usedByToggle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  wBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.LabelHTMLAttributes<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>;
  wIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  wLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  xBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.LabelHTMLAttributes<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>;
  xIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  xLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  yBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.LabelHTMLAttributes<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>;
  yIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  yLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "activeModesRow" | "activeModesSlot" | "activeVariantLabel" | "addAttrBtn" | "addAttrForm" | "addAttrName" | "addAttrNameInputDisabled" | "addAttrSubmittedDisabled" | "addAttrVal" | "addAttrValInputDisabled" | "addGlobalBtn" | "addGlobalForm" | "addGlobalProp" | "addGlobalPropInputDisabled" | "addGlobalRow2" | "addGlobalSubmittedDisabled" | "addGlobalTarget" | "addGlobalTargetInputDisabled" | "addGlobalTargetPlaceholder" | "addGlobalVal" | "addGlobalValInputDisabled" | "addPseudoBtn" | "addPseudoForm" | "addPseudoProp" | "addPseudoPropInputDisabled" | "addPseudoRow2" | "addPseudoSel" | "addPseudoSelChangedDisabled" | "addPseudoSubmittedDisabled" | "addPseudoVal" | "addPseudoValInputDisabled" | "addStateBtn" | "addStyleBtn" | "addStyleForm" | "addStyleProp" | "addStylePropInputDisabled" | "addStyleSubmittedDisabled" | "addStyleVal" | "addStyleValInputDisabled" | "addingAttr" | "addingGlobal" | "addingPseudo" | "addingStyle" | "artboardRowsSlot" | "atChevClosed" | "atChevOpen" | "atCnt" | "atLbl" | "attrRowsSlot" | "attrsAddBtn" | "attrsAddToggleClickedDisabled" | "attrsBody" | "attrsCountText" | "attrsHead" | "attrsHeading" | "attrsOpen" | "attrsSec" | "attrsToggle" | "attrsToggleClickedDisabled" | "availableModesSlot" | "badgeEl" | "boundsRow" | "boundsSec" | "boundsToggle" | "canAddAttr" | "canAddFrameMode" | "canAddGlobal" | "canAddMixinState" | "canAddPseudo" | "canAddStyle" | "canOverrideSlot" | "canResetModes" | "canResetSlot" | "cancelAddingClickedDisabled" | "children" | "className" | "closeBtn" | "defaultBtn" | "extBanner" | "extendsChip" | "externalText" | "fbChevClosed" | "fbChevOpen" | "fbTitle" | "fileEl" | "fitAllClickedDisabled" | "fitBtn" | "frameBoundsDisabled" | "frameBoundsOpen" | "frameBoundsToggleClickedDisabled" | "frameH" | "frameHChangedDisabled" | "frameModeAddedDisabled" | "frameW" | "frameWChangedDisabled" | "frameX" | "frameXChangedDisabled" | "frameY" | "frameYChangedDisabled" | "glChevClosed" | "glChevOpen" | "glCnt" | "glLbl" | "globalAddBtn" | "globalAddToggleClickedDisabled" | "globalBody" | "globalCountText" | "globalHead" | "globalHeading" | "globalOpen" | "globalRowsSlot" | "globalSec" | "globalToggle" | "globalToggleClickedDisabled" | "hBox" | "hIn" | "hLbl" | "hasActiveModes" | "hasActiveVariantBadge" | "hasExternal" | "hasFrameBounds" | "hasFrameModes" | "hasImplements" | "hasInherited" | "hasMixinExtends" | "hasMixinTarget" | "hasNodeTag" | "hasOverviewArtboards" | "hasOverviewSwatches" | "hasSlotBanner" | "hasTextEditor" | "idInput" | "idLbl" | "identityDisabled" | "identityRow" | "implLbl" | "implPills" | "implRow" | "implementsContract" | "inhBody" | "inhChevClosed" | "inhChevOpen" | "inhLbl" | "inhToggle" | "inhWrap" | "inheritedRowsSlot" | "inheritedToggleClickedDisabled" | "inheritedToggleLabel" | "mixinAddStateToggleClickedDisabled" | "mixinBadge" | "mixinBox" | "mixinCloseClickedDisabled" | "mixinDefaultActive" | "mixinDefaultClickedDisabled" | "mixinExtendsText" | "mixinFileLabel" | "mixinHead" | "mixinHeadRight" | "mixinMeta" | "mixinName" | "mixinPickSlot" | "mixinPickerOpen" | "mixinReuseText" | "mixinReuseWarn" | "mixinStatesHost" | "mixinStatesSlot" | "mixinSwatchText" | "mixinTarget" | "mixinTitle" | "modeSelect" | "modesAutoBadge" | "modesHead" | "modesResetBtn" | "modesTitle" | "modesWrap" | "newAttrName" | "newAttrVal" | "newGlobalProp" | "newGlobalTarget" | "newGlobalVal" | "newPseudoProp" | "newPseudoVal" | "newStyleProp" | "newStyleVal" | "nodeName" | "nodeNameCommittedDisabled" | "nodeTag" | "o1" | "o2" | "o3" | "o4" | "o5" | "o6" | "o7" | "o8" | "onAddAttrNameInput" | "onAddAttrSubmitted" | "onAddAttrValInput" | "onAddGlobalPropInput" | "onAddGlobalSubmitted" | "onAddGlobalTargetInput" | "onAddGlobalValInput" | "onAddPseudoPropInput" | "onAddPseudoSelChanged" | "onAddPseudoSubmitted" | "onAddPseudoValInput" | "onAddStylePropInput" | "onAddStyleSubmitted" | "onAddStyleValInput" | "onAttrsAddToggleClicked" | "onAttrsToggleClicked" | "onCancelAddingClicked" | "onFitAllClicked" | "onFrameBoundsToggleClicked" | "onFrameHChanged" | "onFrameModeAdded" | "onFrameWChanged" | "onFrameXChanged" | "onFrameYChanged" | "onGlobalAddToggleClicked" | "onGlobalToggleClicked" | "onInheritedToggleClicked" | "onMixinAddStateToggleClicked" | "onMixinCloseClicked" | "onMixinDefaultClicked" | "onNodeNameCommitted" | "onOverrideSlotClicked" | "onPseudoAddToggleClicked" | "onPseudoToggleClicked" | "onResetModesClicked" | "onResetSlotClicked" | "onStylesAddToggleClicked" | "onStylesToggleClicked" | "onTextValueChanged" | "onUsedByToggleClicked" | "ovArtLbl" | "ovArtboards" | "ovFile" | "ovHead" | "ovKicker" | "ovSwLbl" | "ovSwWrap" | "ovSwatches" | "ovTitleWrap" | "overrideBtn" | "overrideSlotClickedDisabled" | "overviewArtboardsLabel" | "overviewFileLabel" | "overviewRoot" | "overviewSwatchesLabel" | "panelRoot" | "pcStyle" | "previewStage" | "previewSwatch" | "psChevClosed" | "psChevOpen" | "psCnt" | "psLbl" | "pseudoAddBtn" | "pseudoAddToggleClickedDisabled" | "pseudoBody" | "pseudoCountText" | "pseudoHead" | "pseudoHeading" | "pseudoOpen" | "pseudoRowsSlot" | "pseudoSec" | "pseudoSel" | "pseudoToggle" | "pseudoToggleClickedDisabled" | "resetBtn" | "resetModesClickedDisabled" | "resetSlotClickedDisabled" | "reuseChip" | "root" | "showAttrsSection" | "showEditor" | "showGlobalSection" | "showIdentity" | "showInherited" | "showMixin" | "showOverview" | "showPseudoSection" | "showStylesSection" | "showUsedBySection" | "slotBanner" | "slotBannerBtns" | "slotBannerTitle" | "slotTitle" | "stChevClosed" | "stChevOpen" | "stCnt" | "stLbl" | "stVarPill" | "stateBar" | "stateMenu" | "style" | "styleRowsSlot" | "stylesAddBtn" | "stylesAddToggleClickedDisabled" | "stylesBody" | "stylesCountText" | "stylesHead" | "stylesHeading" | "stylesOpen" | "stylesSec" | "stylesToggle" | "stylesToggleClickedDisabled" | "swatchBg" | "swatchBorder" | "swatchBorderColor" | "swatchBorderStyle" | "swatchBorderWidth" | "swatchColor" | "swatchFontSize" | "swatchFontWeight" | "swatchLetterSpacing" | "swatchLineHeight" | "swatchOpacity" | "swatchPadding" | "swatchRadius" | "swatchRowsSlot" | "swatchShadow" | "tagBadge" | "targetChip" | "targetSiblingsSlot" | "textArea" | "textDisabled" | "textLbl" | "textSec" | "textValue" | "textValueChangedDisabled" | "tokenList" | "tokenListId" | "tokenOptsSlot" | "ubChevClosed" | "ubChevOpen" | "ubLbl" | "usedByBody" | "usedByHeading" | "usedByOpen" | "usedByRowsSlot" | "usedBySec" | "usedByToggle" | "usedByToggleClickedDisabled" | "wBox" | "wIn" | "wLbl" | "xBox" | "xIn" | "xLbl" | "yBox" | "yIn" | "yLbl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PcPropertiesView = React.forwardRef<HTMLElement, BasePcPropertiesViewProps>(function _PcPropertiesView(props, ref) {
  const _activeModesRowTag = (props.activeModesRow?.as ?? "div") as React.ElementType;
  const _addAttrBtnTag = (props.addAttrBtn?.as ?? "button") as React.ElementType;
  const _addAttrFormTag = (props.addAttrForm?.as ?? "div") as React.ElementType;
  const _addGlobalBtnTag = (props.addGlobalBtn?.as ?? "button") as React.ElementType;
  const _addGlobalFormTag = (props.addGlobalForm?.as ?? "div") as React.ElementType;
  const _addGlobalRow2Tag = (props.addGlobalRow2?.as ?? "div") as React.ElementType;
  const _addPseudoBtnTag = (props.addPseudoBtn?.as ?? "button") as React.ElementType;
  const _addPseudoFormTag = (props.addPseudoForm?.as ?? "div") as React.ElementType;
  const _addPseudoRow2Tag = (props.addPseudoRow2?.as ?? "div") as React.ElementType;
  const _addStateBtnTag = (props.addStateBtn?.as ?? "button") as React.ElementType;
  const _addStyleBtnTag = (props.addStyleBtn?.as ?? "button") as React.ElementType;
  const _addStyleFormTag = (props.addStyleForm?.as ?? "div") as React.ElementType;
  const _atChevClosedTag = (props.atChevClosed?.as ?? "span") as React.ElementType;
  const _atChevOpenTag = (props.atChevOpen?.as ?? "span") as React.ElementType;
  const _atCntTag = (props.atCnt?.as ?? "span") as React.ElementType;
  const _atLblTag = (props.atLbl?.as ?? "span") as React.ElementType;
  const _attrsAddBtnTag = (props.attrsAddBtn?.as ?? "button") as React.ElementType;
  const _attrsBodyTag = (props.attrsBody?.as ?? "div") as React.ElementType;
  const _attrsHeadTag = (props.attrsHead?.as ?? "div") as React.ElementType;
  const _attrsSecTag = (props.attrsSec?.as ?? "section") as React.ElementType;
  const _attrsToggleTag = (props.attrsToggle?.as ?? "button") as React.ElementType;
  const _badgeElTag = (props.badgeEl?.as ?? "span") as React.ElementType;
  const _boundsRowTag = (props.boundsRow?.as ?? "div") as React.ElementType;
  const _boundsSecTag = (props.boundsSec?.as ?? "section") as React.ElementType;
  const _boundsToggleTag = (props.boundsToggle?.as ?? "button") as React.ElementType;
  const _closeBtnTag = (props.closeBtn?.as ?? "button") as React.ElementType;
  const _defaultBtnTag = (props.defaultBtn?.as ?? "button") as React.ElementType;
  const _extBannerTag = (props.extBanner?.as ?? "div") as React.ElementType;
  const _extendsChipTag = (props.extendsChip?.as ?? "span") as React.ElementType;
  const _fbChevClosedTag = (props.fbChevClosed?.as ?? "span") as React.ElementType;
  const _fbChevOpenTag = (props.fbChevOpen?.as ?? "span") as React.ElementType;
  const _fbTitleTag = (props.fbTitle?.as ?? "span") as React.ElementType;
  const _fileElTag = (props.fileEl?.as ?? "span") as React.ElementType;
  const _fitBtnTag = (props.fitBtn?.as ?? "button") as React.ElementType;
  const _glChevClosedTag = (props.glChevClosed?.as ?? "span") as React.ElementType;
  const _glChevOpenTag = (props.glChevOpen?.as ?? "span") as React.ElementType;
  const _glCntTag = (props.glCnt?.as ?? "span") as React.ElementType;
  const _glLblTag = (props.glLbl?.as ?? "span") as React.ElementType;
  const _globalAddBtnTag = (props.globalAddBtn?.as ?? "button") as React.ElementType;
  const _globalBodyTag = (props.globalBody?.as ?? "div") as React.ElementType;
  const _globalHeadTag = (props.globalHead?.as ?? "div") as React.ElementType;
  const _globalSecTag = (props.globalSec?.as ?? "section") as React.ElementType;
  const _globalToggleTag = (props.globalToggle?.as ?? "button") as React.ElementType;
  const _hBoxTag = (props.hBox?.as ?? "label") as React.ElementType;
  const _hInTag = (props.hIn?.as ?? "input") as React.ElementType;
  const _hLblTag = (props.hLbl?.as ?? "span") as React.ElementType;
  const _idInputTag = (props.idInput?.as ?? "input") as React.ElementType;
  const _idLblTag = (props.idLbl?.as ?? "span") as React.ElementType;
  const _identityRowTag = (props.identityRow?.as ?? "div") as React.ElementType;
  const _implLblTag = (props.implLbl?.as ?? "span") as React.ElementType;
  const _implPillsTag = (props.implPills?.as ?? "div") as React.ElementType;
  const _implRowTag = (props.implRow?.as ?? "div") as React.ElementType;
  const _inhBodyTag = (props.inhBody?.as ?? "div") as React.ElementType;
  const _inhChevClosedTag = (props.inhChevClosed?.as ?? "span") as React.ElementType;
  const _inhChevOpenTag = (props.inhChevOpen?.as ?? "span") as React.ElementType;
  const _inhLblTag = (props.inhLbl?.as ?? "span") as React.ElementType;
  const _inhToggleTag = (props.inhToggle?.as ?? "button") as React.ElementType;
  const _inhWrapTag = (props.inhWrap?.as ?? "div") as React.ElementType;
  const _mixinBoxTag = (props.mixinBox?.as ?? "div") as React.ElementType;
  const _mixinHeadTag = (props.mixinHead?.as ?? "div") as React.ElementType;
  const _mixinHeadRightTag = (props.mixinHeadRight?.as ?? "div") as React.ElementType;
  const _mixinMetaTag = (props.mixinMeta?.as ?? "div") as React.ElementType;
  const _mixinStatesHostTag = (props.mixinStatesHost?.as ?? "div") as React.ElementType;
  const _mixinTitleTag = (props.mixinTitle?.as ?? "span") as React.ElementType;
  const _modeSelectTag = (props.modeSelect?.as ?? "select") as React.ElementType;
  const _modesAutoBadgeTag = (props.modesAutoBadge?.as ?? "span") as React.ElementType;
  const _modesHeadTag = (props.modesHead?.as ?? "div") as React.ElementType;
  const _modesResetBtnTag = (props.modesResetBtn?.as ?? "button") as React.ElementType;
  const _modesTitleTag = (props.modesTitle?.as ?? "span") as React.ElementType;
  const _modesWrapTag = (props.modesWrap?.as ?? "div") as React.ElementType;
  const _newAttrNameTag = (props.newAttrName?.as ?? "input") as React.ElementType;
  const _newAttrValTag = (props.newAttrVal?.as ?? "input") as React.ElementType;
  const _newGlobalPropTag = (props.newGlobalProp?.as ?? "input") as React.ElementType;
  const _newGlobalTargetTag = (props.newGlobalTarget?.as ?? "input") as React.ElementType;
  const _newGlobalValTag = (props.newGlobalVal?.as ?? "input") as React.ElementType;
  const _newPseudoPropTag = (props.newPseudoProp?.as ?? "input") as React.ElementType;
  const _newPseudoValTag = (props.newPseudoVal?.as ?? "input") as React.ElementType;
  const _newStylePropTag = (props.newStyleProp?.as ?? "input") as React.ElementType;
  const _newStyleValTag = (props.newStyleVal?.as ?? "input") as React.ElementType;
  const _o1Tag = (props.o1?.as ?? "option") as React.ElementType;
  const _o2Tag = (props.o2?.as ?? "option") as React.ElementType;
  const _o3Tag = (props.o3?.as ?? "option") as React.ElementType;
  const _o4Tag = (props.o4?.as ?? "option") as React.ElementType;
  const _o5Tag = (props.o5?.as ?? "option") as React.ElementType;
  const _o6Tag = (props.o6?.as ?? "option") as React.ElementType;
  const _o7Tag = (props.o7?.as ?? "option") as React.ElementType;
  const _o8Tag = (props.o8?.as ?? "option") as React.ElementType;
  const _ovArtLblTag = (props.ovArtLbl?.as ?? "div") as React.ElementType;
  const _ovArtboardsTag = (props.ovArtboards?.as ?? "div") as React.ElementType;
  const _ovFileTag = (props.ovFile?.as ?? "span") as React.ElementType;
  const _ovHeadTag = (props.ovHead?.as ?? "div") as React.ElementType;
  const _ovKickerTag = (props.ovKicker?.as ?? "span") as React.ElementType;
  const _ovSwLblTag = (props.ovSwLbl?.as ?? "div") as React.ElementType;
  const _ovSwWrapTag = (props.ovSwWrap?.as ?? "div") as React.ElementType;
  const _ovSwatchesTag = (props.ovSwatches?.as ?? "div") as React.ElementType;
  const _ovTitleWrapTag = (props.ovTitleWrap?.as ?? "div") as React.ElementType;
  const _overrideBtnTag = (props.overrideBtn?.as ?? "button") as React.ElementType;
  const _overviewRootTag = (props.overviewRoot?.as ?? "div") as React.ElementType;
  const _panelRootTag = (props.panelRoot?.as ?? "div") as React.ElementType;
  const _previewStageTag = (props.previewStage?.as ?? "div") as React.ElementType;
  const _previewSwatchTag = (props.previewSwatch?.as ?? "div") as React.ElementType;
  const _psChevClosedTag = (props.psChevClosed?.as ?? "span") as React.ElementType;
  const _psChevOpenTag = (props.psChevOpen?.as ?? "span") as React.ElementType;
  const _psCntTag = (props.psCnt?.as ?? "span") as React.ElementType;
  const _psLblTag = (props.psLbl?.as ?? "span") as React.ElementType;
  const _pseudoAddBtnTag = (props.pseudoAddBtn?.as ?? "button") as React.ElementType;
  const _pseudoBodyTag = (props.pseudoBody?.as ?? "div") as React.ElementType;
  const _pseudoHeadTag = (props.pseudoHead?.as ?? "div") as React.ElementType;
  const _pseudoSecTag = (props.pseudoSec?.as ?? "section") as React.ElementType;
  const _pseudoSelTag = (props.pseudoSel?.as ?? "select") as React.ElementType;
  const _pseudoToggleTag = (props.pseudoToggle?.as ?? "button") as React.ElementType;
  const _resetBtnTag = (props.resetBtn?.as ?? "button") as React.ElementType;
  const _reuseChipTag = (props.reuseChip?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _slotBannerTag = (props.slotBanner?.as ?? "div") as React.ElementType;
  const _slotBannerBtnsTag = (props.slotBannerBtns?.as ?? "div") as React.ElementType;
  const _slotBannerTitleTag = (props.slotBannerTitle?.as ?? "div") as React.ElementType;
  const _stChevClosedTag = (props.stChevClosed?.as ?? "span") as React.ElementType;
  const _stChevOpenTag = (props.stChevOpen?.as ?? "span") as React.ElementType;
  const _stCntTag = (props.stCnt?.as ?? "span") as React.ElementType;
  const _stLblTag = (props.stLbl?.as ?? "span") as React.ElementType;
  const _stVarPillTag = (props.stVarPill?.as ?? "span") as React.ElementType;
  const _stateBarTag = (props.stateBar?.as ?? "div") as React.ElementType;
  const _stateMenuTag = (props.stateMenu?.as ?? "div") as React.ElementType;
  const _stylesAddBtnTag = (props.stylesAddBtn?.as ?? "button") as React.ElementType;
  const _stylesBodyTag = (props.stylesBody?.as ?? "div") as React.ElementType;
  const _stylesHeadTag = (props.stylesHead?.as ?? "div") as React.ElementType;
  const _stylesSecTag = (props.stylesSec?.as ?? "section") as React.ElementType;
  const _stylesToggleTag = (props.stylesToggle?.as ?? "button") as React.ElementType;
  const _tagBadgeTag = (props.tagBadge?.as ?? "span") as React.ElementType;
  const _targetChipTag = (props.targetChip?.as ?? "span") as React.ElementType;
  const _textAreaTag = (props.textArea?.as ?? "textarea") as React.ElementType;
  const _textLblTag = (props.textLbl?.as ?? "span") as React.ElementType;
  const _textSecTag = (props.textSec?.as ?? "div") as React.ElementType;
  const _tokenListTag = (props.tokenList?.as ?? "datalist") as React.ElementType;
  const _ubChevClosedTag = (props.ubChevClosed?.as ?? "span") as React.ElementType;
  const _ubChevOpenTag = (props.ubChevOpen?.as ?? "span") as React.ElementType;
  const _ubLblTag = (props.ubLbl?.as ?? "span") as React.ElementType;
  const _usedByBodyTag = (props.usedByBody?.as ?? "div") as React.ElementType;
  const _usedBySecTag = (props.usedBySec?.as ?? "section") as React.ElementType;
  const _usedByToggleTag = (props.usedByToggle?.as ?? "button") as React.ElementType;
  const _wBoxTag = (props.wBox?.as ?? "label") as React.ElementType;
  const _wInTag = (props.wIn?.as ?? "input") as React.ElementType;
  const _wLblTag = (props.wLbl?.as ?? "span") as React.ElementType;
  const _xBoxTag = (props.xBox?.as ?? "label") as React.ElementType;
  const _xInTag = (props.xIn?.as ?? "input") as React.ElementType;
  const _xLblTag = (props.xLbl?.as ?? "span") as React.ElementType;
  const _yBoxTag = (props.yBox?.as ?? "label") as React.ElementType;
  const _yInTag = (props.yIn?.as ?? "input") as React.ElementType;
  const _yLblTag = (props.yLbl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_PcPropertiesView_div_8d972ffd_0", props.showMixin ? "v-showMixin" : "", props.showEditor ? "v-showEditor" : "", props.showOverview ? "v-showOverview" : "", props.showIdentity ? "v-showIdentity" : "", props.hasNodeTag ? "v-hasNodeTag" : "", props.hasExternal ? "v-hasExternal" : "", props.hasSlotBanner ? "v-hasSlotBanner" : "", props.canOverrideSlot ? "v-canOverrideSlot" : "", props.canResetSlot ? "v-canResetSlot" : "", props.hasImplements ? "v-hasImplements" : "", props.hasFrameModes ? "v-hasFrameModes" : "", props.hasActiveModes ? "v-hasActiveModes" : "", props.canResetModes ? "v-canResetModes" : "", props.canAddFrameMode ? "v-canAddFrameMode" : "", props.hasFrameBounds ? "v-hasFrameBounds" : "", props.frameBoundsOpen ? "v-frameBoundsOpen" : "", props.hasTextEditor ? "v-hasTextEditor" : "", props.showStylesSection ? "v-showStylesSection" : "", props.canAddStyle ? "v-canAddStyle" : "", props.stylesOpen ? "v-stylesOpen" : "", props.addingStyle ? "v-addingStyle" : "", props.hasActiveVariantBadge ? "v-hasActiveVariantBadge" : "", props.hasInherited ? "v-hasInherited" : "", props.showInherited ? "v-showInherited" : "", props.showPseudoSection ? "v-showPseudoSection" : "", props.canAddPseudo ? "v-canAddPseudo" : "", props.pseudoOpen ? "v-pseudoOpen" : "", props.addingPseudo ? "v-addingPseudo" : "", props.showGlobalSection ? "v-showGlobalSection" : "", props.canAddGlobal ? "v-canAddGlobal" : "", props.globalOpen ? "v-globalOpen" : "", props.addingGlobal ? "v-addingGlobal" : "", props.showAttrsSection ? "v-showAttrsSection" : "", props.canAddAttr ? "v-canAddAttr" : "", props.attrsOpen ? "v-attrsOpen" : "", props.addingAttr ? "v-addingAttr" : "", props.showUsedBySection ? "v-showUsedBySection" : "", props.usedByOpen ? "v-usedByOpen" : "", props.mixinDefaultActive ? "v-mixinDefaultActive" : "", props.hasMixinTarget ? "v-hasMixinTarget" : "", props.hasMixinExtends ? "v-hasMixinExtends" : "", props.mixinReuseWarn ? "v-mixinReuseWarn" : "", props.canAddMixinState ? "v-canAddMixinState" : "", props.mixinPickerOpen ? "v-mixinPickerOpen" : "", props.hasOverviewArtboards ? "v-hasOverviewArtboards" : "", props.hasOverviewSwatches ? "v-hasOverviewSwatches" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.swatchBg !== undefined ? { "--pc-swatchBg": props.swatchBg } : {}),
    ...(props.swatchBorder !== undefined ? { "--pc-swatchBorder": props.swatchBorder } : {}),
    ...(props.swatchBorderColor !== undefined ? { "--pc-swatchBorderColor": props.swatchBorderColor } : {}),
    ...(props.swatchBorderStyle !== undefined ? { "--pc-swatchBorderStyle": props.swatchBorderStyle } : {}),
    ...(props.swatchBorderWidth !== undefined ? { "--pc-swatchBorderWidth": props.swatchBorderWidth } : {}),
    ...(props.swatchColor !== undefined ? { "--pc-swatchColor": props.swatchColor } : {}),
    ...(props.swatchFontSize !== undefined ? { "--pc-swatchFontSize": props.swatchFontSize } : {}),
    ...(props.swatchFontWeight !== undefined ? { "--pc-swatchFontWeight": props.swatchFontWeight } : {}),
    ...(props.swatchLetterSpacing !== undefined ? { "--pc-swatchLetterSpacing": props.swatchLetterSpacing } : {}),
    ...(props.swatchLineHeight !== undefined ? { "--pc-swatchLineHeight": props.swatchLineHeight } : {}),
    ...(props.swatchOpacity !== undefined ? { "--pc-swatchOpacity": props.swatchOpacity } : {}),
    ...(props.swatchPadding !== undefined ? { "--pc-swatchPadding": props.swatchPadding } : {}),
    ...(props.swatchRadius !== undefined ? { "--pc-swatchRadius": props.swatchRadius } : {}),
    ...(props.swatchShadow !== undefined ? { "--pc-swatchShadow": props.swatchShadow } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "activeModesRow", "activeModesSlot", "activeVariantLabel", "addAttrBtn", "addAttrForm", "addAttrName", "addAttrNameInputDisabled", "addAttrSubmittedDisabled", "addAttrVal", "addAttrValInputDisabled", "addGlobalBtn", "addGlobalForm", "addGlobalProp", "addGlobalPropInputDisabled", "addGlobalRow2", "addGlobalSubmittedDisabled", "addGlobalTarget", "addGlobalTargetInputDisabled", "addGlobalTargetPlaceholder", "addGlobalVal", "addGlobalValInputDisabled", "addPseudoBtn", "addPseudoForm", "addPseudoProp", "addPseudoPropInputDisabled", "addPseudoRow2", "addPseudoSel", "addPseudoSelChangedDisabled", "addPseudoSubmittedDisabled", "addPseudoVal", "addPseudoValInputDisabled", "addStateBtn", "addStyleBtn", "addStyleForm", "addStyleProp", "addStylePropInputDisabled", "addStyleSubmittedDisabled", "addStyleVal", "addStyleValInputDisabled", "addingAttr", "addingGlobal", "addingPseudo", "addingStyle", "artboardRowsSlot", "atChevClosed", "atChevOpen", "atCnt", "atLbl", "attrRowsSlot", "attrsAddBtn", "attrsAddToggleClickedDisabled", "attrsBody", "attrsCountText", "attrsHead", "attrsHeading", "attrsOpen", "attrsSec", "attrsToggle", "attrsToggleClickedDisabled", "availableModesSlot", "badgeEl", "boundsRow", "boundsSec", "boundsToggle", "canAddAttr", "canAddFrameMode", "canAddGlobal", "canAddMixinState", "canAddPseudo", "canAddStyle", "canOverrideSlot", "canResetModes", "canResetSlot", "cancelAddingClickedDisabled", "children", "className", "closeBtn", "defaultBtn", "extBanner", "extendsChip", "externalText", "fbChevClosed", "fbChevOpen", "fbTitle", "fileEl", "fitAllClickedDisabled", "fitBtn", "frameBoundsDisabled", "frameBoundsOpen", "frameBoundsToggleClickedDisabled", "frameH", "frameHChangedDisabled", "frameModeAddedDisabled", "frameW", "frameWChangedDisabled", "frameX", "frameXChangedDisabled", "frameY", "frameYChangedDisabled", "glChevClosed", "glChevOpen", "glCnt", "glLbl", "globalAddBtn", "globalAddToggleClickedDisabled", "globalBody", "globalCountText", "globalHead", "globalHeading", "globalOpen", "globalRowsSlot", "globalSec", "globalToggle", "globalToggleClickedDisabled", "hBox", "hIn", "hLbl", "hasActiveModes", "hasActiveVariantBadge", "hasExternal", "hasFrameBounds", "hasFrameModes", "hasImplements", "hasInherited", "hasMixinExtends", "hasMixinTarget", "hasNodeTag", "hasOverviewArtboards", "hasOverviewSwatches", "hasSlotBanner", "hasTextEditor", "idInput", "idLbl", "identityDisabled", "identityRow", "implLbl", "implPills", "implRow", "implementsContract", "inhBody", "inhChevClosed", "inhChevOpen", "inhLbl", "inhToggle", "inhWrap", "inheritedRowsSlot", "inheritedToggleClickedDisabled", "inheritedToggleLabel", "mixinAddStateToggleClickedDisabled", "mixinBadge", "mixinBox", "mixinCloseClickedDisabled", "mixinDefaultActive", "mixinDefaultClickedDisabled", "mixinExtendsText", "mixinFileLabel", "mixinHead", "mixinHeadRight", "mixinMeta", "mixinName", "mixinPickSlot", "mixinPickerOpen", "mixinReuseText", "mixinReuseWarn", "mixinStatesHost", "mixinStatesSlot", "mixinSwatchText", "mixinTarget", "mixinTitle", "modeSelect", "modesAutoBadge", "modesHead", "modesResetBtn", "modesTitle", "modesWrap", "newAttrName", "newAttrVal", "newGlobalProp", "newGlobalTarget", "newGlobalVal", "newPseudoProp", "newPseudoVal", "newStyleProp", "newStyleVal", "nodeName", "nodeNameCommittedDisabled", "nodeTag", "o1", "o2", "o3", "o4", "o5", "o6", "o7", "o8", "onAddAttrNameInput", "onAddAttrSubmitted", "onAddAttrValInput", "onAddGlobalPropInput", "onAddGlobalSubmitted", "onAddGlobalTargetInput", "onAddGlobalValInput", "onAddPseudoPropInput", "onAddPseudoSelChanged", "onAddPseudoSubmitted", "onAddPseudoValInput", "onAddStylePropInput", "onAddStyleSubmitted", "onAddStyleValInput", "onAttrsAddToggleClicked", "onAttrsToggleClicked", "onCancelAddingClicked", "onFitAllClicked", "onFrameBoundsToggleClicked", "onFrameHChanged", "onFrameModeAdded", "onFrameWChanged", "onFrameXChanged", "onFrameYChanged", "onGlobalAddToggleClicked", "onGlobalToggleClicked", "onInheritedToggleClicked", "onMixinAddStateToggleClicked", "onMixinCloseClicked", "onMixinDefaultClicked", "onNodeNameCommitted", "onOverrideSlotClicked", "onPseudoAddToggleClicked", "onPseudoToggleClicked", "onResetModesClicked", "onResetSlotClicked", "onStylesAddToggleClicked", "onStylesToggleClicked", "onTextValueChanged", "onUsedByToggleClicked", "ovArtLbl", "ovArtboards", "ovFile", "ovHead", "ovKicker", "ovSwLbl", "ovSwWrap", "ovSwatches", "ovTitleWrap", "overrideBtn", "overrideSlotClickedDisabled", "overviewArtboardsLabel", "overviewFileLabel", "overviewRoot", "overviewSwatchesLabel", "panelRoot", "pcStyle", "previewStage", "previewSwatch", "psChevClosed", "psChevOpen", "psCnt", "psLbl", "pseudoAddBtn", "pseudoAddToggleClickedDisabled", "pseudoBody", "pseudoCountText", "pseudoHead", "pseudoHeading", "pseudoOpen", "pseudoRowsSlot", "pseudoSec", "pseudoSel", "pseudoToggle", "pseudoToggleClickedDisabled", "resetBtn", "resetModesClickedDisabled", "resetSlotClickedDisabled", "reuseChip", "root", "showAttrsSection", "showEditor", "showGlobalSection", "showIdentity", "showInherited", "showMixin", "showOverview", "showPseudoSection", "showStylesSection", "showUsedBySection", "slotBanner", "slotBannerBtns", "slotBannerTitle", "slotTitle", "stChevClosed", "stChevOpen", "stCnt", "stLbl", "stVarPill", "stateBar", "stateMenu", "style", "styleRowsSlot", "stylesAddBtn", "stylesAddToggleClickedDisabled", "stylesBody", "stylesCountText", "stylesHead", "stylesHeading", "stylesOpen", "stylesSec", "stylesToggle", "stylesToggleClickedDisabled", "swatchBg", "swatchBorder", "swatchBorderColor", "swatchBorderStyle", "swatchBorderWidth", "swatchColor", "swatchFontSize", "swatchFontWeight", "swatchLetterSpacing", "swatchLineHeight", "swatchOpacity", "swatchPadding", "swatchRadius", "swatchRowsSlot", "swatchShadow", "tagBadge", "targetChip", "targetSiblingsSlot", "textArea", "textDisabled", "textLbl", "textSec", "textValue", "textValueChangedDisabled", "tokenList", "tokenListId", "tokenOptsSlot", "ubChevClosed", "ubChevOpen", "ubLbl", "usedByBody", "usedByHeading", "usedByOpen", "usedByRowsSlot", "usedBySec", "usedByToggle", "usedByToggleClickedDisabled", "wBox", "wIn", "wLbl", "xBox", "xIn", "xLbl", "yBox", "yIn", "yLbl"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_mixinBoxTag data-testid="pc-style-mixin-inspector" {..._omit(props.mixinBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_10779e89_0", props.mixinBox?.className].filter(Boolean).join(" ")}>
          {props.mixinBox?.children !== undefined ? props.mixinBox.children : (<>
            <_mixinHeadTag {..._omit(props.mixinHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_4dd486a4_0", props.mixinHead?.className].filter(Boolean).join(" ")}>
              {props.mixinHead?.children !== undefined ? props.mixinHead.children : (<>
                <_mixinTitleTag {..._omit(props.mixinTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_2613742a_0", props.mixinTitle?.className].filter(Boolean).join(" ")}>
                  {props.mixinTitle?.children !== undefined ? props.mixinTitle.children : (<>
                    {props.mixinName ?? ""}
                  </>)}
                </_mixinTitleTag>
                <_mixinHeadRightTag {..._omit(props.mixinHeadRight as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_b8a61d15_0", props.mixinHeadRight?.className].filter(Boolean).join(" ")}>
                  {props.mixinHeadRight?.children !== undefined ? props.mixinHeadRight.children : (<>
                    <_badgeElTag {..._omit(props.badgeEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_77250e17_0", props.badgeEl?.className].filter(Boolean).join(" ")}>
                      {props.badgeEl?.children !== undefined ? props.badgeEl.children : (<>
                        {props.mixinBadge ?? "style"}
                      </>)}
                    </_badgeElTag>
                    <_closeBtnTag aria-label="Close style inspector" data-testid="pc-style-mixin-close" title="Close style inspector" type="button" onClick={() => { if (!props.mixinCloseClickedDisabled) props.onMixinCloseClicked?.(); }} disabled={Boolean(props.mixinCloseClickedDisabled)} {..._omit(props.closeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_2b3122bf_0", props.closeBtn?.className].filter(Boolean).join(" ")}>
                      {props.closeBtn?.children !== undefined ? props.closeBtn.children : (<>
                        <icons.IconClose $$scopeClassName="_pc_inst_c77b7577_0" size="xs" />
                      </>)}
                    </_closeBtnTag>
                  </>)}
                </_mixinHeadRightTag>
              </>)}
            </_mixinHeadTag>
            <_mixinMetaTag {..._omit(props.mixinMeta as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_904f8247_0", props.mixinMeta?.className].filter(Boolean).join(" ")}>
              {props.mixinMeta?.children !== undefined ? props.mixinMeta.children : (<>
                <_fileElTag {..._omit(props.fileEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_0f6321f1_0", props.fileEl?.className].filter(Boolean).join(" ")}>
                  {props.fileEl?.children !== undefined ? props.fileEl.children : (<>
                    {props.mixinFileLabel ?? ""}
                  </>)}
                </_fileElTag>
                <_targetChipTag {..._omit(props.targetChip as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_faf7b465_0", props.targetChip?.className].filter(Boolean).join(" ")}>
                  {props.targetChip?.children !== undefined ? props.targetChip.children : (<>
                    {props.mixinTarget ?? ""}
                  </>)}
                </_targetChipTag>
                <_reuseChipTag data-testid="pc-style-mixin-reuse-chip" {..._omit(props.reuseChip as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_b84e8d58_0", props.reuseChip?.className].filter(Boolean).join(" ")}>
                  {props.reuseChip?.children !== undefined ? props.reuseChip.children : (<>
                    {props.mixinReuseText ?? ""}
                  </>)}
                </_reuseChipTag>
                <_extendsChipTag {..._omit(props.extendsChip as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_1c893dc9_0", props.extendsChip?.className].filter(Boolean).join(" ")}>
                  {props.extendsChip?.children !== undefined ? props.extendsChip.children : (<>
                    {props.mixinExtendsText ?? ""}
                  </>)}
                </_extendsChipTag>
              </>)}
            </_mixinMetaTag>
            <_previewStageTag data-testid="pc-style-mixin-preview-stage" {..._omit(props.previewStage as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_1efb9fab_0", props.previewStage?.className].filter(Boolean).join(" ")}>
              {props.previewStage?.children !== undefined ? props.previewStage.children : (<>
                <_previewSwatchTag data-testid="pc-style-mixin-preview-swatch" {..._omit(props.previewSwatch as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_368eb8c5_0", props.previewSwatch?.className].filter(Boolean).join(" ")}>
                  {props.previewSwatch?.children !== undefined ? props.previewSwatch.children : (<>
                    {props.mixinSwatchText ?? ""}
                  </>)}
                </_previewSwatchTag>
              </>)}
            </_previewStageTag>
            <_stateBarTag data-testid="pc-style-mixin-state-bar" {..._omit(props.stateBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_aa2e68b7_0", props.stateBar?.className].filter(Boolean).join(" ")}>
              {props.stateBar?.children !== undefined ? props.stateBar.children : (<>
                <_defaultBtnTag data-testid="pc-style-mixin-state-default" type="button" onClick={() => { if (!props.mixinDefaultClickedDisabled) props.onMixinDefaultClicked?.(); }} disabled={Boolean(props.mixinDefaultClickedDisabled)} {..._omit(props.defaultBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_f50d3443_0", props.defaultBtn?.className].filter(Boolean).join(" ")}>
                  {props.defaultBtn?.children !== undefined ? props.defaultBtn.children : (<>
                    Default
                  </>)}
                </_defaultBtnTag>
                <_mixinStatesHostTag {..._omit(props.mixinStatesHost as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_7bbc1534_0", props.mixinStatesHost?.className].filter(Boolean).join(" ")}>
                  {props.mixinStatesHost?.children !== undefined ? props.mixinStatesHost.children : (<>
                    {props.mixinStatesSlot}
                  </>)}
                </_mixinStatesHostTag>
                <_addStateBtnTag data-testid="pc-style-mixin-add-state-btn" type="button" onClick={() => { if (!props.mixinAddStateToggleClickedDisabled) props.onMixinAddStateToggleClicked?.(); }} disabled={Boolean(props.mixinAddStateToggleClickedDisabled)} {..._omit(props.addStateBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_00cafd08_0", props.addStateBtn?.className].filter(Boolean).join(" ")}>
                  {props.addStateBtn?.children !== undefined ? props.addStateBtn.children : (<>
                    + State
                  </>)}
                </_addStateBtnTag>
                <_stateMenuTag data-testid="pc-style-mixin-state-menu" {..._omit(props.stateMenu as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_bc971bb3_0", props.stateMenu?.className].filter(Boolean).join(" ")}>
                  {props.stateMenu?.children !== undefined ? props.stateMenu.children : (<>
                    {props.mixinPickSlot}
                  </>)}
                </_stateMenuTag>
              </>)}
            </_stateBarTag>
          </>)}
        </_mixinBoxTag>
        <_panelRootTag data-testid="pc-properties-panel" {..._omit(props.panelRoot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_b084f887_0", props.panelRoot?.className].filter(Boolean).join(" ")}>
          {props.panelRoot?.children !== undefined ? props.panelRoot.children : (<>
            <_tokenListTag id={props.tokenListId ?? ""} {..._omit(props.tokenList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_datalist_c9647ddc_0", props.tokenList?.className].filter(Boolean).join(" ")}>
              {props.tokenList?.children !== undefined ? props.tokenList.children : (<>
                {props.tokenOptsSlot}
              </>)}
            </_tokenListTag>
            <_identityRowTag data-testid="pc-node-identity" {..._omit(props.identityRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_c3b79844_0", props.identityRow?.className].filter(Boolean).join(" ")}>
              {props.identityRow?.children !== undefined ? props.identityRow.children : (<>
                <_idLblTag {..._omit(props.idLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_d9224f6e_0", props.idLbl?.className].filter(Boolean).join(" ")}>
                  {props.idLbl?.children !== undefined ? props.idLbl.children : (<>
                    Id
                  </>)}
                </_idLblTag>
                <_idInputTag aria-label="Node name" data-testid="pc-node-name-input" disabled={Boolean(props.identityDisabled ?? true) || Boolean(props.nodeNameCommittedDisabled)} placeholder="Unnamed node" type="text" value={props.nodeName ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.nodeNameCommittedDisabled) props.onNodeNameCommitted?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.nodeNameCommittedDisabled) props.onNodeNameCommitted?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.nodeNameCommittedDisabled) props.onNodeNameCommitted?.(e.currentTarget.value); }} {..._omit(props.idInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcPropertiesView_input_fa222804_0", props.idInput?.className].filter(Boolean).join(" ")} />
                <_tagBadgeTag {..._omit(props.tagBadge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_0d381f4e_0", props.tagBadge?.className].filter(Boolean).join(" ")}>
                  {props.tagBadge?.children !== undefined ? props.tagBadge.children : (<>
                    {props.nodeTag ?? ""}
                  </>)}
                </_tagBadgeTag>
              </>)}
            </_identityRowTag>
            <_extBannerTag data-testid="pc-external-banner" {..._omit(props.extBanner as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_2615d093_0", props.extBanner?.className].filter(Boolean).join(" ")}>
              {props.extBanner?.children !== undefined ? props.extBanner.children : (<>
                {props.externalText ?? ""}
              </>)}
            </_extBannerTag>
            <_slotBannerTag data-testid="pc-slot-banner" {..._omit(props.slotBanner as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_83d97dac_0", props.slotBanner?.className].filter(Boolean).join(" ")}>
              {props.slotBanner?.children !== undefined ? props.slotBanner.children : (<>
                <_slotBannerTitleTag {..._omit(props.slotBannerTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_d531e377_0", props.slotBannerTitle?.className].filter(Boolean).join(" ")}>
                  {props.slotBannerTitle?.children !== undefined ? props.slotBannerTitle.children : (<>
                    {props.slotTitle ?? ""}
                  </>)}
                </_slotBannerTitleTag>
                <_slotBannerBtnsTag {..._omit(props.slotBannerBtns as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_0e855c42_0", props.slotBannerBtns?.className].filter(Boolean).join(" ")}>
                  {props.slotBannerBtns?.children !== undefined ? props.slotBannerBtns.children : (<>
                    <_overrideBtnTag data-testid="pc-override-slot-btn" type="button" onClick={() => { if (!props.overrideSlotClickedDisabled) props.onOverrideSlotClicked?.(); }} disabled={Boolean(props.overrideSlotClickedDisabled)} {..._omit(props.overrideBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_fccf0e74_0", props.overrideBtn?.className].filter(Boolean).join(" ")}>
                      {props.overrideBtn?.children !== undefined ? props.overrideBtn.children : (<>
                        Override Slot
                      </>)}
                    </_overrideBtnTag>
                    <_resetBtnTag data-testid="pc-reset-slot-btn" type="button" onClick={() => { if (!props.resetSlotClickedDisabled) props.onResetSlotClicked?.(); }} disabled={Boolean(props.resetSlotClickedDisabled)} {..._omit(props.resetBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_8da060b9_0", props.resetBtn?.className].filter(Boolean).join(" ")}>
                      {props.resetBtn?.children !== undefined ? props.resetBtn.children : (<>
                        Reset to Fallback
                      </>)}
                    </_resetBtnTag>
                  </>)}
                </_slotBannerBtnsTag>
              </>)}
            </_slotBannerTag>
            <_implRowTag data-testid="pc-implements-switcher" {..._omit(props.implRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_2584c19c_0", props.implRow?.className].filter(Boolean).join(" ")}>
              {props.implRow?.children !== undefined ? props.implRow.children : (<>
                <_implLblTag {..._omit(props.implLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_281d6126_0", props.implLbl?.className].filter(Boolean).join(" ")}>
                  {props.implLbl?.children !== undefined ? props.implLbl.children : (<>
                    {props.implementsContract ?? ""}
                  </>)}
                </_implLblTag>
                <_implPillsTag {..._omit(props.implPills as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_dbd84d91_0", props.implPills?.className].filter(Boolean).join(" ")}>
                  {props.implPills?.children !== undefined ? props.implPills.children : (<>
                    {props.targetSiblingsSlot}
                  </>)}
                </_implPillsTag>
              </>)}
            </_implRowTag>
            <_modesWrapTag data-testid="pc-frame-modes" {..._omit(props.modesWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_7935e702_0", props.modesWrap?.className].filter(Boolean).join(" ")}>
              {props.modesWrap?.children !== undefined ? props.modesWrap.children : (<>
                <_modesHeadTag {..._omit(props.modesHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_4cc861cc_0", props.modesHead?.className].filter(Boolean).join(" ")}>
                  {props.modesHead?.children !== undefined ? props.modesHead.children : (<>
                    <_modesTitleTag {..._omit(props.modesTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_702e9610_0", props.modesTitle?.className].filter(Boolean).join(" ")}>
                      {props.modesTitle?.children !== undefined ? props.modesTitle.children : (<>
                        Modes
                      </>)}
                    </_modesTitleTag>
                    <_modesAutoBadgeTag {..._omit(props.modesAutoBadge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_78a7b15c_0", props.modesAutoBadge?.className].filter(Boolean).join(" ")}>
                      {props.modesAutoBadge?.children !== undefined ? props.modesAutoBadge.children : (<>
                        Auto
                      </>)}
                    </_modesAutoBadgeTag>
                    <_modesResetBtnTag type="button" onClick={() => { if (!props.resetModesClickedDisabled) props.onResetModesClicked?.(); }} disabled={Boolean(props.resetModesClickedDisabled)} {..._omit(props.modesResetBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_d8b72e83_0", props.modesResetBtn?.className].filter(Boolean).join(" ")}>
                      {props.modesResetBtn?.children !== undefined ? props.modesResetBtn.children : (<>
                        Reset to Auto
                      </>)}
                    </_modesResetBtnTag>
                  </>)}
                </_modesHeadTag>
                <_activeModesRowTag {..._omit(props.activeModesRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_7890952c_0", props.activeModesRow?.className].filter(Boolean).join(" ")}>
                  {props.activeModesRow?.children !== undefined ? props.activeModesRow.children : (<>
                    {props.activeModesSlot}
                  </>)}
                </_activeModesRowTag>
                <_modeSelectTag data-testid="pc-frame-mode-select" onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.frameModeAddedDisabled) props.onFrameModeAdded?.(e.currentTarget.value); }} disabled={Boolean(props.frameModeAddedDisabled)} {..._omit(props.modeSelect as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_select_b7ac99f0_0", props.modeSelect?.className].filter(Boolean).join(" ")}>
                  {props.modeSelect?.children !== undefined ? props.modeSelect.children : (<>
                    {props.availableModesSlot}
                  </>)}
                </_modeSelectTag>
              </>)}
            </_modesWrapTag>
            <_boundsSecTag data-testid="pc-prop-frame-bounds" {..._omit(props.boundsSec as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_section_9386ded4_0", props.boundsSec?.className].filter(Boolean).join(" ")}>
              {props.boundsSec?.children !== undefined ? props.boundsSec.children : (<>
                <_boundsToggleTag type="button" onClick={() => { if (!props.frameBoundsToggleClickedDisabled) props.onFrameBoundsToggleClicked?.(); }} disabled={Boolean(props.frameBoundsToggleClickedDisabled)} {..._omit(props.boundsToggle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_f7c6806b_0", props.boundsToggle?.className].filter(Boolean).join(" ")}>
                  {props.boundsToggle?.children !== undefined ? props.boundsToggle.children : (<>
                    <_fbChevOpenTag {..._omit(props.fbChevOpen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_1bff4320_0", props.fbChevOpen?.className].filter(Boolean).join(" ")}>
                      {props.fbChevOpen?.children !== undefined ? props.fbChevOpen.children : (<>
                        <icons.IconChevronDown $$scopeClassName="_pc_inst_f8f0efd1_0" size="xs" />
                      </>)}
                    </_fbChevOpenTag>
                    <_fbChevClosedTag {..._omit(props.fbChevClosed as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_dc1a4a18_0", props.fbChevClosed?.className].filter(Boolean).join(" ")}>
                      {props.fbChevClosed?.children !== undefined ? props.fbChevClosed.children : (<>
                        <icons.IconChevronRight $$scopeClassName="_pc_inst_36dc7504_0" size="xs" />
                      </>)}
                    </_fbChevClosedTag>
                    <_fbTitleTag {..._omit(props.fbTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_bb88f52a_0", props.fbTitle?.className].filter(Boolean).join(" ")}>
                      {props.fbTitle?.children !== undefined ? props.fbTitle.children : (<>
                        Frame
                      </>)}
                    </_fbTitleTag>
                  </>)}
                </_boundsToggleTag>
                <_boundsRowTag {..._omit(props.boundsRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_fcf8f650_0", props.boundsRow?.className].filter(Boolean).join(" ")}>
                  {props.boundsRow?.children !== undefined ? props.boundsRow.children : (<>
                    <_xBoxTag {..._omit(props.xBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_label_4ba9ddbb_0", props.xBox?.className].filter(Boolean).join(" ")}>
                      {props.xBox?.children !== undefined ? props.xBox.children : (<>
                        <_xLblTag {..._omit(props.xLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_1de5cb70_0", props.xLbl?.className].filter(Boolean).join(" ")}>
                          {props.xLbl?.children !== undefined ? props.xLbl.children : (<>
                            X
                          </>)}
                        </_xLblTag>
                        <_xInTag disabled={Boolean(props.frameBoundsDisabled ?? true) || Boolean(props.frameXChangedDisabled)} type="number" value={props.frameX ?? "0"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.frameXChangedDisabled) props.onFrameXChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.frameXChangedDisabled) props.onFrameXChanged?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.frameXChangedDisabled) props.onFrameXChanged?.(e.currentTarget.value); }} {..._omit(props.xIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcPropertiesView_input_2b4d0063_0", props.xIn?.className].filter(Boolean).join(" ")} />
                      </>)}
                    </_xBoxTag>
                    <_yBoxTag {..._omit(props.yBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_label_46c0b0be_0", props.yBox?.className].filter(Boolean).join(" ")}>
                      {props.yBox?.children !== undefined ? props.yBox.children : (<>
                        <_yLblTag {..._omit(props.yLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_5d0a8b97_0", props.yLbl?.className].filter(Boolean).join(" ")}>
                          {props.yLbl?.children !== undefined ? props.yLbl.children : (<>
                            Y
                          </>)}
                        </_yLblTag>
                        <_yInTag disabled={Boolean(props.frameBoundsDisabled ?? true) || Boolean(props.frameYChangedDisabled)} type="number" value={props.frameY ?? "0"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.frameYChangedDisabled) props.onFrameYChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.frameYChangedDisabled) props.onFrameYChanged?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.frameYChangedDisabled) props.onFrameYChanged?.(e.currentTarget.value); }} {..._omit(props.yIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcPropertiesView_input_2bab0606_0", props.yIn?.className].filter(Boolean).join(" ")} />
                      </>)}
                    </_yBoxTag>
                    <_wBoxTag {..._omit(props.wBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_label_3363d2e0_0", props.wBox?.className].filter(Boolean).join(" ")}>
                      {props.wBox?.children !== undefined ? props.wBox.children : (<>
                        <_wLblTag {..._omit(props.wLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_cd80c92d_0", props.wLbl?.className].filter(Boolean).join(" ")}>
                          {props.wLbl?.children !== undefined ? props.wLbl.children : (<>
                            W
                          </>)}
                        </_wLblTag>
                        <_wInTag disabled={Boolean(props.frameBoundsDisabled ?? true) || Boolean(props.frameWChangedDisabled)} type="number" value={props.frameW ?? "0"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.frameWChangedDisabled) props.onFrameWChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.frameWChangedDisabled) props.onFrameWChanged?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.frameWChangedDisabled) props.onFrameWChanged?.(e.currentTarget.value); }} {..._omit(props.wIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcPropertiesView_input_f6fbd54c_0", props.wIn?.className].filter(Boolean).join(" ")} />
                      </>)}
                    </_wBoxTag>
                    <_hBoxTag {..._omit(props.hBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_label_7a75c16b_0", props.hBox?.className].filter(Boolean).join(" ")}>
                      {props.hBox?.children !== undefined ? props.hBox.children : (<>
                        <_hLblTag {..._omit(props.hLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_d8b798e4_0", props.hLbl?.className].filter(Boolean).join(" ")}>
                          {props.hLbl?.children !== undefined ? props.hLbl.children : (<>
                            H
                          </>)}
                        </_hLblTag>
                        <_hInTag disabled={Boolean(props.frameBoundsDisabled ?? true) || Boolean(props.frameHChangedDisabled)} type="number" value={props.frameH ?? "0"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.frameHChangedDisabled) props.onFrameHChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.frameHChangedDisabled) props.onFrameHChanged?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.frameHChangedDisabled) props.onFrameHChanged?.(e.currentTarget.value); }} {..._omit(props.hIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcPropertiesView_input_c14e18cf_0", props.hIn?.className].filter(Boolean).join(" ")} />
                      </>)}
                    </_hBoxTag>
                  </>)}
                </_boundsRowTag>
              </>)}
            </_boundsSecTag>
            <_textSecTag {..._omit(props.textSec as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_5a2ce49e_0", props.textSec?.className].filter(Boolean).join(" ")}>
              {props.textSec?.children !== undefined ? props.textSec.children : (<>
                <_textLblTag {..._omit(props.textLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_602b765e_0", props.textLbl?.className].filter(Boolean).join(" ")}>
                  {props.textLbl?.children !== undefined ? props.textLbl.children : (<>
                    Text Content
                  </>)}
                </_textLblTag>
                <_textAreaTag data-testid="pc-text-value-input" disabled={Boolean(props.textDisabled ?? true) || Boolean(props.textValueChangedDisabled)} value={props.textValue ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.textValueChangedDisabled) props.onTextValueChanged?.(e.currentTarget.value); }} {..._omit(props.textArea as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcPropertiesView_textarea_6013f677_0", props.textArea?.className].filter(Boolean).join(" ")} />
              </>)}
            </_textSecTag>
            <_stylesSecTag {..._omit(props.stylesSec as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_section_05830ad1_0", props.stylesSec?.className].filter(Boolean).join(" ")}>
              {props.stylesSec?.children !== undefined ? props.stylesSec.children : (<>
                <_stylesHeadTag {..._omit(props.stylesHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_69741bbe_0", props.stylesHead?.className].filter(Boolean).join(" ")}>
                  {props.stylesHead?.children !== undefined ? props.stylesHead.children : (<>
                    <_stylesToggleTag type="button" onClick={() => { if (!props.stylesToggleClickedDisabled) props.onStylesToggleClicked?.(); }} disabled={Boolean(props.stylesToggleClickedDisabled)} {..._omit(props.stylesToggle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_a1898d5f_0", props.stylesToggle?.className].filter(Boolean).join(" ")}>
                      {props.stylesToggle?.children !== undefined ? props.stylesToggle.children : (<>
                        <_stChevOpenTag {..._omit(props.stChevOpen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_bd6514de_0", props.stChevOpen?.className].filter(Boolean).join(" ")}>
                          {props.stChevOpen?.children !== undefined ? props.stChevOpen.children : (<>
                            <icons.IconChevronDown $$scopeClassName="_pc_inst_c52d0d95_0" size="xs" />
                          </>)}
                        </_stChevOpenTag>
                        <_stChevClosedTag {..._omit(props.stChevClosed as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_39762f0a_0", props.stChevClosed?.className].filter(Boolean).join(" ")}>
                          {props.stChevClosed?.children !== undefined ? props.stChevClosed.children : (<>
                            <icons.IconChevronRight $$scopeClassName="_pc_inst_658bb22a_0" size="xs" />
                          </>)}
                        </_stChevClosedTag>
                        <_stLblTag {..._omit(props.stLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_c9e6ae8c_0", props.stLbl?.className].filter(Boolean).join(" ")}>
                          {props.stLbl?.children !== undefined ? props.stLbl.children : (<>
                            {props.stylesHeading ?? "Style"}
                          </>)}
                        </_stLblTag>
                        <_stCntTag {..._omit(props.stCnt as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_4fadd3b9_0", props.stCnt?.className].filter(Boolean).join(" ")}>
                          {props.stCnt?.children !== undefined ? props.stCnt.children : (<>
                            {props.stylesCountText ?? "0"}
                          </>)}
                        </_stCntTag>
                        <_stVarPillTag {..._omit(props.stVarPill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_02c7f974_0", props.stVarPill?.className].filter(Boolean).join(" ")}>
                          {props.stVarPill?.children !== undefined ? props.stVarPill.children : (<>
                            {props.activeVariantLabel ?? ""}
                          </>)}
                        </_stVarPillTag>
                      </>)}
                    </_stylesToggleTag>
                    <_stylesAddBtnTag aria-label="Add Style" data-testid="pc-style-add-btn" title="Add Style" type="button" onClick={() => { if (!props.stylesAddToggleClickedDisabled) props.onStylesAddToggleClicked?.(); }} disabled={Boolean(props.stylesAddToggleClickedDisabled)} {..._omit(props.stylesAddBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_046cd97a_0", props.stylesAddBtn?.className].filter(Boolean).join(" ")}>
                      {props.stylesAddBtn?.children !== undefined ? props.stylesAddBtn.children : (<>
                        <icons.IconPlus $$scopeClassName="_pc_inst_777f20eb_0" size="xs" />
                      </>)}
                    </_stylesAddBtnTag>
                  </>)}
                </_stylesHeadTag>
                <_stylesBodyTag {..._omit(props.stylesBody as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_630073f8_0", props.stylesBody?.className].filter(Boolean).join(" ")}>
                  {props.stylesBody?.children !== undefined ? props.stylesBody.children : (<>
                    {props.styleRowsSlot}
                    <_addStyleFormTag {..._omit(props.addStyleForm as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_77f62939_0", props.addStyleForm?.className].filter(Boolean).join(" ")}>
                      {props.addStyleForm?.children !== undefined ? props.addStyleForm.children : (<>
                        <_newStylePropTag data-testid="pc-style-new-prop" placeholder="property" type="text" value={props.addStyleProp ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.addStylePropInputDisabled) props.onAddStylePropInput?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.cancelAddingClickedDisabled) props.onCancelAddingClicked?.(); } }} disabled={Boolean(props.addStylePropInputDisabled && props.addStyleSubmittedDisabled && props.cancelAddingClickedDisabled)} {..._omit(props.newStyleProp as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcPropertiesView_input_4aa52ecf_0", props.newStyleProp?.className].filter(Boolean).join(" ")} />
                        <_newStyleValTag data-testid="pc-style-new-val" list={props.tokenListId ?? ""} placeholder="value" type="text" value={props.addStyleVal ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.addStyleValInputDisabled) props.onAddStyleValInput?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.cancelAddingClickedDisabled) props.onCancelAddingClicked?.(); } }} disabled={Boolean(props.addStyleValInputDisabled && props.addStyleSubmittedDisabled && props.cancelAddingClickedDisabled)} {..._omit(props.newStyleVal as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcPropertiesView_input_090de355_0", props.newStyleVal?.className].filter(Boolean).join(" ")} />
                        <_addStyleBtnTag data-testid="pc-style-new-submit" type="button" onClick={() => { if (!props.addStyleSubmittedDisabled) props.onAddStyleSubmitted?.(); }} disabled={Boolean(props.addStyleSubmittedDisabled)} {..._omit(props.addStyleBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_b1dac8d7_0", props.addStyleBtn?.className].filter(Boolean).join(" ")}>
                          {props.addStyleBtn?.children !== undefined ? props.addStyleBtn.children : (<>
                            Add
                          </>)}
                        </_addStyleBtnTag>
                      </>)}
                    </_addStyleFormTag>
                    <_inhWrapTag data-testid="pc-inherited-inactive-section" {..._omit(props.inhWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_fff0d11c_0", props.inhWrap?.className].filter(Boolean).join(" ")}>
                      {props.inhWrap?.children !== undefined ? props.inhWrap.children : (<>
                        <_inhToggleTag data-testid="pc-inherited-inactive-toggle" type="button" onClick={() => { if (!props.inheritedToggleClickedDisabled) props.onInheritedToggleClicked?.(); }} disabled={Boolean(props.inheritedToggleClickedDisabled)} {..._omit(props.inhToggle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_43cd3e48_0", props.inhToggle?.className].filter(Boolean).join(" ")}>
                          {props.inhToggle?.children !== undefined ? props.inhToggle.children : (<>
                            <_inhChevOpenTag {..._omit(props.inhChevOpen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_0f760f50_0", props.inhChevOpen?.className].filter(Boolean).join(" ")}>
                              {props.inhChevOpen?.children !== undefined ? props.inhChevOpen.children : (<>
                                <icons.IconChevronDown $$scopeClassName="_pc_inst_b8249444_0" size="xs" />
                              </>)}
                            </_inhChevOpenTag>
                            <_inhChevClosedTag {..._omit(props.inhChevClosed as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_226c7c08_0", props.inhChevClosed?.className].filter(Boolean).join(" ")}>
                              {props.inhChevClosed?.children !== undefined ? props.inhChevClosed.children : (<>
                                <icons.IconChevronRight $$scopeClassName="_pc_inst_f2924697_0" size="xs" />
                              </>)}
                            </_inhChevClosedTag>
                            <_inhLblTag {..._omit(props.inhLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_7f802cae_0", props.inhLbl?.className].filter(Boolean).join(" ")}>
                              {props.inhLbl?.children !== undefined ? props.inhLbl.children : (<>
                                {props.inheritedToggleLabel ?? ""}
                              </>)}
                            </_inhLblTag>
                          </>)}
                        </_inhToggleTag>
                        <_inhBodyTag {..._omit(props.inhBody as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_a29262c3_0", props.inhBody?.className].filter(Boolean).join(" ")}>
                          {props.inhBody?.children !== undefined ? props.inhBody.children : (<>
                            {props.inheritedRowsSlot}
                          </>)}
                        </_inhBodyTag>
                      </>)}
                    </_inhWrapTag>
                  </>)}
                </_stylesBodyTag>
              </>)}
            </_stylesSecTag>
            <_pseudoSecTag {..._omit(props.pseudoSec as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_section_28d8f695_0", props.pseudoSec?.className].filter(Boolean).join(" ")}>
              {props.pseudoSec?.children !== undefined ? props.pseudoSec.children : (<>
                <_pseudoHeadTag {..._omit(props.pseudoHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_1017a9d0_0", props.pseudoHead?.className].filter(Boolean).join(" ")}>
                  {props.pseudoHead?.children !== undefined ? props.pseudoHead.children : (<>
                    <_pseudoToggleTag type="button" onClick={() => { if (!props.pseudoToggleClickedDisabled) props.onPseudoToggleClicked?.(); }} disabled={Boolean(props.pseudoToggleClickedDisabled)} {..._omit(props.pseudoToggle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_96667a84_0", props.pseudoToggle?.className].filter(Boolean).join(" ")}>
                      {props.pseudoToggle?.children !== undefined ? props.pseudoToggle.children : (<>
                        <_psChevOpenTag {..._omit(props.psChevOpen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_8d4a2e42_0", props.psChevOpen?.className].filter(Boolean).join(" ")}>
                          {props.psChevOpen?.children !== undefined ? props.psChevOpen.children : (<>
                            <icons.IconChevronDown $$scopeClassName="_pc_inst_fd63d788_0" size="xs" />
                          </>)}
                        </_psChevOpenTag>
                        <_psChevClosedTag {..._omit(props.psChevClosed as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_dc7f5b46_0", props.psChevClosed?.className].filter(Boolean).join(" ")}>
                          {props.psChevClosed?.children !== undefined ? props.psChevClosed.children : (<>
                            <icons.IconChevronRight $$scopeClassName="_pc_inst_4e03273b_0" size="xs" />
                          </>)}
                        </_psChevClosedTag>
                        <_psLblTag {..._omit(props.psLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_54fd89f0_0", props.psLbl?.className].filter(Boolean).join(" ")}>
                          {props.psLbl?.children !== undefined ? props.psLbl.children : (<>
                            {props.pseudoHeading ?? "Pseudo States"}
                          </>)}
                        </_psLblTag>
                        <_psCntTag {..._omit(props.psCnt as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_018f8fad_0", props.psCnt?.className].filter(Boolean).join(" ")}>
                          {props.psCnt?.children !== undefined ? props.psCnt.children : (<>
                            {props.pseudoCountText ?? "0"}
                          </>)}
                        </_psCntTag>
                      </>)}
                    </_pseudoToggleTag>
                    <_pseudoAddBtnTag aria-label="Add Pseudo States" data-testid="pc-pseudo-add-btn" title="Add Pseudo States" type="button" onClick={() => { if (!props.pseudoAddToggleClickedDisabled) props.onPseudoAddToggleClicked?.(); }} disabled={Boolean(props.pseudoAddToggleClickedDisabled)} {..._omit(props.pseudoAddBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_22a17e99_0", props.pseudoAddBtn?.className].filter(Boolean).join(" ")}>
                      {props.pseudoAddBtn?.children !== undefined ? props.pseudoAddBtn.children : (<>
                        <icons.IconPlus $$scopeClassName="_pc_inst_3676dd7c_0" size="xs" />
                      </>)}
                    </_pseudoAddBtnTag>
                  </>)}
                </_pseudoHeadTag>
                <_pseudoBodyTag {..._omit(props.pseudoBody as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_4ac4335a_0", props.pseudoBody?.className].filter(Boolean).join(" ")}>
                  {props.pseudoBody?.children !== undefined ? props.pseudoBody.children : (<>
                    {props.pseudoRowsSlot}
                    <_addPseudoFormTag {..._omit(props.addPseudoForm as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_cefeb44d_0", props.addPseudoForm?.className].filter(Boolean).join(" ")}>
                      {props.addPseudoForm?.children !== undefined ? props.addPseudoForm.children : (<>
                        <_pseudoSelTag data-testid="pc-pseudo-new-selector" value={props.addPseudoSel ?? ":hover"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.addPseudoSelChangedDisabled) props.onAddPseudoSelChanged?.(e.currentTarget.value); }} disabled={Boolean(props.addPseudoSelChangedDisabled)} {..._omit(props.pseudoSel as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_select_26d0b952_0", props.pseudoSel?.className].filter(Boolean).join(" ")}>
                          {props.pseudoSel?.children !== undefined ? props.pseudoSel.children : (<>
                            <_o1Tag value=":hover" {..._omit(props.o1 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_option_5a15aced_0", props.o1?.className].filter(Boolean).join(" ")}>
                              {props.o1?.children !== undefined ? props.o1.children : (<>
                                :hover
                              </>)}
                            </_o1Tag>
                            <_o2Tag value=":focus-visible" {..._omit(props.o2 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_option_5715a834_0", props.o2?.className].filter(Boolean).join(" ")}>
                              {props.o2?.children !== undefined ? props.o2.children : (<>
                                :focus-visible
                              </>)}
                            </_o2Tag>
                            <_o3Tag value=":focus" {..._omit(props.o3 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_option_5815a9c7_0", props.o3?.className].filter(Boolean).join(" ")}>
                              {props.o3?.children !== undefined ? props.o3.children : (<>
                                :focus
                              </>)}
                            </_o3Tag>
                            <_o4Tag value=":active" {..._omit(props.o4 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_option_5515a50e_0", props.o4?.className].filter(Boolean).join(" ")}>
                              {props.o4?.children !== undefined ? props.o4.children : (<>
                                :active
                              </>)}
                            </_o4Tag>
                            <_o5Tag value=":disabled" {..._omit(props.o5 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_option_5615a6a1_0", props.o5?.className].filter(Boolean).join(" ")}>
                              {props.o5?.children !== undefined ? props.o5.children : (<>
                                :disabled
                              </>)}
                            </_o5Tag>
                            <_o6Tag value="::placeholder" {..._omit(props.o6 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_option_5315a1e8_0", props.o6?.className].filter(Boolean).join(" ")}>
                              {props.o6?.children !== undefined ? props.o6.children : (<>
                                ::placeholder
                              </>)}
                            </_o6Tag>
                            <_o7Tag value="::before" {..._omit(props.o7 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_option_5415a37b_0", props.o7?.className].filter(Boolean).join(" ")}>
                              {props.o7?.children !== undefined ? props.o7.children : (<>
                                ::before
                              </>)}
                            </_o7Tag>
                            <_o8Tag value="::after" {..._omit(props.o8 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_option_51159ec2_0", props.o8?.className].filter(Boolean).join(" ")}>
                              {props.o8?.children !== undefined ? props.o8.children : (<>
                                ::after
                              </>)}
                            </_o8Tag>
                          </>)}
                        </_pseudoSelTag>
                        <_addPseudoRow2Tag {..._omit(props.addPseudoRow2 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_e793fec6_0", props.addPseudoRow2?.className].filter(Boolean).join(" ")}>
                          {props.addPseudoRow2?.children !== undefined ? props.addPseudoRow2.children : (<>
                            <_newPseudoPropTag data-testid="pc-pseudo-new-prop" placeholder="property" type="text" value={props.addPseudoProp ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.addPseudoPropInputDisabled) props.onAddPseudoPropInput?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.cancelAddingClickedDisabled) props.onCancelAddingClicked?.(); } }} disabled={Boolean(props.addPseudoPropInputDisabled && props.addPseudoSubmittedDisabled && props.cancelAddingClickedDisabled)} {..._omit(props.newPseudoProp as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcPropertiesView_input_40deeb2f_0", props.newPseudoProp?.className].filter(Boolean).join(" ")} />
                            <_newPseudoValTag data-testid="pc-pseudo-new-val" placeholder="value" type="text" value={props.addPseudoVal ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.addPseudoValInputDisabled) props.onAddPseudoValInput?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.cancelAddingClickedDisabled) props.onCancelAddingClicked?.(); } }} disabled={Boolean(props.addPseudoValInputDisabled && props.addPseudoSubmittedDisabled && props.cancelAddingClickedDisabled)} {..._omit(props.newPseudoVal as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcPropertiesView_input_1e8c7135_0", props.newPseudoVal?.className].filter(Boolean).join(" ")} />
                            <_addPseudoBtnTag data-testid="pc-pseudo-new-submit" type="button" onClick={() => { if (!props.addPseudoSubmittedDisabled) props.onAddPseudoSubmitted?.(); }} disabled={Boolean(props.addPseudoSubmittedDisabled)} {..._omit(props.addPseudoBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_0ff8fe5f_0", props.addPseudoBtn?.className].filter(Boolean).join(" ")}>
                              {props.addPseudoBtn?.children !== undefined ? props.addPseudoBtn.children : (<>
                                Add
                              </>)}
                            </_addPseudoBtnTag>
                          </>)}
                        </_addPseudoRow2Tag>
                      </>)}
                    </_addPseudoFormTag>
                  </>)}
                </_pseudoBodyTag>
              </>)}
            </_pseudoSecTag>
            <_globalSecTag {..._omit(props.globalSec as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_section_41c680da_0", props.globalSec?.className].filter(Boolean).join(" ")}>
              {props.globalSec?.children !== undefined ? props.globalSec.children : (<>
                <_globalHeadTag {..._omit(props.globalHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_9084813c_0", props.globalHead?.className].filter(Boolean).join(" ")}>
                  {props.globalHead?.children !== undefined ? props.globalHead.children : (<>
                    <_globalToggleTag type="button" onClick={() => { if (!props.globalToggleClickedDisabled) props.onGlobalToggleClicked?.(); }} disabled={Boolean(props.globalToggleClickedDisabled)} {..._omit(props.globalToggle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_79429e4d_0", props.globalToggle?.className].filter(Boolean).join(" ")}>
                      {props.globalToggle?.children !== undefined ? props.globalToggle.children : (<>
                        <_glChevOpenTag {..._omit(props.glChevOpen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_00cba1f1_0", props.glChevOpen?.className].filter(Boolean).join(" ")}>
                          {props.glChevOpen?.children !== undefined ? props.glChevOpen.children : (<>
                            <icons.IconChevronDown $$scopeClassName="_pc_inst_aacc98fd_0" size="xs" />
                          </>)}
                        </_glChevOpenTag>
                        <_glChevClosedTag {..._omit(props.glChevClosed as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_9a33c00d_0", props.glChevClosed?.className].filter(Boolean).join(" ")}>
                          {props.glChevClosed?.children !== undefined ? props.glChevClosed.children : (<>
                            <icons.IconChevronRight $$scopeClassName="_pc_inst_fe18e428_0" size="xs" />
                          </>)}
                        </_glChevClosedTag>
                        <_glLblTag {..._omit(props.glLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_aad0362d_0", props.glLbl?.className].filter(Boolean).join(" ")}>
                          {props.glLbl?.children !== undefined ? props.glLbl.children : (<>
                            {props.globalHeading ?? "Global Targets"}
                          </>)}
                        </_glLblTag>
                        <_glCntTag {..._omit(props.glCnt as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_251c98b8_0", props.glCnt?.className].filter(Boolean).join(" ")}>
                          {props.glCnt?.children !== undefined ? props.glCnt.children : (<>
                            {props.globalCountText ?? "0"}
                          </>)}
                        </_glCntTag>
                      </>)}
                    </_globalToggleTag>
                    <_globalAddBtnTag aria-label="Add Global Targets" data-testid="pc-global-add-btn" title="Add Global Targets" type="button" onClick={() => { if (!props.globalAddToggleClickedDisabled) props.onGlobalAddToggleClicked?.(); }} disabled={Boolean(props.globalAddToggleClickedDisabled)} {..._omit(props.globalAddBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_92fcb17c_0", props.globalAddBtn?.className].filter(Boolean).join(" ")}>
                      {props.globalAddBtn?.children !== undefined ? props.globalAddBtn.children : (<>
                        <icons.IconPlus $$scopeClassName="_pc_inst_aed7f9f7_0" size="xs" />
                      </>)}
                    </_globalAddBtnTag>
                  </>)}
                </_globalHeadTag>
                <_globalBodyTag {..._omit(props.globalBody as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_79de00d6_0", props.globalBody?.className].filter(Boolean).join(" ")}>
                  {props.globalBody?.children !== undefined ? props.globalBody.children : (<>
                    {props.globalRowsSlot}
                    <_addGlobalFormTag {..._omit(props.addGlobalForm as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_60e0ec5a_0", props.addGlobalForm?.className].filter(Boolean).join(" ")}>
                      {props.addGlobalForm?.children !== undefined ? props.addGlobalForm.children : (<>
                        <_newGlobalTargetTag data-testid="pc-global-new-target" placeholder={props.addGlobalTargetPlaceholder ?? "a, h1"} type="text" value={props.addGlobalTarget ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.addGlobalTargetInputDisabled) props.onAddGlobalTargetInput?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.cancelAddingClickedDisabled) props.onCancelAddingClicked?.(); } }} disabled={Boolean(props.addGlobalTargetInputDisabled && props.addGlobalSubmittedDisabled && props.cancelAddingClickedDisabled)} {..._omit(props.newGlobalTarget as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcPropertiesView_input_16f4a4aa_0", props.newGlobalTarget?.className].filter(Boolean).join(" ")} />
                        <_addGlobalRow2Tag {..._omit(props.addGlobalRow2 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_944b854b_0", props.addGlobalRow2?.className].filter(Boolean).join(" ")}>
                          {props.addGlobalRow2?.children !== undefined ? props.addGlobalRow2.children : (<>
                            <_newGlobalPropTag data-testid="pc-global-new-prop" placeholder="property" type="text" value={props.addGlobalProp ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.addGlobalPropInputDisabled) props.onAddGlobalPropInput?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.cancelAddingClickedDisabled) props.onCancelAddingClicked?.(); } }} disabled={Boolean(props.addGlobalPropInputDisabled && props.addGlobalSubmittedDisabled && props.cancelAddingClickedDisabled)} {..._omit(props.newGlobalProp as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcPropertiesView_input_0dd0b424_0", props.newGlobalProp?.className].filter(Boolean).join(" ")} />
                            <_newGlobalValTag data-testid="pc-global-new-val" placeholder="value" type="text" value={props.addGlobalVal ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.addGlobalValInputDisabled) props.onAddGlobalValInput?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.cancelAddingClickedDisabled) props.onCancelAddingClicked?.(); } }} disabled={Boolean(props.addGlobalValInputDisabled && props.addGlobalSubmittedDisabled && props.cancelAddingClickedDisabled)} {..._omit(props.newGlobalVal as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcPropertiesView_input_9207f028_0", props.newGlobalVal?.className].filter(Boolean).join(" ")} />
                            <_addGlobalBtnTag data-testid="pc-global-new-submit" type="button" onClick={() => { if (!props.addGlobalSubmittedDisabled) props.onAddGlobalSubmitted?.(); }} disabled={Boolean(props.addGlobalSubmittedDisabled)} {..._omit(props.addGlobalBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_95b63632_0", props.addGlobalBtn?.className].filter(Boolean).join(" ")}>
                              {props.addGlobalBtn?.children !== undefined ? props.addGlobalBtn.children : (<>
                                Add
                              </>)}
                            </_addGlobalBtnTag>
                          </>)}
                        </_addGlobalRow2Tag>
                      </>)}
                    </_addGlobalFormTag>
                  </>)}
                </_globalBodyTag>
              </>)}
            </_globalSecTag>
            <_attrsSecTag {..._omit(props.attrsSec as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_section_11f927e7_0", props.attrsSec?.className].filter(Boolean).join(" ")}>
              {props.attrsSec?.children !== undefined ? props.attrsSec.children : (<>
                <_attrsHeadTag {..._omit(props.attrsHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_72a72306_0", props.attrsHead?.className].filter(Boolean).join(" ")}>
                  {props.attrsHead?.children !== undefined ? props.attrsHead.children : (<>
                    <_attrsToggleTag type="button" onClick={() => { if (!props.attrsToggleClickedDisabled) props.onAttrsToggleClicked?.(); }} disabled={Boolean(props.attrsToggleClickedDisabled)} {..._omit(props.attrsToggle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_a1d2a3c9_0", props.attrsToggle?.className].filter(Boolean).join(" ")}>
                      {props.attrsToggle?.children !== undefined ? props.attrsToggle.children : (<>
                        <_atChevOpenTag {..._omit(props.atChevOpen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_d380c6f4_0", props.atChevOpen?.className].filter(Boolean).join(" ")}>
                          {props.atChevOpen?.children !== undefined ? props.atChevOpen.children : (<>
                            <icons.IconChevronDown $$scopeClassName="_pc_inst_bbabb948_0" size="xs" />
                          </>)}
                        </_atChevOpenTag>
                        <_atChevClosedTag {..._omit(props.atChevClosed as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_3a804064_0", props.atChevClosed?.className].filter(Boolean).join(" ")}>
                          {props.atChevClosed?.children !== undefined ? props.atChevClosed.children : (<>
                            <icons.IconChevronRight $$scopeClassName="_pc_inst_81f93fb6_0" size="xs" />
                          </>)}
                        </_atChevClosedTag>
                        <_atLblTag {..._omit(props.atLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_294a86c2_0", props.atLbl?.className].filter(Boolean).join(" ")}>
                          {props.atLbl?.children !== undefined ? props.atLbl.children : (<>
                            {props.attrsHeading ?? "Attributes"}
                          </>)}
                        </_atLblTag>
                        <_atCntTag {..._omit(props.atCnt as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_1918774b_0", props.atCnt?.className].filter(Boolean).join(" ")}>
                          {props.atCnt?.children !== undefined ? props.atCnt.children : (<>
                            {props.attrsCountText ?? "0"}
                          </>)}
                        </_atCntTag>
                      </>)}
                    </_attrsToggleTag>
                    <_attrsAddBtnTag aria-label="Add Attributes" data-testid="pc-attr-add-btn" title="Add Attributes" type="button" onClick={() => { if (!props.attrsAddToggleClickedDisabled) props.onAttrsAddToggleClicked?.(); }} disabled={Boolean(props.attrsAddToggleClickedDisabled)} {..._omit(props.attrsAddBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_3fdd6b98_0", props.attrsAddBtn?.className].filter(Boolean).join(" ")}>
                      {props.attrsAddBtn?.children !== undefined ? props.attrsAddBtn.children : (<>
                        <icons.IconPlus $$scopeClassName="_pc_inst_38e96fad_0" size="xs" />
                      </>)}
                    </_attrsAddBtnTag>
                  </>)}
                </_attrsHeadTag>
                <_attrsBodyTag {..._omit(props.attrsBody as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_e04a1190_0", props.attrsBody?.className].filter(Boolean).join(" ")}>
                  {props.attrsBody?.children !== undefined ? props.attrsBody.children : (<>
                    {props.attrRowsSlot}
                    <_addAttrFormTag {..._omit(props.addAttrForm as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_e0c6aaef_0", props.addAttrForm?.className].filter(Boolean).join(" ")}>
                      {props.addAttrForm?.children !== undefined ? props.addAttrForm.children : (<>
                        <_newAttrNameTag data-testid="pc-attr-new-name" placeholder="name" type="text" value={props.addAttrName ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.addAttrNameInputDisabled) props.onAddAttrNameInput?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.cancelAddingClickedDisabled) props.onCancelAddingClicked?.(); } }} disabled={Boolean(props.addAttrNameInputDisabled && props.addAttrSubmittedDisabled && props.cancelAddingClickedDisabled)} {..._omit(props.newAttrName as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcPropertiesView_input_55111453_0", props.newAttrName?.className].filter(Boolean).join(" ")} />
                        <_newAttrValTag data-testid="pc-attr-new-val" placeholder="value" type="text" value={props.addAttrVal ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.addAttrValInputDisabled) props.onAddAttrValInput?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.cancelAddingClickedDisabled) props.onCancelAddingClicked?.(); } }} disabled={Boolean(props.addAttrValInputDisabled && props.addAttrSubmittedDisabled && props.cancelAddingClickedDisabled)} {..._omit(props.newAttrVal as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PcPropertiesView_input_6672da3f_0", props.newAttrVal?.className].filter(Boolean).join(" ")} />
                        <_addAttrBtnTag data-testid="pc-attr-new-submit" type="button" onClick={() => { if (!props.addAttrSubmittedDisabled) props.onAddAttrSubmitted?.(); }} disabled={Boolean(props.addAttrSubmittedDisabled)} {..._omit(props.addAttrBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_1aa24147_0", props.addAttrBtn?.className].filter(Boolean).join(" ")}>
                          {props.addAttrBtn?.children !== undefined ? props.addAttrBtn.children : (<>
                            Add
                          </>)}
                        </_addAttrBtnTag>
                      </>)}
                    </_addAttrFormTag>
                  </>)}
                </_attrsBodyTag>
              </>)}
            </_attrsSecTag>
            <_usedBySecTag {..._omit(props.usedBySec as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_section_93ad934f_0", props.usedBySec?.className].filter(Boolean).join(" ")}>
              {props.usedBySec?.children !== undefined ? props.usedBySec.children : (<>
                <_usedByToggleTag type="button" onClick={() => { if (!props.usedByToggleClickedDisabled) props.onUsedByToggleClicked?.(); }} disabled={Boolean(props.usedByToggleClickedDisabled)} {..._omit(props.usedByToggle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_61fe50a0_0", props.usedByToggle?.className].filter(Boolean).join(" ")}>
                  {props.usedByToggle?.children !== undefined ? props.usedByToggle.children : (<>
                    <_ubChevOpenTag {..._omit(props.ubChevOpen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_cef8145b_0", props.ubChevOpen?.className].filter(Boolean).join(" ")}>
                      {props.ubChevOpen?.children !== undefined ? props.ubChevOpen.children : (<>
                        <icons.IconChevronDown $$scopeClassName="_pc_inst_b767b461_0" size="xs" />
                      </>)}
                    </_ubChevOpenTag>
                    <_ubChevClosedTag {..._omit(props.ubChevClosed as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_9899862b_0", props.ubChevClosed?.className].filter(Boolean).join(" ")}>
                      {props.ubChevClosed?.children !== undefined ? props.ubChevClosed.children : (<>
                        <icons.IconChevronRight $$scopeClassName="_pc_inst_c8820590_0" size="xs" />
                      </>)}
                    </_ubChevClosedTag>
                    <_ubLblTag {..._omit(props.ubLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_f0d190af_0", props.ubLbl?.className].filter(Boolean).join(" ")}>
                      {props.ubLbl?.children !== undefined ? props.ubLbl.children : (<>
                        {props.usedByHeading ?? "Used By"}
                      </>)}
                    </_ubLblTag>
                  </>)}
                </_usedByToggleTag>
                <_usedByBodyTag {..._omit(props.usedByBody as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_963cb1df_0", props.usedByBody?.className].filter(Boolean).join(" ")}>
                  {props.usedByBody?.children !== undefined ? props.usedByBody.children : (<>
                    {props.usedByRowsSlot}
                  </>)}
                </_usedByBodyTag>
              </>)}
            </_usedBySecTag>
          </>)}
        </_panelRootTag>
        <_overviewRootTag data-testid="right-page-overview" {..._omit(props.overviewRoot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_7b638b0c_0", props.overviewRoot?.className].filter(Boolean).join(" ")}>
          {props.overviewRoot?.children !== undefined ? props.overviewRoot.children : (<>
            <_ovHeadTag {..._omit(props.ovHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_6138fbb5_0", props.ovHead?.className].filter(Boolean).join(" ")}>
              {props.ovHead?.children !== undefined ? props.ovHead.children : (<>
                <_ovTitleWrapTag {..._omit(props.ovTitleWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_d77d9f64_0", props.ovTitleWrap?.className].filter(Boolean).join(" ")}>
                  {props.ovTitleWrap?.children !== undefined ? props.ovTitleWrap.children : (<>
                    <_ovKickerTag {..._omit(props.ovKicker as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_42d04395_0", props.ovKicker?.className].filter(Boolean).join(" ")}>
                      {props.ovKicker?.children !== undefined ? props.ovKicker.children : (<>
                        Page
                      </>)}
                    </_ovKickerTag>
                    <_ovFileTag {..._omit(props.ovFile as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_span_24c3ada2_0", props.ovFile?.className].filter(Boolean).join(" ")}>
                      {props.ovFile?.children !== undefined ? props.ovFile.children : (<>
                        {props.overviewFileLabel ?? ""}
                      </>)}
                    </_ovFileTag>
                  </>)}
                </_ovTitleWrapTag>
                <_fitBtnTag title="Fit all artboards (⌘0)" type="button" onClick={() => { if (!props.fitAllClickedDisabled) props.onFitAllClicked?.(); }} disabled={Boolean(props.fitAllClickedDisabled)} {..._omit(props.fitBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_button_b2d55521_0", props.fitBtn?.className].filter(Boolean).join(" ")}>
                  {props.fitBtn?.children !== undefined ? props.fitBtn.children : (<>
                    Fit all
                  </>)}
                </_fitBtnTag>
              </>)}
            </_ovHeadTag>
            <_ovArtboardsTag {..._omit(props.ovArtboards as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_0516899d_0", props.ovArtboards?.className].filter(Boolean).join(" ")}>
              {props.ovArtboards?.children !== undefined ? props.ovArtboards.children : (<>
                <_ovArtLblTag {..._omit(props.ovArtLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_6e364e22_0", props.ovArtLbl?.className].filter(Boolean).join(" ")}>
                  {props.ovArtLbl?.children !== undefined ? props.ovArtLbl.children : (<>
                    {props.overviewArtboardsLabel ?? ""}
                  </>)}
                </_ovArtLblTag>
                {props.artboardRowsSlot}
              </>)}
            </_ovArtboardsTag>
            <_ovSwatchesTag {..._omit(props.ovSwatches as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_6cee4bcf_0", props.ovSwatches?.className].filter(Boolean).join(" ")}>
              {props.ovSwatches?.children !== undefined ? props.ovSwatches.children : (<>
                <_ovSwLblTag {..._omit(props.ovSwLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_808a025d_0", props.ovSwLbl?.className].filter(Boolean).join(" ")}>
                  {props.ovSwLbl?.children !== undefined ? props.ovSwLbl.children : (<>
                    {props.overviewSwatchesLabel ?? ""}
                  </>)}
                </_ovSwLblTag>
                <_ovSwWrapTag {..._omit(props.ovSwWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PcPropertiesView_div_bff18dcd_0", props.ovSwWrap?.className].filter(Boolean).join(" ")}>
                  {props.ovSwWrap?.children !== undefined ? props.ovSwWrap.children : (<>
                    {props.swatchRowsSlot}
                  </>)}
                </_ovSwWrapTag>
              </>)}
            </_ovSwatchesTag>
          </>)}
        </_overviewRootTag>
      </>)}
    </_rootTag>
  );
});

export type PcPropertiesViewProps = BasePcPropertiesViewProps;
export const PcPropertiesView = React.memo(_PcPropertiesView);

