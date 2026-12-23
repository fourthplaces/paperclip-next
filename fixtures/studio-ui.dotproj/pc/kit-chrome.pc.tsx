import React from "react";
import "./tokens.pc.css";
import "./kit-chrome.pc.css";
import * as i from "./kit-icons.pc.tsx";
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

export const listRowBase: PcStyle = { "align-items": "pc-s-e33962fd", "border-bottom-left-radius": "pc-s-2f5f03a9", "border-bottom-right-radius": "pc-s-f21f2816", "border-top-left-radius": "pc-s-8577334b", "border-top-right-radius": "pc-s-b9bd8ed0", "color": "pc-s-36c9e93f", "column-gap": "pc-s-fcdd2dc9", "display": "pc-s-686bfc4d", "font-family": "pc-s-308b3092", "font-size": "pc-s-cf91df2c", "height": "pc-s-65306ce4", "justify-content": "pc-s-cd11ea43", "padding-bottom": "pc-s-c069aaa3", "padding-left": "pc-s-cd46d78f", "padding-right": "pc-s-38ff9b40", "padding-top": "pc-s-d409317b", "row-gap": "pc-s-bcf9c783", "width": "pc-s-eb2ab70e" };
export const overlaySurface: PcStyle = { "background": "pc-s-f832ef93", "border": "pc-s-713790ad", "border-bottom-left-radius": "pc-s-d1884183", "border-bottom-right-radius": "pc-s-7c48ae1e", "border-top-left-radius": "pc-s-7f5bb70d", "border-top-right-radius": "pc-s-e2fab590", "color": "pc-s-70381628", "display": "pc-s-686bfc4d", "flex-direction": "pc-s-2bc76413", "overflow-x": "pc-s-981e1945", "overflow-y": "pc-s-211329dc" };
export const overlayHeader: PcStyle = { "align-items": "pc-s-e33962fd", "border-bottom": "pc-s-fe744931", "display": "pc-s-686bfc4d", "flex-shrink": "pc-s-7721ae9f", "justify-content": "pc-s-cd11ea43", "padding-bottom": "pc-s-c069aaa3", "padding-left": "pc-s-11273c6a", "padding-right": "pc-s-1d8604b7", "padding-top": "pc-s-d409317b" };
export const overlayFooterBar: PcStyle = { "align-items": "pc-s-e33962fd", "background": "pc-s-2bdb99ef", "border-top": "pc-s-c02ecba3", "display": "pc-s-686bfc4d", "flex-shrink": "pc-s-7721ae9f", "justify-content": "pc-s-cd11ea43", "padding-bottom": "pc-s-c069aaa3", "padding-left": "pc-s-11273c6a", "padding-right": "pc-s-1d8604b7", "padding-top": "pc-s-d409317b" };
export const overlayBody: PcStyle = { "column-gap": "pc-s-f5048d6e", "display": "pc-s-686bfc4d", "flex-direction": "pc-s-2bc76413", "padding-bottom": "pc-s-abb138c8", "padding-left": "pc-s-11273c6a", "padding-right": "pc-s-1d8604b7", "padding-top": "pc-s-20b7c940", "row-gap": "pc-s-fa007a54" };

function _omit<T extends Record<string, unknown>>(obj: T | undefined, keys: readonly string[]): Record<string, unknown> {
if (!obj) return {};
const next: Record<string, unknown> = {};
for (const key of Object.keys(obj)) {
if (!keys.includes(key)) next[key] = obj[key];
}
return next;
}

export type BaseKitShellProps = {
  left?: React.ReactNode;
  right?: React.ReactNode;
  stage?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "left" | "pcStyle" | "right" | "root" | "stage" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitShell = React.forwardRef<HTMLElement, BaseKitShellProps>(function _KitShell(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitShell_div_c4f5e55b_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "left", "pcStyle", "right", "root", "stage", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.left}
        {props.stage}
        {props.right}
      </>)}
    </_rootTag>
  );
});

export type KitShellProps = BaseKitShellProps;
export const KitShell = React.memo(_KitShell);

