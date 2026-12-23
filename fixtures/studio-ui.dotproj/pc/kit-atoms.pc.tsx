import React from "react";
import "./tokens.pc.css";
import "./kit-atoms.pc.css";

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

export const row: PcStyle = { "align-items": "pc-s-e33962fd", "column-gap": "pc-s-499aaefe", "display": "pc-s-686bfc4d", "min-width": "pc-s-fcfca9fd", "row-gap": "pc-s-77751000" };
export const rowBetween: PcStyle = { "align-items": "pc-s-e33962fd", "column-gap": "pc-s-fcdd2dc9", "display": "pc-s-686bfc4d", "justify-content": "pc-s-cd11ea43", "min-width": "pc-s-fcfca9fd", "row-gap": "pc-s-bcf9c783" };
export const col: PcStyle = { "column-gap": "pc-s-fcdd2dc9", "display": "pc-s-686bfc4d", "flex-direction": "pc-s-2bc76413", "min-width": "pc-s-fcfca9fd", "row-gap": "pc-s-bcf9c783" };
export const pillBase: PcStyle = { "align-items": "pc-s-e33962fd", "border-bottom-left-radius": "pc-s-d550ae5e", "border-bottom-right-radius": "pc-s-2447810d", "border-top-left-radius": "pc-s-a614298c", "border-top-right-radius": "pc-s-6ccea553", "column-gap": "pc-s-874d792b", "display": "pc-s-a3d6e339", "font-family": "pc-s-308b3092", "font-size": "pc-s-91e3894a", "font-weight": "pc-s-8851f402", "height": "pc-s-9a0d7a43", "padding-bottom": "pc-s-c069aaa3", "padding-left": "pc-s-7430cb8c", "padding-right": "pc-s-d231c18f", "padding-top": "pc-s-d409317b", "row-gap": "pc-s-95098dc9", "white-space": "pc-s-12393ae1" };
export const tabTriggerBase: PcStyle = { "align-items": "pc-s-e33962fd", "background": "pc-s-16cccb1e", "border": "pc-s-83267193", "color": "pc-s-8a928f66", "column-gap": "pc-s-874d792b", "cursor": "pc-s-7d440dff", "display": "pc-s-a3d6e339", "font-family": "pc-s-308b3092", "font-size": "pc-s-cf91df2c", "font-weight": "pc-s-a8cc7417", "justify-content": "pc-s-fb9a1ec9", "row-gap": "pc-s-95098dc9", "white-space": "pc-s-12393ae1" };
export const mediaFrame: PcStyle = { "align-items": "pc-s-e33962fd", "background": "pc-s-2bdb99ef", "border": "pc-s-5cfde941", "border-bottom-left-radius": "pc-s-2f5f03a9", "border-bottom-right-radius": "pc-s-f21f2816", "border-top-left-radius": "pc-s-8577334b", "border-top-right-radius": "pc-s-b9bd8ed0", "display": "pc-s-686bfc4d", "height": "pc-s-cac7dd3b", "justify-content": "pc-s-fb9a1ec9", "overflow-x": "pc-s-981e1945", "overflow-y": "pc-s-211329dc", "position": "pc-s-572b9229", "width": "pc-s-eb2ab70e" };

function _omit<T extends Record<string, unknown>>(obj: T | undefined, keys: readonly string[]): Record<string, unknown> {
if (!obj) return {};
const next: Record<string, unknown> = {};
for (const key of Object.keys(obj)) {
if (!keys.includes(key)) next[key] = obj[key];
}
return next;
}

