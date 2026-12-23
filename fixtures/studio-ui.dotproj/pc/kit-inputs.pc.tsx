import React from "react";
import "./tokens.pc.css";
import "./kit-inputs.pc.css";
import * as a from "./kit-atoms.pc.tsx";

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

export type BaseKitSectionProps = {
  actions?: React.ReactNode;
  title?: React.ReactNode;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  right?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "body" | "children" | "className" | "head" | "left" | "pcStyle" | "right" | "root" | "style" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitSection = React.forwardRef<HTMLElement, BaseKitSectionProps>(function _KitSection(props, ref) {
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _rightTag = (props.right?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "section") as React.ElementType;
  const rootClasses = ["_pc_KitSection_section_4fe2b5fb_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "body", "children", "className", "head", "left", "pcStyle", "right", "root", "style", "title"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitSection_div_8bfb1831_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitSection_div_08c91761_0", props.left?.className].filter(Boolean).join(" ")}>
              {props.left?.children !== undefined ? props.left.children : (<>
                {props.title}
              </>)}
            </_leftTag>
            <_rightTag {..._omit(props.right as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitSection_div_873c6282_0", props.right?.className].filter(Boolean).join(" ")}>
              {props.right?.children !== undefined ? props.right.children : (<>
                {props.actions}
              </>)}
            </_rightTag>
          </>)}
        </_headTag>
        <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitSection_div_a5b8a4b3_0", props.body?.className].filter(Boolean).join(" ")}>
          {props.body?.children !== undefined ? props.body.children : (<>
            {props.children}
          </>)}
        </_bodyTag>
      </>)}
    </_rootTag>
  );
});

export type KitSectionProps = BaseKitSectionProps;
export const KitSection = React.memo(_KitSection);

export type BaseKitCollapsedSectionProps = {
  action?: React.ReactNode;
  summary?: React.ReactNode;
  title?: React.ReactNode;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  right?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "action" | "children" | "className" | "left" | "pcStyle" | "right" | "root" | "style" | "summary" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitCollapsedSection = React.forwardRef<HTMLElement, BaseKitCollapsedSectionProps>(function _KitCollapsedSection(props, ref) {
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _rightTag = (props.right?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitCollapsedSection_div_0aad19d2_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "action", "children", "className", "left", "pcStyle", "right", "root", "style", "summary", "title"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitCollapsedSection_div_9623cd93_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            {props.title}
            {props.summary}
          </>)}
        </_leftTag>
        <_rightTag {..._omit(props.right as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitCollapsedSection_div_696f671c_0", props.right?.className].filter(Boolean).join(" ")}>
          {props.right?.children !== undefined ? props.right.children : (<>
            {props.action}
          </>)}
        </_rightTag>
      </>)}
    </_rootTag>
  );
});

export type KitCollapsedSectionProps = BaseKitCollapsedSectionProps;
export const KitCollapsedSection = React.memo(_KitCollapsedSection);

export type BaseKitFieldRowProps = {
  provenance?: "default" | "variable" | "local" | "inherited" | "overridden";
  label?: React.ReactNode;
  control?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "control" | "label" | "pcStyle" | "provenance" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitFieldRow = React.forwardRef<HTMLElement, BaseKitFieldRowProps>(function _KitFieldRow(props, ref) {
  const _controlTag = (props.control?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitFieldRow_div_7d9b970e_0", `v-${props.provenance ?? "default"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "control", "label", "pcStyle", "provenance", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <span className="_pc_KitFieldRow_span_e1e12fa2_0">
          {props.label}
        </span>
        <_controlTag {..._omit(props.control as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitFieldRow_div_2a5edcd8_0", props.control?.className].filter(Boolean).join(" ")}>
          {props.control?.children !== undefined ? props.control.children : (<>
            {props.children}
          </>)}
        </_controlTag>
      </>)}
    </_rootTag>
  );
});

export type KitFieldRowProps = BaseKitFieldRowProps;
export const KitFieldRow = React.memo(_KitFieldRow);

export type BaseKitInputProps = {
  state?: "idle" | "focused" | "peeking" | "mixed";
  pill?: boolean;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  main?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "leading" | "main" | "pcStyle" | "pill" | "root" | "state" | "style" | "trailing"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitInput = React.forwardRef<HTMLElement, BaseKitInputProps>(function _KitInput(props, ref) {
  const _mainTag = (props.main?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitInput_div_2415d098_0", `v-${props.state ?? "idle"}`, props.pill ? "v-pill" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "leading", "main", "pcStyle", "pill", "root", "state", "style", "trailing"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_mainTag {..._omit(props.main as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitInput_div_cda66596_0", props.main?.className].filter(Boolean).join(" ")}>
          {props.main?.children !== undefined ? props.main.children : (<>
            {props.leading}
            {props.children}
          </>)}
        </_mainTag>
        {props.trailing}
      </>)}
    </_rootTag>
  );
});