export type BaseKitPanelProps = {
  placement?: "inline" | "left" | "right";
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "placement" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitPanel = React.forwardRef<HTMLElement, BaseKitPanelProps>(function _KitPanel(props, ref) {
  const _rootTag = (props.root?.as ?? "aside") as React.ElementType;
  const rootClasses = ["_pc_KitPanel_aside_d61539f2_0", `v-${props.placement ?? "inline"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "placement", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitPanelProps = BaseKitPanelProps;
export const KitPanel = React.memo(_KitPanel);

export type BaseKitPanelHeaderProps = {
  left?: React.ReactNode;
  right?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "left" | "pcStyle" | "right" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitPanelHeader = React.forwardRef<HTMLElement, BaseKitPanelHeaderProps>(function _KitPanelHeader(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitPanelHeader_div_cacb2876_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "left", "pcStyle", "right", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <div className="_pc_KitPanelHeader_div_13807e53_0">
          {props.left}
        </div>
        <div className="_pc_KitPanelHeader_div_d619cadc_0">
          {props.right}
        </div>
      </>)}
    </_rootTag>
  );
});

export type KitPanelHeaderProps = BaseKitPanelHeaderProps;
export const KitPanelHeader = React.memo(_KitPanelHeader);

export type BaseKitTabBarProps = {
  spread?: "start" | "even" | "icons";
  trailing?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "spread" | "style" | "trailing"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitTabBar = React.forwardRef<HTMLElement, BaseKitTabBarProps>(function _KitTabBar(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitTabBar_div_55e0ade1_0", `v-${props.spread ?? "start"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "spread", "style", "trailing"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
        {props.trailing}
      </>)}
    </_rootTag>
  );
});

export type KitTabBarProps = BaseKitTabBarProps;
export const KitTabBar = React.memo(_KitTabBar);

export type BaseKitTabProps = {
  active?: boolean;
  iconOnly?: boolean;
  grow?: boolean;
  hovered?: boolean;
  icon?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "grow" | "hovered" | "icon" | "iconOnly" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitTab = React.forwardRef<HTMLButtonElement, BaseKitTabProps>(function _KitTab(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_KitTab_button_5b1d1f9b_0", props.active ? "v-active" : "", props.iconOnly ? "v-iconOnly" : "", props.grow ? "v-grow" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-label="Tab" type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "grow", "hovered", "icon", "iconOnly", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.icon}
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitTabProps = BaseKitTabProps;
export const KitTab = React.memo(_KitTab);

export type BaseKitPanelFooterProps = {
  left?: React.ReactNode;
  right?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "left" | "pcStyle" | "right" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitPanelFooter = React.forwardRef<HTMLElement, BaseKitPanelFooterProps>(function _KitPanelFooter(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitPanelFooter_div_9928fb58_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "left", "pcStyle", "right", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.left}
        {props.right}
      </>)}
    </_rootTag>
  );
});

export type KitPanelFooterProps = BaseKitPanelFooterProps;
export const KitPanelFooter = React.memo(_KitPanelFooter);

