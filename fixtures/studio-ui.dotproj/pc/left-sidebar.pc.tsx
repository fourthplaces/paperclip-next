import React from "react";
import "./tokens.pc.css";
import "./left-sidebar.pc.css";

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

export type BaseSidebarTabBarProps = {
  actions?: React.ReactNode;
  tabs?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "children" | "className" | "pcStyle" | "root" | "style" | "tabs"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SidebarTabBar = React.forwardRef<HTMLElement, BaseSidebarTabBarProps>(function _SidebarTabBar(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_SidebarTabBar_div_49c206fc_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "children", "className", "pcStyle", "root", "style", "tabs"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <div className="_pc_SidebarTabBar_div_fc7be859_0">
          {props.tabs}
        </div>
        {props.actions}
      </>)}
    </_rootTag>
  );
});

export type SidebarTabBarProps = BaseSidebarTabBarProps;
export const SidebarTabBar = React.memo(_SidebarTabBar);

export type BaseSidebarTabProps = {
  active?: boolean;
  hovered?: boolean;
  count?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "count" | "hovered" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _SidebarTab = React.forwardRef<HTMLButtonElement, BaseSidebarTabProps>(function _SidebarTab(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_SidebarTab_button_f58cfcd2_0", props.active ? "v-active" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "count", "hovered", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
        {props.count}
      </>)}
    </_rootTag>
  );
});

export type SidebarTabProps = BaseSidebarTabProps;
export const SidebarTab = React.memo(_SidebarTab);

export type BaseComponentDrillBarProps = {
  action?: React.ReactNode;
  back?: React.ReactNode;
  icon?: React.ReactNode;
  title?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "action" | "back" | "children" | "className" | "icon" | "pcStyle" | "root" | "style" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ComponentDrillBar = React.forwardRef<HTMLElement, BaseComponentDrillBarProps>(function _ComponentDrillBar(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_ComponentDrillBar_div_9d51ce41_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "action", "back", "children", "className", "icon", "pcStyle", "root", "style", "title"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.back}
        {props.icon}
        <span className="_pc_ComponentDrillBar_span_7c7913e8_0">
          {props.title}
        </span>
        {props.action}
      </>)}
    </_rootTag>
  );
});

export type ComponentDrillBarProps = BaseComponentDrillBarProps;
export const ComponentDrillBar = React.memo(_ComponentDrillBar);

export type BaseLayerRowProps = {
  depth?: string | number;
  kind?: "canvas" | "component" | "instance" | "slot" | "insert" | "element" | "text" | "plane" | "state" | "pass" | "mask" | "input" | "entity";
  selected?: boolean;
  activeCanvas?: boolean;
  emptySlot?: boolean;
  dim?: boolean;
  drop?: "none" | "before" | "inside" | "after";
  hovered?: boolean;
  focused?: boolean;
  actions?: React.ReactNode;
  badge?: React.ReactNode;
  chevron?: React.ReactNode;
  extra?: React.ReactNode;
  guides?: React.ReactNode;
  icon?: React.ReactNode;
  dropLine?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  label?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "activeCanvas" | "badge" | "chevron" | "children" | "className" | "depth" | "dim" | "drop" | "dropLine" | "emptySlot" | "extra" | "focused" | "guides" | "hovered" | "icon" | "kind" | "label" | "pcStyle" | "root" | "selected" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _LayerRow = React.forwardRef<HTMLElement, BaseLayerRowProps>(function _LayerRow(props, ref) {
  const _dropLineTag = (props.dropLine?.as ?? "div") as React.ElementType;
  const _labelTag = (props.label?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_LayerRow_div_03130d5d_0", `v-${props.kind ?? "canvas"}`, props.selected ? "v-selected" : "", props.activeCanvas ? "v-activeCanvas" : "", props.emptySlot ? "v-emptySlot" : "", props.dim ? "v-dim" : "", `v-${props.drop ?? "none"}`, props.hovered ? "v-hovered" : "", props.focused ? "v-focused" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.depth !== undefined ? { "--pc-depth": props.depth } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "activeCanvas", "badge", "chevron", "children", "className", "depth", "dim", "drop", "dropLine", "emptySlot", "extra", "focused", "guides", "hovered", "icon", "kind", "label", "pcStyle", "root", "selected", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_dropLineTag {..._omit(props.dropLine as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_LayerRow_div_772b4c02_0", props.dropLine?.className].filter(Boolean).join(" ")} />
        {props.guides}
        {props.chevron}
        {props.icon}
        <_labelTag {..._omit(props.label as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_LayerRow_span_3fa9566c_0", props.label?.className].filter(Boolean).join(" ")}>
          {props.label?.children !== undefined ? props.label.children : (<>
            {props.children}
          </>)}
        </_labelTag>
        {props.extra}
        {props.badge}
        <div className="_pc_LayerRow_div_012bf0b0_0">
          {props.actions}
        </div>
      </>)}
    </_rootTag>
  );
});

