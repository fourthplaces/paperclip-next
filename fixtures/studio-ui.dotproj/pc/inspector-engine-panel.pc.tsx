import React from "react";
import "./tokens.pc.css";
import "./inspector-engine-panel.pc.css";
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

export type BaseInspTokenOptProps = {
  value?: string;
  opt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "opt" | "pcStyle" | "style" | "value"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspTokenOpt = React.forwardRef<HTMLElement, BaseInspTokenOptProps>(function _InspTokenOpt(props, ref) {
  const _optTag = (props.opt?.as ?? "option") as React.ElementType;
  const rootClasses = ["_pc_InspTokenOpt_option_dbb979ac_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.opt?.className, props.className].filter(Boolean).join(" ");
  return (
    <_optTag ref={ref as React.Ref<never>} value={props.value ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "opt", "pcStyle", "style", "value"])} {..._omit(props.opt as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.opt?.style, ...props.style }} />
  );
});

export type InspTokenOptProps = BaseInspTokenOptProps;
export const InspTokenOpt = React.memo(_InspTokenOpt);

export type BaseInspLabelHeaderProps = {
  label?: string;
  labelTitle?: string;
  valueText?: string;
  sourceTitle?: string;
  resetTestId?: string;
  lockTitle?: string;
  diagMessage?: string;
  isOverride?: boolean;
  isToken?: boolean;
  hasSourceJump?: boolean;
  hasValueText?: boolean;
  canReset?: boolean;
  showLock?: boolean;
  isLocked?: boolean;
  hasDiag?: boolean;
  diagError?: boolean;
  onLabelClicked?: (altKey: boolean) => void;
  labelClickedDisabled?: boolean;
  onSourceJumpClicked?: () => void;
  sourceJumpClickedDisabled?: boolean;
  onResetClicked?: () => void;
  resetClickedDisabled?: boolean;
  onLockClicked?: () => void;
  lockClickedDisabled?: boolean;
  diagEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lblBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  lckBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  right?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rstBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  srcBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  valEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  wrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "canReset" | "children" | "className" | "diagEl" | "diagError" | "diagMessage" | "hasDiag" | "hasSourceJump" | "hasValueText" | "head" | "isLocked" | "isOverride" | "isToken" | "label" | "labelClickedDisabled" | "labelTitle" | "lblBtn" | "lckBtn" | "left" | "lockClickedDisabled" | "lockTitle" | "onLabelClicked" | "onLockClicked" | "onResetClicked" | "onSourceJumpClicked" | "pcStyle" | "resetClickedDisabled" | "resetTestId" | "right" | "rstBtn" | "showLock" | "sourceJumpClickedDisabled" | "sourceTitle" | "srcBtn" | "style" | "valEl" | "valueText" | "wrap"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspLabelHeader = React.forwardRef<HTMLElement, BaseInspLabelHeaderProps>(function _InspLabelHeader(props, ref) {
  const _diagElTag = (props.diagEl?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _lblBtnTag = (props.lblBtn?.as ?? "button") as React.ElementType;
  const _lckBtnTag = (props.lckBtn?.as ?? "button") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _rightTag = (props.right?.as ?? "div") as React.ElementType;
  const _rstBtnTag = (props.rstBtn?.as ?? "button") as React.ElementType;
  const _srcBtnTag = (props.srcBtn?.as ?? "button") as React.ElementType;
  const _valElTag = (props.valEl?.as ?? "span") as React.ElementType;
  const _wrapTag = (props.wrap?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_InspLabelHeader_div_4dad06ae_0", props.isOverride ? "v-isOverride" : "", props.isToken ? "v-isToken" : "", props.hasSourceJump ? "v-hasSourceJump" : "", props.hasValueText ? "v-hasValueText" : "", props.canReset ? "v-canReset" : "", props.showLock ? "v-showLock" : "", props.isLocked ? "v-isLocked" : "", props.hasDiag ? "v-hasDiag" : "", props.diagError ? "v-diagError" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.wrap?.className, props.className].filter(Boolean).join(" ");
  return (
    <_wrapTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "canReset", "children", "className", "diagEl", "diagError", "diagMessage", "hasDiag", "hasSourceJump", "hasValueText", "head", "isLocked", "isOverride", "isToken", "label", "labelClickedDisabled", "labelTitle", "lblBtn", "lckBtn", "left", "lockClickedDisabled", "lockTitle", "onLabelClicked", "onLockClicked", "onResetClicked", "onSourceJumpClicked", "pcStyle", "resetClickedDisabled", "resetTestId", "right", "rstBtn", "showLock", "sourceJumpClickedDisabled", "sourceTitle", "srcBtn", "style", "valEl", "valueText", "wrap"])} {..._omit(props.wrap as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.wrap?.style, ...props.style }}>
      {props.wrap?.children !== undefined ? props.wrap.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspLabelHeader_div_c6fdb0d7_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspLabelHeader_div_285c96e0_0", props.left?.className].filter(Boolean).join(" ")}>
              {props.left?.children !== undefined ? props.left.children : (<>
                <_lblBtnTag title={props.labelTitle ?? ""} type="button" onClick={(e: React.MouseEvent) => { if (!props.labelClickedDisabled) props.onLabelClicked?.(Boolean(e.altKey)); }} disabled={Boolean(props.labelClickedDisabled)} {..._omit(props.lblBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspLabelHeader_button_ca43cd44_0", props.lblBtn?.className].filter(Boolean).join(" ")}>
                  {props.lblBtn?.children !== undefined ? props.lblBtn.children : (<>
                    {props.label ?? ""}
                  </>)}
                </_lblBtnTag>
                <_srcBtnTag aria-label={props.sourceTitle ?? ""} title={props.sourceTitle ?? ""} type="button" onClick={() => { if (!props.sourceJumpClickedDisabled) props.onSourceJumpClicked?.(); }} disabled={Boolean(props.sourceJumpClickedDisabled)} {..._omit(props.srcBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspLabelHeader_button_6b42cc00_0", props.srcBtn?.className].filter(Boolean).join(" ")}>
                  {props.srcBtn?.children !== undefined ? props.srcBtn.children : (<>
                    <icons.IconArrowUpRight $$scopeClassName="_pc_inst_5ba9157e_0" size="xs" />
                  </>)}
                </_srcBtnTag>
              </>)}
            </_leftTag>
            <_rightTag {..._omit(props.right as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspLabelHeader_div_4799f195_0", props.right?.className].filter(Boolean).join(" ")}>
              {props.right?.children !== undefined ? props.right.children : (<>
                <_valElTag data-insp-val="1" {..._omit(props.valEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspLabelHeader_span_91993598_0", props.valEl?.className].filter(Boolean).join(" ")}>
                  {props.valEl?.children !== undefined ? props.valEl.children : (<>
                    {props.valueText ?? ""}
                  </>)}
                </_valElTag>
                <_rstBtnTag aria-label="Reset override" data-testid={props.resetTestId ?? ""} title="Reset override" type="button" onClick={() => { if (!props.resetClickedDisabled) props.onResetClicked?.(); }} disabled={Boolean(props.resetClickedDisabled)} {..._omit(props.rstBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspLabelHeader_button_9a920ac5_0", props.rstBtn?.className].filter(Boolean).join(" ")}>
                  {props.rstBtn?.children !== undefined ? props.rstBtn.children : (<>
                    <icons.IconUndo $$scopeClassName="_pc_inst_c4150c84_0" size="xs" />
                  </>)}
                </_rstBtnTag>
                <_lckBtnTag aria-label={props.lockTitle ?? ""} title={props.lockTitle ?? ""} type="button" onClick={() => { if (!props.lockClickedDisabled) props.onLockClicked?.(); }} disabled={Boolean(props.lockClickedDisabled)} {..._omit(props.lckBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspLabelHeader_button_cd51d850_0", props.lckBtn?.className].filter(Boolean).join(" ")}>
                  {props.lckBtn?.children !== undefined ? props.lckBtn.children : (<>
                    <icons.IconLock $$scopeClassName="_pc_inst_e8ec7f97_0" size="xs" />
                  </>)}
                </_lckBtnTag>
              </>)}
            </_rightTag>
          </>)}
        </_headTag>
        <_diagElTag {..._omit(props.diagEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspLabelHeader_div_42796cab_0", props.diagEl?.className].filter(Boolean).join(" ")}>
          {props.diagEl?.children !== undefined ? props.diagEl.children : (<>
            {props.diagMessage ?? ""}
          </>)}
        </_diagElTag>
      </>)}
    </_wrapTag>
  );
});

export type InspLabelHeaderProps = BaseInspLabelHeaderProps;
export const InspLabelHeader = React.memo(_InspLabelHeader);

export type BaseInspSectionHeaderRowProps = {
  title?: string;
  testId?: string;
  expandedAria?: string;
  firstSection?: boolean;
  collapsed?: boolean;
  canRemoveOptional?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  onRemoveOptionalClicked?: () => void;
  removeOptionalClickedDisabled?: boolean;
  chevClosed?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chevOpen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  headBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  remOptBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  secWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "canRemoveOptional" | "chevClosed" | "chevOpen" | "children" | "className" | "clickedDisabled" | "collapsed" | "expandedAria" | "firstSection" | "headBtn" | "onClicked" | "onRemoveOptionalClicked" | "pcStyle" | "remOptBtn" | "removeOptionalClickedDisabled" | "secWrap" | "style" | "testId" | "title" | "titleEl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspSectionHeaderRow = React.forwardRef<HTMLElement, BaseInspSectionHeaderRowProps>(function _InspSectionHeaderRow(props, ref) {
  const _chevClosedTag = (props.chevClosed?.as ?? "span") as React.ElementType;
  const _chevOpenTag = (props.chevOpen?.as ?? "span") as React.ElementType;
  const _headBtnTag = (props.headBtn?.as ?? "button") as React.ElementType;
  const _remOptBtnTag = (props.remOptBtn?.as ?? "button") as React.ElementType;
  const _secWrapTag = (props.secWrap?.as ?? "div") as React.ElementType;
  const _titleElTag = (props.titleEl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_InspSectionHeaderRow_div_1dd1c1f4_0", props.firstSection ? "v-firstSection" : "", props.collapsed ? "v-collapsed" : "", props.canRemoveOptional ? "v-canRemoveOptional" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.secWrap?.className, props.className].filter(Boolean).join(" ");
  return (
    <_secWrapTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "canRemoveOptional", "chevClosed", "chevOpen", "children", "className", "clickedDisabled", "collapsed", "expandedAria", "firstSection", "headBtn", "onClicked", "onRemoveOptionalClicked", "pcStyle", "remOptBtn", "removeOptionalClickedDisabled", "secWrap", "style", "testId", "title", "titleEl"])} {..._omit(props.secWrap as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.secWrap?.style, ...props.style }}>
      {props.secWrap?.children !== undefined ? props.secWrap.children : (<>
        <_headBtnTag aria-expanded={props.expandedAria ?? "true"} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props.headBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspSectionHeaderRow_button_0fd9ff6e_0", props.headBtn?.className].filter(Boolean).join(" ")}>
          {props.headBtn?.children !== undefined ? props.headBtn.children : (<>
            <_titleElTag {..._omit(props.titleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspSectionHeaderRow_span_53e399d3_0", props.titleEl?.className].filter(Boolean).join(" ")}>
              {props.titleEl?.children !== undefined ? props.titleEl.children : (<>
                {props.title ?? ""}
              </>)}
            </_titleElTag>
            <_chevOpenTag {..._omit(props.chevOpen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspSectionHeaderRow_span_aa486950_0", props.chevOpen?.className].filter(Boolean).join(" ")}>
              {props.chevOpen?.children !== undefined ? props.chevOpen.children : (<>
                <icons.IconChevronDown $$scopeClassName="_pc_inst_469f5bef_0" size="xs" />
              </>)}
            </_chevOpenTag>
            <_chevClosedTag {..._omit(props.chevClosed as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspSectionHeaderRow_span_95976608_0", props.chevClosed?.className].filter(Boolean).join(" ")}>
              {props.chevClosed?.children !== undefined ? props.chevClosed.children : (<>
                <icons.IconChevronRight $$scopeClassName="_pc_inst_546fb1d3_0" size="xs" />
              </>)}
            </_chevClosedTag>
          </>)}
        </_headBtnTag>
        <_remOptBtnTag aria-label="Remove section" title="Remove section" type="button" onClick={() => { if (!props.removeOptionalClickedDisabled) props.onRemoveOptionalClicked?.(); }} disabled={Boolean(props.removeOptionalClickedDisabled)} {..._omit(props.remOptBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspSectionHeaderRow_button_a9a31d27_0", props.remOptBtn?.className].filter(Boolean).join(" ")}>
          {props.remOptBtn?.children !== undefined ? props.remOptBtn.children : (<>
            <icons.IconClose $$scopeClassName="_pc_inst_c367097e_0" size="xs" />
          </>)}
        </_remOptBtnTag>
      </>)}
    </_secWrapTag>
  );
});

export type InspSectionHeaderRowProps = BaseInspSectionHeaderRowProps;
export const InspSectionHeaderRow = React.memo(_InspSectionHeaderRow);

export type BaseInspOptionalAddRowProps = {
  label?: string;
  testId?: string;
  firstSection?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  addBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  wrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "addBtn" | "children" | "className" | "clickedDisabled" | "firstSection" | "label" | "lbl" | "onClicked" | "pcStyle" | "style" | "testId" | "wrap"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspOptionalAddRow = React.forwardRef<HTMLElement, BaseInspOptionalAddRowProps>(function _InspOptionalAddRow(props, ref) {
  const _addBtnTag = (props.addBtn?.as ?? "button") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _wrapTag = (props.wrap?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_InspOptionalAddRow_div_332fa4f8_0", props.firstSection ? "v-firstSection" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.wrap?.className, props.className].filter(Boolean).join(" ");
  return (
    <_wrapTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "addBtn", "children", "className", "clickedDisabled", "firstSection", "label", "lbl", "onClicked", "pcStyle", "style", "testId", "wrap"])} {..._omit(props.wrap as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.wrap?.style, ...props.style }}>
      {props.wrap?.children !== undefined ? props.wrap.children : (<>
        <_addBtnTag type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props.addBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspOptionalAddRow_button_3c367865_0", props.addBtn?.className].filter(Boolean).join(" ")}>
          {props.addBtn?.children !== undefined ? props.addBtn.children : (<>
            <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspOptionalAddRow_span_586c9957_0", props.lbl?.className].filter(Boolean).join(" ")}>
              {props.lbl?.children !== undefined ? props.lbl.children : (<>
                {props.label ?? ""}
              </>)}
            </_lblTag>
            <icons.IconPlus $$scopeClassName="_pc_inst_04632f83_0" size="xs" />
          </>)}
        </_addBtnTag>
      </>)}
    </_wrapTag>
  );
});

export type InspOptionalAddRowProps = BaseInspOptionalAddRowProps;
export const InspOptionalAddRow = React.memo(_InspOptionalAddRow);

export type BaseInspDisclosureRowProps = {
  label?: string;
  open?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  btn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  chevClosed?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chevOpen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "btn" | "chevClosed" | "chevOpen" | "children" | "className" | "clickedDisabled" | "label" | "lbl" | "onClicked" | "open" | "pcStyle" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspDisclosureRow = React.forwardRef<HTMLButtonElement, BaseInspDisclosureRowProps>(function _InspDisclosureRow(props, ref) {
  const _btnTag = (props.btn?.as ?? "button") as React.ElementType;
  const _chevClosedTag = (props.chevClosed?.as ?? "span") as React.ElementType;
  const _chevOpenTag = (props.chevOpen?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_InspDisclosureRow_button_678945a1_0", props.open ? "v-open" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.btn?.className, props.className].filter(Boolean).join(" ");
  return (
    <_btnTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "btn", "chevClosed", "chevOpen", "children", "className", "clickedDisabled", "label", "lbl", "onClicked", "open", "pcStyle", "style"])} {..._omit(props.btn as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.btn?.style, ...props.style }}>
      {props.btn?.children !== undefined ? props.btn.children : (<>
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspDisclosureRow_span_a727f15c_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.label ?? ""}
          </>)}
        </_lblTag>
        <_chevClosedTag {..._omit(props.chevClosed as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspDisclosureRow_span_48b148ba_0", props.chevClosed?.className].filter(Boolean).join(" ")}>
          {props.chevClosed?.children !== undefined ? props.chevClosed.children : (<>
            <icons.IconChevronRight $$scopeClassName="_pc_inst_a7d2da27_0" size="xs" />
          </>)}
        </_chevClosedTag>
        <_chevOpenTag {..._omit(props.chevOpen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspDisclosureRow_span_6683c48e_0", props.chevOpen?.className].filter(Boolean).join(" ")}>
          {props.chevOpen?.children !== undefined ? props.chevOpen.children : (<>
            <icons.IconChevronDown $$scopeClassName="_pc_inst_48660b40_0" size="xs" />
          </>)}
        </_chevOpenTag>
      </>)}
    </_btnTag>
  );
});

export type InspDisclosureRowProps = BaseInspDisclosureRowProps;
export const InspDisclosureRow = React.memo(_InspDisclosureRow);

export type BaseInspSliderRowProps = {
  rowTestId?: string;
  inputTestId?: string;
  label?: string;
  labelTitle?: string;
  valueText?: string;
  sourceTitle?: string;
  resetTestId?: string;
  lockTitle?: string;
  diagMessage?: string;
  minStr?: string;
  maxStr?: string;
  stepStr?: string;
  valueStr?: string;
  isOverride?: boolean;
  isToken?: boolean;
  hasSourceJump?: boolean;
  canReset?: boolean;
  showLock?: boolean;
  isLocked?: boolean;
  hasDiag?: boolean;
  diagError?: boolean;
  onLabelClicked?: (altKey: boolean) => void;
  labelClickedDisabled?: boolean;
  onSourceJumpClicked?: () => void;
  sourceJumpClickedDisabled?: boolean;
  onResetClicked?: () => void;
  resetClickedDisabled?: boolean;
  onLockClicked?: () => void;
  lockClickedDisabled?: boolean;
  onValueInput?: (value: string) => void;
  valueInputDisabled?: boolean;
  onDragStarted?: () => void;
  dragStartedDisabled?: boolean;
  onDragPointerEnded?: () => void;
  dragPointerEndedDisabled?: boolean;
  onDragBlurred?: () => void;
  dragBlurredDisabled?: boolean;
  head?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof InspLabelHeader>>;
  rangeIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "canReset" | "children" | "className" | "diagError" | "diagMessage" | "dragBlurredDisabled" | "dragPointerEndedDisabled" | "dragStartedDisabled" | "hasDiag" | "hasSourceJump" | "head" | "inputTestId" | "isLocked" | "isOverride" | "isToken" | "label" | "labelClickedDisabled" | "labelTitle" | "lockClickedDisabled" | "lockTitle" | "maxStr" | "minStr" | "onDragBlurred" | "onDragPointerEnded" | "onDragStarted" | "onLabelClicked" | "onLockClicked" | "onResetClicked" | "onSourceJumpClicked" | "onValueInput" | "pcStyle" | "rangeIn" | "resetClickedDisabled" | "resetTestId" | "row" | "rowTestId" | "showLock" | "sourceJumpClickedDisabled" | "sourceTitle" | "stepStr" | "style" | "valueInputDisabled" | "valueStr" | "valueText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspSliderRow = React.forwardRef<HTMLElement, BaseInspSliderRowProps>(function _InspSliderRow(props, ref) {
  const _rangeInTag = (props.rangeIn?.as ?? "input") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_InspSliderRow_div_564f8e46_0", props.isOverride ? "v-isOverride" : "", props.isToken ? "v-isToken" : "", props.hasSourceJump ? "v-hasSourceJump" : "", props.canReset ? "v-canReset" : "", props.showLock ? "v-showLock" : "", props.isLocked ? "v-isLocked" : "", props.hasDiag ? "v-hasDiag" : "", props.diagError ? "v-diagError" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "canReset", "children", "className", "diagError", "diagMessage", "dragBlurredDisabled", "dragPointerEndedDisabled", "dragStartedDisabled", "hasDiag", "hasSourceJump", "head", "inputTestId", "isLocked", "isOverride", "isToken", "label", "labelClickedDisabled", "labelTitle", "lockClickedDisabled", "lockTitle", "maxStr", "minStr", "onDragBlurred", "onDragPointerEnded", "onDragStarted", "onLabelClicked", "onLockClicked", "onResetClicked", "onSourceJumpClicked", "onValueInput", "pcStyle", "rangeIn", "resetClickedDisabled", "resetTestId", "row", "rowTestId", "showLock", "sourceJumpClickedDisabled", "sourceTitle", "stepStr", "style", "valueInputDisabled", "valueStr", "valueText"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <InspLabelHeader $$scopeClassName="_pc_inst_f96c065a_0" canReset={props.canReset} diagError={props.diagError} diagMessage={props.diagMessage ?? ""} hasDiag={props.hasDiag} hasSourceJump={props.hasSourceJump} isLocked={props.isLocked} isOverride={props.isOverride} isToken={props.isToken} label={props.label ?? ""} labelTitle={props.labelTitle ?? ""} lockTitle={props.lockTitle ?? ""} resetTestId={props.resetTestId ?? ""} showLock={props.showLock} sourceTitle={props.sourceTitle ?? ""} valueText={props.valueText ?? ""} hasValueText={true} onLabelClicked={(_a0) => { if (!props.labelClickedDisabled) props.onLabelClicked?.(Boolean(_a0)); }} labelClickedDisabled={Boolean(props.labelClickedDisabled)} onSourceJumpClicked={() => { if (!props.sourceJumpClickedDisabled) props.onSourceJumpClicked?.(); }} sourceJumpClickedDisabled={Boolean(props.sourceJumpClickedDisabled)} onResetClicked={() => { if (!props.resetClickedDisabled) props.onResetClicked?.(); }} resetClickedDisabled={Boolean(props.resetClickedDisabled)} onLockClicked={() => { if (!props.lockClickedDisabled) props.onLockClicked?.(); }} lockClickedDisabled={Boolean(props.lockClickedDisabled)} {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className"])} className={props.head?.className} />
        <_rangeInTag aria-label={props.label ?? ""} data-testid={props.inputTestId ?? ""} max={props.maxStr ?? "100"} min={props.minStr ?? "0"} step={props.stepStr ?? "0.01"} type="range" value={props.valueStr ?? "0"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.valueInputDisabled) props.onValueInput?.(e.currentTarget.value); }} disabled={Boolean(props.valueInputDisabled && props.dragStartedDisabled && props.dragPointerEndedDisabled && props.dragBlurredDisabled)} {..._omit(props.rangeIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspSliderRow_input_312e2725_0", props.rangeIn?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rowTag>
  );
});

export type InspSliderRowProps = BaseInspSliderRowProps;
export const InspSliderRow = React.memo(_InspSliderRow);

export type BaseInspNumberRowProps = {
  rowTestId?: string;
  inputTestId?: string;
  label?: string;
  labelTitle?: string;
  sourceTitle?: string;
  resetTestId?: string;
  lockTitle?: string;
  diagMessage?: string;
  prefix?: string;
  placeholder?: string;
  valueStr?: string;
  listId?: string;
  isOverride?: boolean;
  isToken?: boolean;
  hasSourceJump?: boolean;
  canReset?: boolean;
  showLock?: boolean;
  isLocked?: boolean;
  hasDiag?: boolean;
  diagError?: boolean;
  hasPrefix?: boolean;
  onLabelClicked?: (altKey: boolean) => void;
  labelClickedDisabled?: boolean;
  onSourceJumpClicked?: () => void;
  sourceJumpClickedDisabled?: boolean;
  onResetClicked?: () => void;
  resetClickedDisabled?: boolean;
  onLockClicked?: () => void;
  lockClickedDisabled?: boolean;
  onValueCommitted?: (value: string) => void;
  valueCommittedDisabled?: boolean;
  box?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.LabelHTMLAttributes<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>;
  head?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof InspLabelHeader>>;
  numIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  prefEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "box" | "canReset" | "children" | "className" | "diagError" | "diagMessage" | "hasDiag" | "hasPrefix" | "hasSourceJump" | "head" | "inputTestId" | "isLocked" | "isOverride" | "isToken" | "label" | "labelClickedDisabled" | "labelTitle" | "listId" | "lockClickedDisabled" | "lockTitle" | "numIn" | "onLabelClicked" | "onLockClicked" | "onResetClicked" | "onSourceJumpClicked" | "onValueCommitted" | "pcStyle" | "placeholder" | "prefEl" | "prefix" | "resetClickedDisabled" | "resetTestId" | "row" | "rowTestId" | "showLock" | "sourceJumpClickedDisabled" | "sourceTitle" | "style" | "valueCommittedDisabled" | "valueStr"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspNumberRow = React.forwardRef<HTMLElement, BaseInspNumberRowProps>(function _InspNumberRow(props, ref) {
  const _boxTag = (props.box?.as ?? "label") as React.ElementType;
  const _numInTag = (props.numIn?.as ?? "input") as React.ElementType;
  const _prefElTag = (props.prefEl?.as ?? "span") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_InspNumberRow_div_ac3f7bd6_0", props.isOverride ? "v-isOverride" : "", props.isToken ? "v-isToken" : "", props.hasSourceJump ? "v-hasSourceJump" : "", props.canReset ? "v-canReset" : "", props.showLock ? "v-showLock" : "", props.isLocked ? "v-isLocked" : "", props.hasDiag ? "v-hasDiag" : "", props.diagError ? "v-diagError" : "", props.hasPrefix ? "v-hasPrefix" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "box", "canReset", "children", "className", "diagError", "diagMessage", "hasDiag", "hasPrefix", "hasSourceJump", "head", "inputTestId", "isLocked", "isOverride", "isToken", "label", "labelClickedDisabled", "labelTitle", "listId", "lockClickedDisabled", "lockTitle", "numIn", "onLabelClicked", "onLockClicked", "onResetClicked", "onSourceJumpClicked", "onValueCommitted", "pcStyle", "placeholder", "prefEl", "prefix", "resetClickedDisabled", "resetTestId", "row", "rowTestId", "showLock", "sourceJumpClickedDisabled", "sourceTitle", "style", "valueCommittedDisabled", "valueStr"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <InspLabelHeader $$scopeClassName="_pc_inst_af1bdb88_0" canReset={props.canReset} diagError={props.diagError} diagMessage={props.diagMessage ?? ""} hasDiag={props.hasDiag} hasSourceJump={props.hasSourceJump} isLocked={props.isLocked} isOverride={props.isOverride} isToken={props.isToken} label={props.label ?? ""} labelTitle={props.labelTitle ?? ""} lockTitle={props.lockTitle ?? ""} resetTestId={props.resetTestId ?? ""} showLock={props.showLock} sourceTitle={props.sourceTitle ?? ""} hasValueText={false} onLabelClicked={(_a0) => { if (!props.labelClickedDisabled) props.onLabelClicked?.(Boolean(_a0)); }} labelClickedDisabled={Boolean(props.labelClickedDisabled)} onSourceJumpClicked={() => { if (!props.sourceJumpClickedDisabled) props.onSourceJumpClicked?.(); }} sourceJumpClickedDisabled={Boolean(props.sourceJumpClickedDisabled)} onResetClicked={() => { if (!props.resetClickedDisabled) props.onResetClicked?.(); }} resetClickedDisabled={Boolean(props.resetClickedDisabled)} onLockClicked={() => { if (!props.lockClickedDisabled) props.onLockClicked?.(); }} lockClickedDisabled={Boolean(props.lockClickedDisabled)} {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className"])} className={props.head?.className} />
        <_boxTag {..._omit(props.box as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspNumberRow_label_a79ab706_0", props.box?.className].filter(Boolean).join(" ")}>
          {props.box?.children !== undefined ? props.box.children : (<>
            <_prefElTag {..._omit(props.prefEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspNumberRow_span_b2d3cbe8_0", props.prefEl?.className].filter(Boolean).join(" ")}>
              {props.prefEl?.children !== undefined ? props.prefEl.children : (<>
                {props.prefix ?? ""}
              </>)}
            </_prefElTag>
            <_numInTag aria-label={props.label ?? ""} data-testid={props.inputTestId ?? ""} list={props.listId ?? ""} placeholder={props.placeholder ?? ""} type="text" value={props.valueStr ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); }} disabled={Boolean(props.valueCommittedDisabled)} {..._omit(props.numIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspNumberRow_input_9497bfc1_0", props.numIn?.className].filter(Boolean).join(" ")} />
          </>)}
        </_boxTag>
      </>)}
    </_rowTag>
  );
});

export type InspNumberRowProps = BaseInspNumberRowProps;
export const InspNumberRow = React.memo(_InspNumberRow);

export type BaseInspNumberPairRowProps = {
  rowTestId?: string;
  label0?: string;
  prefix0?: string;
  value0Str?: string;
  input0TestId?: string;
  label1?: string;
  prefix1?: string;
  value1Str?: string;
  input1TestId?: string;
  listId?: string;
  isOverride0?: boolean;
  isToken0?: boolean;
  isOverride1?: boolean;
  isToken1?: boolean;
  onVal0Committed?: (value: string) => void;
  val0CommittedDisabled?: boolean;
  onVal1Committed?: (value: string) => void;
  val1CommittedDisabled?: boolean;
  box0?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.LabelHTMLAttributes<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>;
  box1?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.LabelHTMLAttributes<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>;
  grid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  in0?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  in1?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  p0?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p1?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "box0" | "box1" | "children" | "className" | "grid" | "in0" | "in1" | "input0TestId" | "input1TestId" | "isOverride0" | "isOverride1" | "isToken0" | "isToken1" | "label0" | "label1" | "listId" | "onVal0Committed" | "onVal1Committed" | "p0" | "p1" | "pcStyle" | "prefix0" | "prefix1" | "rowTestId" | "style" | "val0CommittedDisabled" | "val1CommittedDisabled" | "value0Str" | "value1Str"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspNumberPairRow = React.forwardRef<HTMLElement, BaseInspNumberPairRowProps>(function _InspNumberPairRow(props, ref) {
  const _box0Tag = (props.box0?.as ?? "label") as React.ElementType;
  const _box1Tag = (props.box1?.as ?? "label") as React.ElementType;
  const _gridTag = (props.grid?.as ?? "div") as React.ElementType;
  const _in0Tag = (props.in0?.as ?? "input") as React.ElementType;
  const _in1Tag = (props.in1?.as ?? "input") as React.ElementType;
  const _p0Tag = (props.p0?.as ?? "span") as React.ElementType;
  const _p1Tag = (props.p1?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_InspNumberPairRow_div_92371aa2_0", props.isOverride0 ? "v-isOverride0" : "", props.isToken0 ? "v-isToken0" : "", props.isOverride1 ? "v-isOverride1" : "", props.isToken1 ? "v-isToken1" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.grid?.className, props.className].filter(Boolean).join(" ");
  return (
    <_gridTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "box0", "box1", "children", "className", "grid", "in0", "in1", "input0TestId", "input1TestId", "isOverride0", "isOverride1", "isToken0", "isToken1", "label0", "label1", "listId", "onVal0Committed", "onVal1Committed", "p0", "p1", "pcStyle", "prefix0", "prefix1", "rowTestId", "style", "val0CommittedDisabled", "val1CommittedDisabled", "value0Str", "value1Str"])} {..._omit(props.grid as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.grid?.style, ...props.style }}>
      {props.grid?.children !== undefined ? props.grid.children : (<>
        <_box0Tag title={props.label0 ?? ""} {..._omit(props.box0 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspNumberPairRow_label_cb8b4c68_0", props.box0?.className].filter(Boolean).join(" ")}>
          {props.box0?.children !== undefined ? props.box0.children : (<>
            <_p0Tag {..._omit(props.p0 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspNumberPairRow_span_a69bb29b_0", props.p0?.className].filter(Boolean).join(" ")}>
              {props.p0?.children !== undefined ? props.p0.children : (<>
                {props.prefix0 ?? ""}
              </>)}
            </_p0Tag>
            <_in0Tag aria-label={props.label0 ?? ""} data-testid={props.input0TestId ?? ""} list={props.listId ?? ""} type="text" value={props.value0Str ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.val0CommittedDisabled) props.onVal0Committed?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.val0CommittedDisabled) props.onVal0Committed?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.val0CommittedDisabled) props.onVal0Committed?.(e.currentTarget.value); }} disabled={Boolean(props.val0CommittedDisabled)} {..._omit(props.in0 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspNumberPairRow_input_eca4198c_0", props.in0?.className].filter(Boolean).join(" ")} />
          </>)}
        </_box0Tag>
        <_box1Tag title={props.label1 ?? ""} {..._omit(props.box1 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspNumberPairRow_label_cc8b4dfb_0", props.box1?.className].filter(Boolean).join(" ")}>
          {props.box1?.children !== undefined ? props.box1.children : (<>
            <_p1Tag {..._omit(props.p1 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspNumberPairRow_span_0194352c_0", props.p1?.className].filter(Boolean).join(" ")}>
              {props.p1?.children !== undefined ? props.p1.children : (<>
                {props.prefix1 ?? ""}
              </>)}
            </_p1Tag>
            <_in1Tag aria-label={props.label1 ?? ""} data-testid={props.input1TestId ?? ""} list={props.listId ?? ""} type="text" value={props.value1Str ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.val1CommittedDisabled) props.onVal1Committed?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.val1CommittedDisabled) props.onVal1Committed?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.val1CommittedDisabled) props.onVal1Committed?.(e.currentTarget.value); }} disabled={Boolean(props.val1CommittedDisabled)} {..._omit(props.in1 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspNumberPairRow_input_059598fb_0", props.in1?.className].filter(Boolean).join(" ")} />
          </>)}
        </_box1Tag>
      </>)}
    </_gridTag>
  );
});

export type InspNumberPairRowProps = BaseInspNumberPairRowProps;
export const InspNumberPairRow = React.memo(_InspNumberPairRow);

export type BaseInspVec2RowProps = {
  rowTestId?: string;
  label?: string;
  labelTitle?: string;
  sourceTitle?: string;
  resetTestId?: string;
  lockTitle?: string;
  diagMessage?: string;
  stepStr?: string;
  axis0Label?: string;
  axis1Label?: string;
  val0Str?: string;
  val1Str?: string;
  isOverride?: boolean;
  isToken?: boolean;
  hasSourceJump?: boolean;
  canReset?: boolean;
  showLock?: boolean;
  isLocked?: boolean;
  hasDiag?: boolean;
  diagError?: boolean;
  isLinkable?: boolean;
  isLinked?: boolean;
  onLabelClicked?: (altKey: boolean) => void;
  labelClickedDisabled?: boolean;
  onSourceJumpClicked?: () => void;
  sourceJumpClickedDisabled?: boolean;
  onResetClicked?: () => void;
  resetClickedDisabled?: boolean;
  onLockClicked?: () => void;
  lockClickedDisabled?: boolean;
  onLinkToggled?: () => void;
  linkToggledDisabled?: boolean;
  onVal0Committed?: (value: string) => void;
  val0CommittedDisabled?: boolean;
  onVal1Committed?: (value: string) => void;
  val1CommittedDisabled?: boolean;
  ax0?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ax1?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  box0?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.LabelHTMLAttributes<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>;
  box1?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.LabelHTMLAttributes<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>;
  grid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gridRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof InspLabelHeader>>;
  in0?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  in1?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  linkBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "ax0" | "ax1" | "axis0Label" | "axis1Label" | "box0" | "box1" | "canReset" | "children" | "className" | "diagError" | "diagMessage" | "grid" | "gridRow" | "hasDiag" | "hasSourceJump" | "head" | "in0" | "in1" | "isLinkable" | "isLinked" | "isLocked" | "isOverride" | "isToken" | "label" | "labelClickedDisabled" | "labelTitle" | "linkBtn" | "linkToggledDisabled" | "lockClickedDisabled" | "lockTitle" | "onLabelClicked" | "onLinkToggled" | "onLockClicked" | "onResetClicked" | "onSourceJumpClicked" | "onVal0Committed" | "onVal1Committed" | "pcStyle" | "resetClickedDisabled" | "resetTestId" | "row" | "rowTestId" | "showLock" | "sourceJumpClickedDisabled" | "sourceTitle" | "stepStr" | "style" | "val0CommittedDisabled" | "val0Str" | "val1CommittedDisabled" | "val1Str"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspVec2Row = React.forwardRef<HTMLElement, BaseInspVec2RowProps>(function _InspVec2Row(props, ref) {
  const _ax0Tag = (props.ax0?.as ?? "span") as React.ElementType;
  const _ax1Tag = (props.ax1?.as ?? "span") as React.ElementType;
  const _box0Tag = (props.box0?.as ?? "label") as React.ElementType;
  const _box1Tag = (props.box1?.as ?? "label") as React.ElementType;
  const _gridTag = (props.grid?.as ?? "div") as React.ElementType;
  const _gridRowTag = (props.gridRow?.as ?? "div") as React.ElementType;
  const _in0Tag = (props.in0?.as ?? "input") as React.ElementType;
  const _in1Tag = (props.in1?.as ?? "input") as React.ElementType;
  const _linkBtnTag = (props.linkBtn?.as ?? "button") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_InspVec2Row_div_195bb743_0", props.isOverride ? "v-isOverride" : "", props.isToken ? "v-isToken" : "", props.hasSourceJump ? "v-hasSourceJump" : "", props.canReset ? "v-canReset" : "", props.showLock ? "v-showLock" : "", props.isLocked ? "v-isLocked" : "", props.hasDiag ? "v-hasDiag" : "", props.diagError ? "v-diagError" : "", props.isLinkable ? "v-isLinkable" : "", props.isLinked ? "v-isLinked" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "ax0", "ax1", "axis0Label", "axis1Label", "box0", "box1", "canReset", "children", "className", "diagError", "diagMessage", "grid", "gridRow", "hasDiag", "hasSourceJump", "head", "in0", "in1", "isLinkable", "isLinked", "isLocked", "isOverride", "isToken", "label", "labelClickedDisabled", "labelTitle", "linkBtn", "linkToggledDisabled", "lockClickedDisabled", "lockTitle", "onLabelClicked", "onLinkToggled", "onLockClicked", "onResetClicked", "onSourceJumpClicked", "onVal0Committed", "onVal1Committed", "pcStyle", "resetClickedDisabled", "resetTestId", "row", "rowTestId", "showLock", "sourceJumpClickedDisabled", "sourceTitle", "stepStr", "style", "val0CommittedDisabled", "val0Str", "val1CommittedDisabled", "val1Str"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <InspLabelHeader $$scopeClassName="_pc_inst_50742a98_0" canReset={props.canReset} diagError={props.diagError} diagMessage={props.diagMessage ?? ""} hasDiag={props.hasDiag} hasSourceJump={props.hasSourceJump} isLocked={props.isLocked} isOverride={props.isOverride} isToken={props.isToken} label={props.label ?? ""} labelTitle={props.labelTitle ?? ""} lockTitle={props.lockTitle ?? ""} resetTestId={props.resetTestId ?? ""} showLock={props.showLock} sourceTitle={props.sourceTitle ?? ""} hasValueText={false} onLabelClicked={(_a0) => { if (!props.labelClickedDisabled) props.onLabelClicked?.(Boolean(_a0)); }} labelClickedDisabled={Boolean(props.labelClickedDisabled)} onSourceJumpClicked={() => { if (!props.sourceJumpClickedDisabled) props.onSourceJumpClicked?.(); }} sourceJumpClickedDisabled={Boolean(props.sourceJumpClickedDisabled)} onResetClicked={() => { if (!props.resetClickedDisabled) props.onResetClicked?.(); }} resetClickedDisabled={Boolean(props.resetClickedDisabled)} onLockClicked={() => { if (!props.lockClickedDisabled) props.onLockClicked?.(); }} lockClickedDisabled={Boolean(props.lockClickedDisabled)} {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className"])} className={props.head?.className} />
        <_gridRowTag {..._omit(props.gridRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspVec2Row_div_563734be_0", props.gridRow?.className].filter(Boolean).join(" ")}>
          {props.gridRow?.children !== undefined ? props.gridRow.children : (<>
            <_gridTag {..._omit(props.grid as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspVec2Row_div_2c38be23_0", props.grid?.className].filter(Boolean).join(" ")}>
              {props.grid?.children !== undefined ? props.grid.children : (<>
                <_box0Tag {..._omit(props.box0 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspVec2Row_label_942a67e1_0", props.box0?.className].filter(Boolean).join(" ")}>
                  {props.box0?.children !== undefined ? props.box0.children : (<>
                    <_ax0Tag {..._omit(props.ax0 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspVec2Row_span_3826f2fc_0", props.ax0?.className].filter(Boolean).join(" ")}>
                      {props.ax0?.children !== undefined ? props.ax0.children : (<>
                        {props.axis0Label ?? "X"}
                      </>)}
                    </_ax0Tag>
                    <_in0Tag step={props.stepStr ?? "1"} type="number" value={props.val0Str ?? "0"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.val0CommittedDisabled) props.onVal0Committed?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.val0CommittedDisabled) props.onVal0Committed?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.val0CommittedDisabled) props.onVal0Committed?.(e.currentTarget.value); }} disabled={Boolean(props.val0CommittedDisabled)} {..._omit(props.in0 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspVec2Row_input_3b151b16_0", props.in0?.className].filter(Boolean).join(" ")} />
                  </>)}
                </_box0Tag>
                <_box1Tag {..._omit(props.box1 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspVec2Row_label_932a664e_0", props.box1?.className].filter(Boolean).join(" ")}>
                  {props.box1?.children !== undefined ? props.box1.children : (<>
                    <_ax1Tag {..._omit(props.ax1 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspVec2Row_span_6fcdc920_0", props.ax1?.className].filter(Boolean).join(" ")}>
                      {props.ax1?.children !== undefined ? props.ax1.children : (<>
                        {props.axis1Label ?? "Y"}
                      </>)}
                    </_ax1Tag>
                    <_in1Tag step={props.stepStr ?? "1"} type="number" value={props.val1Str ?? "0"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.val1CommittedDisabled) props.onVal1Committed?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.val1CommittedDisabled) props.onVal1Committed?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.val1CommittedDisabled) props.onVal1Committed?.(e.currentTarget.value); }} disabled={Boolean(props.val1CommittedDisabled)} {..._omit(props.in1 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspVec2Row_input_13766344_0", props.in1?.className].filter(Boolean).join(" ")} />
                  </>)}
                </_box1Tag>
              </>)}
            </_gridTag>
            <_linkBtnTag aria-label="Link axes" title="Link axes" type="button" onClick={() => { if (!props.linkToggledDisabled) props.onLinkToggled?.(); }} disabled={Boolean(props.linkToggledDisabled)} {..._omit(props.linkBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspVec2Row_button_0e32dd90_0", props.linkBtn?.className].filter(Boolean).join(" ")}>
              {props.linkBtn?.children !== undefined ? props.linkBtn.children : (<>
                <icons.IconLink $$scopeClassName="_pc_inst_e80e2a31_0" size="xs" />
              </>)}
            </_linkBtnTag>
          </>)}
        </_gridRowTag>
      </>)}
    </_rowTag>
  );
});

export type InspVec2RowProps = BaseInspVec2RowProps;
export const InspVec2Row = React.memo(_InspVec2Row);

export type BaseInspQuadRowProps = {
  rowTestId?: string;
  label?: string;
  labelTitle?: string;
  sourceTitle?: string;
  resetTestId?: string;
  lockTitle?: string;
  diagMessage?: string;
  allStr?: string;
  topStr?: string;
  rightStr?: string;
  bottomStr?: string;
  leftStr?: string;
  listId?: string;
  isOverride?: boolean;
  isToken?: boolean;
  hasSourceJump?: boolean;
  canReset?: boolean;
  showLock?: boolean;
  isLocked?: boolean;
  hasDiag?: boolean;
  diagError?: boolean;
  isLinked?: boolean;
  onLabelClicked?: (altKey: boolean) => void;
  labelClickedDisabled?: boolean;
  onSourceJumpClicked?: () => void;
  sourceJumpClickedDisabled?: boolean;
  onResetClicked?: () => void;
  resetClickedDisabled?: boolean;
  onLockClicked?: () => void;
  lockClickedDisabled?: boolean;
  onLinkToggled?: () => void;
  linkToggledDisabled?: boolean;
  onAllCommitted?: (value: string) => void;
  allCommittedDisabled?: boolean;
  onTopCommitted?: (value: string) => void;
  topCommittedDisabled?: boolean;
  onRightCommitted?: (value: string) => void;
  rightCommittedDisabled?: boolean;
  onBottomCommitted?: (value: string) => void;
  bottomCommittedDisabled?: boolean;
  onLeftCommitted?: (value: string) => void;
  leftCommittedDisabled?: boolean;
  allBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.LabelHTMLAttributes<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>;
  allIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  allLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  bIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  grid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof InspLabelHeader>>;
  lIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  linkBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  quadWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "allBox" | "allCommittedDisabled" | "allIn" | "allLbl" | "allStr" | "bIn" | "bottomCommittedDisabled" | "bottomStr" | "canReset" | "children" | "className" | "diagError" | "diagMessage" | "grid" | "hasDiag" | "hasSourceJump" | "head" | "isLinked" | "isLocked" | "isOverride" | "isToken" | "lIn" | "label" | "labelClickedDisabled" | "labelTitle" | "leftCommittedDisabled" | "leftStr" | "linkBtn" | "linkToggledDisabled" | "listId" | "lockClickedDisabled" | "lockTitle" | "onAllCommitted" | "onBottomCommitted" | "onLabelClicked" | "onLeftCommitted" | "onLinkToggled" | "onLockClicked" | "onResetClicked" | "onRightCommitted" | "onSourceJumpClicked" | "onTopCommitted" | "pcStyle" | "quadWrap" | "rIn" | "resetClickedDisabled" | "resetTestId" | "rightCommittedDisabled" | "rightStr" | "row" | "rowTestId" | "showLock" | "sourceJumpClickedDisabled" | "sourceTitle" | "style" | "tIn" | "topCommittedDisabled" | "topStr"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspQuadRow = React.forwardRef<HTMLElement, BaseInspQuadRowProps>(function _InspQuadRow(props, ref) {
  const _allBoxTag = (props.allBox?.as ?? "label") as React.ElementType;
  const _allInTag = (props.allIn?.as ?? "input") as React.ElementType;
  const _allLblTag = (props.allLbl?.as ?? "span") as React.ElementType;
  const _bInTag = (props.bIn?.as ?? "input") as React.ElementType;
  const _gridTag = (props.grid?.as ?? "div") as React.ElementType;
  const _lInTag = (props.lIn?.as ?? "input") as React.ElementType;
  const _linkBtnTag = (props.linkBtn?.as ?? "button") as React.ElementType;
  const _quadWrapTag = (props.quadWrap?.as ?? "div") as React.ElementType;
  const _rInTag = (props.rIn?.as ?? "input") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const _tInTag = (props.tIn?.as ?? "input") as React.ElementType;
  const rootClasses = ["_pc_InspQuadRow_div_b18f1528_0", props.isOverride ? "v-isOverride" : "", props.isToken ? "v-isToken" : "", props.hasSourceJump ? "v-hasSourceJump" : "", props.canReset ? "v-canReset" : "", props.showLock ? "v-showLock" : "", props.isLocked ? "v-isLocked" : "", props.hasDiag ? "v-hasDiag" : "", props.diagError ? "v-diagError" : "", props.isLinked ? "v-isLinked" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "allBox", "allCommittedDisabled", "allIn", "allLbl", "allStr", "bIn", "bottomCommittedDisabled", "bottomStr", "canReset", "children", "className", "diagError", "diagMessage", "grid", "hasDiag", "hasSourceJump", "head", "isLinked", "isLocked", "isOverride", "isToken", "lIn", "label", "labelClickedDisabled", "labelTitle", "leftCommittedDisabled", "leftStr", "linkBtn", "linkToggledDisabled", "listId", "lockClickedDisabled", "lockTitle", "onAllCommitted", "onBottomCommitted", "onLabelClicked", "onLeftCommitted", "onLinkToggled", "onLockClicked", "onResetClicked", "onRightCommitted", "onSourceJumpClicked", "onTopCommitted", "pcStyle", "quadWrap", "rIn", "resetClickedDisabled", "resetTestId", "rightCommittedDisabled", "rightStr", "row", "rowTestId", "showLock", "sourceJumpClickedDisabled", "sourceTitle", "style", "tIn", "topCommittedDisabled", "topStr"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <InspLabelHeader $$scopeClassName="_pc_inst_ca5736df_0" canReset={props.canReset} diagError={props.diagError} diagMessage={props.diagMessage ?? ""} hasDiag={props.hasDiag} hasSourceJump={props.hasSourceJump} isLocked={props.isLocked} isOverride={props.isOverride} isToken={props.isToken} label={props.label ?? ""} labelTitle={props.labelTitle ?? ""} lockTitle={props.lockTitle ?? ""} resetTestId={props.resetTestId ?? ""} showLock={props.showLock} sourceTitle={props.sourceTitle ?? ""} hasValueText={false} onLabelClicked={(_a0) => { if (!props.labelClickedDisabled) props.onLabelClicked?.(Boolean(_a0)); }} labelClickedDisabled={Boolean(props.labelClickedDisabled)} onSourceJumpClicked={() => { if (!props.sourceJumpClickedDisabled) props.onSourceJumpClicked?.(); }} sourceJumpClickedDisabled={Boolean(props.sourceJumpClickedDisabled)} onResetClicked={() => { if (!props.resetClickedDisabled) props.onResetClicked?.(); }} resetClickedDisabled={Boolean(props.resetClickedDisabled)} onLockClicked={() => { if (!props.lockClickedDisabled) props.onLockClicked?.(); }} lockClickedDisabled={Boolean(props.lockClickedDisabled)} {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className"])} className={props.head?.className} />
        <_quadWrapTag {..._omit(props.quadWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspQuadRow_div_f6c7732e_0", props.quadWrap?.className].filter(Boolean).join(" ")}>
          {props.quadWrap?.children !== undefined ? props.quadWrap.children : (<>
            <_allBoxTag {..._omit(props.allBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspQuadRow_label_e7d4bac7_0", props.allBox?.className].filter(Boolean).join(" ")}>
              {props.allBox?.children !== undefined ? props.allBox.children : (<>
                <_allLblTag {..._omit(props.allLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspQuadRow_span_b5345725_0", props.allLbl?.className].filter(Boolean).join(" ")}>
                  {props.allLbl?.children !== undefined ? props.allLbl.children : (<>
                    All
                  </>)}
                </_allLblTag>
                <_allInTag list={props.listId ?? ""} title="All sides" type="text" value={props.allStr ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.allCommittedDisabled) props.onAllCommitted?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.allCommittedDisabled) props.onAllCommitted?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.allCommittedDisabled) props.onAllCommitted?.(e.currentTarget.value); }} disabled={Boolean(props.allCommittedDisabled)} {..._omit(props.allIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspQuadRow_input_0808c118_0", props.allIn?.className].filter(Boolean).join(" ")} />
              </>)}
            </_allBoxTag>
            <_gridTag {..._omit(props.grid as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspQuadRow_div_19cebd60_0", props.grid?.className].filter(Boolean).join(" ")}>
              {props.grid?.children !== undefined ? props.grid.children : (<>
                <_tInTag list={props.listId ?? ""} placeholder="T" title="Top" type="text" value={props.topStr ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.topCommittedDisabled) props.onTopCommitted?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.topCommittedDisabled) props.onTopCommitted?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.topCommittedDisabled) props.onTopCommitted?.(e.currentTarget.value); }} disabled={Boolean(props.topCommittedDisabled)} {..._omit(props.tIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspQuadRow_input_66954b74_0", props.tIn?.className].filter(Boolean).join(" ")} />
                <_rInTag list={props.listId ?? ""} placeholder="R" title="Right" type="text" value={props.rightStr ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.rightCommittedDisabled) props.onRightCommitted?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.rightCommittedDisabled) props.onRightCommitted?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.rightCommittedDisabled) props.onRightCommitted?.(e.currentTarget.value); }} disabled={Boolean(props.rightCommittedDisabled)} {..._omit(props.rIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspQuadRow_input_6cc8b4aa_0", props.rIn?.className].filter(Boolean).join(" ")} />
                <_bInTag list={props.listId ?? ""} placeholder="B" title="Bottom" type="text" value={props.bottomStr ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.bottomCommittedDisabled) props.onBottomCommitted?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.bottomCommittedDisabled) props.onBottomCommitted?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.bottomCommittedDisabled) props.onBottomCommitted?.(e.currentTarget.value); }} disabled={Boolean(props.bottomCommittedDisabled)} {..._omit(props.bIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspQuadRow_input_bf99863a_0", props.bIn?.className].filter(Boolean).join(" ")} />
                <_lInTag list={props.listId ?? ""} placeholder="L" title="Left" type="text" value={props.leftStr ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.leftCommittedDisabled) props.onLeftCommitted?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.leftCommittedDisabled) props.onLeftCommitted?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.leftCommittedDisabled) props.onLeftCommitted?.(e.currentTarget.value); }} disabled={Boolean(props.leftCommittedDisabled)} {..._omit(props.lIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspQuadRow_input_ff87a33c_0", props.lIn?.className].filter(Boolean).join(" ")} />
              </>)}
            </_gridTag>
            <_linkBtnTag aria-label="Toggle linked sides" title="Toggle linked / per-side editing" type="button" onClick={() => { if (!props.linkToggledDisabled) props.onLinkToggled?.(); }} disabled={Boolean(props.linkToggledDisabled)} {..._omit(props.linkBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspQuadRow_button_ccba4c0b_0", props.linkBtn?.className].filter(Boolean).join(" ")}>
              {props.linkBtn?.children !== undefined ? props.linkBtn.children : (<>
                <icons.IconLink $$scopeClassName="_pc_inst_84dff95b_0" size="xs" />
              </>)}
            </_linkBtnTag>
          </>)}
        </_quadWrapTag>
      </>)}
    </_rowTag>
  );
});

export type InspQuadRowProps = BaseInspQuadRowProps;
export const InspQuadRow = React.memo(_InspQuadRow);

export type BaseInspAngleRowProps = {
  rowTestId?: string;
  label?: string;
  labelTitle?: string;
  valueText?: string;
  sourceTitle?: string;
  resetTestId?: string;
  lockTitle?: string;
  diagMessage?: string;
  valueStr?: string;
  isOverride?: boolean;
  isToken?: boolean;
  hasSourceJump?: boolean;
  canReset?: boolean;
  showLock?: boolean;
  isLocked?: boolean;
  hasDiag?: boolean;
  diagError?: boolean;
  onLabelClicked?: (altKey: boolean) => void;
  labelClickedDisabled?: boolean;
  onSourceJumpClicked?: () => void;
  sourceJumpClickedDisabled?: boolean;
  onResetClicked?: () => void;
  resetClickedDisabled?: boolean;
  onLockClicked?: () => void;
  lockClickedDisabled?: boolean;
  onValueInput?: (value: string) => void;
  valueInputDisabled?: boolean;
  ctrlRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  degIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  head?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof InspLabelHeader>>;
  rangeIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "canReset" | "children" | "className" | "ctrlRow" | "degIn" | "diagError" | "diagMessage" | "hasDiag" | "hasSourceJump" | "head" | "isLocked" | "isOverride" | "isToken" | "label" | "labelClickedDisabled" | "labelTitle" | "lockClickedDisabled" | "lockTitle" | "onLabelClicked" | "onLockClicked" | "onResetClicked" | "onSourceJumpClicked" | "onValueInput" | "pcStyle" | "rangeIn" | "resetClickedDisabled" | "resetTestId" | "row" | "rowTestId" | "showLock" | "sourceJumpClickedDisabled" | "sourceTitle" | "style" | "valueInputDisabled" | "valueStr" | "valueText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspAngleRow = React.forwardRef<HTMLElement, BaseInspAngleRowProps>(function _InspAngleRow(props, ref) {
  const _ctrlRowTag = (props.ctrlRow?.as ?? "div") as React.ElementType;
  const _degInTag = (props.degIn?.as ?? "input") as React.ElementType;
  const _rangeInTag = (props.rangeIn?.as ?? "input") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_InspAngleRow_div_b2f60e88_0", props.isOverride ? "v-isOverride" : "", props.isToken ? "v-isToken" : "", props.hasSourceJump ? "v-hasSourceJump" : "", props.canReset ? "v-canReset" : "", props.showLock ? "v-showLock" : "", props.isLocked ? "v-isLocked" : "", props.hasDiag ? "v-hasDiag" : "", props.diagError ? "v-diagError" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "canReset", "children", "className", "ctrlRow", "degIn", "diagError", "diagMessage", "hasDiag", "hasSourceJump", "head", "isLocked", "isOverride", "isToken", "label", "labelClickedDisabled", "labelTitle", "lockClickedDisabled", "lockTitle", "onLabelClicked", "onLockClicked", "onResetClicked", "onSourceJumpClicked", "onValueInput", "pcStyle", "rangeIn", "resetClickedDisabled", "resetTestId", "row", "rowTestId", "showLock", "sourceJumpClickedDisabled", "sourceTitle", "style", "valueInputDisabled", "valueStr", "valueText"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <InspLabelHeader $$scopeClassName="_pc_inst_6245d093_0" canReset={props.canReset} diagError={props.diagError} diagMessage={props.diagMessage ?? ""} hasDiag={props.hasDiag} hasSourceJump={props.hasSourceJump} isLocked={props.isLocked} isOverride={props.isOverride} isToken={props.isToken} label={props.label ?? ""} labelTitle={props.labelTitle ?? ""} lockTitle={props.lockTitle ?? ""} resetTestId={props.resetTestId ?? ""} showLock={props.showLock} sourceTitle={props.sourceTitle ?? ""} valueText={props.valueText ?? "0°"} hasValueText={true} onLabelClicked={(_a0) => { if (!props.labelClickedDisabled) props.onLabelClicked?.(Boolean(_a0)); }} labelClickedDisabled={Boolean(props.labelClickedDisabled)} onSourceJumpClicked={() => { if (!props.sourceJumpClickedDisabled) props.onSourceJumpClicked?.(); }} sourceJumpClickedDisabled={Boolean(props.sourceJumpClickedDisabled)} onResetClicked={() => { if (!props.resetClickedDisabled) props.onResetClicked?.(); }} resetClickedDisabled={Boolean(props.resetClickedDisabled)} onLockClicked={() => { if (!props.lockClickedDisabled) props.onLockClicked?.(); }} lockClickedDisabled={Boolean(props.lockClickedDisabled)} {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className"])} className={props.head?.className} />
        <_ctrlRowTag {..._omit(props.ctrlRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspAngleRow_div_ca220d88_0", props.ctrlRow?.className].filter(Boolean).join(" ")}>
          {props.ctrlRow?.children !== undefined ? props.ctrlRow.children : (<>
            <_rangeInTag aria-label={props.label ?? ""} max="360" min="0" step="1" type="range" value={props.valueStr ?? "0"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.valueInputDisabled) props.onValueInput?.(e.currentTarget.value); }} disabled={Boolean(props.valueInputDisabled)} {..._omit(props.rangeIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspAngleRow_input_95fba456_0", props.rangeIn?.className].filter(Boolean).join(" ")} />
            <_degInTag aria-label={props.label ?? ""} max="360" min="-360" step="1" type="number" value={props.valueStr ?? "0"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.valueInputDisabled) props.onValueInput?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.valueInputDisabled) props.onValueInput?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.valueInputDisabled) props.onValueInput?.(e.currentTarget.value); }} disabled={Boolean(props.valueInputDisabled)} {..._omit(props.degIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspAngleRow_input_b9b4c1f3_0", props.degIn?.className].filter(Boolean).join(" ")} />
          </>)}
        </_ctrlRowTag>
      </>)}
    </_rowTag>
  );
});

export type InspAngleRowProps = BaseInspAngleRowProps;
export const InspAngleRow = React.memo(_InspAngleRow);

export type BaseInspColorRowProps = {
  rowTestId?: string;
  label?: string;
  labelTitle?: string;
  sourceTitle?: string;
  resetTestId?: string;
  lockTitle?: string;
  diagMessage?: string;
  isOverride?: boolean;
  isToken?: boolean;
  hasSourceJump?: boolean;
  canReset?: boolean;
  showLock?: boolean;
  isLocked?: boolean;
  hasDiag?: boolean;
  diagError?: boolean;
  colorPickerSlot?: React.ReactNode;
  onLabelClicked?: (altKey: boolean) => void;
  labelClickedDisabled?: boolean;
  onSourceJumpClicked?: () => void;
  sourceJumpClickedDisabled?: boolean;
  onResetClicked?: () => void;
  resetClickedDisabled?: boolean;
  onLockClicked?: () => void;
  lockClickedDisabled?: boolean;
  head?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof InspLabelHeader>>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "canReset" | "children" | "className" | "colorPickerSlot" | "diagError" | "diagMessage" | "hasDiag" | "hasSourceJump" | "head" | "isLocked" | "isOverride" | "isToken" | "label" | "labelClickedDisabled" | "labelTitle" | "lockClickedDisabled" | "lockTitle" | "onLabelClicked" | "onLockClicked" | "onResetClicked" | "onSourceJumpClicked" | "pcStyle" | "resetClickedDisabled" | "resetTestId" | "row" | "rowTestId" | "showLock" | "sourceJumpClickedDisabled" | "sourceTitle" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspColorRow = React.forwardRef<HTMLElement, BaseInspColorRowProps>(function _InspColorRow(props, ref) {
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_InspColorRow_div_daebcf5c_0", props.isOverride ? "v-isOverride" : "", props.isToken ? "v-isToken" : "", props.hasSourceJump ? "v-hasSourceJump" : "", props.canReset ? "v-canReset" : "", props.showLock ? "v-showLock" : "", props.isLocked ? "v-isLocked" : "", props.hasDiag ? "v-hasDiag" : "", props.diagError ? "v-diagError" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "canReset", "children", "className", "colorPickerSlot", "diagError", "diagMessage", "hasDiag", "hasSourceJump", "head", "isLocked", "isOverride", "isToken", "label", "labelClickedDisabled", "labelTitle", "lockClickedDisabled", "lockTitle", "onLabelClicked", "onLockClicked", "onResetClicked", "onSourceJumpClicked", "pcStyle", "resetClickedDisabled", "resetTestId", "row", "rowTestId", "showLock", "sourceJumpClickedDisabled", "sourceTitle", "style"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <InspLabelHeader $$scopeClassName="_pc_inst_e7a91cc1_0" canReset={props.canReset} diagError={props.diagError} diagMessage={props.diagMessage ?? ""} hasDiag={props.hasDiag} hasSourceJump={props.hasSourceJump} isLocked={props.isLocked} isOverride={props.isOverride} isToken={props.isToken} label={props.label ?? ""} labelTitle={props.labelTitle ?? ""} lockTitle={props.lockTitle ?? ""} resetTestId={props.resetTestId ?? ""} showLock={props.showLock} sourceTitle={props.sourceTitle ?? ""} hasValueText={false} onLabelClicked={(_a0) => { if (!props.labelClickedDisabled) props.onLabelClicked?.(Boolean(_a0)); }} labelClickedDisabled={Boolean(props.labelClickedDisabled)} onSourceJumpClicked={() => { if (!props.sourceJumpClickedDisabled) props.onSourceJumpClicked?.(); }} sourceJumpClickedDisabled={Boolean(props.sourceJumpClickedDisabled)} onResetClicked={() => { if (!props.resetClickedDisabled) props.onResetClicked?.(); }} resetClickedDisabled={Boolean(props.resetClickedDisabled)} onLockClicked={() => { if (!props.lockClickedDisabled) props.onLockClicked?.(); }} lockClickedDisabled={Boolean(props.lockClickedDisabled)} {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className"])} className={props.head?.className} />
        {props.colorPickerSlot}
      </>)}
    </_rowTag>
  );
});

export type InspColorRowProps = BaseInspColorRowProps;
export const InspColorRow = React.memo(_InspColorRow);

export type BaseInspSegOptionProps = {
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

const _InspSegOption = React.forwardRef<HTMLButtonElement, BaseInspSegOptionProps>(function _InspSegOption(props, ref) {
  const _btnTag = (props.btn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_InspSegOption_button_c02fa68e_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.btn?.className, props.className].filter(Boolean).join(" ");
  return (
    <_btnTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} title={props.label ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "btn", "children", "className", "clickedDisabled", "label", "onClicked", "pcStyle", "style", "testId"])} {..._omit(props.btn as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.btn?.style, ...props.style }}>
      {props.btn?.children !== undefined ? props.btn.children : (<>
        {props.label ?? ""}
      </>)}
    </_btnTag>
  );
});

export type InspSegOptionProps = BaseInspSegOptionProps;
export const InspSegOption = React.memo(_InspSegOption);

export type BaseInspSegmentedRowProps = {
  rowTestId?: string;
  label?: string;
  labelTitle?: string;
  sourceTitle?: string;
  resetTestId?: string;
  lockTitle?: string;
  diagMessage?: string;
  isOverride?: boolean;
  isToken?: boolean;
  hasSourceJump?: boolean;
  canReset?: boolean;
  showLock?: boolean;
  isLocked?: boolean;
  hasDiag?: boolean;
  diagError?: boolean;
  optionsSlot?: React.ReactNode;
  onLabelClicked?: (altKey: boolean) => void;
  labelClickedDisabled?: boolean;
  onSourceJumpClicked?: () => void;
  sourceJumpClickedDisabled?: boolean;
  onResetClicked?: () => void;
  resetClickedDisabled?: boolean;
  onLockClicked?: () => void;
  lockClickedDisabled?: boolean;
  bar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof InspLabelHeader>>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "bar" | "canReset" | "children" | "className" | "diagError" | "diagMessage" | "hasDiag" | "hasSourceJump" | "head" | "isLocked" | "isOverride" | "isToken" | "label" | "labelClickedDisabled" | "labelTitle" | "lockClickedDisabled" | "lockTitle" | "onLabelClicked" | "onLockClicked" | "onResetClicked" | "onSourceJumpClicked" | "optionsSlot" | "pcStyle" | "resetClickedDisabled" | "resetTestId" | "row" | "rowTestId" | "showLock" | "sourceJumpClickedDisabled" | "sourceTitle" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspSegmentedRow = React.forwardRef<HTMLElement, BaseInspSegmentedRowProps>(function _InspSegmentedRow(props, ref) {
  const _barTag = (props.bar?.as ?? "div") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_InspSegmentedRow_div_65df79e7_0", props.isOverride ? "v-isOverride" : "", props.isToken ? "v-isToken" : "", props.hasSourceJump ? "v-hasSourceJump" : "", props.canReset ? "v-canReset" : "", props.showLock ? "v-showLock" : "", props.isLocked ? "v-isLocked" : "", props.hasDiag ? "v-hasDiag" : "", props.diagError ? "v-diagError" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "bar", "canReset", "children", "className", "diagError", "diagMessage", "hasDiag", "hasSourceJump", "head", "isLocked", "isOverride", "isToken", "label", "labelClickedDisabled", "labelTitle", "lockClickedDisabled", "lockTitle", "onLabelClicked", "onLockClicked", "onResetClicked", "onSourceJumpClicked", "optionsSlot", "pcStyle", "resetClickedDisabled", "resetTestId", "row", "rowTestId", "showLock", "sourceJumpClickedDisabled", "sourceTitle", "style"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <InspLabelHeader $$scopeClassName="_pc_inst_adccccf4_0" canReset={props.canReset} diagError={props.diagError} diagMessage={props.diagMessage ?? ""} hasDiag={props.hasDiag} hasSourceJump={props.hasSourceJump} isLocked={props.isLocked} isOverride={props.isOverride} isToken={props.isToken} label={props.label ?? ""} labelTitle={props.labelTitle ?? ""} lockTitle={props.lockTitle ?? ""} resetTestId={props.resetTestId ?? ""} showLock={props.showLock} sourceTitle={props.sourceTitle ?? ""} hasValueText={false} onLabelClicked={(_a0) => { if (!props.labelClickedDisabled) props.onLabelClicked?.(Boolean(_a0)); }} labelClickedDisabled={Boolean(props.labelClickedDisabled)} onSourceJumpClicked={() => { if (!props.sourceJumpClickedDisabled) props.onSourceJumpClicked?.(); }} sourceJumpClickedDisabled={Boolean(props.sourceJumpClickedDisabled)} onResetClicked={() => { if (!props.resetClickedDisabled) props.onResetClicked?.(); }} resetClickedDisabled={Boolean(props.resetClickedDisabled)} onLockClicked={() => { if (!props.lockClickedDisabled) props.onLockClicked?.(); }} lockClickedDisabled={Boolean(props.lockClickedDisabled)} {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className"])} className={props.head?.className} />
        <_barTag {..._omit(props.bar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspSegmentedRow_div_0635d297_0", props.bar?.className].filter(Boolean).join(" ")}>
          {props.bar?.children !== undefined ? props.bar.children : (<>
            {props.optionsSlot}
          </>)}
        </_barTag>
      </>)}
    </_rowTag>
  );
});