export type BaseKitVariantScopeBarProps = {
  scoped?: boolean;
  label?: React.ReactNode;
  trailing?: React.ReactNode;
  chips?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  end?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  well?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "chips" | "className" | "end" | "label" | "lbl" | "pcStyle" | "root" | "scoped" | "style" | "trailing" | "well"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitVariantScopeBar = React.forwardRef<HTMLElement, BaseKitVariantScopeBarProps>(function _KitVariantScopeBar(props, ref) {
  const _chipsTag = (props.chips?.as ?? "div") as React.ElementType;
  const _endTag = (props.end?.as ?? "div") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _wellTag = (props.well?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitVariantScopeBar_div_b624ee29_0", props.scoped ? "v-scoped" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "chips", "className", "end", "label", "lbl", "pcStyle", "root", "scoped", "style", "trailing", "well"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitVariantScopeBar_span_ec0efa79_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.label}
          </>)}
        </_lblTag>
        <_wellTag {..._omit(props.well as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitVariantScopeBar_div_5b760b58_0", props.well?.className].filter(Boolean).join(" ")}>
          {props.well?.children !== undefined ? props.well.children : (<>
            <_chipsTag {..._omit(props.chips as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitVariantScopeBar_div_7e6451be_0", props.chips?.className].filter(Boolean).join(" ")}>
              {props.chips?.children !== undefined ? props.chips.children : (<>
                {props.children}
              </>)}
            </_chipsTag>
            <_endTag {..._omit(props.end as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitVariantScopeBar_div_7eef27c0_0", props.end?.className].filter(Boolean).join(" ")}>
              {props.end?.children !== undefined ? props.end.children : (<>
                {props.trailing}
              </>)}
            </_endTag>
          </>)}
        </_wellTag>
      </>)}
    </_rootTag>
  );
});

export type KitVariantScopeBarProps = BaseKitVariantScopeBarProps;
export const KitVariantScopeBar = React.memo(_KitVariantScopeBar);

export type BaseKitFloatingPillProps = {
  tone?: "neutral" | "accent" | "live";
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style" | "tone"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitFloatingPill = React.forwardRef<HTMLElement, BaseKitFloatingPillProps>(function _KitFloatingPill(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitFloatingPill_div_8f62cf98_0", `v-${props.tone ?? "neutral"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style", "tone"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitFloatingPillProps = BaseKitFloatingPillProps;
export const KitFloatingPill = React.memo(_KitFloatingPill);

export type BaseKitTopModeBarProps = {
  modes?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  presence?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sep?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
};

const _KitTopModeBar = React.forwardRef<HTMLElement, BaseKitTopModeBarProps>(function _KitTopModeBar(props, _ref) {
  const _modesTag = (props.modes?.as ?? "div") as React.ElementType;
  const _presenceTag = (props.presence?.as ?? "div") as React.ElementType;
  const _sepTag = (props.sep?.as ?? "div") as React.ElementType;
  return (
    <KitFloatingPill $$scopeClassName="_pc_inst_a6574b6d_0">
      <_modesTag {..._omit(props.modes as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitTopModeBar_div_688801df_0", props.modes?.className].filter(Boolean).join(" ")}>
        {props.modes?.children !== undefined ? props.modes.children : (<>
          <a.KitIconButton $$scopeClassName="_pc_inst_e891312a_0" size="pill" tone="active">
            <i.IconLayout $$scopeClassName="_pc_inst_950529aa_0" size="sm" />
          </a.KitIconButton>
          <a.KitIconButton $$scopeClassName="_pc_inst_e891312a_1" size="pill" tone="ghost">
            <i.IconPlay $$scopeClassName="_pc_inst_c2f2ed01_0" size="sm" />
          </a.KitIconButton>
          <a.KitIconButton $$scopeClassName="_pc_inst_e891312a_2" size="pill" tone="ghost">
            <i.IconHistory $$scopeClassName="_pc_inst_30fa8d0e_0" size="sm" />
          </a.KitIconButton>
        </>)}
      </_modesTag>
      <_sepTag {..._omit(props.sep as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitTopModeBar_div_35da16c3_0", props.sep?.className].filter(Boolean).join(" ")} />
      <_presenceTag {..._omit(props.presence as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitTopModeBar_div_a0da7528_0", props.presence?.className].filter(Boolean).join(" ")}>
        {props.presence?.children !== undefined ? props.presence.children : (<>
          <a.KitDot $$scopeClassName="_pc_inst_e5de5ad5_0" tone="live" />
          <a.KitText $$scopeClassName="_pc_inst_00f4686d_0" role="caption" tone="secondary" weight="medium">
            Maya
          </a.KitText>
          <a.KitBadge $$scopeClassName="_pc_inst_35e4b635_0" tone="neutral">
            +1
          </a.KitBadge>
        </>)}
      </_presenceTag>
    </KitFloatingPill>
  );
});

export type KitTopModeBarProps = BaseKitTopModeBarProps;
export const KitTopModeBar = React.memo(_KitTopModeBar);

export type BaseKitBottomDockProps = {
  sepAi?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sepZoom?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tools?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  zoom?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
};

const _KitBottomDock = React.forwardRef<HTMLElement, BaseKitBottomDockProps>(function _KitBottomDock(props, _ref) {
  const _sepAiTag = (props.sepAi?.as ?? "div") as React.ElementType;
  const _sepZoomTag = (props.sepZoom?.as ?? "div") as React.ElementType;
  const _toolsTag = (props.tools?.as ?? "div") as React.ElementType;
  const _zoomTag = (props.zoom?.as ?? "div") as React.ElementType;
  return (
    <KitFloatingPill $$scopeClassName="_pc_inst_85f96d72_0">
      <_toolsTag {..._omit(props.tools as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitBottomDock_div_453130f3_0", props.tools?.className].filter(Boolean).join(" ")}>
        {props.tools?.children !== undefined ? props.tools.children : (<>
          <a.KitIconButton $$scopeClassName="_pc_inst_5e083093_0" size="pill" tone="active">
            <i.IconPointer $$scopeClassName="_pc_inst_fbc8aa47_0" size="sm" />
          </a.KitIconButton>
          <a.KitIconButton $$scopeClassName="_pc_inst_5e083093_1" size="pill" tone="ghost">
            <i.IconFrame $$scopeClassName="_pc_inst_797c51e6_0" size="sm" />
          </a.KitIconButton>
          <a.KitIconButton $$scopeClassName="_pc_inst_5e083093_2" size="pill" tone="ghost">
            <i.IconType $$scopeClassName="_pc_inst_2ac9ce54_0" size="sm" />
          </a.KitIconButton>
          <a.KitIconButton $$scopeClassName="_pc_inst_5e083093_3" size="pill" tone="ghost">
            <i.IconPlus $$scopeClassName="_pc_inst_4cc3fef7_0" size="sm" />
          </a.KitIconButton>
        </>)}
      </_toolsTag>
      <_sepAiTag {..._omit(props.sepAi as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitBottomDock_div_0e2db952_0", props.sepAi?.className].filter(Boolean).join(" ")} />
      <a.KitIconButton $$scopeClassName="_pc_inst_7ebaf7e0_0" size="pill" tone="ghost">
        <i.IconSparkles $$scopeClassName="_pc_inst_b7615eb0_0" size="sm" />
      </a.KitIconButton>
      <_sepZoomTag {..._omit(props.sepZoom as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_KitBottomDock_div_3744c8a7_0", props.sepZoom?.className].filter(Boolean).join(" ")} />
      <_zoomTag {..._omit(props.zoom as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitBottomDock_div_c8fd0f83_0", props.zoom?.className].filter(Boolean).join(" ")}>
        {props.zoom?.children !== undefined ? props.zoom.children : (<>
          <a.KitIconButton $$scopeClassName="_pc_inst_2b0b81c8_0" size="pill" tone="ghost">
            <i.IconMinus $$scopeClassName="_pc_inst_11863e36_0" size="xs" />
          </a.KitIconButton>
          <a.KitText $$scopeClassName="_pc_inst_7e9e1dd2_0" role="mono" tone="secondary">
            100%
          </a.KitText>
          <a.KitIconButton $$scopeClassName="_pc_inst_2b0b81c8_1" size="pill" tone="ghost">
            <i.IconPlus $$scopeClassName="_pc_inst_2e23d761_0" size="xs" />
          </a.KitIconButton>
        </>)}
      </_zoomTag>
    </KitFloatingPill>
  );
});

export type KitBottomDockProps = BaseKitBottomDockProps;
export const KitBottomDock = React.memo(_KitBottomDock);

export type BaseKitTreeRowProps = {
  state?: "idle" | "selected" | "hidden";
  indent?: "d0" | "d1" | "d2";
  icon?: React.ReactNode;
  label?: React.ReactNode;
  meta?: React.ReactNode;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  right?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "icon" | "indent" | "label" | "left" | "meta" | "pcStyle" | "right" | "root" | "state" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitTreeRow = React.forwardRef<HTMLElement, BaseKitTreeRowProps>(function _KitTreeRow(props, ref) {
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _rightTag = (props.right?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitTreeRow_div_2218bc7d_0", `v-${props.state ?? "idle"}`, `v-${props.indent ?? "d0"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "icon", "indent", "label", "left", "meta", "pcStyle", "right", "root", "state", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitTreeRow_div_eddd4e51_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            {props.icon}
            {props.label}
          </>)}
        </_leftTag>
        <_rightTag {..._omit(props.right as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitTreeRow_div_42fd4a72_0", props.right?.className].filter(Boolean).join(" ")}>
          {props.right?.children !== undefined ? props.right.children : (<>
            {props.meta}
          </>)}
        </_rightTag>
      </>)}
    </_rootTag>
  );
});