export type LayerRowProps = BaseLayerRowProps;
export const LayerRow = React.memo(_LayerRow);

export type BaseComponentDefRowProps = {
  hovered?: boolean;
  focused?: boolean;
  actions?: React.ReactNode;
  icon?: React.ReactNode;
  meta?: React.ReactNode;
  label?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "children" | "className" | "focused" | "hovered" | "icon" | "label" | "meta" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ComponentDefRow = React.forwardRef<HTMLElement, BaseComponentDefRowProps>(function _ComponentDefRow(props, ref) {
  const _labelTag = (props.label?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_ComponentDefRow_div_df8d618e_0", props.hovered ? "v-hovered" : "", props.focused ? "v-focused" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "children", "className", "focused", "hovered", "icon", "label", "meta", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.icon}
        <_labelTag {..._omit(props.label as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ComponentDefRow_span_334495f9_0", props.label?.className].filter(Boolean).join(" ")}>
          {props.label?.children !== undefined ? props.label.children : (<>
            {props.children}
          </>)}
        </_labelTag>
        {props.meta}
        <div className="_pc_ComponentDefRow_div_a5bdc42b_0">
          {props.actions}
        </div>
      </>)}
    </_rootTag>
  );
});

export type ComponentDefRowProps = BaseComponentDefRowProps;
export const ComponentDefRow = React.memo(_ComponentDefRow);

export type BaseRowIconActionProps = {
  tone?: "neutral" | "slot" | "danger";
  hovered?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "hovered" | "pcStyle" | "root" | "style" | "tone"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RowIconAction = React.forwardRef<HTMLButtonElement, BaseRowIconActionProps>(function _RowIconAction(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_RowIconAction_button_4457a94c_0", `v-${props.tone ?? "neutral"}`, props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "hovered", "pcStyle", "root", "style", "tone"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type RowIconActionProps = BaseRowIconActionProps;
export const RowIconAction = React.memo(_RowIconAction);

export type BaseComponentGroupHeadingProps = {
  count?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "count" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ComponentGroupHeading = React.forwardRef<HTMLElement, BaseComponentGroupHeadingProps>(function _ComponentGroupHeading(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_ComponentGroupHeading_div_d516ea2c_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "count", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
        {props.count}
      </>)}
    </_rootTag>
  );
});

export type ComponentGroupHeadingProps = BaseComponentGroupHeadingProps;
export const ComponentGroupHeading = React.memo(_ComponentGroupHeading);

export type BaseComponentPreviewCardProps = {
  dragging?: boolean;
  global?: boolean;
  hovered?: boolean;
  actions?: React.ReactNode;
  icon?: React.ReactNode;
  meta?: React.ReactNode;
  preview?: React.ReactNode;
  footer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  info?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  name?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  previewWell?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sub?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "children" | "className" | "dragging" | "footer" | "global" | "hovered" | "icon" | "info" | "meta" | "name" | "pcStyle" | "preview" | "previewWell" | "root" | "style" | "sub"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ComponentPreviewCard = React.forwardRef<HTMLElement, BaseComponentPreviewCardProps>(function _ComponentPreviewCard(props, ref) {
  const _footerTag = (props.footer?.as ?? "div") as React.ElementType;
  const _infoTag = (props.info?.as ?? "div") as React.ElementType;
  const _nameTag = (props.name?.as ?? "span") as React.ElementType;
  const _previewWellTag = (props.previewWell?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _subTag = (props.sub?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_ComponentPreviewCard_div_854083fd_0", props.dragging ? "v-dragging" : "", props.global ? "v-global" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "children", "className", "dragging", "footer", "global", "hovered", "icon", "info", "meta", "name", "pcStyle", "preview", "previewWell", "root", "style", "sub"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_previewWellTag {..._omit(props.previewWell as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ComponentPreviewCard_div_3c6a9fd7_0", props.previewWell?.className].filter(Boolean).join(" ")}>
          {props.previewWell?.children !== undefined ? props.previewWell.children : (<>
            {props.preview}
          </>)}
        </_previewWellTag>
        <_footerTag {..._omit(props.footer as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ComponentPreviewCard_div_87a347ca_0", props.footer?.className].filter(Boolean).join(" ")}>
          {props.footer?.children !== undefined ? props.footer.children : (<>
            {props.icon}
            <_infoTag {..._omit(props.info as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ComponentPreviewCard_div_ab236455_0", props.info?.className].filter(Boolean).join(" ")}>
              {props.info?.children !== undefined ? props.info.children : (<>
                <_nameTag {..._omit(props.name as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ComponentPreviewCard_span_9a1110f9_0", props.name?.className].filter(Boolean).join(" ")}>
                  {props.name?.children !== undefined ? props.name.children : (<>
                    {props.children}
                  </>)}
                </_nameTag>
                <_subTag {..._omit(props.sub as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ComponentPreviewCard_div_5c15f26d_0", props.sub?.className].filter(Boolean).join(" ")}>
                  {props.sub?.children !== undefined ? props.sub.children : (<>
                    {props.meta}
                  </>)}
                </_subTag>
              </>)}
            </_infoTag>
            <div className="_pc_ComponentPreviewCard_div_138c2694_0">
              {props.actions}
            </div>
          </>)}
        </_footerTag>
      </>)}
    </_rootTag>
  );
});

export type ComponentPreviewCardProps = BaseComponentPreviewCardProps;
export const ComponentPreviewCard = React.memo(_ComponentPreviewCard);

export type BaseFileNavSearchProps = {
  focused?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "$$scopeClassName" | "children" | "className" | "focused" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _FileNavSearch = React.forwardRef<HTMLInputElement, BaseFileNavSearchProps>(function _FileNavSearch(props, ref) {
  const _rootTag = (props.root?.as ?? "input") as React.ElementType;
  const rootClasses = ["_pc_FileNavSearch_input_4906b73e_0", props.focused ? "v-focused" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="text" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "focused", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }} />
  );
});

export type FileNavSearchProps = BaseFileNavSearchProps;
export const FileNavSearch = React.memo(_FileNavSearch);

export type BaseFileNavRowProps = {
  depth?: string | number;
  kind?: "folder" | "file" | "component" | "token" | "mixin";
  active?: boolean;
  preselected?: boolean;
  hovered?: boolean;
  focused?: boolean;
  actions?: React.ReactNode;
  chevron?: React.ReactNode;
  guides?: React.ReactNode;
  icon?: React.ReactNode;
  meta?: React.ReactNode;
  glyph?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  label?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "active" | "chevron" | "children" | "className" | "depth" | "focused" | "glyph" | "guides" | "hovered" | "icon" | "kind" | "label" | "meta" | "pcStyle" | "preselected" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _FileNavRow = React.forwardRef<HTMLElement, BaseFileNavRowProps>(function _FileNavRow(props, ref) {
  const _glyphTag = (props.glyph?.as ?? "span") as React.ElementType;
  const _labelTag = (props.label?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_FileNavRow_div_9ddf544f_0", `v-${props.kind ?? "folder"}`, props.active ? "v-active" : "", props.preselected ? "v-preselected" : "", props.hovered ? "v-hovered" : "", props.focused ? "v-focused" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.depth !== undefined ? { "--pc-depth": props.depth } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "active", "chevron", "children", "className", "depth", "focused", "glyph", "guides", "hovered", "icon", "kind", "label", "meta", "pcStyle", "preselected", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.guides}
        {props.chevron}
        <_glyphTag {..._omit(props.glyph as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FileNavRow_span_f94f64ee_0", props.glyph?.className].filter(Boolean).join(" ")}>
          {props.glyph?.children !== undefined ? props.glyph.children : (<>
            {props.icon}
          </>)}
        </_glyphTag>
        <_labelTag {..._omit(props.label as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_FileNavRow_span_1dbd89de_0", props.label?.className].filter(Boolean).join(" ")}>
          {props.label?.children !== undefined ? props.label.children : (<>
            {props.children}
          </>)}
        </_labelTag>
        <span className="_pc_FileNavRow_span_8440ea65_0">
          {props.meta}
        </span>
        <div className="_pc_FileNavRow_div_cf981a46_0">
          {props.actions}
        </div>
      </>)}
    </_rootTag>
  );
});

export type FileNavRowProps = BaseFileNavRowProps;
export const FileNavRow = React.memo(_FileNavRow);

