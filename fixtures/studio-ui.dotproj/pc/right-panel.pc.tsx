import React from "react";
import "./tokens.pc.css";
import "./right-panel.pc.css";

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

export type BasePanelTabsHeadProps = {
  actions?: React.ReactNode;
  tabs?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "children" | "className" | "pcStyle" | "root" | "style" | "tabs"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PanelTabsHead = React.forwardRef<HTMLElement, BasePanelTabsHeadProps>(function _PanelTabsHead(props, ref) {
  const _rootTag = (props.root?.as ?? "header") as React.ElementType;
  const rootClasses = ["_pc_PanelTabsHead_header_a4dd1305_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "children", "className", "pcStyle", "root", "style", "tabs"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <div className="_pc_PanelTabsHead_div_37944f2b_0">
          {props.tabs}
        </div>
        <div className="_pc_PanelTabsHead_div_af6ae206_0">
          {props.actions}
        </div>
      </>)}
    </_rootTag>
  );
});

export type PanelTabsHeadProps = BasePanelTabsHeadProps;
export const PanelTabsHead = React.memo(_PanelTabsHead);

export type BasePanelUnderlineTabProps = {
  active?: boolean;
  hovered?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "hovered" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PanelUnderlineTab = React.forwardRef<HTMLButtonElement, BasePanelUnderlineTabProps>(function _PanelUnderlineTab(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_PanelUnderlineTab_button_ddfb7e21_0", props.active ? "v-active" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "hovered", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type PanelUnderlineTabProps = BasePanelUnderlineTabProps;
export const PanelUnderlineTab = React.memo(_PanelUnderlineTab);

export type BaseScopeSubheadProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ScopeSubhead = React.forwardRef<HTMLElement, BaseScopeSubheadProps>(function _ScopeSubhead(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_ScopeSubhead_div_98c365dd_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type ScopeSubheadProps = BaseScopeSubheadProps;
export const ScopeSubhead = React.memo(_ScopeSubhead);

export type BaseSegmentedPillGroupProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SegmentedPillGroup = React.forwardRef<HTMLElement, BaseSegmentedPillGroupProps>(function _SegmentedPillGroup(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_SegmentedPillGroup_div_cea903df_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type SegmentedPillGroupProps = BaseSegmentedPillGroupProps;
export const SegmentedPillGroup = React.memo(_SegmentedPillGroup);

export type BaseSegmentedPillBtnProps = {
  active?: boolean;
  hovered?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "hovered" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SegmentedPillBtn = React.forwardRef<HTMLButtonElement, BaseSegmentedPillBtnProps>(function _SegmentedPillBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_SegmentedPillBtn_button_b41e118d_0", props.active ? "v-active" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "hovered", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type SegmentedPillBtnProps = BaseSegmentedPillBtnProps;
export const SegmentedPillBtn = React.memo(_SegmentedPillBtn);

export type BaseDeclProvenancePillProps = {
  origin?: "local" | "inherited" | "overridden" | "token";
  hovered?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "hovered" | "origin" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DeclProvenancePill = React.forwardRef<HTMLButtonElement, BaseDeclProvenancePillProps>(function _DeclProvenancePill(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_DeclProvenancePill_button_a0756552_0", `v-${props.origin ?? "local"}`, props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "hovered", "origin", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type DeclProvenancePillProps = BaseDeclProvenancePillProps;
export const DeclProvenancePill = React.memo(_DeclProvenancePill);

export type BaseDeclOriginCardProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DeclOriginCard = React.forwardRef<HTMLElement, BaseDeclOriginCardProps>(function _DeclOriginCard(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DeclOriginCard_div_f77ae351_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type DeclOriginCardProps = BaseDeclOriginCardProps;
export const DeclOriginCard = React.memo(_DeclOriginCard);

export type BaseUsedByRowProps = {
  hovered?: boolean;
  left?: React.ReactNode;
  right?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "hovered" | "left" | "pcStyle" | "right" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _UsedByRow = React.forwardRef<HTMLButtonElement, BaseUsedByRowProps>(function _UsedByRow(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_UsedByRow_button_931b5722_0", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "hovered", "left", "pcStyle", "right", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <span className="_pc_UsedByRow_span_fab2171e_0">
          {props.left}
        </span>
        <span className="_pc_UsedByRow_span_eff70973_0">
          {props.right}
        </span>
      </>)}
    </_rootTag>
  );
});

export type UsedByRowProps = BaseUsedByRowProps;
export const UsedByRow = React.memo(_UsedByRow);

export type BaseInspectorNoticeCardProps = {
  tone?: "neutral" | "slot" | "warning" | "error";
  action?: React.ReactNode;
  badge?: React.ReactNode;
  body?: React.ReactNode;
  title?: React.ReactNode;
  header?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "action" | "badge" | "body" | "children" | "className" | "header" | "pcStyle" | "root" | "style" | "title" | "tone"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspectorNoticeCard = React.forwardRef<HTMLElement, BaseInspectorNoticeCardProps>(function _InspectorNoticeCard(props, ref) {
  const _headerTag = (props.header?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_InspectorNoticeCard_div_f17d6ab2_0", `v-${props.tone ?? "neutral"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "action", "badge", "body", "children", "className", "header", "pcStyle", "root", "style", "title", "tone"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headerTag {..._omit(props.header as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_InspectorNoticeCard_div_4be0a052_0", props.header?.className].filter(Boolean).join(" ")}>
          {props.header?.children !== undefined ? props.header.children : (<>
            <span className="_pc_InspectorNoticeCard_span_f86d0c6f_0">
              {props.title}
            </span>
            {props.badge}
          </>)}
        </_headerTag>
        <div className="_pc_InspectorNoticeCard_div_ca70e10b_0">
          {props.body}
        </div>
        {props.action}
      </>)}
    </_rootTag>
  );
});

export type InspectorNoticeCardProps = BaseInspectorNoticeCardProps;
export const InspectorNoticeCard = React.memo(_InspectorNoticeCard);

export type BaseInspectorNoticeActionBtnProps = {
  primary?: boolean;
  hovered?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "hovered" | "pcStyle" | "primary" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _InspectorNoticeActionBtn = React.forwardRef<HTMLButtonElement, BaseInspectorNoticeActionBtnProps>(function _InspectorNoticeActionBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_InspectorNoticeActionBtn_button_93dbd249_0", props.primary ? "v-primary" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "hovered", "pcStyle", "primary", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type InspectorNoticeActionBtnProps = BaseInspectorNoticeActionBtnProps;
export const InspectorNoticeActionBtn = React.memo(_InspectorNoticeActionBtn);

export type BasePseudoStateHeaderProps = {
  count?: React.ReactNode;
  selector?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "count" | "pcStyle" | "root" | "selector" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PseudoStateHeader = React.forwardRef<HTMLElement, BasePseudoStateHeaderProps>(function _PseudoStateHeader(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_PseudoStateHeader_div_2faeab73_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "count", "pcStyle", "root", "selector", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <span className="_pc_PseudoStateHeader_span_c233d8c8_0">
          {props.selector}
        </span>
        {props.count}
      </>)}
    </_rootTag>
  );
});

export type PseudoStateHeaderProps = BasePseudoStateHeaderProps;
export const PseudoStateHeader = React.memo(_PseudoStateHeader);

export type BaseVariantBarSectionProps = {
  dropdown?: React.ReactNode;
  extra?: React.ReactNode;
  label?: React.ReactNode;
  trailing?: React.ReactNode;
  dropdownWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "dropdown" | "dropdownWrap" | "extra" | "label" | "pcStyle" | "root" | "row" | "style" | "trailing"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _VariantBarSection = React.forwardRef<HTMLElement, BaseVariantBarSectionProps>(function _VariantBarSection(props, ref) {
  const _dropdownWrapTag = (props.dropdownWrap?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "section") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_VariantBarSection_section_54f8cc18_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "dropdown", "dropdownWrap", "extra", "label", "pcStyle", "root", "row", "style", "trailing"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_rowTag {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_VariantBarSection_div_e0bf5a72_0", props.row?.className].filter(Boolean).join(" ")}>
          {props.row?.children !== undefined ? props.row.children : (<>
            <span className="_pc_VariantBarSection_span_0f444feb_0">
              {props.label}
            </span>
            <_dropdownWrapTag {..._omit(props.dropdownWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_VariantBarSection_div_8cb99e43_0", props.dropdownWrap?.className].filter(Boolean).join(" ")}>
              {props.dropdownWrap?.children !== undefined ? props.dropdownWrap.children : (<>
                {props.dropdown}
              </>)}
            </_dropdownWrapTag>
            {props.trailing}
          </>)}
        </_rowTag>
        {props.extra}
      </>)}
    </_rootTag>
  );
});

export type VariantBarSectionProps = BaseVariantBarSectionProps;
export const VariantBarSection = React.memo(_VariantBarSection);

export type BaseVariantBarTriggerProps = {
  active?: boolean;
  open?: boolean;
  hovered?: boolean;
  chevron?: React.ReactNode;
  dot?: React.ReactNode;
  label?: React.ReactNode;
  labelText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "chevron" | "children" | "className" | "dot" | "hovered" | "label" | "labelText" | "left" | "open" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _VariantBarTrigger = React.forwardRef<HTMLButtonElement, BaseVariantBarTriggerProps>(function _VariantBarTrigger(props, ref) {
  const _labelTextTag = (props.labelText?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_VariantBarTrigger_button_67eaf738_0", props.active ? "v-active" : "", props.open ? "v-open" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "chevron", "children", "className", "dot", "hovered", "label", "labelText", "left", "open", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_VariantBarTrigger_span_7d065a3e_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            {props.dot}
            <_labelTextTag {..._omit(props.labelText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_VariantBarTrigger_span_c8e3d0ed_0", props.labelText?.className].filter(Boolean).join(" ")}>
              {props.labelText?.children !== undefined ? props.labelText.children : (<>
                {props.label}
              </>)}
            </_labelTextTag>
          </>)}
        </_leftTag>
        {props.chevron}
      </>)}
    </_rootTag>
  );
});

export type VariantBarTriggerProps = BaseVariantBarTriggerProps;
export const VariantBarTrigger = React.memo(_VariantBarTrigger);

export type BaseVariantBarDotProps = {
  active?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _VariantBarDot = React.forwardRef<HTMLElement, BaseVariantBarDotProps>(function _VariantBarDot(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_VariantBarDot_span_f01e20cd_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }} />
  );
});

export type VariantBarDotProps = BaseVariantBarDotProps;
export const VariantBarDot = React.memo(_VariantBarDot);

export type BaseVariantExploreBtnProps = {
  active?: boolean;
  hovered?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "hovered" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _VariantExploreBtn = React.forwardRef<HTMLButtonElement, BaseVariantExploreBtnProps>(function _VariantExploreBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_VariantExploreBtn_button_94f5ad5a_0", props.active ? "v-active" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "hovered", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type VariantExploreBtnProps = BaseVariantExploreBtnProps;
export const VariantExploreBtn = React.memo(_VariantExploreBtn);

export type BaseVariantPopoverCardProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _VariantPopoverCard = React.forwardRef<HTMLElement, BaseVariantPopoverCardProps>(function _VariantPopoverCard(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_VariantPopoverCard_div_9e28cf69_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type VariantPopoverCardProps = BaseVariantPopoverCardProps;
export const VariantPopoverCard = React.memo(_VariantPopoverCard);

export type BaseVariantPopoverHeadProps = {
  action?: React.ReactNode;
  title?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "action" | "children" | "className" | "pcStyle" | "root" | "style" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _VariantPopoverHead = React.forwardRef<HTMLElement, BaseVariantPopoverHeadProps>(function _VariantPopoverHead(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_VariantPopoverHead_div_719b90d5_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "action", "children", "className", "pcStyle", "root", "style", "title"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <span className="_pc_VariantPopoverHead_span_3c7302a1_0">
          {props.title}
        </span>
        {props.action}
      </>)}
    </_rootTag>
  );
});

export type VariantPopoverHeadProps = BaseVariantPopoverHeadProps;
export const VariantPopoverHead = React.memo(_VariantPopoverHead);

export type BaseVariantPopoverResetBtnProps = {
  hovered?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "hovered" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _VariantPopoverResetBtn = React.forwardRef<HTMLButtonElement, BaseVariantPopoverResetBtnProps>(function _VariantPopoverResetBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_VariantPopoverResetBtn_button_6020b15f_0", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "hovered", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type VariantPopoverResetBtnProps = BaseVariantPopoverResetBtnProps;
export const VariantPopoverResetBtn = React.memo(_VariantPopoverResetBtn);

export type BaseVariantPopoverRowProps = {
  active?: boolean;
  subtle?: boolean;
  hovered?: boolean;
  actions?: React.ReactNode;
  main?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "active" | "children" | "className" | "hovered" | "main" | "pcStyle" | "root" | "style" | "subtle"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _VariantPopoverRow = React.forwardRef<HTMLElement, BaseVariantPopoverRowProps>(function _VariantPopoverRow(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_VariantPopoverRow_div_fac6ef43_0", props.active ? "v-active" : "", props.subtle ? "v-subtle" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "active", "children", "className", "hovered", "main", "pcStyle", "root", "style", "subtle"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.main}
        {props.actions}
      </>)}
    </_rootTag>
  );
});

export type VariantPopoverRowProps = BaseVariantPopoverRowProps;
export const VariantPopoverRow = React.memo(_VariantPopoverRow);

export type BaseVariantPopoverRowBtnProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _VariantPopoverRowBtn = React.forwardRef<HTMLButtonElement, BaseVariantPopoverRowBtnProps>(function _VariantPopoverRowBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_VariantPopoverRowBtn_button_d4abd870_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type VariantPopoverRowBtnProps = BaseVariantPopoverRowBtnProps;
export const VariantPopoverRowBtn = React.memo(_VariantPopoverRowBtn);

export type BaseVariantPopoverMiniBtnProps = {
  active?: boolean;
  danger?: boolean;
  hovered?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "danger" | "hovered" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _VariantPopoverMiniBtn = React.forwardRef<HTMLButtonElement, BaseVariantPopoverMiniBtnProps>(function _VariantPopoverMiniBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_VariantPopoverMiniBtn_button_37a905df_0", props.active ? "v-active" : "", props.danger ? "v-danger" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "danger", "hovered", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type VariantPopoverMiniBtnProps = BaseVariantPopoverMiniBtnProps;
export const VariantPopoverMiniBtn = React.memo(_VariantPopoverMiniBtn);

export type BaseVariantPopoverCheckProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _VariantPopoverCheck = React.forwardRef<HTMLElement, BaseVariantPopoverCheckProps>(function _VariantPopoverCheck(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_VariantPopoverCheck_span_0eb6b198_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type VariantPopoverCheckProps = BaseVariantPopoverCheckProps;
export const VariantPopoverCheck = React.memo(_VariantPopoverCheck);

export type BaseVariantPopoverDividerProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _VariantPopoverDivider = React.forwardRef<HTMLElement, BaseVariantPopoverDividerProps>(function _VariantPopoverDivider(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_VariantPopoverDivider_div_8b31ff72_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }} />
  );
});

export type VariantPopoverDividerProps = BaseVariantPopoverDividerProps;
export const VariantPopoverDivider = React.memo(_VariantPopoverDivider);

export type BaseVariantPopoverAddBtnProps = {
  hovered?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "hovered" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _VariantPopoverAddBtn = React.forwardRef<HTMLButtonElement, BaseVariantPopoverAddBtnProps>(function _VariantPopoverAddBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_VariantPopoverAddBtn_button_cad91473_0", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "hovered", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type VariantPopoverAddBtnProps = BaseVariantPopoverAddBtnProps;
export const VariantPopoverAddBtn = React.memo(_VariantPopoverAddBtn);

