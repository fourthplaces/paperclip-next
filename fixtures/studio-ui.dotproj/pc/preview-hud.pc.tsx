import React from "react";
import "./tokens.pc.css";
import "./preview-hud.pc.css";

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

export type BasePreviewHudBarProps = {
  dimmed?: boolean;
  hovered?: boolean;
  controls?: React.ReactNode;
  exit?: React.ReactNode;
  stepper?: React.ReactNode;
  viewport?: React.ReactNode;
  dot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  liveBadge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  liveText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "controls" | "dimmed" | "dot" | "exit" | "hovered" | "liveBadge" | "liveText" | "pcStyle" | "root" | "stepper" | "style" | "viewport"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PreviewHudBar = React.forwardRef<HTMLElement, BasePreviewHudBarProps>(function _PreviewHudBar(props, ref) {
  const _dotTag = (props.dot?.as ?? "span") as React.ElementType;
  const _liveBadgeTag = (props.liveBadge?.as ?? "span") as React.ElementType;
  const _liveTextTag = (props.liveText?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_PreviewHudBar_div_f126ee8a_0", props.dimmed ? "v-dimmed" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "controls", "dimmed", "dot", "exit", "hovered", "liveBadge", "liveText", "pcStyle", "root", "stepper", "style", "viewport"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_liveBadgeTag {..._omit(props.liveBadge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudBar_span_727c7ece_0", props.liveBadge?.className].filter(Boolean).join(" ")}>
          {props.liveBadge?.children !== undefined ? props.liveBadge.children : (<>
            <_dotTag {..._omit(props.dot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PreviewHudBar_span_1ea46635_0", props.dot?.className].filter(Boolean).join(" ")} />
            <_liveTextTag {..._omit(props.liveText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudBar_span_59c94adb_0", props.liveText?.className].filter(Boolean).join(" ")}>
              {props.liveText?.children !== undefined ? props.liveText.children : (<>
                Preview
              </>)}
            </_liveTextTag>
          </>)}
        </_liveBadgeTag>
        {props.stepper}
        {props.viewport}
        {props.controls}
        {props.exit}
      </>)}
    </_rootTag>
  );
});

export type PreviewHudBarProps = BasePreviewHudBarProps;
export const PreviewHudBar = React.memo(_PreviewHudBar);

export type BasePreviewSepProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PreviewSep = React.forwardRef<HTMLElement, BasePreviewSepProps>(function _PreviewSep(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_PreviewSep_span_d3287743_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }} />
  );
});

export type PreviewSepProps = BasePreviewSepProps;
export const PreviewSep = React.memo(_PreviewSep);

export type BasePreviewIconBtnProps = {
  hovered?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "hovered" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PreviewIconBtn = React.forwardRef<HTMLButtonElement, BasePreviewIconBtnProps>(function _PreviewIconBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_PreviewIconBtn_button_2f541926_0", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "hovered", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type PreviewIconBtnProps = BasePreviewIconBtnProps;
export const PreviewIconBtn = React.memo(_PreviewIconBtn);

export type BasePreviewCanvasTriggerProps = {
  hovered?: boolean;
  caret?: React.ReactNode;
  index?: React.ReactNode;
  label?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "caret" | "children" | "className" | "hovered" | "index" | "label" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PreviewCanvasTrigger = React.forwardRef<HTMLButtonElement, BasePreviewCanvasTriggerProps>(function _PreviewCanvasTrigger(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_PreviewCanvasTrigger_button_22c49d5f_0", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "caret", "children", "className", "hovered", "index", "label", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.index}
        <span className="_pc_PreviewCanvasTrigger_span_008cbee4_0">
          {props.label}
        </span>
        {props.caret}
      </>)}
    </_rootTag>
  );
});

export type PreviewCanvasTriggerProps = BasePreviewCanvasTriggerProps;
export const PreviewCanvasTrigger = React.memo(_PreviewCanvasTrigger);

export type BasePreviewViewportGroupProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PreviewViewportGroup = React.forwardRef<HTMLElement, BasePreviewViewportGroupProps>(function _PreviewViewportGroup(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_PreviewViewportGroup_div_5de91f7b_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type PreviewViewportGroupProps = BasePreviewViewportGroupProps;
export const PreviewViewportGroup = React.memo(_PreviewViewportGroup);

export type BasePreviewViewportPillProps = {
  active?: boolean;
  hovered?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "hovered" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PreviewViewportPill = React.forwardRef<HTMLButtonElement, BasePreviewViewportPillProps>(function _PreviewViewportPill(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_PreviewViewportPill_button_9617f5ee_0", props.active ? "v-active" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "hovered", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type PreviewViewportPillProps = BasePreviewViewportPillProps;
export const PreviewViewportPill = React.memo(_PreviewViewportPill);

export type BasePreviewExitBtnProps = {
  hovered?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "hovered" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PreviewExitBtn = React.forwardRef<HTMLButtonElement, BasePreviewExitBtnProps>(function _PreviewExitBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_PreviewExitBtn_button_503c3bff_0", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "hovered", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type PreviewExitBtnProps = BasePreviewExitBtnProps;
export const PreviewExitBtn = React.memo(_PreviewExitBtn);

export type BasePreviewLaunchBtnProps = {
  hovered?: boolean;
  icon?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "hovered" | "icon" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PreviewLaunchBtn = React.forwardRef<HTMLButtonElement, BasePreviewLaunchBtnProps>(function _PreviewLaunchBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_PreviewLaunchBtn_button_c568510c_0", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "hovered", "icon", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.icon}
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type PreviewLaunchBtnProps = BasePreviewLaunchBtnProps;
export const PreviewLaunchBtn = React.memo(_PreviewLaunchBtn);