export type KitInputProps = BaseKitInputProps;
export const KitInput = React.memo(_KitInput);

export type BaseKitAlignGridProps = {
  active?: "center" | "topLeft" | "start";
  c1?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c2?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c3?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c4?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c5?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c6?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c7?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c8?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c9?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  d1?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  d2?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  d3?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  d4?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  d5?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  d6?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  d7?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  d8?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  d9?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "c1" | "c2" | "c3" | "c4" | "c5" | "c6" | "c7" | "c8" | "c9" | "children" | "className" | "d1" | "d2" | "d3" | "d4" | "d5" | "d6" | "d7" | "d8" | "d9" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitAlignGrid = React.forwardRef<HTMLElement, BaseKitAlignGridProps>(function _KitAlignGrid(props, ref) {
  const _c1Tag = (props.c1?.as ?? "div") as React.ElementType;
  const _c2Tag = (props.c2?.as ?? "div") as React.ElementType;
  const _c3Tag = (props.c3?.as ?? "div") as React.ElementType;
  const _c4Tag = (props.c4?.as ?? "div") as React.ElementType;
  const _c5Tag = (props.c5?.as ?? "div") as React.ElementType;
  const _c6Tag = (props.c6?.as ?? "div") as React.ElementType;
  const _c7Tag = (props.c7?.as ?? "div") as React.ElementType;
  const _c8Tag = (props.c8?.as ?? "div") as React.ElementType;
  const _c9Tag = (props.c9?.as ?? "div") as React.ElementType;
  const _d1Tag = (props.d1?.as ?? "span") as React.ElementType;
  const _d2Tag = (props.d2?.as ?? "span") as React.ElementType;
  const _d3Tag = (props.d3?.as ?? "span") as React.ElementType;
  const _d4Tag = (props.d4?.as ?? "span") as React.ElementType;
  const _d5Tag = (props.d5?.as ?? "span") as React.ElementType;
  const _d6Tag = (props.d6?.as ?? "span") as React.ElementType;
  const _d7Tag = (props.d7?.as ?? "span") as React.ElementType;
  const _d8Tag = (props.d8?.as ?? "span") as React.ElementType;
  const _d9Tag = (props.d9?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitAlignGrid_div_16d8fcf1_0", `v-${props.active ?? "center"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "children", "className", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_c1Tag {..._omit(props.c1 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitAlignGrid_div_162f9708_0", props.c1?.className].filter(Boolean).join(" ")}>
          {props.c1?.children !== undefined ? props.c1.children : (<>
            <_d1Tag {..._omit(props.d1 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitAlignGrid_span_98ce3411_0", props.d1?.className].filter(Boolean).join(" ")} />
          </>)}
        </_c1Tag>
        <_c2Tag {..._omit(props.c2 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitAlignGrid_div_192f9bc1_0", props.c2?.className].filter(Boolean).join(" ")}>
          {props.c2?.children !== undefined ? props.c2.children : (<>
            <_d2Tag {..._omit(props.d2 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitAlignGrid_span_55fad28a_0", props.d2?.className].filter(Boolean).join(" ")} />
          </>)}
        </_c2Tag>
        <_c3Tag {..._omit(props.c3 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitAlignGrid_div_182f9a2e_0", props.c3?.className].filter(Boolean).join(" ")}>
          {props.c3?.children !== undefined ? props.c3.children : (<>
            <_d3Tag {..._omit(props.d3 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitAlignGrid_span_c9e25120_0", props.d3?.className].filter(Boolean).join(" ")} />
          </>)}
        </_c3Tag>
        <_c4Tag {..._omit(props.c4 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitAlignGrid_div_1b2f9ee7_0", props.c4?.className].filter(Boolean).join(" ")}>
          {props.c4?.children !== undefined ? props.c4.children : (<>
            <_d4Tag {..._omit(props.d4 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitAlignGrid_span_9cb785ac_0", props.d4?.className].filter(Boolean).join(" ")} />
          </>)}
        </_c4Tag>
        <_c5Tag {..._omit(props.c5 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitAlignGrid_div_1a2f9d54_0", props.c5?.className].filter(Boolean).join(" ")}>
          {props.c5?.children !== undefined ? props.c5.children : (<>
            <_d5Tag {..._omit(props.d5 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitAlignGrid_span_c45d485e_0", props.d5?.className].filter(Boolean).join(" ")} />
          </>)}
        </_c5Tag>
        <_c6Tag {..._omit(props.c6 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitAlignGrid_div_1d2fa20d_0", props.c6?.className].filter(Boolean).join(" ")}>
          {props.c6?.children !== undefined ? props.c6.children : (<>
            <_d6Tag {..._omit(props.d6 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitAlignGrid_span_bd0ddf4b_0", props.d6?.className].filter(Boolean).join(" ")} />
          </>)}
        </_c6Tag>
        <_c7Tag {..._omit(props.c7 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitAlignGrid_div_1c2fa07a_0", props.c7?.className].filter(Boolean).join(" ")}>
          {props.c7?.children !== undefined ? props.c7.children : (<>
            <_d7Tag {..._omit(props.d7 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitAlignGrid_span_58cb5d39_0", props.d7?.className].filter(Boolean).join(" ")} />
          </>)}
        </_c7Tag>
        <_c8Tag {..._omit(props.c8 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitAlignGrid_div_0f2f8c03_0", props.c8?.className].filter(Boolean).join(" ")}>
          {props.c8?.children !== undefined ? props.c8.children : (<>
            <_d8Tag {..._omit(props.d8 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitAlignGrid_span_cb290425_0", props.d8?.className].filter(Boolean).join(" ")} />
          </>)}
        </_c8Tag>
        <_c9Tag {..._omit(props.c9 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitAlignGrid_div_0e2f8a70_0", props.c9?.className].filter(Boolean).join(" ")}>
          {props.c9?.children !== undefined ? props.c9.children : (<>
            <_d9Tag {..._omit(props.d9 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitAlignGrid_span_0b2b8b4d_0", props.d9?.className].filter(Boolean).join(" ")} />
          </>)}
        </_c9Tag>
      </>)}
    </_rootTag>
  );
});

export type KitAlignGridProps = BaseKitAlignGridProps;
export const KitAlignGrid = React.memo(_KitAlignGrid);

export type BaseKitColorFieldProps = {
  alphaKnob?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  alphaRail?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  handle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  hueKnob?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  hueRail?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  spectrum?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "alphaKnob" | "alphaRail" | "children" | "className" | "handle" | "hueKnob" | "hueRail" | "pcStyle" | "root" | "spectrum" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitColorField = React.forwardRef<HTMLElement, BaseKitColorFieldProps>(function _KitColorField(props, ref) {
  const _alphaKnobTag = (props.alphaKnob?.as ?? "span") as React.ElementType;
  const _alphaRailTag = (props.alphaRail?.as ?? "div") as React.ElementType;
  const _handleTag = (props.handle?.as ?? "span") as React.ElementType;
  const _hueKnobTag = (props.hueKnob?.as ?? "span") as React.ElementType;
  const _hueRailTag = (props.hueRail?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _spectrumTag = (props.spectrum?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitColorField_div_0d9117f3_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "alphaKnob", "alphaRail", "children", "className", "handle", "hueKnob", "hueRail", "pcStyle", "root", "spectrum", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_spectrumTag {..._omit(props.spectrum as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitColorField_div_4369c695_0", props.spectrum?.className].filter(Boolean).join(" ")}>
          {props.spectrum?.children !== undefined ? props.spectrum.children : (<>
            <_handleTag {..._omit(props.handle as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitColorField_span_edbb987a_0", props.handle?.className].filter(Boolean).join(" ")} />
          </>)}
        </_spectrumTag>
        <_hueRailTag {..._omit(props.hueRail as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitColorField_div_c6005594_0", props.hueRail?.className].filter(Boolean).join(" ")}>
          {props.hueRail?.children !== undefined ? props.hueRail.children : (<>
            <_hueKnobTag {..._omit(props.hueKnob as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitColorField_span_e1741a87_0", props.hueKnob?.className].filter(Boolean).join(" ")} />
          </>)}
        </_hueRailTag>
        <_alphaRailTag {..._omit(props.alphaRail as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitColorField_div_f5c03346_0", props.alphaRail?.className].filter(Boolean).join(" ")}>
          {props.alphaRail?.children !== undefined ? props.alphaRail.children : (<>
            <_alphaKnobTag {..._omit(props.alphaKnob as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitColorField_span_b666201d_0", props.alphaKnob?.className].filter(Boolean).join(" ")} />
          </>)}
        </_alphaRailTag>
      </>)}
    </_rootTag>
  );
});

export type KitColorFieldProps = BaseKitColorFieldProps;
export const KitColorField = React.memo(_KitColorField);

export type BaseKitCurvePadProps = {
  label?: React.ReactNode;
  curve?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gridH?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gridV?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  h1?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  h2?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pEnd?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pStart?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  plot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tag?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tangent1?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tangent2?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "curve" | "gridH" | "gridV" | "h1" | "h2" | "label" | "pEnd" | "pStart" | "pcStyle" | "plot" | "root" | "style" | "tag" | "tangent1" | "tangent2"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitCurvePad = React.forwardRef<HTMLElement, BaseKitCurvePadProps>(function _KitCurvePad(props, ref) {
  const _curveTag = (props.curve?.as ?? "path") as React.ElementType;
  const _gridHTag = (props.gridH?.as ?? "path") as React.ElementType;
  const _gridVTag = (props.gridV?.as ?? "path") as React.ElementType;
  const _h1Tag = (props.h1?.as ?? "circle") as React.ElementType;
  const _h2Tag = (props.h2?.as ?? "circle") as React.ElementType;
  const _pEndTag = (props.pEnd?.as ?? "circle") as React.ElementType;
  const _pStartTag = (props.pStart?.as ?? "circle") as React.ElementType;
  const _plotTag = (props.plot?.as ?? "svg") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _tagTag = (props.tag?.as ?? "div") as React.ElementType;
  const _tangent1Tag = (props.tangent1?.as ?? "path") as React.ElementType;
  const _tangent2Tag = (props.tangent2?.as ?? "path") as React.ElementType;
  const rootClasses = ["_pc_KitCurvePad_div_f1ffdeea_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "curve", "gridH", "gridV", "h1", "h2", "label", "pEnd", "pStart", "pcStyle", "plot", "root", "style", "tag", "tangent1", "tangent2"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_plotTag fill="none" viewBox="0 0 240 100" {..._omit(props.plot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitCurvePad_svg_185c98b0_0", props.plot?.className].filter(Boolean).join(" ")}>
          {props.plot?.children !== undefined ? props.plot.children : (<>
            <_gridHTag d="M 0 50 H 240" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4" stroke-width="1" {..._omit(props.gridH as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitCurvePad_path_4d61c0c8_0", props.gridH?.className].filter(Boolean).join(" ")} />
            <_gridVTag d="M 120 0 V 100" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4" stroke-width="1" {..._omit(props.gridV as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitCurvePad_path_3b61a472_0", props.gridV?.className].filter(Boolean).join(" ")} />
            <_tangent1Tag d="M 20 84 L 78 22" stroke="rgba(136,204,184,0.38)" stroke-width="1.2" {..._omit(props.tangent1 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitCurvePad_path_fd9ba088_0", props.tangent1?.className].filter(Boolean).join(" ")} />
            <_tangent2Tag d="M 220 16 L 154 16" stroke="rgba(136,204,184,0.38)" stroke-width="1.2" {..._omit(props.tangent2 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitCurvePad_path_009ba541_0", props.tangent2?.className].filter(Boolean).join(" ")} />
            <_curveTag d="M 20 84 C 78 22, 154 16, 220 16" stroke="#88ccb8" stroke-linecap="round" stroke-width="2.2" {..._omit(props.curve as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitCurvePad_path_b92730fb_0", props.curve?.className].filter(Boolean).join(" ")} />
            <_h1Tag cx="78" cy="22" fill="#f6f8fb" r="4.5" stroke="#88ccb8" stroke-width="2" {..._omit(props.h1 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitCurvePad_circle_07d6657e_0", props.h1?.className].filter(Boolean).join(" ")} />
            <_h2Tag cx="154" cy="16" fill="#f6f8fb" r="4.5" stroke="#88ccb8" stroke-width="2" {..._omit(props.h2 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitCurvePad_circle_06d663eb_0", props.h2?.className].filter(Boolean).join(" ")} />
            <_pStartTag cx="20" cy="84" fill="#88ccb8" r="3" {..._omit(props.pStart as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitCurvePad_circle_072b3a21_0", props.pStart?.className].filter(Boolean).join(" ")} />
            <_pEndTag cx="220" cy="16" fill="#88ccb8" r="3" {..._omit(props.pEnd as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitCurvePad_circle_76764360_0", props.pEnd?.className].filter(Boolean).join(" ")} />
          </>)}
        </_plotTag>
        <_tagTag {..._omit(props.tag as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitCurvePad_div_d4e47800_0", props.tag?.className].filter(Boolean).join(" ")}>
          {props.tag?.children !== undefined ? props.tag.children : (<>
            {props.label}
          </>)}
        </_tagTag>
      </>)}
    </_rootTag>
  );
});

export type KitCurvePadProps = BaseKitCurvePadProps;
export const KitCurvePad = React.memo(_KitCurvePad);

export type BaseKitBoxModelProps = {
  core?: React.ReactNode;
  marginBottom?: React.ReactNode;
  marginLeft?: React.ReactNode;
  marginRight?: React.ReactNode;
  marginTop?: React.ReactNode;
  padBottom?: React.ReactNode;
  padLeft?: React.ReactNode;
  padRight?: React.ReactNode;
  padTop?: React.ReactNode;
  mMid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  mTopRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  mb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ml?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  mr?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  mt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pMid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pTopRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  padBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pr?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  psp?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  spacer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "core" | "mMid" | "mTopRow" | "marginBottom" | "marginLeft" | "marginRight" | "marginTop" | "mb" | "ml" | "mr" | "mt" | "pMid" | "pTopRow" | "padBottom" | "padBox" | "padLeft" | "padRight" | "padTop" | "pb" | "pcStyle" | "pl" | "pr" | "psp" | "pt" | "root" | "spacer" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitBoxModel = React.forwardRef<HTMLElement, BaseKitBoxModelProps>(function _KitBoxModel(props, ref) {
  const _mMidTag = (props.mMid?.as ?? "div") as React.ElementType;
  const _mTopRowTag = (props.mTopRow?.as ?? "div") as React.ElementType;
  const _mbTag = (props.mb?.as ?? "span") as React.ElementType;
  const _mlTag = (props.ml?.as ?? "span") as React.ElementType;
  const _mrTag = (props.mr?.as ?? "span") as React.ElementType;
  const _mtTag = (props.mt?.as ?? "span") as React.ElementType;
  const _pMidTag = (props.pMid?.as ?? "div") as React.ElementType;
  const _pTopRowTag = (props.pTopRow?.as ?? "div") as React.ElementType;
  const _padBoxTag = (props.padBox?.as ?? "div") as React.ElementType;
  const _pbTag = (props.pb?.as ?? "span") as React.ElementType;
  const _plTag = (props.pl?.as ?? "span") as React.ElementType;
  const _prTag = (props.pr?.as ?? "span") as React.ElementType;
  const _pspTag = (props.psp?.as ?? "span") as React.ElementType;
  const _ptTag = (props.pt?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _spacerTag = (props.spacer?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_KitBoxModel_div_8139c394_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "core", "mMid", "mTopRow", "marginBottom", "marginLeft", "marginRight", "marginTop", "mb", "ml", "mr", "mt", "pMid", "pTopRow", "padBottom", "padBox", "padLeft", "padRight", "padTop", "pb", "pcStyle", "pl", "pr", "psp", "pt", "root", "spacer", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_mTopRowTag {..._omit(props.mTopRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitBoxModel_div_ca00538c_0", props.mTopRow?.className].filter(Boolean).join(" ")}>
          {props.mTopRow?.children !== undefined ? props.mTopRow.children : (<>
            <a.KitText $$scopeClassName="_pc_inst_e1f0d8e1_0" role="micro" tone="faint">
              MARGIN
            </a.KitText>
            <_mtTag {..._omit(props.mt as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitBoxModel_span_6441215f_0", props.mt?.className].filter(Boolean).join(" ")}>
              {props.mt?.children !== undefined ? props.mt.children : (<>
                {props.marginTop}
              </>)}
            </_mtTag>
            <_spacerTag {..._omit(props.spacer as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitBoxModel_span_0d0e9336_0", props.spacer?.className].filter(Boolean).join(" ")} />
          </>)}
        </_mTopRowTag>
        <_mMidTag {..._omit(props.mMid as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitBoxModel_div_d379a2f1_0", props.mMid?.className].filter(Boolean).join(" ")}>
          {props.mMid?.children !== undefined ? props.mMid.children : (<>
            <_mlTag {..._omit(props.ml as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitBoxModel_span_91e79d15_0", props.ml?.className].filter(Boolean).join(" ")}>
              {props.ml?.children !== undefined ? props.ml.children : (<>
                {props.marginLeft}
              </>)}
            </_mlTag>
            <_padBoxTag {..._omit(props.padBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitBoxModel_div_e9e6eec1_0", props.padBox?.className].filter(Boolean).join(" ")}>
              {props.padBox?.children !== undefined ? props.padBox.children : (<>
                <_pTopRowTag {..._omit(props.pTopRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitBoxModel_div_2dcd3375_0", props.pTopRow?.className].filter(Boolean).join(" ")}>
                  {props.pTopRow?.children !== undefined ? props.pTopRow.children : (<>
                    <a.KitText $$scopeClassName="_pc_inst_255b2305_0" role="micro" tone="accent">
                      PAD
                    </a.KitText>
                    <_ptTag {..._omit(props.pt as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitBoxModel_span_1cac6e1e_0", props.pt?.className].filter(Boolean).join(" ")}>
                      {props.pt?.children !== undefined ? props.pt.children : (<>
                        {props.padTop}
                      </>)}
                    </_ptTag>
                    <_pspTag {..._omit(props.psp as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitBoxModel_span_83787ce5_0", props.psp?.className].filter(Boolean).join(" ")} />
                  </>)}
                </_pTopRowTag>
                <_pMidTag {..._omit(props.pMid as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitBoxModel_div_428a4726_0", props.pMid?.className].filter(Boolean).join(" ")}>
                  {props.pMid?.children !== undefined ? props.pMid.children : (<>
                    <_plTag {..._omit(props.pl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitBoxModel_span_46ff1d83_0", props.pl?.className].filter(Boolean).join(" ")}>
                      {props.pl?.children !== undefined ? props.pl.children : (<>
                        {props.padLeft}
                      </>)}
                    </_plTag>
                    <div className="_pc_KitBoxModel_div_2c138301_0">
                      {props.core}
                    </div>
                    <_prTag {..._omit(props.pr as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitBoxModel_span_44ff1a5d_0", props.pr?.className].filter(Boolean).join(" ")}>
                      {props.pr?.children !== undefined ? props.pr.children : (<>
                        {props.padRight}
                      </>)}
                    </_prTag>
                  </>)}
                </_pMidTag>
                <_pbTag {..._omit(props.pb as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitBoxModel_span_e92f15af_0", props.pb?.className].filter(Boolean).join(" ")}>
                  {props.pb?.children !== undefined ? props.pb.children : (<>
                    {props.padBottom}
                  </>)}
                </_pbTag>
              </>)}
            </_padBoxTag>
            <_mrTag {..._omit(props.mr as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitBoxModel_span_83e7870b_0", props.mr?.className].filter(Boolean).join(" ")}>
              {props.mr?.children !== undefined ? props.mr.children : (<>
                {props.marginRight}
              </>)}
            </_mrTag>
          </>)}
        </_mMidTag>
        <_mbTag {..._omit(props.mb as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitBoxModel_span_b903b76c_0", props.mb?.className].filter(Boolean).join(" ")}>
          {props.mb?.children !== undefined ? props.mb.children : (<>
            {props.marginBottom}
          </>)}
        </_mbTag>
      </>)}
    </_rootTag>
  );
});

export type KitBoxModelProps = BaseKitBoxModelProps;
export const KitBoxModel = React.memo(_KitBoxModel);

export type BaseKitVec3Props = {
  x?: React.ReactNode;
  y?: React.ReactNode;
  z?: React.ReactNode;
  cx?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  cy?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  cz?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lx?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ly?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lz?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "cx" | "cy" | "cz" | "lx" | "ly" | "lz" | "pcStyle" | "root" | "style" | "x" | "y" | "z"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitVec3 = React.forwardRef<HTMLElement, BaseKitVec3Props>(function _KitVec3(props, ref) {
  const _cxTag = (props.cx?.as ?? "div") as React.ElementType;
  const _cyTag = (props.cy?.as ?? "div") as React.ElementType;
  const _czTag = (props.cz?.as ?? "div") as React.ElementType;
  const _lxTag = (props.lx?.as ?? "span") as React.ElementType;
  const _lyTag = (props.ly?.as ?? "span") as React.ElementType;
  const _lzTag = (props.lz?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitVec3_div_d95106b5_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "cx", "cy", "cz", "lx", "ly", "lz", "pcStyle", "root", "style", "x", "y", "z"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_cxTag {..._omit(props.cx as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitVec3_div_8931440c_0", props.cx?.className].filter(Boolean).join(" ")}>
          {props.cx?.children !== undefined ? props.cx.children : (<>
            <_lxTag {..._omit(props.lx as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitVec3_span_de5fe5be_0", props.lx?.className].filter(Boolean).join(" ")}>
              {props.lx?.children !== undefined ? props.lx.children : (<>
                X
              </>)}
            </_lxTag>
            {props.x}
          </>)}
        </_cxTag>
        <_cyTag {..._omit(props.cy as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitVec3_div_8a31459f_0", props.cy?.className].filter(Boolean).join(" ")}>
          {props.cy?.children !== undefined ? props.cy.children : (<>
            <_lyTag {..._omit(props.ly as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitVec3_span_a59e421a_0", props.ly?.className].filter(Boolean).join(" ")}>
              {props.ly?.children !== undefined ? props.ly.children : (<>
                Y
              </>)}
            </_lyTag>
            {props.y}
          </>)}
        </_cyTag>
        <_czTag {..._omit(props.cz as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitVec3_div_8b314732_0", props.cz?.className].filter(Boolean).join(" ")}>
          {props.cz?.children !== undefined ? props.cz.children : (<>
            <_lzTag {..._omit(props.lz as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitVec3_span_50c2f5e0_0", props.lz?.className].filter(Boolean).join(" ")}>
              {props.lz?.children !== undefined ? props.lz.children : (<>
                Z
              </>)}
            </_lzTag>
            {props.z}
          </>)}
        </_czTag>
      </>)}
    </_rootTag>
  );
});

export type KitVec3Props = BaseKitVec3Props;
export const KitVec3 = React.memo(_KitVec3);

export type BaseKitAngleDialProps = {
  center?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  dial?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  hand?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ring?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tip?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "center" | "children" | "className" | "dial" | "hand" | "pcStyle" | "ring" | "root" | "style" | "tip"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitAngleDial = React.forwardRef<HTMLElement, BaseKitAngleDialProps>(function _KitAngleDial(props, ref) {
  const _centerTag = (props.center?.as ?? "circle") as React.ElementType;
  const _dialTag = (props.dial?.as ?? "svg") as React.ElementType;
  const _handTag = (props.hand?.as ?? "path") as React.ElementType;
  const _ringTag = (props.ring?.as ?? "circle") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _tipTag = (props.tip?.as ?? "circle") as React.ElementType;
  const rootClasses = ["_pc_KitAngleDial_div_c944751d_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "center", "children", "className", "dial", "hand", "pcStyle", "ring", "root", "style", "tip"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_dialTag fill="none" viewBox="0 0 24 24" {..._omit(props.dial as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitAngleDial_svg_0c913d89_0", props.dial?.className].filter(Boolean).join(" ")}>
          {props.dial?.children !== undefined ? props.dial.children : (<>
            <_ringTag cx="12" cy="12" r="8" stroke="rgba(255,255,255,0.12)" stroke-width="1.2" {..._omit(props.ring as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitAngleDial_circle_f9f15410_0", props.ring?.className].filter(Boolean).join(" ")} />
            <_handTag d="M 12 12 L 17.6 6.4" stroke="#85aed1" stroke-linecap="round" stroke-width="1.8" {..._omit(props.hand as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitAngleDial_path_f910804a_0", props.hand?.className].filter(Boolean).join(" ")} />
            <_centerTag cx="12" cy="12" fill="#eef2f6" r="1.8" {..._omit(props.center as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitAngleDial_circle_59cfcd6f_0", props.center?.className].filter(Boolean).join(" ")} />
            <_tipTag cx="17.6" cy="6.4" fill="#85aed1" r="2" {..._omit(props.tip as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitAngleDial_circle_989a956b_0", props.tip?.className].filter(Boolean).join(" ")} />
          </>)}
        </_dialTag>
      </>)}
    </_rootTag>
  );
});

export type KitAngleDialProps = BaseKitAngleDialProps;
export const KitAngleDial = React.memo(_KitAngleDial);