export type KitTreeRowProps = BaseKitTreeRowProps;
export const KitTreeRow = React.memo(_KitTreeRow);

export type BaseKitDropdownProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitDropdown = React.forwardRef<HTMLElement, BaseKitDropdownProps>(function _KitDropdown(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitDropdown_div_9327cde8_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitDropdownProps = BaseKitDropdownProps;
export const KitDropdown = React.memo(_KitDropdown);

export type BaseKitMenuLabelProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitMenuLabel = React.forwardRef<HTMLElement, BaseKitMenuLabelProps>(function _KitMenuLabel(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitMenuLabel_div_f844fc7e_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitMenuLabelProps = BaseKitMenuLabelProps;
export const KitMenuLabel = React.memo(_KitMenuLabel);

export type BaseKitMenuItemProps = {
  tone?: "default" | "active" | "danger";
  icon?: React.ReactNode;
  label?: React.ReactNode;
  trailing?: React.ReactNode;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  right?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "icon" | "label" | "left" | "pcStyle" | "right" | "root" | "style" | "tone" | "trailing"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitMenuItem = React.forwardRef<HTMLButtonElement, BaseKitMenuItemProps>(function _KitMenuItem(props, ref) {
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _rightTag = (props.right?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_KitMenuItem_button_9acc3e02_0", `v-${props.tone ?? "default"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "icon", "label", "left", "pcStyle", "right", "root", "style", "tone", "trailing"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitMenuItem_div_f4abaa7a_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            {props.icon}
            {props.label}
          </>)}
        </_leftTag>
        <_rightTag {..._omit(props.right as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitMenuItem_div_3c42c047_0", props.right?.className].filter(Boolean).join(" ")}>
          {props.right?.children !== undefined ? props.right.children : (<>
            {props.trailing}
          </>)}
        </_rightTag>
      </>)}
    </_rootTag>
  );
});

export type KitMenuItemProps = BaseKitMenuItemProps;
export const KitMenuItem = React.memo(_KitMenuItem);

export type BaseKitSidecarProps = {
  close?: React.ReactNode;
  footer?: React.ReactNode;
  title?: React.ReactNode;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "body" | "children" | "className" | "close" | "footer" | "head" | "left" | "pcStyle" | "root" | "style" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitSidecar = React.forwardRef<HTMLElement, BaseKitSidecarProps>(function _KitSidecar(props, ref) {
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitSidecar_div_c0536ee6_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "body", "children", "className", "close", "footer", "head", "left", "pcStyle", "root", "style", "title"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitSidecar_div_1daa8cb7_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitSidecar_div_27ca1239_0", props.left?.className].filter(Boolean).join(" ")}>
              {props.left?.children !== undefined ? props.left.children : (<>
                {props.title}
              </>)}
            </_leftTag>
            {props.close}
          </>)}
        </_headTag>
        <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitSidecar_div_38b47029_0", props.body?.className].filter(Boolean).join(" ")}>
          {props.body?.children !== undefined ? props.body.children : (<>
            {props.children}
          </>)}
        </_bodyTag>
        {props.footer}
      </>)}
    </_rootTag>
  );
});