export type InspSegmentedRowProps = BaseInspSegmentedRowProps;
export const InspSegmentedRow = React.memo(_InspSegmentedRow);

export type BaseInspSelectOptionProps = {
  value?: string;
  label?: string;
  opt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "label" | "opt" | "pcStyle" | "style" | "value"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspSelectOption = React.forwardRef<HTMLElement, BaseInspSelectOptionProps>(function _InspSelectOption(props, ref) {
  const _optTag = (props.opt?.as ?? "option") as React.ElementType;
  const rootClasses = ["_pc_InspSelectOption_option_5a4beb8b_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.opt?.className, props.className].filter(Boolean).join(" ");
  return (
    <_optTag ref={ref as React.Ref<never>} value={props.value ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "label", "opt", "pcStyle", "style", "value"])} {..._omit(props.opt as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.opt?.style, ...props.style }}>
      {props.opt?.children !== undefined ? props.opt.children : (<>
        {props.label ?? ""}
      </>)}
    </_optTag>
  );
});

export type InspSelectOptionProps = BaseInspSelectOptionProps;
export const InspSelectOption = React.memo(_InspSelectOption);

export type BaseInspSelectRowProps = {
  rowTestId?: string;
  inputTestId?: string;
  label?: string;
  labelTitle?: string;
  sourceTitle?: string;
  resetTestId?: string;
  lockTitle?: string;
  diagMessage?: string;
  valueStr?: string;
  isOverride?: boolean;
  isToken?: boolean;
  hasSourceJump?: boolean;
  canReset?: boolean;
  showLock?: boolean;
  isLocked?: boolean;
  hasDiag?: boolean;
  diagError?: boolean;
  optionsSlot?: React.ReactNode;
  onLabelClicked?: (altKey: boolean) => void;
  labelClickedDisabled?: boolean;
  onSourceJumpClicked?: () => void;
  sourceJumpClickedDisabled?: boolean;
  onResetClicked?: () => void;
  resetClickedDisabled?: boolean;
  onLockClicked?: () => void;
  lockClickedDisabled?: boolean;
  onValueChanged?: (value: string) => void;
  valueChangedDisabled?: boolean;
  head?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof InspLabelHeader>>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sel?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SelectHTMLAttributes<HTMLSelectElement> & React.RefAttributes<HTMLSelectElement>;
  selWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "canReset" | "children" | "className" | "diagError" | "diagMessage" | "hasDiag" | "hasSourceJump" | "head" | "inputTestId" | "isLocked" | "isOverride" | "isToken" | "label" | "labelClickedDisabled" | "labelTitle" | "lockClickedDisabled" | "lockTitle" | "onLabelClicked" | "onLockClicked" | "onResetClicked" | "onSourceJumpClicked" | "onValueChanged" | "optionsSlot" | "pcStyle" | "resetClickedDisabled" | "resetTestId" | "row" | "rowTestId" | "sel" | "selWrap" | "showLock" | "sourceJumpClickedDisabled" | "sourceTitle" | "style" | "valueChangedDisabled" | "valueStr"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspSelectRow = React.forwardRef<HTMLElement, BaseInspSelectRowProps>(function _InspSelectRow(props, ref) {
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const _selTag = (props.sel?.as ?? "select") as React.ElementType;
  const _selWrapTag = (props.selWrap?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_InspSelectRow_div_4422db2f_0", props.isOverride ? "v-isOverride" : "", props.isToken ? "v-isToken" : "", props.hasSourceJump ? "v-hasSourceJump" : "", props.canReset ? "v-canReset" : "", props.showLock ? "v-showLock" : "", props.isLocked ? "v-isLocked" : "", props.hasDiag ? "v-hasDiag" : "", props.diagError ? "v-diagError" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "canReset", "children", "className", "diagError", "diagMessage", "hasDiag", "hasSourceJump", "head", "inputTestId", "isLocked", "isOverride", "isToken", "label", "labelClickedDisabled", "labelTitle", "lockClickedDisabled", "lockTitle", "onLabelClicked", "onLockClicked", "onResetClicked", "onSourceJumpClicked", "onValueChanged", "optionsSlot", "pcStyle", "resetClickedDisabled", "resetTestId", "row", "rowTestId", "sel", "selWrap", "showLock", "sourceJumpClickedDisabled", "sourceTitle", "style", "valueChangedDisabled", "valueStr"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <InspLabelHeader $$scopeClassName="_pc_inst_495f0e09_0" canReset={props.canReset} diagError={props.diagError} diagMessage={props.diagMessage ?? ""} hasDiag={props.hasDiag} hasSourceJump={props.hasSourceJump} isLocked={props.isLocked} isOverride={props.isOverride} isToken={props.isToken} label={props.label ?? ""} labelTitle={props.labelTitle ?? ""} lockTitle={props.lockTitle ?? ""} resetTestId={props.resetTestId ?? ""} showLock={props.showLock} sourceTitle={props.sourceTitle ?? ""} hasValueText={false} onLabelClicked={(_a0) => { if (!props.labelClickedDisabled) props.onLabelClicked?.(Boolean(_a0)); }} labelClickedDisabled={Boolean(props.labelClickedDisabled)} onSourceJumpClicked={() => { if (!props.sourceJumpClickedDisabled) props.onSourceJumpClicked?.(); }} sourceJumpClickedDisabled={Boolean(props.sourceJumpClickedDisabled)} onResetClicked={() => { if (!props.resetClickedDisabled) props.onResetClicked?.(); }} resetClickedDisabled={Boolean(props.resetClickedDisabled)} onLockClicked={() => { if (!props.lockClickedDisabled) props.onLockClicked?.(); }} lockClickedDisabled={Boolean(props.lockClickedDisabled)} {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className"])} className={props.head?.className} />
        <_selWrapTag {..._omit(props.selWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspSelectRow_div_3b50564d_0", props.selWrap?.className].filter(Boolean).join(" ")}>
          {props.selWrap?.children !== undefined ? props.selWrap.children : (<>
            <_selTag aria-label={props.label ?? ""} data-testid={props.inputTestId ?? ""} value={props.valueStr ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.valueChangedDisabled) props.onValueChanged?.(e.currentTarget.value); }} disabled={Boolean(props.valueChangedDisabled)} {..._omit(props.sel as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspSelectRow_select_75bdf237_0", props.sel?.className].filter(Boolean).join(" ")}>
              {props.sel?.children !== undefined ? props.sel.children : (<>
                {props.optionsSlot}
              </>)}
            </_selTag>
          </>)}
        </_selWrapTag>
      </>)}
    </_rowTag>
  );
});