export type BaseKitTextProps = {
  role?: "body" | "micro" | "small" | "caption" | "title" | "mono";
  tone?: "primary" | "secondary" | "muted" | "faint" | "accent" | "prop" | "motion" | "warn" | "live" | "danger";
  weight?: "regular" | "medium" | "semibold";
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "role" | "root" | "style" | "tone" | "weight"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitText = React.forwardRef<HTMLElement, BaseKitTextProps>(function _KitText(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_KitText_span_f90260d1_0", `v-${props.role ?? "body"}`, `v-${props.tone ?? "primary"}`, `v-${props.weight ?? "regular"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "role", "root", "style", "tone", "weight"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitTextProps = BaseKitTextProps;
export const KitText = React.memo(_KitText);

export type BaseKitButtonProps = {
  tone?: "subtle" | "solid" | "accent" | "ghost" | "danger";
  size?: "sm" | "xs" | "md" | "bar";
  shape?: "rounded" | "pill";
  icon?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "icon" | "pcStyle" | "root" | "shape" | "size" | "style" | "tone"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitButton = React.forwardRef<HTMLButtonElement, BaseKitButtonProps>(function _KitButton(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_KitButton_button_13811a04_0", `v-${props.tone ?? "subtle"}`, `v-${props.size ?? "sm"}`, `v-${props.shape ?? "rounded"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "icon", "pcStyle", "root", "shape", "size", "style", "tone"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.icon}
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitButtonProps = BaseKitButtonProps;
export const KitButton = React.memo(_KitButton);

export type BaseKitIconButtonProps = {
  tone?: "ghost" | "subtle" | "active" | "accent" | "solid";
  size?: "sm" | "xs" | "pill";
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "size" | "style" | "tone"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitIconButton = React.forwardRef<HTMLButtonElement, BaseKitIconButtonProps>(function _KitIconButton(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_KitIconButton_button_8f03f373_0", `v-${props.tone ?? "ghost"}`, `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-label="Action" type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "size", "style", "tone"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitIconButtonProps = BaseKitIconButtonProps;
export const KitIconButton = React.memo(_KitIconButton);

export type BaseKitBadgeProps = {
  tone?: "neutral" | "accent" | "prop" | "motion" | "warn" | "live" | "danger";
  icon?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "icon" | "pcStyle" | "root" | "style" | "tone"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitBadge = React.forwardRef<HTMLElement, BaseKitBadgeProps>(function _KitBadge(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_KitBadge_span_4a8353e5_0", `v-${props.tone ?? "neutral"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "icon", "pcStyle", "root", "style", "tone"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.icon}
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitBadgeProps = BaseKitBadgeProps;
export const KitBadge = React.memo(_KitBadge);

export type BaseKitKbdProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitKbd = React.forwardRef<HTMLElement, BaseKitKbdProps>(function _KitKbd(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_KitKbd_span_cec8f3c9_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitKbdProps = BaseKitKbdProps;
export const KitKbd = React.memo(_KitKbd);

export type BaseKitDotProps = {
  tone?: "accent" | "prop" | "motion" | "warn" | "live" | "danger" | "muted";
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style" | "tone"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitDot = React.forwardRef<HTMLElement, BaseKitDotProps>(function _KitDot(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_KitDot_span_fc5bf7c9_0", `v-${props.tone ?? "accent"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style", "tone"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }} />
  );
});

export type KitDotProps = BaseKitDotProps;
export const KitDot = React.memo(_KitDot);

export type BaseKitSwatchProps = {
  tone?: "accent" | "panel" | "prop" | "warn" | "live" | "danger" | "gradient";
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style" | "tone"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitSwatch = React.forwardRef<HTMLElement, BaseKitSwatchProps>(function _KitSwatch(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_KitSwatch_span_6a0557b8_0", `v-${props.tone ?? "accent"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style", "tone"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }} />
  );
});

export type KitSwatchProps = BaseKitSwatchProps;
export const KitSwatch = React.memo(_KitSwatch);

export type BaseKitTokenPillProps = {
  leading?: React.ReactNode;
  name?: React.ReactNode;
  value?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "leading" | "name" | "pcStyle" | "root" | "style" | "value"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitTokenPill = React.forwardRef<HTMLElement, BaseKitTokenPillProps>(function _KitTokenPill(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_KitTokenPill_span_a760fc22_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "leading", "name", "pcStyle", "root", "style", "value"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.leading}
        {props.name}
        {props.value}
      </>)}
    </_rootTag>
  );
});

export type KitTokenPillProps = BaseKitTokenPillProps;
export const KitTokenPill = React.memo(_KitTokenPill);

export type BaseKitPropPillProps = {
  leading?: React.ReactNode;
  name?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "leading" | "name" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitPropPill = React.forwardRef<HTMLElement, BaseKitPropPillProps>(function _KitPropPill(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_KitPropPill_span_4ef1d306_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "leading", "name", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.leading}
        {props.name}
      </>)}
    </_rootTag>
  );
});

export type KitPropPillProps = BaseKitPropPillProps;
export const KitPropPill = React.memo(_KitPropPill);

export type BaseKitSwitchProps = {
  checked?: boolean;
  knob?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "checked" | "children" | "className" | "knob" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitSwitch = React.forwardRef<HTMLButtonElement, BaseKitSwitchProps>(function _KitSwitch(props, ref) {
  const _knobTag = (props.knob?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_KitSwitch_button_59194b74_0", props.checked ? "v-checked" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-label="Toggle" type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "checked", "children", "className", "knob", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_knobTag {..._omit(props.knob as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitSwitch_span_00f355d7_0", props.knob?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type KitSwitchProps = BaseKitSwitchProps;
export const KitSwitch = React.memo(_KitSwitch);

export type BaseKitCheckboxProps = {
  state?: "unchecked" | "checked" | "mixed";
  mark?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "mark" | "pcStyle" | "root" | "state" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitCheckbox = React.forwardRef<HTMLElement, BaseKitCheckboxProps>(function _KitCheckbox(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_KitCheckbox_span_a476d527_0", `v-${props.state ?? "unchecked"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "mark", "pcStyle", "root", "state", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.mark}
      </>)}
    </_rootTag>
  );
});

export type KitCheckboxProps = BaseKitCheckboxProps;
export const KitCheckbox = React.memo(_KitCheckbox);

export type BaseKitRadioProps = {
  checked?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "checked" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitRadio = React.forwardRef<HTMLElement, BaseKitRadioProps>(function _KitRadio(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_KitRadio_span_668629f5_0", props.checked ? "v-checked" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "checked", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }} />
  );
});

export type KitRadioProps = BaseKitRadioProps;
export const KitRadio = React.memo(_KitRadio);

export type BaseKitSliderProps = {
  pct?: string | number;
  sweetLeft?: string | number;
  sweetWidth?: string | number;
  fill?: "custom" | "mid" | "low" | "high";
  sweet?: boolean;
  compact?: boolean;
  hovered?: boolean;
  focused?: boolean;
  input?: React.ReactNode;
  readout?: React.ReactNode;
  bar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  hit?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sweetBand?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  thumb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  track?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "bar" | "children" | "className" | "compact" | "fill" | "focused" | "hit" | "hovered" | "input" | "pcStyle" | "pct" | "readout" | "root" | "style" | "sweet" | "sweetBand" | "sweetLeft" | "sweetWidth" | "thumb" | "track"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitSlider = React.forwardRef<HTMLElement, BaseKitSliderProps>(function _KitSlider(props, ref) {
  const _barTag = (props.bar?.as ?? "div") as React.ElementType;
  const _hitTag = (props.hit?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _sweetBandTag = (props.sweetBand?.as ?? "div") as React.ElementType;
  const _thumbTag = (props.thumb?.as ?? "span") as React.ElementType;
  const _trackTag = (props.track?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitSlider_div_60736892_0", `v-${props.fill ?? "custom"}`, props.sweet ? "v-sweet" : "", props.compact ? "v-compact" : "", props.hovered ? "v-hovered" : "", props.focused ? "v-focused" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.pct !== undefined ? { "--pc-pct": props.pct } : {}),
    ...(props.sweetLeft !== undefined ? { "--pc-sweetLeft": props.sweetLeft } : {}),
    ...(props.sweetWidth !== undefined ? { "--pc-sweetWidth": props.sweetWidth } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "bar", "children", "className", "compact", "fill", "focused", "hit", "hovered", "input", "pcStyle", "pct", "readout", "root", "style", "sweet", "sweetBand", "sweetLeft", "sweetWidth", "thumb", "track"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_hitTag {..._omit(props.hit as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitSlider_div_ddbfdbb6_0", props.hit?.className].filter(Boolean).join(" ")}>
          {props.hit?.children !== undefined ? props.hit.children : (<>
            <_trackTag {..._omit(props.track as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitSlider_div_36db8532_0", props.track?.className].filter(Boolean).join(" ")}>
              {props.track?.children !== undefined ? props.track.children : (<>
                <_sweetBandTag {..._omit(props.sweetBand as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitSlider_div_013c1919_0", props.sweetBand?.className].filter(Boolean).join(" ")} />
                <_barTag {..._omit(props.bar as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitSlider_div_3f86f5ab_0", props.bar?.className].filter(Boolean).join(" ")} />
                <_thumbTag {..._omit(props.thumb as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitSlider_span_1a7004f1_0", props.thumb?.className].filter(Boolean).join(" ")} />
              </>)}
            </_trackTag>
            {props.input}
          </>)}
        </_hitTag>
        {props.readout}
      </>)}
    </_rootTag>
  );
});

export type KitSliderProps = BaseKitSliderProps;
export const KitSlider = React.memo(_KitSlider);

export type BaseKitSegmentBarProps = {
  full?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "full" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitSegmentBar = React.forwardRef<HTMLElement, BaseKitSegmentBarProps>(function _KitSegmentBar(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitSegmentBar_div_5134c6a5_0", props.full ? "v-full" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "full", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitSegmentBarProps = BaseKitSegmentBarProps;
export const KitSegmentBar = React.memo(_KitSegmentBar);

export type BaseKitSegmentItemProps = {
  active?: boolean;
  grow?: boolean;
  kind?: "segment" | "docTab";
  icon?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "grow" | "icon" | "kind" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitSegmentItem = React.forwardRef<HTMLButtonElement, BaseKitSegmentItemProps>(function _KitSegmentItem(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_KitSegmentItem_button_bfb1e602_0", props.active ? "v-active" : "", props.grow ? "v-grow" : "", `v-${props.kind ?? "segment"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "grow", "icon", "kind", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.icon}
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitSegmentItemProps = BaseKitSegmentItemProps;
export const KitSegmentItem = React.memo(_KitSegmentItem);

export type BaseKitDividerProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitDivider = React.forwardRef<HTMLElement, BaseKitDividerProps>(function _KitDivider(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitDivider_div_5ba64786_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }} />
  );
});

export type KitDividerProps = BaseKitDividerProps;
export const KitDivider = React.memo(_KitDivider);

export type BaseKitChipProps = {
  tone?: "neutral" | "accent" | "prop" | "motion" | "warn";
  dismiss?: React.ReactNode;
  icon?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "dismiss" | "icon" | "pcStyle" | "root" | "style" | "tone"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitChip = React.forwardRef<HTMLElement, BaseKitChipProps>(function _KitChip(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_KitChip_span_7e380242_0", `v-${props.tone ?? "neutral"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "dismiss", "icon", "pcStyle", "root", "style", "tone"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.icon}
        {props.children}
        {props.dismiss}
      </>)}
    </_rootTag>
  );
});

export type KitChipProps = BaseKitChipProps;
export const KitChip = React.memo(_KitChip);

export type BaseKitEmptyStateProps = {
  action?: React.ReactNode;
  caption?: React.ReactNode;
  icon?: React.ReactNode;
  title?: React.ReactNode;
  copy?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  glyph?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "action" | "caption" | "children" | "className" | "copy" | "glyph" | "icon" | "pcStyle" | "root" | "style" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitEmptyState = React.forwardRef<HTMLElement, BaseKitEmptyStateProps>(function _KitEmptyState(props, ref) {
  const _copyTag = (props.copy?.as ?? "div") as React.ElementType;
  const _glyphTag = (props.glyph?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitEmptyState_div_1ae2c081_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "action", "caption", "children", "className", "copy", "glyph", "icon", "pcStyle", "root", "style", "title"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_glyphTag {..._omit(props.glyph as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitEmptyState_div_eae4cdf2_0", props.glyph?.className].filter(Boolean).join(" ")}>
          {props.glyph?.children !== undefined ? props.glyph.children : (<>
            {props.icon}
          </>)}
        </_glyphTag>
        <_copyTag {..._omit(props.copy as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitEmptyState_div_2544b0a1_0", props.copy?.className].filter(Boolean).join(" ")}>
          {props.copy?.children !== undefined ? props.copy.children : (<>
            {props.title}
            {props.caption}
          </>)}
        </_copyTag>
        {props.action}
      </>)}
    </_rootTag>
  );
});

export type KitEmptyStateProps = BaseKitEmptyStateProps;
export const KitEmptyState = React.memo(_KitEmptyState);