export type KitSidecarProps = BaseKitSidecarProps;
export const KitSidecar = React.memo(_KitSidecar);

export type BaseKitModalProps = {
  size?: "sm" | "md" | "lg";
  noFooter?: boolean;
  close?: React.ReactNode;
  footerLeft?: React.ReactNode;
  footerRight?: React.ReactNode;
  title?: React.ReactNode;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  foot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  right?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "body" | "children" | "className" | "close" | "foot" | "footerLeft" | "footerRight" | "head" | "left" | "noFooter" | "pcStyle" | "right" | "root" | "size" | "style" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitModal = React.forwardRef<HTMLElement, BaseKitModalProps>(function _KitModal(props, ref) {
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _footTag = (props.foot?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _rightTag = (props.right?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitModal_div_59e78380_0", `v-${props.size ?? "sm"}`, props.noFooter ? "v-noFooter" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "body", "children", "className", "close", "foot", "footerLeft", "footerRight", "head", "left", "noFooter", "pcStyle", "right", "root", "size", "style", "title"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitModal_div_0c0e8f0b_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitModal_div_49a29c0a_0", props.left?.className].filter(Boolean).join(" ")}>
              {props.left?.children !== undefined ? props.left.children : (<>
                {props.title}
              </>)}
            </_leftTag>
            {props.close}
          </>)}
        </_headTag>
        <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitModal_div_6137c5cd_0", props.body?.className].filter(Boolean).join(" ")}>
          {props.body?.children !== undefined ? props.body.children : (<>
            {props.children}
          </>)}
        </_bodyTag>
        <_footTag {..._omit(props.foot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitModal_div_25e0ac11_0", props.foot?.className].filter(Boolean).join(" ")}>
          {props.foot?.children !== undefined ? props.foot.children : (<>
            {props.footerLeft}
            <_rightTag {..._omit(props.right as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitModal_div_ef243e1b_0", props.right?.className].filter(Boolean).join(" ")}>
              {props.right?.children !== undefined ? props.right.children : (<>
                {props.footerRight}
              </>)}
            </_rightTag>
          </>)}
        </_footTag>
      </>)}
    </_rootTag>
  );
});

export type KitModalProps = BaseKitModalProps;
export const KitModal = React.memo(_KitModal);