export type InspSelectRowProps = BaseInspSelectRowProps;
export const InspSelectRow = React.memo(_InspSelectRow);

export type BaseInspToggleRowProps = {
  rowTestId?: string;
  toggleTestId?: string;
  label?: string;
  labelTitle?: string;
  resetTestId?: string;
  lockTitle?: string;
  checkedAria?: string;
  checked?: boolean;
  isOverride?: boolean;
  isToken?: boolean;
  canReset?: boolean;
  showLock?: boolean;
  isLocked?: boolean;
  onLabelClicked?: (altKey: boolean) => void;
  labelClickedDisabled?: boolean;
  onResetClicked?: () => void;
  resetClickedDisabled?: boolean;
  onLockClicked?: () => void;
  lockClickedDisabled?: boolean;
  onToggled?: () => void;
  toggledDisabled?: boolean;
  knob?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lblBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  lckBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rstBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  sw?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "canReset" | "checked" | "checkedAria" | "children" | "className" | "isLocked" | "isOverride" | "isToken" | "knob" | "label" | "labelClickedDisabled" | "labelTitle" | "lblBtn" | "lckBtn" | "left" | "lockClickedDisabled" | "lockTitle" | "onLabelClicked" | "onLockClicked" | "onResetClicked" | "onToggled" | "pcStyle" | "resetClickedDisabled" | "resetTestId" | "row" | "rowTestId" | "rstBtn" | "showLock" | "style" | "sw" | "toggleTestId" | "toggledDisabled"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspToggleRow = React.forwardRef<HTMLElement, BaseInspToggleRowProps>(function _InspToggleRow(props, ref) {
  const _knobTag = (props.knob?.as ?? "span") as React.ElementType;
  const _lblBtnTag = (props.lblBtn?.as ?? "button") as React.ElementType;
  const _lckBtnTag = (props.lckBtn?.as ?? "button") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const _rstBtnTag = (props.rstBtn?.as ?? "button") as React.ElementType;
  const _swTag = (props.sw?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_InspToggleRow_div_3941a22f_0", props.checked ? "v-checked" : "", props.isOverride ? "v-isOverride" : "", props.isToken ? "v-isToken" : "", props.canReset ? "v-canReset" : "", props.showLock ? "v-showLock" : "", props.isLocked ? "v-isLocked" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "canReset", "checked", "checkedAria", "children", "className", "isLocked", "isOverride", "isToken", "knob", "label", "labelClickedDisabled", "labelTitle", "lblBtn", "lckBtn", "left", "lockClickedDisabled", "lockTitle", "onLabelClicked", "onLockClicked", "onResetClicked", "onToggled", "pcStyle", "resetClickedDisabled", "resetTestId", "row", "rowTestId", "rstBtn", "showLock", "style", "sw", "toggleTestId", "toggledDisabled"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspToggleRow_div_c9d127f4_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            <_lblBtnTag title={props.labelTitle ?? ""} type="button" onClick={(e: React.MouseEvent) => { if (!props.labelClickedDisabled) props.onLabelClicked?.(Boolean(e.altKey)); }} disabled={Boolean(props.labelClickedDisabled)} {..._omit(props.lblBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspToggleRow_button_893621ea_0", props.lblBtn?.className].filter(Boolean).join(" ")}>
              {props.lblBtn?.children !== undefined ? props.lblBtn.children : (<>
                {props.label ?? ""}
              </>)}
            </_lblBtnTag>
            <_rstBtnTag data-testid={props.resetTestId ?? ""} title="Reset override" type="button" onClick={() => { if (!props.resetClickedDisabled) props.onResetClicked?.(); }} disabled={Boolean(props.resetClickedDisabled)} {..._omit(props.rstBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspToggleRow_button_0a04631f_0", props.rstBtn?.className].filter(Boolean).join(" ")}>
              {props.rstBtn?.children !== undefined ? props.rstBtn.children : (<>
                <icons.IconUndo $$scopeClassName="_pc_inst_b2a3a00f_0" size="xs" />
              </>)}
            </_rstBtnTag>
            <_lckBtnTag title={props.lockTitle ?? ""} type="button" onClick={() => { if (!props.lockClickedDisabled) props.onLockClicked?.(); }} disabled={Boolean(props.lockClickedDisabled)} {..._omit(props.lckBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspToggleRow_button_59608a42_0", props.lckBtn?.className].filter(Boolean).join(" ")}>
              {props.lckBtn?.children !== undefined ? props.lckBtn.children : (<>
                <icons.IconLock $$scopeClassName="_pc_inst_53abaf0c_0" size="xs" />
              </>)}
            </_lckBtnTag>
          </>)}
        </_leftTag>
        <_swTag aria-checked={props.checkedAria ? "true" : "false"} data-testid={props.toggleTestId ?? ""} role="switch" type="button" onClick={() => { if (!props.toggledDisabled) props.onToggled?.(); }} disabled={Boolean(props.toggledDisabled)} {..._omit(props.sw as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspToggleRow_button_2a4fb960_0", props.sw?.className].filter(Boolean).join(" ")}>
          {props.sw?.children !== undefined ? props.sw.children : (<>
            <_knobTag {..._omit(props.knob as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspToggleRow_span_4440f342_0", props.knob?.className].filter(Boolean).join(" ")} />
          </>)}
        </_swTag>
      </>)}
    </_rowTag>
  );
});

export type InspToggleRowProps = BaseInspToggleRowProps;
export const InspToggleRow = React.memo(_InspToggleRow);

export type BaseInspTextRowProps = {
  rowTestId?: string;
  inputTestId?: string;
  label?: string;
  labelTitle?: string;
  sourceTitle?: string;
  resetTestId?: string;
  lockTitle?: string;
  diagMessage?: string;
  placeholder?: string;
  valueStr?: string;
  listId?: string;
  inputReadOnly?: boolean;
  isOverride?: boolean;
  isToken?: boolean;
  hasSourceJump?: boolean;
  canReset?: boolean;
  showLock?: boolean;
  isLocked?: boolean;
  hasDiag?: boolean;
  diagError?: boolean;
  onLabelClicked?: (altKey: boolean) => void;
  labelClickedDisabled?: boolean;
  onSourceJumpClicked?: () => void;
  sourceJumpClickedDisabled?: boolean;
  onResetClicked?: () => void;
  resetClickedDisabled?: boolean;
  onLockClicked?: () => void;
  lockClickedDisabled?: boolean;
  onValueCommitted?: (value: string) => void;
  valueCommittedDisabled?: boolean;
  head?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof InspLabelHeader>>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  txtIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "canReset" | "children" | "className" | "diagError" | "diagMessage" | "hasDiag" | "hasSourceJump" | "head" | "inputReadOnly" | "inputTestId" | "isLocked" | "isOverride" | "isToken" | "label" | "labelClickedDisabled" | "labelTitle" | "listId" | "lockClickedDisabled" | "lockTitle" | "onLabelClicked" | "onLockClicked" | "onResetClicked" | "onSourceJumpClicked" | "onValueCommitted" | "pcStyle" | "placeholder" | "resetClickedDisabled" | "resetTestId" | "row" | "rowTestId" | "showLock" | "sourceJumpClickedDisabled" | "sourceTitle" | "style" | "txtIn" | "valueCommittedDisabled" | "valueStr"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspTextRow = React.forwardRef<HTMLElement, BaseInspTextRowProps>(function _InspTextRow(props, ref) {
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const _txtInTag = (props.txtIn?.as ?? "input") as React.ElementType;
  const rootClasses = ["_pc_InspTextRow_div_3498c220_0", props.isOverride ? "v-isOverride" : "", props.isToken ? "v-isToken" : "", props.hasSourceJump ? "v-hasSourceJump" : "", props.canReset ? "v-canReset" : "", props.showLock ? "v-showLock" : "", props.isLocked ? "v-isLocked" : "", props.hasDiag ? "v-hasDiag" : "", props.diagError ? "v-diagError" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "canReset", "children", "className", "diagError", "diagMessage", "hasDiag", "hasSourceJump", "head", "inputReadOnly", "inputTestId", "isLocked", "isOverride", "isToken", "label", "labelClickedDisabled", "labelTitle", "listId", "lockClickedDisabled", "lockTitle", "onLabelClicked", "onLockClicked", "onResetClicked", "onSourceJumpClicked", "onValueCommitted", "pcStyle", "placeholder", "resetClickedDisabled", "resetTestId", "row", "rowTestId", "showLock", "sourceJumpClickedDisabled", "sourceTitle", "style", "txtIn", "valueCommittedDisabled", "valueStr"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <InspLabelHeader $$scopeClassName="_pc_inst_a7d0c46d_0" canReset={props.canReset} diagError={props.diagError} diagMessage={props.diagMessage ?? ""} hasDiag={props.hasDiag} hasSourceJump={props.hasSourceJump} isLocked={props.isLocked} isOverride={props.isOverride} isToken={props.isToken} label={props.label ?? ""} labelTitle={props.labelTitle ?? ""} lockTitle={props.lockTitle ?? ""} resetTestId={props.resetTestId ?? ""} showLock={props.showLock} sourceTitle={props.sourceTitle ?? ""} hasValueText={false} onLabelClicked={(_a0) => { if (!props.labelClickedDisabled) props.onLabelClicked?.(Boolean(_a0)); }} labelClickedDisabled={Boolean(props.labelClickedDisabled)} onSourceJumpClicked={() => { if (!props.sourceJumpClickedDisabled) props.onSourceJumpClicked?.(); }} sourceJumpClickedDisabled={Boolean(props.sourceJumpClickedDisabled)} onResetClicked={() => { if (!props.resetClickedDisabled) props.onResetClicked?.(); }} resetClickedDisabled={Boolean(props.resetClickedDisabled)} onLockClicked={() => { if (!props.lockClickedDisabled) props.onLockClicked?.(); }} lockClickedDisabled={Boolean(props.lockClickedDisabled)} {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className"])} className={props.head?.className} />
        <_txtInTag data-testid={props.inputTestId ?? ""} disabled={Boolean(props.inputReadOnly ?? false) || Boolean(props.valueCommittedDisabled)} list={props.listId ?? ""} placeholder={props.placeholder ?? ""} type="text" value={props.valueStr ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); }} {..._omit(props.txtIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspTextRow_input_8ebd0b19_0", props.txtIn?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rowTag>
  );
});

export type InspTextRowProps = BaseInspTextRowProps;
export const InspTextRow = React.memo(_InspTextRow);

export type BaseInspImageRowProps = {
  rowTestId?: string;
  inputTestId?: string;
  label?: string;
  labelTitle?: string;
  valueStr?: string;
  diagMessage?: string;
  hasImage?: boolean;
  hasSamples?: boolean;
  hasDiag?: boolean;
  diagError?: boolean;
  optionsSlot?: React.ReactNode;
  onValueCommitted?: (value: string) => void;
  valueCommittedDisabled?: boolean;
  onClearClicked?: () => void;
  clearClickedDisabled?: boolean;
  clrBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  head?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof InspLabelHeader>>;
  imgEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  previewBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  samplesRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  urlIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "clearClickedDisabled" | "clrBtn" | "diagError" | "diagMessage" | "hasDiag" | "hasImage" | "hasSamples" | "head" | "imgEl" | "inputTestId" | "label" | "labelTitle" | "onClearClicked" | "onValueCommitted" | "optionsSlot" | "pcStyle" | "previewBox" | "row" | "rowTestId" | "samplesRow" | "style" | "urlIn" | "valueCommittedDisabled" | "valueStr"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspImageRow = React.forwardRef<HTMLElement, BaseInspImageRowProps>(function _InspImageRow(props, ref) {
  const _clrBtnTag = (props.clrBtn?.as ?? "button") as React.ElementType;
  const _imgElTag = (props.imgEl?.as ?? "img") as React.ElementType;
  const _previewBoxTag = (props.previewBox?.as ?? "div") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const _samplesRowTag = (props.samplesRow?.as ?? "div") as React.ElementType;
  const _urlInTag = (props.urlIn?.as ?? "input") as React.ElementType;
  const rootClasses = ["_pc_InspImageRow_div_0eea030e_0", props.hasImage ? "v-hasImage" : "", props.hasSamples ? "v-hasSamples" : "", props.hasDiag ? "v-hasDiag" : "", props.diagError ? "v-diagError" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clearClickedDisabled", "clrBtn", "diagError", "diagMessage", "hasDiag", "hasImage", "hasSamples", "head", "imgEl", "inputTestId", "label", "labelTitle", "onClearClicked", "onValueCommitted", "optionsSlot", "pcStyle", "previewBox", "row", "rowTestId", "samplesRow", "style", "urlIn", "valueCommittedDisabled", "valueStr"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <InspLabelHeader $$scopeClassName="_pc_inst_30e402dd_0" diagError={props.diagError} diagMessage={props.diagMessage ?? ""} hasDiag={props.hasDiag} label={props.label ?? ""} labelTitle={props.labelTitle ?? ""} hasValueText={false} {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className"])} className={props.head?.className} />
        <_previewBoxTag {..._omit(props.previewBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspImageRow_div_d5bd9c0a_0", props.previewBox?.className].filter(Boolean).join(" ")}>
          {props.previewBox?.children !== undefined ? props.previewBox.children : (<>
            <_imgElTag alt={props.label ?? ""} src={props.valueStr ?? ""} {..._omit(props.imgEl as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspImageRow_img_0429f949_0", props.imgEl?.className].filter(Boolean).join(" ")} />
            <_clrBtnTag aria-label="Clear image" title="Clear image" type="button" onClick={() => { if (!props.clearClickedDisabled) props.onClearClicked?.(); }} disabled={Boolean(props.clearClickedDisabled)} {..._omit(props.clrBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspImageRow_button_ca1c17c7_0", props.clrBtn?.className].filter(Boolean).join(" ")}>
              {props.clrBtn?.children !== undefined ? props.clrBtn.children : (<>
                <icons.IconClose $$scopeClassName="_pc_inst_3170068e_0" size="xs" />
              </>)}
            </_clrBtnTag>
          </>)}
        </_previewBoxTag>
        <_urlInTag data-testid={props.inputTestId ?? ""} placeholder="Image URL or data URI…" type="text" value={props.valueStr ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); }} disabled={Boolean(props.valueCommittedDisabled)} {..._omit(props.urlIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspImageRow_input_f51bde50_0", props.urlIn?.className].filter(Boolean).join(" ")} />
        <_samplesRowTag {..._omit(props.samplesRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspImageRow_div_ebc7e35a_0", props.samplesRow?.className].filter(Boolean).join(" ")}>
          {props.samplesRow?.children !== undefined ? props.samplesRow.children : (<>
            {props.optionsSlot}
          </>)}
        </_samplesRowTag>
      </>)}
    </_rowTag>
  );
});

export type InspImageRowProps = BaseInspImageRowProps;
export const InspImageRow = React.memo(_InspImageRow);

export type BaseInspStylePresetItemProps = {
  label?: string;
  summary?: string;
  active?: boolean;
  hasSummary?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  btn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  chk?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  glyph?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sum?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  txt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "btn" | "children" | "chk" | "className" | "clickedDisabled" | "glyph" | "hasSummary" | "label" | "lbl" | "left" | "onClicked" | "pcStyle" | "style" | "sum" | "summary" | "txt"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspStylePresetItem = React.forwardRef<HTMLButtonElement, BaseInspStylePresetItemProps>(function _InspStylePresetItem(props, ref) {
  const _btnTag = (props.btn?.as ?? "button") as React.ElementType;
  const _chkTag = (props.chk?.as ?? "span") as React.ElementType;
  const _glyphTag = (props.glyph?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _sumTag = (props.sum?.as ?? "span") as React.ElementType;
  const _txtTag = (props.txt?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_InspStylePresetItem_button_b2d9a223_0", props.active ? "v-active" : "", props.hasSummary ? "v-hasSummary" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.btn?.className, props.className].filter(Boolean).join(" ");
  return (
    <_btnTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "btn", "children", "chk", "className", "clickedDisabled", "glyph", "hasSummary", "label", "lbl", "left", "onClicked", "pcStyle", "style", "sum", "summary", "txt"])} {..._omit(props.btn as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.btn?.style, ...props.style }}>
      {props.btn?.children !== undefined ? props.btn.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspStylePresetItem_div_b6d4ba9c_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            <_glyphTag {..._omit(props.glyph as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspStylePresetItem_span_ec42a5a1_0", props.glyph?.className].filter(Boolean).join(" ")}>
              {props.glyph?.children !== undefined ? props.glyph.children : (<>
                Aa
              </>)}
            </_glyphTag>
            <_txtTag {..._omit(props.txt as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspStylePresetItem_div_f7cec9b0_0", props.txt?.className].filter(Boolean).join(" ")}>
              {props.txt?.children !== undefined ? props.txt.children : (<>
                <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspStylePresetItem_span_63d28f42_0", props.lbl?.className].filter(Boolean).join(" ")}>
                  {props.lbl?.children !== undefined ? props.lbl.children : (<>
                    {props.label ?? ""}
                  </>)}
                </_lblTag>
                <_sumTag {..._omit(props.sum as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspStylePresetItem_span_6d2fa4b3_0", props.sum?.className].filter(Boolean).join(" ")}>
                  {props.sum?.children !== undefined ? props.sum.children : (<>
                    {props.summary ?? ""}
                  </>)}
                </_sumTag>
              </>)}
            </_txtTag>
          </>)}
        </_leftTag>
        <_chkTag {..._omit(props.chk as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspStylePresetItem_span_3c25763a_0", props.chk?.className].filter(Boolean).join(" ")}>
          {props.chk?.children !== undefined ? props.chk.children : (<>
            <icons.IconCheck $$scopeClassName="_pc_inst_e4c856a6_0" size="xs" />
          </>)}
        </_chkTag>
      </>)}
    </_btnTag>
  );
});

export type InspStylePresetItemProps = BaseInspStylePresetItemProps;
export const InspStylePresetItem = React.memo(_InspStylePresetItem);

export type BaseInspStylePresetRowProps = {
  rowTestId?: string;
  label?: string;
  labelTitle?: string;
  activeLabel?: string;
  filterQuery?: string;
  createDraft?: string;
  createPlaceholder?: string;
  diagMessage?: string;
  isOverride?: boolean;
  hasActivePreset?: boolean;
  menuOpen?: boolean;
  allowCreate?: boolean;
  hasDiag?: boolean;
  diagError?: boolean;
  optionsSlot?: React.ReactNode;
  onTriggerClicked?: () => void;
  triggerClickedDisabled?: boolean;
  onDetachClicked?: () => void;
  detachClickedDisabled?: boolean;
  onFilterChanged?: (value: string) => void;
  filterChangedDisabled?: boolean;
  onCreateDraftChanged?: (value: string) => void;
  createDraftChangedDisabled?: boolean;
  onCreateSubmitted?: () => void;
  createSubmittedDisabled?: boolean;
  aaTag?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  createBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  createIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  createRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  detachBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  filterIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  head?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof InspLabelHeader>>;
  list?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  popMenu?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  trigBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  trigLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  trigLeft?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  trigRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "aaTag" | "activeLabel" | "allowCreate" | "children" | "className" | "createBtn" | "createDraft" | "createDraftChangedDisabled" | "createIn" | "createPlaceholder" | "createRow" | "createSubmittedDisabled" | "detachBtn" | "detachClickedDisabled" | "diagError" | "diagMessage" | "filterChangedDisabled" | "filterIn" | "filterQuery" | "hasActivePreset" | "hasDiag" | "head" | "isOverride" | "label" | "labelTitle" | "list" | "menuOpen" | "onCreateDraftChanged" | "onCreateSubmitted" | "onDetachClicked" | "onFilterChanged" | "onTriggerClicked" | "optionsSlot" | "pcStyle" | "popMenu" | "row" | "rowTestId" | "style" | "trigBtn" | "trigLbl" | "trigLeft" | "trigRow" | "triggerClickedDisabled"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspStylePresetRow = React.forwardRef<HTMLElement, BaseInspStylePresetRowProps>(function _InspStylePresetRow(props, ref) {
  const _aaTagTag = (props.aaTag?.as ?? "span") as React.ElementType;
  const _createBtnTag = (props.createBtn?.as ?? "button") as React.ElementType;
  const _createInTag = (props.createIn?.as ?? "input") as React.ElementType;
  const _createRowTag = (props.createRow?.as ?? "div") as React.ElementType;
  const _detachBtnTag = (props.detachBtn?.as ?? "button") as React.ElementType;
  const _filterInTag = (props.filterIn?.as ?? "input") as React.ElementType;
  const _listTag = (props.list?.as ?? "div") as React.ElementType;
  const _popMenuTag = (props.popMenu?.as ?? "div") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const _trigBtnTag = (props.trigBtn?.as ?? "button") as React.ElementType;
  const _trigLblTag = (props.trigLbl?.as ?? "span") as React.ElementType;
  const _trigLeftTag = (props.trigLeft?.as ?? "div") as React.ElementType;
  const _trigRowTag = (props.trigRow?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_InspStylePresetRow_div_ae7978e5_0", props.isOverride ? "v-isOverride" : "", props.hasActivePreset ? "v-hasActivePreset" : "", props.menuOpen ? "v-menuOpen" : "", props.allowCreate ? "v-allowCreate" : "", props.hasDiag ? "v-hasDiag" : "", props.diagError ? "v-diagError" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "aaTag", "activeLabel", "allowCreate", "children", "className", "createBtn", "createDraft", "createDraftChangedDisabled", "createIn", "createPlaceholder", "createRow", "createSubmittedDisabled", "detachBtn", "detachClickedDisabled", "diagError", "diagMessage", "filterChangedDisabled", "filterIn", "filterQuery", "hasActivePreset", "hasDiag", "head", "isOverride", "label", "labelTitle", "list", "menuOpen", "onCreateDraftChanged", "onCreateSubmitted", "onDetachClicked", "onFilterChanged", "onTriggerClicked", "optionsSlot", "pcStyle", "popMenu", "row", "rowTestId", "style", "trigBtn", "trigLbl", "trigLeft", "trigRow", "triggerClickedDisabled"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <InspLabelHeader $$scopeClassName="_pc_inst_3724b80e_0" diagError={props.diagError} diagMessage={props.diagMessage ?? ""} hasDiag={props.hasDiag} isOverride={props.isOverride} label={props.label ?? ""} labelTitle={props.labelTitle ?? ""} hasValueText={false} {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className"])} className={props.head?.className} />
        <_trigRowTag {..._omit(props.trigRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspStylePresetRow_div_c8cd1a9a_0", props.trigRow?.className].filter(Boolean).join(" ")}>
          {props.trigRow?.children !== undefined ? props.trigRow.children : (<>
            <_trigBtnTag type="button" onClick={() => { if (!props.triggerClickedDisabled) props.onTriggerClicked?.(); }} disabled={Boolean(props.triggerClickedDisabled)} {..._omit(props.trigBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspStylePresetRow_button_abfc2c7b_0", props.trigBtn?.className].filter(Boolean).join(" ")}>
              {props.trigBtn?.children !== undefined ? props.trigBtn.children : (<>
                <_trigLeftTag {..._omit(props.trigLeft as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspStylePresetRow_div_e748e5c1_0", props.trigLeft?.className].filter(Boolean).join(" ")}>
                  {props.trigLeft?.children !== undefined ? props.trigLeft.children : (<>
                    <_aaTagTag {..._omit(props.aaTag as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspStylePresetRow_span_5e95c33b_0", props.aaTag?.className].filter(Boolean).join(" ")}>
                      {props.aaTag?.children !== undefined ? props.aaTag.children : (<>
                        Aa
                      </>)}
                    </_aaTagTag>
                    <_trigLblTag {..._omit(props.trigLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspStylePresetRow_span_5335d1f9_0", props.trigLbl?.className].filter(Boolean).join(" ")}>
                      {props.trigLbl?.children !== undefined ? props.trigLbl.children : (<>
                        {props.activeLabel ?? "Custom"}
                      </>)}
                    </_trigLblTag>
                  </>)}
                </_trigLeftTag>
                <icons.IconChevronDown $$scopeClassName="_pc_inst_c30b279a_0" size="xs" />
              </>)}
            </_trigBtnTag>
            <_detachBtnTag aria-label="Detach style preset" title="Detach style preset" type="button" onClick={() => { if (!props.detachClickedDisabled) props.onDetachClicked?.(); }} disabled={Boolean(props.detachClickedDisabled)} {..._omit(props.detachBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspStylePresetRow_button_828a1504_0", props.detachBtn?.className].filter(Boolean).join(" ")}>
              {props.detachBtn?.children !== undefined ? props.detachBtn.children : (<>
                <icons.IconClose $$scopeClassName="_pc_inst_0295dce6_0" size="xs" />
              </>)}
            </_detachBtnTag>
          </>)}
        </_trigRowTag>
        <_popMenuTag {..._omit(props.popMenu as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspStylePresetRow_div_f78a99d4_0", props.popMenu?.className].filter(Boolean).join(" ")}>
          {props.popMenu?.children !== undefined ? props.popMenu.children : (<>
            <_filterInTag placeholder="Search styles…" type="text" value={props.filterQuery ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.filterChangedDisabled) props.onFilterChanged?.(e.currentTarget.value); }} disabled={Boolean(props.filterChangedDisabled)} {..._omit(props.filterIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspStylePresetRow_input_a23fe7d8_0", props.filterIn?.className].filter(Boolean).join(" ")} />
            <_listTag {..._omit(props.list as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspStylePresetRow_div_ebb18c4c_0", props.list?.className].filter(Boolean).join(" ")}>
              {props.list?.children !== undefined ? props.list.children : (<>
                {props.optionsSlot}
              </>)}
            </_listTag>
            <_createRowTag {..._omit(props.createRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspStylePresetRow_div_827450b4_0", props.createRow?.className].filter(Boolean).join(" ")}>
              {props.createRow?.children !== undefined ? props.createRow.children : (<>
                <_createInTag placeholder={props.createPlaceholder ?? "New style name…"} type="text" value={props.createDraft ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.createDraftChangedDisabled) props.onCreateDraftChanged?.(e.currentTarget.value); }} disabled={Boolean(props.createDraftChangedDisabled && props.createSubmittedDisabled)} {..._omit(props.createIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspStylePresetRow_input_7ec2653e_0", props.createIn?.className].filter(Boolean).join(" ")} />
                <_createBtnTag type="button" onClick={() => { if (!props.createSubmittedDisabled) props.onCreateSubmitted?.(); }} disabled={Boolean(props.createSubmittedDisabled)} {..._omit(props.createBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspStylePresetRow_button_f7511317_0", props.createBtn?.className].filter(Boolean).join(" ")}>
                  {props.createBtn?.children !== undefined ? props.createBtn.children : (<>
                    + Style
                  </>)}
                </_createBtnTag>
              </>)}
            </_createRowTag>
          </>)}
        </_popMenuTag>
      </>)}
    </_rowTag>
  );
});

export type InspStylePresetRowProps = BaseInspStylePresetRowProps;
export const InspStylePresetRow = React.memo(_InspStylePresetRow);

export type BaseInspSeedRowProps = {
  rowTestId?: string;
  inputTestId?: string;
  label?: string;
  labelTitle?: string;
  sourceTitle?: string;
  resetTestId?: string;
  lockTitle?: string;
  diagMessage?: string;
  valueStr?: string;
  isOverride?: boolean;
  isToken?: boolean;
  hasSourceJump?: boolean;
  canReset?: boolean;
  showLock?: boolean;
  isLocked?: boolean;
  hasDiag?: boolean;
  diagError?: boolean;
  onLabelClicked?: (altKey: boolean) => void;
  labelClickedDisabled?: boolean;
  onSourceJumpClicked?: () => void;
  sourceJumpClickedDisabled?: boolean;
  onResetClicked?: () => void;
  resetClickedDisabled?: boolean;
  onLockClicked?: () => void;
  lockClickedDisabled?: boolean;
  onValueCommitted?: (value: string) => void;
  valueCommittedDisabled?: boolean;
  onRandomizeClicked?: () => void;
  randomizeClickedDisabled?: boolean;
  box?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof InspLabelHeader>>;
  rollBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  seedIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "box" | "canReset" | "children" | "className" | "diagError" | "diagMessage" | "hasDiag" | "hasSourceJump" | "head" | "inputTestId" | "isLocked" | "isOverride" | "isToken" | "label" | "labelClickedDisabled" | "labelTitle" | "lockClickedDisabled" | "lockTitle" | "onLabelClicked" | "onLockClicked" | "onRandomizeClicked" | "onResetClicked" | "onSourceJumpClicked" | "onValueCommitted" | "pcStyle" | "randomizeClickedDisabled" | "resetClickedDisabled" | "resetTestId" | "rollBtn" | "row" | "rowTestId" | "seedIn" | "showLock" | "sourceJumpClickedDisabled" | "sourceTitle" | "style" | "valueCommittedDisabled" | "valueStr"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspSeedRow = React.forwardRef<HTMLElement, BaseInspSeedRowProps>(function _InspSeedRow(props, ref) {
  const _boxTag = (props.box?.as ?? "div") as React.ElementType;
  const _rollBtnTag = (props.rollBtn?.as ?? "button") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const _seedInTag = (props.seedIn?.as ?? "input") as React.ElementType;
  const rootClasses = ["_pc_InspSeedRow_div_3166a1ca_0", props.isOverride ? "v-isOverride" : "", props.isToken ? "v-isToken" : "", props.hasSourceJump ? "v-hasSourceJump" : "", props.canReset ? "v-canReset" : "", props.showLock ? "v-showLock" : "", props.isLocked ? "v-isLocked" : "", props.hasDiag ? "v-hasDiag" : "", props.diagError ? "v-diagError" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "box", "canReset", "children", "className", "diagError", "diagMessage", "hasDiag", "hasSourceJump", "head", "inputTestId", "isLocked", "isOverride", "isToken", "label", "labelClickedDisabled", "labelTitle", "lockClickedDisabled", "lockTitle", "onLabelClicked", "onLockClicked", "onRandomizeClicked", "onResetClicked", "onSourceJumpClicked", "onValueCommitted", "pcStyle", "randomizeClickedDisabled", "resetClickedDisabled", "resetTestId", "rollBtn", "row", "rowTestId", "seedIn", "showLock", "sourceJumpClickedDisabled", "sourceTitle", "style", "valueCommittedDisabled", "valueStr"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <InspLabelHeader $$scopeClassName="_pc_inst_eb0d1520_0" canReset={props.canReset} diagError={props.diagError} diagMessage={props.diagMessage ?? ""} hasDiag={props.hasDiag} hasSourceJump={props.hasSourceJump} isLocked={props.isLocked} isOverride={props.isOverride} isToken={props.isToken} label={props.label ?? ""} labelTitle={props.labelTitle ?? ""} lockTitle={props.lockTitle ?? ""} resetTestId={props.resetTestId ?? ""} showLock={props.showLock} sourceTitle={props.sourceTitle ?? ""} hasValueText={false} onLabelClicked={(_a0) => { if (!props.labelClickedDisabled) props.onLabelClicked?.(Boolean(_a0)); }} labelClickedDisabled={Boolean(props.labelClickedDisabled)} onSourceJumpClicked={() => { if (!props.sourceJumpClickedDisabled) props.onSourceJumpClicked?.(); }} sourceJumpClickedDisabled={Boolean(props.sourceJumpClickedDisabled)} onResetClicked={() => { if (!props.resetClickedDisabled) props.onResetClicked?.(); }} resetClickedDisabled={Boolean(props.resetClickedDisabled)} onLockClicked={() => { if (!props.lockClickedDisabled) props.onLockClicked?.(); }} lockClickedDisabled={Boolean(props.lockClickedDisabled)} {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className"])} className={props.head?.className} />
        <_boxTag {..._omit(props.box as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspSeedRow_div_b85cf61f_0", props.box?.className].filter(Boolean).join(" ")}>
          {props.box?.children !== undefined ? props.box.children : (<>
            <_seedInTag aria-label={props.label ?? ""} data-testid={props.inputTestId ?? ""} type="text" value={props.valueStr ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Enter") { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); } }} onBlur={(e: React.FocusEvent<HTMLInputElement>) => { if (!props.valueCommittedDisabled) props.onValueCommitted?.(e.currentTarget.value); }} disabled={Boolean(props.valueCommittedDisabled)} {..._omit(props.seedIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspSeedRow_input_4ea7a70e_0", props.seedIn?.className].filter(Boolean).join(" ")} />
            <_rollBtnTag aria-label="Randomize seed" title="Randomize seed" type="button" onClick={() => { if (!props.randomizeClickedDisabled) props.onRandomizeClicked?.(); }} disabled={Boolean(props.randomizeClickedDisabled)} {..._omit(props.rollBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspSeedRow_button_e7c2206b_0", props.rollBtn?.className].filter(Boolean).join(" ")}>
              {props.rollBtn?.children !== undefined ? props.rollBtn.children : (<>
                <icons.IconToolDice $$scopeClassName="_pc_inst_8a364686_0" size="xs" />
              </>)}
            </_rollBtnTag>
          </>)}
        </_boxTag>
      </>)}
    </_rowTag>
  );
});

export type InspSeedRowProps = BaseInspSeedRowProps;
export const InspSeedRow = React.memo(_InspSeedRow);

export type BaseInspPillOptionProps = {
  label?: string;
  title?: string;
  active?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  btn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "btn" | "children" | "className" | "clickedDisabled" | "label" | "onClicked" | "pcStyle" | "style" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspPillOption = React.forwardRef<HTMLButtonElement, BaseInspPillOptionProps>(function _InspPillOption(props, ref) {
  const _btnTag = (props.btn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_InspPillOption_button_0c4a3f30_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.btn?.className, props.className].filter(Boolean).join(" ");
  return (
    <_btnTag ref={ref as React.Ref<never>} title={props.title ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "btn", "children", "className", "clickedDisabled", "label", "onClicked", "pcStyle", "style", "title"])} {..._omit(props.btn as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.btn?.style, ...props.style }}>
      {props.btn?.children !== undefined ? props.btn.children : (<>
        {props.label ?? ""}
      </>)}
    </_btnTag>
  );
});

export type InspPillOptionProps = BaseInspPillOptionProps;
export const InspPillOption = React.memo(_InspPillOption);

export type BaseInspPillsRowProps = {
  rowTestId?: string;
  label?: string;
  labelTitle?: string;
  sourceTitle?: string;
  resetTestId?: string;
  lockTitle?: string;
  diagMessage?: string;
  isOverride?: boolean;
  isToken?: boolean;
  hasSourceJump?: boolean;
  canReset?: boolean;
  showLock?: boolean;
  isLocked?: boolean;
  hasDiag?: boolean;
  diagError?: boolean;
  optionsSlot?: React.ReactNode;
  onLabelClicked?: (altKey: boolean) => void;
  labelClickedDisabled?: boolean;
  onSourceJumpClicked?: () => void;
  sourceJumpClickedDisabled?: boolean;
  onResetClicked?: () => void;
  resetClickedDisabled?: boolean;
  onLockClicked?: () => void;
  lockClickedDisabled?: boolean;
  head?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof InspLabelHeader>>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  wrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "canReset" | "children" | "className" | "diagError" | "diagMessage" | "hasDiag" | "hasSourceJump" | "head" | "isLocked" | "isOverride" | "isToken" | "label" | "labelClickedDisabled" | "labelTitle" | "lockClickedDisabled" | "lockTitle" | "onLabelClicked" | "onLockClicked" | "onResetClicked" | "onSourceJumpClicked" | "optionsSlot" | "pcStyle" | "resetClickedDisabled" | "resetTestId" | "row" | "rowTestId" | "showLock" | "sourceJumpClickedDisabled" | "sourceTitle" | "style" | "wrap"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspPillsRow = React.forwardRef<HTMLElement, BaseInspPillsRowProps>(function _InspPillsRow(props, ref) {
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const _wrapTag = (props.wrap?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_InspPillsRow_div_5a05f10f_0", props.isOverride ? "v-isOverride" : "", props.isToken ? "v-isToken" : "", props.hasSourceJump ? "v-hasSourceJump" : "", props.canReset ? "v-canReset" : "", props.showLock ? "v-showLock" : "", props.isLocked ? "v-isLocked" : "", props.hasDiag ? "v-hasDiag" : "", props.diagError ? "v-diagError" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "canReset", "children", "className", "diagError", "diagMessage", "hasDiag", "hasSourceJump", "head", "isLocked", "isOverride", "isToken", "label", "labelClickedDisabled", "labelTitle", "lockClickedDisabled", "lockTitle", "onLabelClicked", "onLockClicked", "onResetClicked", "onSourceJumpClicked", "optionsSlot", "pcStyle", "resetClickedDisabled", "resetTestId", "row", "rowTestId", "showLock", "sourceJumpClickedDisabled", "sourceTitle", "style", "wrap"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <InspLabelHeader $$scopeClassName="_pc_inst_e1efc851_0" canReset={props.canReset} diagError={props.diagError} diagMessage={props.diagMessage ?? ""} hasDiag={props.hasDiag} hasSourceJump={props.hasSourceJump} isLocked={props.isLocked} isOverride={props.isOverride} isToken={props.isToken} label={props.label ?? ""} labelTitle={props.labelTitle ?? ""} lockTitle={props.lockTitle ?? ""} resetTestId={props.resetTestId ?? ""} showLock={props.showLock} sourceTitle={props.sourceTitle ?? ""} hasValueText={false} onLabelClicked={(_a0) => { if (!props.labelClickedDisabled) props.onLabelClicked?.(Boolean(_a0)); }} labelClickedDisabled={Boolean(props.labelClickedDisabled)} onSourceJumpClicked={() => { if (!props.sourceJumpClickedDisabled) props.onSourceJumpClicked?.(); }} sourceJumpClickedDisabled={Boolean(props.sourceJumpClickedDisabled)} onResetClicked={() => { if (!props.resetClickedDisabled) props.onResetClicked?.(); }} resetClickedDisabled={Boolean(props.resetClickedDisabled)} onLockClicked={() => { if (!props.lockClickedDisabled) props.onLockClicked?.(); }} lockClickedDisabled={Boolean(props.lockClickedDisabled)} {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className"])} className={props.head?.className} />
        <_wrapTag {..._omit(props.wrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspPillsRow_div_66e3825f_0", props.wrap?.className].filter(Boolean).join(" ")}>
          {props.wrap?.children !== undefined ? props.wrap.children : (<>
            {props.optionsSlot}
          </>)}
        </_wrapTag>
      </>)}
    </_rowTag>
  );
});

export type InspPillsRowProps = BaseInspPillsRowProps;
export const InspPillsRow = React.memo(_InspPillsRow);

export type BaseInspAlignMatrixRowProps = {
  rowTestId?: string;
  label?: string;
  labelTitle?: string;
  sourceTitle?: string;
  resetTestId?: string;
  lockTitle?: string;
  diagMessage?: string;
  isOverride?: boolean;
  isToken?: boolean;
  hasSourceJump?: boolean;
  canReset?: boolean;
  showLock?: boolean;
  isLocked?: boolean;
  hasDiag?: boolean;
  diagError?: boolean;
  a00?: boolean;
  a10?: boolean;
  a20?: boolean;
  a01?: boolean;
  a11?: boolean;
  a21?: boolean;
  a02?: boolean;
  a12?: boolean;
  a22?: boolean;
  onLabelClicked?: (altKey: boolean) => void;
  labelClickedDisabled?: boolean;
  onSourceJumpClicked?: () => void;
  sourceJumpClickedDisabled?: boolean;
  onResetClicked?: () => void;
  resetClickedDisabled?: boolean;
  onLockClicked?: () => void;
  lockClickedDisabled?: boolean;
  onPick00?: () => void;
  pick00Disabled?: boolean;
  onPick10?: () => void;
  pick10Disabled?: boolean;
  onPick20?: () => void;
  pick20Disabled?: boolean;
  onPick01?: () => void;
  pick01Disabled?: boolean;
  onPick11?: () => void;
  pick11Disabled?: boolean;
  onPick21?: () => void;
  pick21Disabled?: boolean;
  onPick02?: () => void;
  pick02Disabled?: boolean;
  onPick12?: () => void;
  pick12Disabled?: boolean;
  onPick22?: () => void;
  pick22Disabled?: boolean;
  b00?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  b01?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  b02?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  b10?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  b11?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  b12?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  b20?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  b21?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  b22?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  d00?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  d01?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  d02?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  d10?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  d11?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  d12?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  d20?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  d21?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  d22?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  grid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof InspLabelHeader>>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "a00" | "a01" | "a02" | "a10" | "a11" | "a12" | "a20" | "a21" | "a22" | "b00" | "b01" | "b02" | "b10" | "b11" | "b12" | "b20" | "b21" | "b22" | "canReset" | "children" | "className" | "d00" | "d01" | "d02" | "d10" | "d11" | "d12" | "d20" | "d21" | "d22" | "diagError" | "diagMessage" | "grid" | "hasDiag" | "hasSourceJump" | "head" | "isLocked" | "isOverride" | "isToken" | "label" | "labelClickedDisabled" | "labelTitle" | "lockClickedDisabled" | "lockTitle" | "onLabelClicked" | "onLockClicked" | "onPick00" | "onPick01" | "onPick02" | "onPick10" | "onPick11" | "onPick12" | "onPick20" | "onPick21" | "onPick22" | "onResetClicked" | "onSourceJumpClicked" | "pcStyle" | "pick00Disabled" | "pick01Disabled" | "pick02Disabled" | "pick10Disabled" | "pick11Disabled" | "pick12Disabled" | "pick20Disabled" | "pick21Disabled" | "pick22Disabled" | "resetClickedDisabled" | "resetTestId" | "row" | "rowTestId" | "showLock" | "sourceJumpClickedDisabled" | "sourceTitle" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspAlignMatrixRow = React.forwardRef<HTMLElement, BaseInspAlignMatrixRowProps>(function _InspAlignMatrixRow(props, ref) {
  const _b00Tag = (props.b00?.as ?? "button") as React.ElementType;
  const _b01Tag = (props.b01?.as ?? "button") as React.ElementType;
  const _b02Tag = (props.b02?.as ?? "button") as React.ElementType;
  const _b10Tag = (props.b10?.as ?? "button") as React.ElementType;
  const _b11Tag = (props.b11?.as ?? "button") as React.ElementType;
  const _b12Tag = (props.b12?.as ?? "button") as React.ElementType;
  const _b20Tag = (props.b20?.as ?? "button") as React.ElementType;
  const _b21Tag = (props.b21?.as ?? "button") as React.ElementType;
  const _b22Tag = (props.b22?.as ?? "button") as React.ElementType;
  const _d00Tag = (props.d00?.as ?? "span") as React.ElementType;
  const _d01Tag = (props.d01?.as ?? "span") as React.ElementType;
  const _d02Tag = (props.d02?.as ?? "span") as React.ElementType;
  const _d10Tag = (props.d10?.as ?? "span") as React.ElementType;
  const _d11Tag = (props.d11?.as ?? "span") as React.ElementType;
  const _d12Tag = (props.d12?.as ?? "span") as React.ElementType;
  const _d20Tag = (props.d20?.as ?? "span") as React.ElementType;
  const _d21Tag = (props.d21?.as ?? "span") as React.ElementType;
  const _d22Tag = (props.d22?.as ?? "span") as React.ElementType;
  const _gridTag = (props.grid?.as ?? "div") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_InspAlignMatrixRow_div_81f03ceb_0", props.isOverride ? "v-isOverride" : "", props.isToken ? "v-isToken" : "", props.hasSourceJump ? "v-hasSourceJump" : "", props.canReset ? "v-canReset" : "", props.showLock ? "v-showLock" : "", props.isLocked ? "v-isLocked" : "", props.hasDiag ? "v-hasDiag" : "", props.diagError ? "v-diagError" : "", props.a00 ? "v-a00" : "", props.a10 ? "v-a10" : "", props.a20 ? "v-a20" : "", props.a01 ? "v-a01" : "", props.a11 ? "v-a11" : "", props.a21 ? "v-a21" : "", props.a02 ? "v-a02" : "", props.a12 ? "v-a12" : "", props.a22 ? "v-a22" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "a00", "a01", "a02", "a10", "a11", "a12", "a20", "a21", "a22", "b00", "b01", "b02", "b10", "b11", "b12", "b20", "b21", "b22", "canReset", "children", "className", "d00", "d01", "d02", "d10", "d11", "d12", "d20", "d21", "d22", "diagError", "diagMessage", "grid", "hasDiag", "hasSourceJump", "head", "isLocked", "isOverride", "isToken", "label", "labelClickedDisabled", "labelTitle", "lockClickedDisabled", "lockTitle", "onLabelClicked", "onLockClicked", "onPick00", "onPick01", "onPick02", "onPick10", "onPick11", "onPick12", "onPick20", "onPick21", "onPick22", "onResetClicked", "onSourceJumpClicked", "pcStyle", "pick00Disabled", "pick01Disabled", "pick02Disabled", "pick10Disabled", "pick11Disabled", "pick12Disabled", "pick20Disabled", "pick21Disabled", "pick22Disabled", "resetClickedDisabled", "resetTestId", "row", "rowTestId", "showLock", "sourceJumpClickedDisabled", "sourceTitle", "style"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <InspLabelHeader $$scopeClassName="_pc_inst_c6307a93_0" canReset={props.canReset} diagError={props.diagError} diagMessage={props.diagMessage ?? ""} hasDiag={props.hasDiag} hasSourceJump={props.hasSourceJump} isLocked={props.isLocked} isOverride={props.isOverride} isToken={props.isToken} label={props.label ?? ""} labelTitle={props.labelTitle ?? ""} lockTitle={props.lockTitle ?? ""} resetTestId={props.resetTestId ?? ""} showLock={props.showLock} sourceTitle={props.sourceTitle ?? ""} hasValueText={false} onLabelClicked={(_a0) => { if (!props.labelClickedDisabled) props.onLabelClicked?.(Boolean(_a0)); }} labelClickedDisabled={Boolean(props.labelClickedDisabled)} onSourceJumpClicked={() => { if (!props.sourceJumpClickedDisabled) props.onSourceJumpClicked?.(); }} sourceJumpClickedDisabled={Boolean(props.sourceJumpClickedDisabled)} onResetClicked={() => { if (!props.resetClickedDisabled) props.onResetClicked?.(); }} resetClickedDisabled={Boolean(props.resetClickedDisabled)} onLockClicked={() => { if (!props.lockClickedDisabled) props.onLockClicked?.(); }} lockClickedDisabled={Boolean(props.lockClickedDisabled)} {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className"])} className={props.head?.className} />
        <_gridTag {..._omit(props.grid as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspAlignMatrixRow_div_08190979_0", props.grid?.className].filter(Boolean).join(" ")}>
          {props.grid?.children !== undefined ? props.grid.children : (<>
            <_b00Tag title="start / start" type="button" onClick={() => { if (!props.pick00Disabled) props.onPick00?.(); }} disabled={Boolean(props.pick00Disabled)} {..._omit(props.b00 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspAlignMatrixRow_button_f4d66925_0", props.b00?.className].filter(Boolean).join(" ")}>
              {props.b00?.children !== undefined ? props.b00.children : (<>
                <_d00Tag {..._omit(props.d00 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspAlignMatrixRow_span_fa994d49_0", props.d00?.className].filter(Boolean).join(" ")} />
              </>)}
            </_b00Tag>
            <_b10Tag title="center / start" type="button" onClick={() => { if (!props.pick10Disabled) props.onPick10?.(); }} disabled={Boolean(props.pick10Disabled)} {..._omit(props.b10 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspAlignMatrixRow_button_eed4211c_0", props.b10?.className].filter(Boolean).join(" ")}>
              {props.b10?.children !== undefined ? props.b10.children : (<>
                <_d10Tag {..._omit(props.d10 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspAlignMatrixRow_span_d262949b_0", props.d10?.className].filter(Boolean).join(" ")} />
              </>)}
            </_b10Tag>
            <_b20Tag title="end / start" type="button" onClick={() => { if (!props.pick20Disabled) props.onPick20?.(); }} disabled={Boolean(props.pick20Disabled)} {..._omit(props.b20 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspAlignMatrixRow_button_00daf937_0", props.b20?.className].filter(Boolean).join(" ")}>
              {props.b20?.children !== undefined ? props.b20.children : (<>
                <_d20Tag {..._omit(props.d20 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspAlignMatrixRow_span_0cc7c033_0", props.d20?.className].filter(Boolean).join(" ")} />
              </>)}
            </_b20Tag>
            <_b01Tag title="start / center" type="button" onClick={() => { if (!props.pick01Disabled) props.onPick01?.(); }} disabled={Boolean(props.pick01Disabled)} {..._omit(props.b01 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspAlignMatrixRow_button_f3d66792_0", props.b01?.className].filter(Boolean).join(" ")}>
              {props.b01?.children !== undefined ? props.b01.children : (<>
                <_d01Tag {..._omit(props.d01 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspAlignMatrixRow_span_ebca0ccb_0", props.d01?.className].filter(Boolean).join(" ")} />
              </>)}
            </_b01Tag>
            <_b11Tag title="center / center" type="button" onClick={() => { if (!props.pick11Disabled) props.onPick11?.(); }} disabled={Boolean(props.pick11Disabled)} {..._omit(props.b11 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspAlignMatrixRow_button_efd422af_0", props.b11?.className].filter(Boolean).join(" ")}>
              {props.b11?.children !== undefined ? props.b11.children : (<>
                <_d11Tag {..._omit(props.d11 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspAlignMatrixRow_span_033c05b3_0", props.d11?.className].filter(Boolean).join(" ")} />
              </>)}
            </_b11Tag>
            <_b21Tag title="end / center" type="button" onClick={() => { if (!props.pick21Disabled) props.onPick21?.(); }} disabled={Boolean(props.pick21Disabled)} {..._omit(props.b21 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspAlignMatrixRow_button_ffdaf7a4_0", props.b21?.className].filter(Boolean).join(" ")}>
              {props.b21?.children !== undefined ? props.b21.children : (<>
                <_d21Tag {..._omit(props.d21 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspAlignMatrixRow_span_d893e7a5_0", props.d21?.className].filter(Boolean).join(" ")} />
              </>)}
            </_b21Tag>
            <_b02Tag title="start / end" type="button" onClick={() => { if (!props.pick02Disabled) props.onPick02?.(); }} disabled={Boolean(props.pick02Disabled)} {..._omit(props.b02 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspAlignMatrixRow_button_f2d665ff_0", props.b02?.className].filter(Boolean).join(" ")}>
              {props.b02?.children !== undefined ? props.b02.children : (<>
                <_d02Tag {..._omit(props.d02 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspAlignMatrixRow_span_9020b4e0_0", props.d02?.className].filter(Boolean).join(" ")} />
              </>)}
            </_b02Tag>
            <_b12Tag title="center / end" type="button" onClick={() => { if (!props.pick12Disabled) props.onPick12?.(); }} disabled={Boolean(props.pick12Disabled)} {..._omit(props.b12 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspAlignMatrixRow_button_f0d42442_0", props.b12?.className].filter(Boolean).join(" ")}>
              {props.b12?.children !== undefined ? props.b12.children : (<>
                <_d12Tag {..._omit(props.d12 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspAlignMatrixRow_span_7c23a6a0_0", props.d12?.className].filter(Boolean).join(" ")} />
              </>)}
            </_b12Tag>
            <_b22Tag title="end / end" type="button" onClick={() => { if (!props.pick22Disabled) props.onPick22?.(); }} disabled={Boolean(props.pick22Disabled)} {..._omit(props.b22 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspAlignMatrixRow_button_02dafc5d_0", props.b22?.className].filter(Boolean).join(" ")}>
              {props.b22?.children !== undefined ? props.b22.children : (<>
                <_d22Tag {..._omit(props.d22 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_InspAlignMatrixRow_span_17106672_0", props.d22?.className].filter(Boolean).join(" ")} />
              </>)}
            </_b22Tag>
          </>)}
        </_gridTag>
      </>)}
    </_rowTag>
  );
});

export type InspAlignMatrixRowProps = BaseInspAlignMatrixRowProps;
export const InspAlignMatrixRow = React.memo(_InspAlignMatrixRow);

export type BaseInspActionRowProps = {
  rowTestId?: string;
  actionTestId?: string;
  label?: string;
  disabledFlag?: boolean;
  isAccent?: boolean;
  isActive?: boolean;
  isBusy?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  btn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actionTestId" | "btn" | "children" | "className" | "clickedDisabled" | "disabledFlag" | "isAccent" | "isActive" | "isBusy" | "label" | "onClicked" | "pcStyle" | "row" | "rowTestId" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspActionRow = React.forwardRef<HTMLElement, BaseInspActionRowProps>(function _InspActionRow(props, ref) {
  const _btnTag = (props.btn?.as ?? "button") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_InspActionRow_div_0da60565_0", props.isAccent ? "v-isAccent" : "", props.isActive ? "v-isActive" : "", props.isBusy ? "v-isBusy" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actionTestId", "btn", "children", "className", "clickedDisabled", "disabledFlag", "isAccent", "isActive", "isBusy", "label", "onClicked", "pcStyle", "row", "rowTestId", "style"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <_btnTag data-testid={props.actionTestId ?? ""} disabled={Boolean(props.disabledFlag ?? false) || Boolean(props.clickedDisabled)} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} {..._omit(props.btn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspActionRow_button_b5996ad5_0", props.btn?.className].filter(Boolean).join(" ")}>
          {props.btn?.children !== undefined ? props.btn.children : (<>
            {props.label ?? ""}
          </>)}
        </_btnTag>
      </>)}
    </_rowTag>
  );
});

export type InspActionRowProps = BaseInspActionRowProps;
export const InspActionRow = React.memo(_InspActionRow);

export type BaseInspectorEngineViewProps = {
  tokenListId?: string;
  isEmpty?: boolean;
  rowsSlot?: React.ReactNode;
  tokenOptsSlot?: React.ReactNode;
  empHint?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  empIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  empTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  emptyState?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tokList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "empHint" | "empIcon" | "empTitle" | "emptyState" | "isEmpty" | "pcStyle" | "root" | "rowsSlot" | "style" | "tokList" | "tokenListId" | "tokenOptsSlot"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspectorEngineView = React.forwardRef<HTMLElement, BaseInspectorEngineViewProps>(function _InspectorEngineView(props, ref) {
  const _empHintTag = (props.empHint?.as ?? "span") as React.ElementType;
  const _empIconTag = (props.empIcon?.as ?? "span") as React.ElementType;
  const _empTitleTag = (props.empTitle?.as ?? "span") as React.ElementType;
  const _emptyStateTag = (props.emptyState?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _tokListTag = (props.tokList?.as ?? "datalist") as React.ElementType;
  const rootClasses = ["_pc_InspectorEngineView_div_e06cd6f3_0", props.isEmpty ? "v-isEmpty" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "empHint", "empIcon", "empTitle", "emptyState", "isEmpty", "pcStyle", "root", "rowsSlot", "style", "tokList", "tokenListId", "tokenOptsSlot"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_tokListTag id={props.tokenListId ?? ""} {..._omit(props.tokList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspectorEngineView_datalist_c69ad1ad_0", props.tokList?.className].filter(Boolean).join(" ")}>
          {props.tokList?.children !== undefined ? props.tokList.children : (<>
            {props.tokenOptsSlot}
          </>)}
        </_tokListTag>
        <_emptyStateTag data-testid="design-inspector-empty" {..._omit(props.emptyState as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspectorEngineView_div_08c07b62_0", props.emptyState?.className].filter(Boolean).join(" ")}>
          {props.emptyState?.children !== undefined ? props.emptyState.children : (<>
            <_empIconTag {..._omit(props.empIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspectorEngineView_span_bc0d7094_0", props.empIcon?.className].filter(Boolean).join(" ")}>
              {props.empIcon?.children !== undefined ? props.empIcon.children : (<>
                <icons.IconSliders $$scopeClassName="_pc_inst_b7275644_0" size="md" />
              </>)}
            </_empIconTag>
            <_empTitleTag {..._omit(props.empTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspectorEngineView_span_bca054d5_0", props.empTitle?.className].filter(Boolean).join(" ")}>
              {props.empTitle?.children !== undefined ? props.empTitle.children : (<>
                No selection
              </>)}
            </_empTitleTag>
            <_empHintTag {..._omit(props.empHint as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspectorEngineView_span_bd5f586c_0", props.empHint?.className].filter(Boolean).join(" ")}>
              {props.empHint?.children !== undefined ? props.empHint.children : (<>
                Select a layer to inspect its properties.
              </>)}
            </_empHintTag>
          </>)}
        </_emptyStateTag>
        {props.rowsSlot}
      </>)}
    </_rootTag>
  );
});

export type InspectorEngineViewProps = BaseInspectorEngineViewProps;
export const InspectorEngineView = React.memo(_InspectorEngineView);