export type BaseKitBannerProps = {
  tone?: "neutral" | "accent" | "prop" | "warn";
  action?: React.ReactNode;
  icon?: React.ReactNode;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "action" | "children" | "className" | "icon" | "left" | "pcStyle" | "root" | "style" | "tone"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitBanner = React.forwardRef<HTMLElement, BaseKitBannerProps>(function _KitBanner(props, ref) {
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitBanner_div_1025e8a7_0", `v-${props.tone ?? "neutral"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "action", "children", "className", "icon", "left", "pcStyle", "root", "style", "tone"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitBanner_div_b72b39fb_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            {props.icon}
            {props.children}
          </>)}
        </_leftTag>
        {props.action}
      </>)}
    </_rootTag>
  );
});

export type KitBannerProps = BaseKitBannerProps;
export const KitBanner = React.memo(_KitBanner);

export type BaseKitToastProps = {
  tone?: "neutral" | "live" | "warn";
  action?: React.ReactNode;
  icon?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "action" | "children" | "className" | "icon" | "pcStyle" | "root" | "style" | "tone"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitToast = React.forwardRef<HTMLElement, BaseKitToastProps>(function _KitToast(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitToast_div_e17fe036_0", `v-${props.tone ?? "neutral"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "action", "children", "className", "icon", "pcStyle", "root", "style", "tone"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.icon}
        {props.children}
        {props.action}
      </>)}
    </_rootTag>
  );
});

export type KitToastProps = BaseKitToastProps;
export const KitToast = React.memo(_KitToast);

export type BaseKitMatrixCellProps = {
  role?: "body" | "header" | "token";
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "role" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitMatrixCell = React.forwardRef<HTMLElement, BaseKitMatrixCellProps>(function _KitMatrixCell(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitMatrixCell_div_f8010658_0", `v-${props.role ?? "body"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "role", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitMatrixCellProps = BaseKitMatrixCellProps;
export const KitMatrixCell = React.memo(_KitMatrixCell);

export type BaseKitProjectCardProps = {
  active?: boolean;
  badge?: React.ReactNode;
  meta?: React.ReactNode;
  preview?: React.ReactNode;
  title?: React.ReactNode;
  copy?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  foot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  thumb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "badge" | "children" | "className" | "copy" | "foot" | "meta" | "pcStyle" | "preview" | "root" | "style" | "thumb" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitProjectCard = React.forwardRef<HTMLElement, BaseKitProjectCardProps>(function _KitProjectCard(props, ref) {
  const _copyTag = (props.copy?.as ?? "div") as React.ElementType;
  const _footTag = (props.foot?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _thumbTag = (props.thumb?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitProjectCard_div_ae2130d6_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "badge", "children", "className", "copy", "foot", "meta", "pcStyle", "preview", "root", "style", "thumb", "title"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_thumbTag {..._omit(props.thumb as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitProjectCard_div_e422ba7a_0", props.thumb?.className].filter(Boolean).join(" ")}>
          {props.thumb?.children !== undefined ? props.thumb.children : (<>
            {props.preview}
          </>)}
        </_thumbTag>
        <_footTag {..._omit(props.foot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitProjectCard_div_1281698a_0", props.foot?.className].filter(Boolean).join(" ")}>
          {props.foot?.children !== undefined ? props.foot.children : (<>
            <_copyTag {..._omit(props.copy as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitProjectCard_div_253d1a2b_0", props.copy?.className].filter(Boolean).join(" ")}>
              {props.copy?.children !== undefined ? props.copy.children : (<>
                {props.title}
                {props.meta}
              </>)}
            </_copyTag>
            {props.badge}
          </>)}
        </_footTag>
      </>)}
    </_rootTag>
  );
});

export type KitProjectCardProps = BaseKitProjectCardProps;
export const KitProjectCard = React.memo(_KitProjectCard);

export type BaseKitWindowBarProps = {
  left?: React.ReactNode;
  right?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "left" | "pcStyle" | "right" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitWindowBar = React.forwardRef<HTMLElement, BaseKitWindowBarProps>(function _KitWindowBar(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitWindowBar_div_d7a1dde4_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "left", "pcStyle", "right", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <div className="_pc_KitWindowBar_div_d2cbf0dd_0">
          {props.left}
        </div>
        <div className="_pc_KitWindowBar_div_c60fabd6_0">
          {props.right}
        </div>
      </>)}
    </_rootTag>
  );
});

export type KitWindowBarProps = BaseKitWindowBarProps;
export const KitWindowBar = React.memo(_KitWindowBar);

