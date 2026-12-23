import React from "react";
import "./tokens.pc.css";
import "./quick-find.pc.css";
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

export type BaseQfSectionRowProps = {
  title?: string;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfSectionRow = React.forwardRef<HTMLElement, BaseQfSectionRowProps>(function _QfSectionRow(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_QfSectionRow_div_177f2caf_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style", "title"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.title ?? "RESULTS"}
      </>)}
    </_rootTag>
  );
});

export type QfSectionRowProps = BaseQfSectionRowProps;
export const QfSectionRow = React.memo(_QfSectionRow);

export type BaseQfComponentRowProps = {
  itemId?: string;
  name?: string;
  subtitle?: string;
  active?: boolean;
  canUse?: boolean;
  hovered?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  onHovered?: () => void;
  hoveredDisabled?: boolean;
  onUsed?: () => void;
  usedDisabled?: boolean;
  iconWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  right?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  subText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  useBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "canUse" | "children" | "className" | "hovered" | "hoveredDisabled" | "iconWrap" | "itemId" | "left" | "name" | "nameText" | "onHovered" | "onSelected" | "onUsed" | "pcStyle" | "right" | "root" | "selectedDisabled" | "style" | "subText" | "subtitle" | "useBtn" | "usedDisabled"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfComponentRow = React.forwardRef<HTMLElement, BaseQfComponentRowProps>(function _QfComponentRow(props, ref) {
  const _iconWrapTag = (props.iconWrap?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _nameTextTag = (props.nameText?.as ?? "span") as React.ElementType;
  const _rightTag = (props.right?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _subTextTag = (props.subText?.as ?? "span") as React.ElementType;
  const _useBtnTag = (props.useBtn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_QfComponentRow_div_f1547f93_0", props.active ? "v-active" : "", props.canUse ? "v-canUse" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-selected={props.active ? "true" : "false"} data-dw-drag-id={props.itemId ?? ""} draggable="true" role="option" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "canUse", "children", "className", "hovered", "hoveredDisabled", "iconWrap", "itemId", "left", "name", "nameText", "onHovered", "onSelected", "onUsed", "pcStyle", "right", "root", "selectedDisabled", "style", "subText", "subtitle", "useBtn", "usedDisabled"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfComponentRow_div_d80c99e7_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            <_iconWrapTag {..._omit(props.iconWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfComponentRow_span_616fc485_0", props.iconWrap?.className].filter(Boolean).join(" ")}>
              {props.iconWrap?.children !== undefined ? props.iconWrap.children : (<>
                <icons.IconComponent $$scopeClassName="_pc_inst_53395296_0" size="xs" />
              </>)}
            </_iconWrapTag>
            <_nameTextTag {..._omit(props.nameText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfComponentRow_span_917f25c8_0", props.nameText?.className].filter(Boolean).join(" ")}>
              {props.nameText?.children !== undefined ? props.nameText.children : (<>
                {props.name ?? "Component"}
              </>)}
            </_nameTextTag>
          </>)}
        </_leftTag>
        <_rightTag {..._omit(props.right as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfComponentRow_div_ef6d4798_0", props.right?.className].filter(Boolean).join(" ")}>
          {props.right?.children !== undefined ? props.right.children : (<>
            <_subTextTag {..._omit(props.subText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfComponentRow_span_79d74c63_0", props.subText?.className].filter(Boolean).join(" ")}>
              {props.subText?.children !== undefined ? props.subText.children : (<>
                {props.subtitle ?? ""}
              </>)}
            </_subTextTag>
            <_useBtnTag aria-label="Insert instance" title="Insert instance (⌘↵)" type="button" onClick={() => { if (!props.usedDisabled) props.onUsed?.(); }} disabled={Boolean(props.usedDisabled)} {..._omit(props.useBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfComponentRow_button_b8ba434b_0", props.useBtn?.className].filter(Boolean).join(" ")}>
              {props.useBtn?.children !== undefined ? props.useBtn.children : (<>
                <icons.IconPlus $$scopeClassName="_pc_inst_62f1ca80_0" size="xs" />
              </>)}
            </_useBtnTag>
          </>)}
        </_rightTag>
      </>)}
    </_rootTag>
  );
});

export type QfComponentRowProps = BaseQfComponentRowProps;
export const QfComponentRow = React.memo(_QfComponentRow);

export type BaseQfFileRowProps = {
  name?: string;
  subtitle?: string;
  active?: boolean;
  hovered?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  onHovered?: () => void;
  hoveredDisabled?: boolean;
  iconWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  subText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "children" | "className" | "hovered" | "hoveredDisabled" | "iconWrap" | "left" | "name" | "nameText" | "onHovered" | "onSelected" | "pcStyle" | "root" | "selectedDisabled" | "style" | "subText" | "subtitle"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfFileRow = React.forwardRef<HTMLElement, BaseQfFileRowProps>(function _QfFileRow(props, ref) {
  const _iconWrapTag = (props.iconWrap?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _nameTextTag = (props.nameText?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _subTextTag = (props.subText?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_QfFileRow_div_ddc5894a_0", props.active ? "v-active" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-selected={props.active ? "true" : "false"} role="option" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "hovered", "hoveredDisabled", "iconWrap", "left", "name", "nameText", "onHovered", "onSelected", "pcStyle", "root", "selectedDisabled", "style", "subText", "subtitle"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfFileRow_div_3a3079b9_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            <_iconWrapTag {..._omit(props.iconWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfFileRow_span_3d365070_0", props.iconWrap?.className].filter(Boolean).join(" ")}>
              {props.iconWrap?.children !== undefined ? props.iconWrap.children : (<>
                <icons.IconFile $$scopeClassName="_pc_inst_944145d5_0" size="xs" />
              </>)}
            </_iconWrapTag>
            <_nameTextTag {..._omit(props.nameText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfFileRow_span_fa4cf449_0", props.nameText?.className].filter(Boolean).join(" ")}>
              {props.nameText?.children !== undefined ? props.nameText.children : (<>
                {props.name ?? "page.pc"}
              </>)}
            </_nameTextTag>
          </>)}
        </_leftTag>
        <_subTextTag {..._omit(props.subText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfFileRow_span_2060b6ba_0", props.subText?.className].filter(Boolean).join(" ")}>
          {props.subText?.children !== undefined ? props.subText.children : (<>
            {props.subtitle ?? ""}
          </>)}
        </_subTextTag>
      </>)}
    </_rootTag>
  );
});

export type QfFileRowProps = BaseQfFileRowProps;
export const QfFileRow = React.memo(_QfFileRow);

export type BaseQfFolderRowProps = {
  name?: string;
  subtitle?: string;
  active?: boolean;
  hovered?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  onHovered?: () => void;
  hoveredDisabled?: boolean;
  iconWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  openIconWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  subText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "children" | "className" | "hovered" | "hoveredDisabled" | "iconWrap" | "left" | "name" | "nameText" | "onHovered" | "onSelected" | "openIconWrap" | "pcStyle" | "root" | "selectedDisabled" | "style" | "subText" | "subtitle"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfFolderRow = React.forwardRef<HTMLElement, BaseQfFolderRowProps>(function _QfFolderRow(props, ref) {
  const _iconWrapTag = (props.iconWrap?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _nameTextTag = (props.nameText?.as ?? "span") as React.ElementType;
  const _openIconWrapTag = (props.openIconWrap?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _subTextTag = (props.subText?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_QfFolderRow_div_75f1ef40_0", props.active ? "v-active" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-selected={props.active ? "true" : "false"} role="option" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "hovered", "hoveredDisabled", "iconWrap", "left", "name", "nameText", "onHovered", "onSelected", "openIconWrap", "pcStyle", "root", "selectedDisabled", "style", "subText", "subtitle"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfFolderRow_div_1e562959_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            <_iconWrapTag {..._omit(props.iconWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfFolderRow_span_a3256e48_0", props.iconWrap?.className].filter(Boolean).join(" ")}>
              {props.iconWrap?.children !== undefined ? props.iconWrap.children : (<>
                <icons.IconFolder $$scopeClassName="_pc_inst_cc118927_0" size="xs" />
              </>)}
            </_iconWrapTag>
            <_openIconWrapTag {..._omit(props.openIconWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfFolderRow_span_e0c2998c_0", props.openIconWrap?.className].filter(Boolean).join(" ")}>
              {props.openIconWrap?.children !== undefined ? props.openIconWrap.children : (<>
                <icons.IconFolderOpen $$scopeClassName="_pc_inst_a3c631f8_0" size="xs" />
              </>)}
            </_openIconWrapTag>
            <_nameTextTag {..._omit(props.nameText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfFolderRow_span_282ba001_0", props.nameText?.className].filter(Boolean).join(" ")}>
              {props.nameText?.children !== undefined ? props.nameText.children : (<>
                {props.name ?? "pc"}
              </>)}
            </_nameTextTag>
          </>)}
        </_leftTag>
        <_subTextTag {..._omit(props.subText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfFolderRow_span_eafc7f1a_0", props.subText?.className].filter(Boolean).join(" ")}>
          {props.subText?.children !== undefined ? props.subText.children : (<>
            {props.subtitle ?? ""}
          </>)}
        </_subTextTag>
      </>)}
    </_rootTag>
  );
});

export type QfFolderRowProps = BaseQfFolderRowProps;
export const QfFolderRow = React.memo(_QfFolderRow);

export type BaseQfTokenRowProps = {
  name?: string;
  valueLabel?: string;
  swatchBg?: string;
  active?: boolean;
  hasColor?: boolean;
  canUse?: boolean;
  hovered?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  onHovered?: () => void;
  hoveredDisabled?: boolean;
  onUsed?: () => void;
  usedDisabled?: boolean;
  iconWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  right?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  swatch?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  useBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  valText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "canUse" | "children" | "className" | "hasColor" | "hovered" | "hoveredDisabled" | "iconWrap" | "left" | "name" | "nameText" | "onHovered" | "onSelected" | "onUsed" | "pcStyle" | "right" | "root" | "selectedDisabled" | "style" | "swatch" | "swatchBg" | "useBtn" | "usedDisabled" | "valText" | "valueLabel"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfTokenRow = React.forwardRef<HTMLElement, BaseQfTokenRowProps>(function _QfTokenRow(props, ref) {
  const _iconWrapTag = (props.iconWrap?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _nameTextTag = (props.nameText?.as ?? "span") as React.ElementType;
  const _rightTag = (props.right?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _swatchTag = (props.swatch?.as ?? "span") as React.ElementType;
  const _useBtnTag = (props.useBtn?.as ?? "button") as React.ElementType;
  const _valTextTag = (props.valText?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_QfTokenRow_div_837ceb59_0", props.active ? "v-active" : "", props.hasColor ? "v-hasColor" : "", props.canUse ? "v-canUse" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.swatchBg !== undefined ? { "--pc-swatchBg": props.swatchBg } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-selected={props.active ? "true" : "false"} role="option" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "canUse", "children", "className", "hasColor", "hovered", "hoveredDisabled", "iconWrap", "left", "name", "nameText", "onHovered", "onSelected", "onUsed", "pcStyle", "right", "root", "selectedDisabled", "style", "swatch", "swatchBg", "useBtn", "usedDisabled", "valText", "valueLabel"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfTokenRow_div_a6fd8f12_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            <_swatchTag {..._omit(props.swatch as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_QfTokenRow_span_9417861c_0", props.swatch?.className].filter(Boolean).join(" ")} />
            <_iconWrapTag {..._omit(props.iconWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfTokenRow_span_e78a91a1_0", props.iconWrap?.className].filter(Boolean).join(" ")}>
              {props.iconWrap?.children !== undefined ? props.iconWrap.children : (<>
                <icons.IconToken $$scopeClassName="_pc_inst_1c8c0d36_0" size="xs" />
              </>)}
            </_iconWrapTag>
            <_nameTextTag {..._omit(props.nameText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfTokenRow_span_600f04dc_0", props.nameText?.className].filter(Boolean).join(" ")}>
              {props.nameText?.children !== undefined ? props.nameText.children : (<>
                {props.name ?? "accent"}
              </>)}
            </_nameTextTag>
          </>)}
        </_leftTag>
        <_rightTag {..._omit(props.right as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfTokenRow_div_56c5993f_0", props.right?.className].filter(Boolean).join(" ")}>
          {props.right?.children !== undefined ? props.right.children : (<>
            <_valTextTag {..._omit(props.valText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfTokenRow_span_5f9ba530_0", props.valText?.className].filter(Boolean).join(" ")}>
              {props.valText?.children !== undefined ? props.valText.children : (<>
                {props.valueLabel ?? "#85aed1"}
              </>)}
            </_valTextTag>
            <_useBtnTag aria-label="Apply token" title="Apply token (⌘↵)" type="button" onClick={() => { if (!props.usedDisabled) props.onUsed?.(); }} disabled={Boolean(props.usedDisabled)} {..._omit(props.useBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfTokenRow_button_a628d8c5_0", props.useBtn?.className].filter(Boolean).join(" ")}>
              {props.useBtn?.children !== undefined ? props.useBtn.children : (<>
                <icons.IconPlus $$scopeClassName="_pc_inst_67b8761b_0" size="xs" />
              </>)}
            </_useBtnTag>
          </>)}
        </_rightTag>
      </>)}
    </_rootTag>
  );
});

export type QfTokenRowProps = BaseQfTokenRowProps;
export const QfTokenRow = React.memo(_QfTokenRow);

export type BaseQfCommandRowProps = {
  name?: string;
  statusBadge?: string;
  active?: boolean;
  statusActive?: boolean;
  hasBadge?: boolean;
  hovered?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  onHovered?: () => void;
  hoveredDisabled?: boolean;
  badge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  iconWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "badge" | "children" | "className" | "hasBadge" | "hovered" | "hoveredDisabled" | "iconWrap" | "left" | "name" | "nameText" | "onHovered" | "onSelected" | "pcStyle" | "root" | "selectedDisabled" | "statusActive" | "statusBadge" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfCommandRow = React.forwardRef<HTMLElement, BaseQfCommandRowProps>(function _QfCommandRow(props, ref) {
  const _badgeTag = (props.badge?.as ?? "span") as React.ElementType;
  const _iconWrapTag = (props.iconWrap?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _nameTextTag = (props.nameText?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_QfCommandRow_div_37757849_0", props.active ? "v-active" : "", props.statusActive ? "v-statusActive" : "", props.hasBadge ? "v-hasBadge" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-selected={props.active ? "true" : "false"} role="option" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "badge", "children", "className", "hasBadge", "hovered", "hoveredDisabled", "iconWrap", "left", "name", "nameText", "onHovered", "onSelected", "pcStyle", "root", "selectedDisabled", "statusActive", "statusBadge", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfCommandRow_div_4ec7a962_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            <_iconWrapTag {..._omit(props.iconWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfCommandRow_span_6f567634_0", props.iconWrap?.className].filter(Boolean).join(" ")}>
              {props.iconWrap?.children !== undefined ? props.iconWrap.children : (<>
                <icons.IconSliders $$scopeClassName="_pc_inst_62fc9724_0" size="xs" />
              </>)}
            </_iconWrapTag>
            <_nameTextTag {..._omit(props.nameText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfCommandRow_span_7ddb0f65_0", props.nameText?.className].filter(Boolean).join(" ")}>
              {props.nameText?.children !== undefined ? props.nameText.children : (<>
                {props.name ?? "AI Standards"}
              </>)}
            </_nameTextTag>
          </>)}
        </_leftTag>
        <_badgeTag {..._omit(props.badge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfCommandRow_span_53b60cd3_0", props.badge?.className].filter(Boolean).join(" ")}>
          {props.badge?.children !== undefined ? props.badge.children : (<>
            {props.statusBadge ?? ""}
          </>)}
        </_badgeTag>
      </>)}
    </_rootTag>
  );
});

export type QfCommandRowProps = BaseQfCommandRowProps;
export const QfCommandRow = React.memo(_QfCommandRow);

export type BaseQfPreviewEmptyProps = {
  icon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  label?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "icon" | "label" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfPreviewEmpty = React.forwardRef<HTMLElement, BaseQfPreviewEmptyProps>(function _QfPreviewEmpty(props, ref) {
  const _iconTag = (props.icon?.as ?? "span") as React.ElementType;
  const _labelTag = (props.label?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_QfPreviewEmpty_div_1224e163_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "icon", "label", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_iconTag {..._omit(props.icon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewEmpty_span_1e647079_0", props.icon?.className].filter(Boolean).join(" ")}>
          {props.icon?.children !== undefined ? props.icon.children : (<>
            <icons.IconSearch $$scopeClassName="_pc_inst_3725d36d_0" size="md" />
          </>)}
        </_iconTag>
        <_labelTag {..._omit(props.label as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewEmpty_span_f321c096_0", props.label?.className].filter(Boolean).join(" ")}>
          {props.label?.children !== undefined ? props.label.children : (<>
            Search components, files, tokens, or press Tab to ask AI
          </>)}
        </_labelTag>
      </>)}
    </_rootTag>
  );
});

export type QfPreviewEmptyProps = BaseQfPreviewEmptyProps;
export const QfPreviewEmpty = React.memo(_QfPreviewEmpty);

export type BaseQfPreviewAiProps = {
  promptText?: string;
  buttonLabel?: string;
  onSendPrompt?: () => void;
  sendPromptDisabled?: boolean;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  card?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  heading?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  submitBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "body" | "buttonLabel" | "card" | "children" | "className" | "head" | "heading" | "onSendPrompt" | "pcStyle" | "promptText" | "root" | "sendPromptDisabled" | "style" | "submitBtn"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfPreviewAi = React.forwardRef<HTMLElement, BaseQfPreviewAiProps>(function _QfPreviewAi(props, ref) {
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _cardTag = (props.card?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _headingTag = (props.heading?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _submitBtnTag = (props.submitBtn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_QfPreviewAi_div_e7ff9742_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "body", "buttonLabel", "card", "children", "className", "head", "heading", "onSendPrompt", "pcStyle", "promptText", "root", "sendPromptDisabled", "style", "submitBtn"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_cardTag {..._omit(props.card as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewAi_div_83e26128_0", props.card?.className].filter(Boolean).join(" ")}>
          {props.card?.children !== undefined ? props.card.children : (<>
            <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewAi_div_111673bf_0", props.head?.className].filter(Boolean).join(" ")}>
              {props.head?.children !== undefined ? props.head.children : (<>
                <icons.IconSparkles $$scopeClassName="_pc_inst_899b2530_0" size="sm" />
                <_headingTag {..._omit(props.heading as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewAi_span_53e5b737_0", props.heading?.className].filter(Boolean).join(" ")}>
                  {props.heading?.children !== undefined ? props.heading.children : (<>
                    Ask AI Designer
                  </>)}
                </_headingTag>
              </>)}
            </_headTag>
            <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewAi_div_eb516861_0", props.body?.className].filter(Boolean).join(" ")}>
              {props.body?.children !== undefined ? props.body.children : (<>
                {props.promptText ?? ""}
              </>)}
            </_bodyTag>
          </>)}
        </_cardTag>
        <_submitBtnTag type="button" onClick={() => { if (!props.sendPromptDisabled) props.onSendPrompt?.(); }} disabled={Boolean(props.sendPromptDisabled)} {..._omit(props.submitBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewAi_button_6c729319_0", props.submitBtn?.className].filter(Boolean).join(" ")}>
          {props.submitBtn?.children !== undefined ? props.submitBtn.children : (<>
            {props.buttonLabel ?? "Send to AI Designer"}
          </>)}
        </_submitBtnTag>
      </>)}
    </_rootTag>
  );
});

export type QfPreviewAiProps = BaseQfPreviewAiProps;
export const QfPreviewAi = React.memo(_QfPreviewAi);

export type BaseQfPreviewComponentProps = {
  itemId?: string;
  name?: string;
  path?: string;
  usageLabel?: string;
  previewImageUrl?: string;
  canUse?: boolean;
  hasPreviewImage?: boolean;
  onGoToSource?: () => void;
  goToSourceDisabled?: boolean;
  onInsertInstance?: () => void;
  insertInstanceDisabled?: boolean;
  actions?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  badge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  insertBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  k?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  liveImg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  meta?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  openBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  pathRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stage?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  title?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  usage?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  v?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "badge" | "canUse" | "children" | "className" | "goToSourceDisabled" | "hasPreviewImage" | "insertBtn" | "insertInstanceDisabled" | "itemId" | "k" | "liveImg" | "meta" | "name" | "onGoToSource" | "onInsertInstance" | "openBtn" | "path" | "pathRow" | "pcStyle" | "previewImageUrl" | "root" | "stage" | "style" | "title" | "usage" | "usageLabel" | "v"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfPreviewComponent = React.forwardRef<HTMLElement, BaseQfPreviewComponentProps>(function _QfPreviewComponent(props, ref) {
  const _actionsTag = (props.actions?.as ?? "div") as React.ElementType;
  const _badgeTag = (props.badge?.as ?? "span") as React.ElementType;
  const _insertBtnTag = (props.insertBtn?.as ?? "button") as React.ElementType;
  const _kTag = (props.k?.as ?? "span") as React.ElementType;
  const _liveImgTag = (props.liveImg?.as ?? "img") as React.ElementType;
  const _metaTag = (props.meta?.as ?? "div") as React.ElementType;
  const _openBtnTag = (props.openBtn?.as ?? "button") as React.ElementType;
  const _pathRowTag = (props.pathRow?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _stageTag = (props.stage?.as ?? "div") as React.ElementType;
  const _titleTag = (props.title?.as ?? "span") as React.ElementType;
  const _usageTag = (props.usage?.as ?? "span") as React.ElementType;
  const _vTag = (props.v?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_QfPreviewComponent_div_9436d425_0", props.canUse ? "v-canUse" : "", props.hasPreviewImage ? "v-hasPreviewImage" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "badge", "canUse", "children", "className", "goToSourceDisabled", "hasPreviewImage", "insertBtn", "insertInstanceDisabled", "itemId", "k", "liveImg", "meta", "name", "onGoToSource", "onInsertInstance", "openBtn", "path", "pathRow", "pcStyle", "previewImageUrl", "root", "stage", "style", "title", "usage", "usageLabel", "v"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_stageTag data-dw-drag-id={props.itemId ?? ""} draggable="true" {..._omit(props.stage as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewComponent_div_d6ae5dfe_0", props.stage?.className].filter(Boolean).join(" ")}>
          {props.stage?.children !== undefined ? props.stage.children : (<>
            <_liveImgTag alt={props.name ?? "Component"} data-testid="quick-find-component-preview-img" draggable="false" src={props.previewImageUrl ?? ""} {..._omit(props.liveImg as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_QfPreviewComponent_img_a6a3f9af_0", props.liveImg?.className].filter(Boolean).join(" ")} />
            <_badgeTag {..._omit(props.badge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewComponent_span_18002d0e_0", props.badge?.className].filter(Boolean).join(" ")}>
              {props.badge?.children !== undefined ? props.badge.children : (<>
                <icons.IconComponent $$scopeClassName="_pc_inst_cab58f44_0" size="xs" />
                <_titleTag {..._omit(props.title as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewComponent_span_909fa6c5_0", props.title?.className].filter(Boolean).join(" ")}>
                  {props.title?.children !== undefined ? props.title.children : (<>
                    {props.name ?? "Component"}
                  </>)}
                </_titleTag>
              </>)}
            </_badgeTag>
            <_usageTag {..._omit(props.usage as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewComponent_span_9c50680e_0", props.usage?.className].filter(Boolean).join(" ")}>
              {props.usage?.children !== undefined ? props.usage.children : (<>
                {props.usageLabel ?? ""}
              </>)}
            </_usageTag>
          </>)}
        </_stageTag>
        <_metaTag {..._omit(props.meta as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewComponent_div_0ef28285_0", props.meta?.className].filter(Boolean).join(" ")}>
          {props.meta?.children !== undefined ? props.meta.children : (<>
            <_pathRowTag {..._omit(props.pathRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewComponent_div_1f77b9d5_0", props.pathRow?.className].filter(Boolean).join(" ")}>
              {props.pathRow?.children !== undefined ? props.pathRow.children : (<>
                <_kTag {..._omit(props.k as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewComponent_span_dfe735bf_0", props.k?.className].filter(Boolean).join(" ")}>
                  {props.k?.children !== undefined ? props.k.children : (<>
                    Source
                  </>)}
                </_kTag>
                <_vTag {..._omit(props.v as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewComponent_span_f2e753a8_0", props.v?.className].filter(Boolean).join(" ")}>
                  {props.v?.children !== undefined ? props.v.children : (<>
                    {props.path ?? ""}
                  </>)}
                </_vTag>
              </>)}
            </_pathRowTag>
            <_actionsTag {..._omit(props.actions as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewComponent_div_1e63542b_0", props.actions?.className].filter(Boolean).join(" ")}>
              {props.actions?.children !== undefined ? props.actions.children : (<>
                <_openBtnTag type="button" onClick={() => { if (!props.goToSourceDisabled) props.onGoToSource?.(); }} disabled={Boolean(props.goToSourceDisabled)} {..._omit(props.openBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewComponent_button_107a4959_0", props.openBtn?.className].filter(Boolean).join(" ")}>
                  {props.openBtn?.children !== undefined ? props.openBtn.children : (<>
                    Go to definition
                  </>)}
                </_openBtnTag>
                <_insertBtnTag type="button" onClick={() => { if (!props.insertInstanceDisabled) props.onInsertInstance?.(); }} disabled={Boolean(props.insertInstanceDisabled)} {..._omit(props.insertBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewComponent_button_76703d8a_0", props.insertBtn?.className].filter(Boolean).join(" ")}>
                  {props.insertBtn?.children !== undefined ? props.insertBtn.children : (<>
                    Insert instance
                  </>)}
                </_insertBtnTag>
              </>)}
            </_actionsTag>
          </>)}
        </_metaTag>
      </>)}
    </_rootTag>
  );
});

export type QfPreviewComponentProps = BaseQfPreviewComponentProps;
export const QfPreviewComponent = React.memo(_QfPreviewComponent);

export type BaseQfExportRowProps = {
  name?: string;
  detail?: string;
  isComponent?: boolean;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  right?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "detail" | "isComponent" | "left" | "name" | "pcStyle" | "right" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfExportRow = React.forwardRef<HTMLElement, BaseQfExportRowProps>(function _QfExportRow(props, ref) {
  const _leftTag = (props.left?.as ?? "span") as React.ElementType;
  const _rightTag = (props.right?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_QfExportRow_div_d62ec91a_0", props.isComponent ? "v-isComponent" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "detail", "isComponent", "left", "name", "pcStyle", "right", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfExportRow_span_f09d3f8b_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            {props.name ?? "Button"}
          </>)}
        </_leftTag>
        <_rightTag {..._omit(props.right as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfExportRow_span_53c0bc94_0", props.right?.className].filter(Boolean).join(" ")}>
          {props.right?.children !== undefined ? props.right.children : (<>
            {props.detail ?? ""}
          </>)}
        </_rightTag>
      </>)}
    </_rootTag>
  );
});

export type QfExportRowProps = BaseQfExportRowProps;
export const QfExportRow = React.memo(_QfExportRow);

export type BaseQfPreviewFileProps = {
  name?: string;
  path?: string;
  targetBadge?: string;
  exportsHeading?: string;
  hasTarget?: boolean;
  exports?: React.ReactNode;
  onGoToSource?: () => void;
  goToSourceDisabled?: boolean;
  badge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  card?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  exportsList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fname?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  footer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  heading?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  openBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  p?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "badge" | "card" | "children" | "className" | "exports" | "exportsHeading" | "exportsList" | "fname" | "footer" | "goToSourceDisabled" | "hasTarget" | "head" | "heading" | "left" | "name" | "onGoToSource" | "openBtn" | "p" | "path" | "pcStyle" | "root" | "style" | "targetBadge"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfPreviewFile = React.forwardRef<HTMLElement, BaseQfPreviewFileProps>(function _QfPreviewFile(props, ref) {
  const _badgeTag = (props.badge?.as ?? "span") as React.ElementType;
  const _cardTag = (props.card?.as ?? "div") as React.ElementType;
  const _exportsListTag = (props.exportsList?.as ?? "div") as React.ElementType;
  const _fnameTag = (props.fname?.as ?? "span") as React.ElementType;
  const _footerTag = (props.footer?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _headingTag = (props.heading?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "span") as React.ElementType;
  const _openBtnTag = (props.openBtn?.as ?? "button") as React.ElementType;
  const _pTag = (props.p?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_QfPreviewFile_div_8dd54f0a_0", props.hasTarget ? "v-hasTarget" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "badge", "card", "children", "className", "exports", "exportsHeading", "exportsList", "fname", "footer", "goToSourceDisabled", "hasTarget", "head", "heading", "left", "name", "onGoToSource", "openBtn", "p", "path", "pcStyle", "root", "style", "targetBadge"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_cardTag {..._omit(props.card as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFile_div_e098e820_0", props.card?.className].filter(Boolean).join(" ")}>
          {props.card?.children !== undefined ? props.card.children : (<>
            <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFile_div_514155b1_0", props.head?.className].filter(Boolean).join(" ")}>
              {props.head?.children !== undefined ? props.head.children : (<>
                <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFile_span_079a3033_0", props.left?.className].filter(Boolean).join(" ")}>
                  {props.left?.children !== undefined ? props.left.children : (<>
                    <icons.IconFile $$scopeClassName="_pc_inst_e903a680_0" size="sm" />
                    <_fnameTag {..._omit(props.fname as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFile_span_1257f0cd_0", props.fname?.className].filter(Boolean).join(" ")}>
                      {props.fname?.children !== undefined ? props.fname.children : (<>
                        {props.name ?? "page.pc"}
                      </>)}
                    </_fnameTag>
                  </>)}
                </_leftTag>
                <_badgeTag {..._omit(props.badge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFile_span_618b5f8d_0", props.badge?.className].filter(Boolean).join(" ")}>
                  {props.badge?.children !== undefined ? props.badge.children : (<>
                    {props.targetBadge ?? ""}
                  </>)}
                </_badgeTag>
              </>)}
            </_headTag>
            <_headingTag {..._omit(props.heading as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFile_span_0ebdd2d6_0", props.heading?.className].filter(Boolean).join(" ")}>
              {props.heading?.children !== undefined ? props.heading.children : (<>
                {props.exportsHeading ?? "EXPORTS"}
              </>)}
            </_headingTag>
            <_exportsListTag {..._omit(props.exportsList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFile_div_98d6c522_0", props.exportsList?.className].filter(Boolean).join(" ")}>
              {props.exportsList?.children !== undefined ? props.exportsList.children : (<>
                {props.exports}
              </>)}
            </_exportsListTag>
          </>)}
        </_cardTag>
        <_footerTag {..._omit(props.footer as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFile_div_7e7ccf9d_0", props.footer?.className].filter(Boolean).join(" ")}>
          {props.footer?.children !== undefined ? props.footer.children : (<>
            <_pTag {..._omit(props.p as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFile_span_ded33c45_0", props.p?.className].filter(Boolean).join(" ")}>
              {props.p?.children !== undefined ? props.p.children : (<>
                {props.path ?? ""}
              </>)}
            </_pTag>
            <_openBtnTag type="button" onClick={() => { if (!props.goToSourceDisabled) props.onGoToSource?.(); }} disabled={Boolean(props.goToSourceDisabled)} {..._omit(props.openBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFile_button_b2c03441_0", props.openBtn?.className].filter(Boolean).join(" ")}>
              {props.openBtn?.children !== undefined ? props.openBtn.children : (<>
                Open file
              </>)}
            </_openBtnTag>
          </>)}
        </_footerTag>
      </>)}
    </_rootTag>
  );
});

export type QfPreviewFileProps = BaseQfPreviewFileProps;
export const QfPreviewFile = React.memo(_QfPreviewFile);

export type BaseQfChildFileRowProps = {
  name?: string;
  countLabel?: string;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  right?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "countLabel" | "lbl" | "left" | "name" | "pcStyle" | "right" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfChildFileRow = React.forwardRef<HTMLElement, BaseQfChildFileRowProps>(function _QfChildFileRow(props, ref) {
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "span") as React.ElementType;
  const _rightTag = (props.right?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_QfChildFileRow_div_7bef3342_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "countLabel", "lbl", "left", "name", "pcStyle", "right", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfChildFileRow_span_65158b36_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            <icons.IconFile $$scopeClassName="_pc_inst_ee2007fb_0" size="xs" />
            <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfChildFileRow_span_4832fe55_0", props.lbl?.className].filter(Boolean).join(" ")}>
              {props.lbl?.children !== undefined ? props.lbl.children : (<>
                {props.name ?? "file.pc"}
              </>)}
            </_lblTag>
          </>)}
        </_leftTag>
        <_rightTag {..._omit(props.right as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfChildFileRow_span_2c0aac6b_0", props.right?.className].filter(Boolean).join(" ")}>
          {props.right?.children !== undefined ? props.right.children : (<>
            {props.countLabel ?? ""}
          </>)}
        </_rightTag>
      </>)}
    </_rootTag>
  );
});

export type QfChildFileRowProps = BaseQfChildFileRowProps;
export const QfChildFileRow = React.memo(_QfChildFileRow);

export type BaseQfPreviewFolderProps = {
  name?: string;
  path?: string;
  countBadge?: string;
  onGoToSource?: () => void;
  goToSourceDisabled?: boolean;
  badge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  card?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fname?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  footer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  list?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  openBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  p?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "badge" | "card" | "children" | "className" | "countBadge" | "fname" | "footer" | "goToSourceDisabled" | "head" | "left" | "list" | "name" | "onGoToSource" | "openBtn" | "p" | "path" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfPreviewFolder = React.forwardRef<HTMLElement, BaseQfPreviewFolderProps>(function _QfPreviewFolder(props, ref) {
  const _badgeTag = (props.badge?.as ?? "span") as React.ElementType;
  const _cardTag = (props.card?.as ?? "div") as React.ElementType;
  const _fnameTag = (props.fname?.as ?? "span") as React.ElementType;
  const _footerTag = (props.footer?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _leftTag = (props.left?.as ?? "span") as React.ElementType;
  const _listTag = (props.list?.as ?? "div") as React.ElementType;
  const _openBtnTag = (props.openBtn?.as ?? "button") as React.ElementType;
  const _pTag = (props.p?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_QfPreviewFolder_div_5811ac70_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "badge", "card", "children", "className", "countBadge", "fname", "footer", "goToSourceDisabled", "head", "left", "list", "name", "onGoToSource", "openBtn", "p", "path", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_cardTag {..._omit(props.card as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFolder_div_f2d87488_0", props.card?.className].filter(Boolean).join(" ")}>
          {props.card?.children !== undefined ? props.card.children : (<>
            <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFolder_div_c2af966d_0", props.head?.className].filter(Boolean).join(" ")}>
              {props.head?.children !== undefined ? props.head.children : (<>
                <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFolder_span_ec5db868_0", props.left?.className].filter(Boolean).join(" ")}>
                  {props.left?.children !== undefined ? props.left.children : (<>
                    <icons.IconFolderOpen $$scopeClassName="_pc_inst_20d64526_0" size="sm" />
                    <_fnameTag {..._omit(props.fname as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFolder_span_75e70b9d_0", props.fname?.className].filter(Boolean).join(" ")}>
                      {props.fname?.children !== undefined ? props.fname.children : (<>
                        {props.name ?? "pc"}
                      </>)}
                    </_fnameTag>
                  </>)}
                </_leftTag>
                <_badgeTag {..._omit(props.badge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFolder_span_f7f9d1d0_0", props.badge?.className].filter(Boolean).join(" ")}>
                  {props.badge?.children !== undefined ? props.badge.children : (<>
                    {props.countBadge ?? "0 files"}
                  </>)}
                </_badgeTag>
              </>)}
            </_headTag>
            <_listTag {..._omit(props.list as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFolder_div_5c14933f_0", props.list?.className].filter(Boolean).join(" ")}>
              {props.list?.children !== undefined ? props.list.children : (<>
                {props.children}
              </>)}
            </_listTag>
          </>)}
        </_cardTag>
        <_footerTag {..._omit(props.footer as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFolder_div_e42ee765_0", props.footer?.className].filter(Boolean).join(" ")}>
          {props.footer?.children !== undefined ? props.footer.children : (<>
            <_pTag {..._omit(props.p as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFolder_span_2e9a38fa_0", props.p?.className].filter(Boolean).join(" ")}>
              {props.p?.children !== undefined ? props.p.children : (<>
                {props.path ?? ""}
              </>)}
            </_pTag>
            <_openBtnTag type="button" onClick={() => { if (!props.goToSourceDisabled) props.onGoToSource?.(); }} disabled={Boolean(props.goToSourceDisabled)} {..._omit(props.openBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewFolder_button_414b0b1a_0", props.openBtn?.className].filter(Boolean).join(" ")}>
              {props.openBtn?.children !== undefined ? props.openBtn.children : (<>
                Reveal folder
              </>)}
            </_openBtnTag>
          </>)}
        </_footerTag>
      </>)}
    </_rootTag>
  );
});

export type QfPreviewFolderProps = BaseQfPreviewFolderProps;
export const QfPreviewFolder = React.memo(_QfPreviewFolder);

export type BaseQfPreviewColorTokenProps = {
  name?: string;
  path?: string;
  tokenValue?: string;
  contrastLabel?: string;
  swatchBg?: string;
  swatchFg?: string;
  swatchFgMuted?: string;
  swatchBadgeBg?: string;
  canUse?: boolean;
  onGoToSource?: () => void;
  goToSourceDisabled?: boolean;
  onApplyToken?: () => void;
  applyTokenDisabled?: boolean;
  actions?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  applyBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  badge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  bot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  k?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  meta?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  meta_row_v?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  n?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  openBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  swatchCard?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  swatchShell?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  swatchShell_swatchCard_bot_v?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tag?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  top?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "applyBtn" | "applyTokenDisabled" | "badge" | "bot" | "canUse" | "children" | "className" | "contrastLabel" | "goToSourceDisabled" | "k" | "meta" | "meta_row_v" | "n" | "name" | "onApplyToken" | "onGoToSource" | "openBtn" | "path" | "pcStyle" | "root" | "row" | "style" | "swatchBadgeBg" | "swatchBg" | "swatchCard" | "swatchFg" | "swatchFgMuted" | "swatchShell" | "swatchShell_swatchCard_bot_v" | "tag" | "tokenValue" | "top"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfPreviewColorToken = React.forwardRef<HTMLElement, BaseQfPreviewColorTokenProps>(function _QfPreviewColorToken(props, ref) {
  const _actionsTag = (props.actions?.as ?? "div") as React.ElementType;
  const _applyBtnTag = (props.applyBtn?.as ?? "button") as React.ElementType;
  const _badgeTag = (props.badge?.as ?? "span") as React.ElementType;
  const _botTag = (props.bot?.as ?? "div") as React.ElementType;
  const _kTag = (props.k?.as ?? "span") as React.ElementType;
  const _metaTag = (props.meta?.as ?? "div") as React.ElementType;
  const _meta_row_vTag = (props.meta_row_v?.as ?? "span") as React.ElementType;
  const _nTag = (props.n?.as ?? "span") as React.ElementType;
  const _openBtnTag = (props.openBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const _swatchCardTag = (props.swatchCard?.as ?? "div") as React.ElementType;
  const _swatchShellTag = (props.swatchShell?.as ?? "div") as React.ElementType;
  const _swatchShell_swatchCard_bot_vTag = (props.swatchShell_swatchCard_bot_v?.as ?? "span") as React.ElementType;
  const _tagTag = (props.tag?.as ?? "span") as React.ElementType;
  const _topTag = (props.top?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_QfPreviewColorToken_div_aa850d80_0", props.canUse ? "v-canUse" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.swatchBadgeBg !== undefined ? { "--pc-swatchBadgeBg": props.swatchBadgeBg } : {}),
    ...(props.swatchBg !== undefined ? { "--pc-swatchBg": props.swatchBg } : {}),
    ...(props.swatchFg !== undefined ? { "--pc-swatchFg": props.swatchFg } : {}),
    ...(props.swatchFgMuted !== undefined ? { "--pc-swatchFgMuted": props.swatchFgMuted } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "applyBtn", "applyTokenDisabled", "badge", "bot", "canUse", "children", "className", "contrastLabel", "goToSourceDisabled", "k", "meta", "meta_row_v", "n", "name", "onApplyToken", "onGoToSource", "openBtn", "path", "pcStyle", "root", "row", "style", "swatchBadgeBg", "swatchBg", "swatchCard", "swatchFg", "swatchFgMuted", "swatchShell", "swatchShell_swatchCard_bot_v", "tag", "tokenValue", "top"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_swatchShellTag {..._omit(props.swatchShell as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewColorToken_div_e74b7d97_0", props.swatchShell?.className].filter(Boolean).join(" ")}>
          {props.swatchShell?.children !== undefined ? props.swatchShell.children : (<>
            <_swatchCardTag data-testid="quick-find-color-swatch" {..._omit(props.swatchCard as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewColorToken_div_26dd1e34_0", props.swatchCard?.className].filter(Boolean).join(" ")}>
              {props.swatchCard?.children !== undefined ? props.swatchCard.children : (<>
                <_topTag {..._omit(props.top as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewColorToken_div_2c6a3f88_0", props.top?.className].filter(Boolean).join(" ")}>
                  {props.top?.children !== undefined ? props.top.children : (<>
                    <_tagTag {..._omit(props.tag as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewColorToken_span_91ce3119_0", props.tag?.className].filter(Boolean).join(" ")}>
                      {props.tag?.children !== undefined ? props.tag.children : (<>
                        COLOR TOKEN
                      </>)}
                    </_tagTag>
                    <_badgeTag {..._omit(props.badge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewColorToken_span_cf7ea5ca_0", props.badge?.className].filter(Boolean).join(" ")}>
                      {props.badge?.children !== undefined ? props.badge.children : (<>
                        {props.contrastLabel ?? "AA"}
                      </>)}
                    </_badgeTag>
                  </>)}
                </_topTag>
                <_botTag {..._omit(props.bot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewColorToken_div_28879b5a_0", props.bot?.className].filter(Boolean).join(" ")}>
                  {props.bot?.children !== undefined ? props.bot.children : (<>
                    <_nTag {..._omit(props.n as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewColorToken_span_8446962a_0", props.n?.className].filter(Boolean).join(" ")}>
                      {props.n?.children !== undefined ? props.n.children : (<>
                        {props.name ?? "accent"}
                      </>)}
                    </_nTag>
                    <_swatchShell_swatchCard_bot_vTag {..._omit(props.swatchShell_swatchCard_bot_v as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewColorToken_span_8c46a2c2_0", props.swatchShell_swatchCard_bot_v?.className].filter(Boolean).join(" ")}>
                      {props.swatchShell_swatchCard_bot_v?.children !== undefined ? props.swatchShell_swatchCard_bot_v.children : (<>
                        {props.tokenValue ?? "#85aed1"}
                      </>)}
                    </_swatchShell_swatchCard_bot_vTag>
                  </>)}
                </_botTag>
              </>)}
            </_swatchCardTag>
          </>)}
        </_swatchShellTag>
        <_metaTag {..._omit(props.meta as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewColorToken_div_dc16cb46_0", props.meta?.className].filter(Boolean).join(" ")}>
          {props.meta?.children !== undefined ? props.meta.children : (<>
            <_rowTag {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewColorToken_div_4deb4c7a_0", props.row?.className].filter(Boolean).join(" ")}>
              {props.row?.children !== undefined ? props.row.children : (<>
                <_kTag {..._omit(props.k as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewColorToken_span_57c53714_0", props.k?.className].filter(Boolean).join(" ")}>
                  {props.k?.children !== undefined ? props.k.children : (<>
                    Source
                  </>)}
                </_kTag>
                <_meta_row_vTag {..._omit(props.meta_row_v as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewColorToken_span_3cc50c93_0", props.meta_row_v?.className].filter(Boolean).join(" ")}>
                  {props.meta_row_v?.children !== undefined ? props.meta_row_v.children : (<>
                    {props.path ?? ""}
                  </>)}
                </_meta_row_vTag>
              </>)}
            </_rowTag>
            <_actionsTag {..._omit(props.actions as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewColorToken_div_28a8a5cd_0", props.actions?.className].filter(Boolean).join(" ")}>
              {props.actions?.children !== undefined ? props.actions.children : (<>
                <_openBtnTag type="button" onClick={() => { if (!props.goToSourceDisabled) props.onGoToSource?.(); }} disabled={Boolean(props.goToSourceDisabled)} {..._omit(props.openBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewColorToken_button_a0025355_0", props.openBtn?.className].filter(Boolean).join(" ")}>
                  {props.openBtn?.children !== undefined ? props.openBtn.children : (<>
                    Go to token
                  </>)}
                </_openBtnTag>
                <_applyBtnTag type="button" onClick={() => { if (!props.applyTokenDisabled) props.onApplyToken?.(); }} disabled={Boolean(props.applyTokenDisabled)} {..._omit(props.applyBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewColorToken_button_ec31a347_0", props.applyBtn?.className].filter(Boolean).join(" ")}>
                  {props.applyBtn?.children !== undefined ? props.applyBtn.children : (<>
                    Apply to selection
                  </>)}
                </_applyBtnTag>
              </>)}
            </_actionsTag>
          </>)}
        </_metaTag>
      </>)}
    </_rootTag>
  );
});

export type QfPreviewColorTokenProps = BaseQfPreviewColorTokenProps;
export const QfPreviewColorToken = React.memo(_QfPreviewColorToken);

export type BaseQfPreviewValueTokenProps = {
  name?: string;
  path?: string;
  tokenValue?: string;
  canUse?: boolean;
  onGoToSource?: () => void;
  goToSourceDisabled?: boolean;
  onApplyToken?: () => void;
  applyTokenDisabled?: boolean;
  actions?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  applyBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  badge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  k?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  meta?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  openBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stage?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  v?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  val?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "applyBtn" | "applyTokenDisabled" | "badge" | "canUse" | "children" | "className" | "goToSourceDisabled" | "k" | "meta" | "name" | "onApplyToken" | "onGoToSource" | "openBtn" | "path" | "pcStyle" | "root" | "row" | "stage" | "style" | "tokenValue" | "v" | "val"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfPreviewValueToken = React.forwardRef<HTMLElement, BaseQfPreviewValueTokenProps>(function _QfPreviewValueToken(props, ref) {
  const _actionsTag = (props.actions?.as ?? "div") as React.ElementType;
  const _applyBtnTag = (props.applyBtn?.as ?? "button") as React.ElementType;
  const _badgeTag = (props.badge?.as ?? "span") as React.ElementType;
  const _kTag = (props.k?.as ?? "span") as React.ElementType;
  const _metaTag = (props.meta?.as ?? "div") as React.ElementType;
  const _openBtnTag = (props.openBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const _stageTag = (props.stage?.as ?? "div") as React.ElementType;
  const _vTag = (props.v?.as ?? "span") as React.ElementType;
  const _valTag = (props.val?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_QfPreviewValueToken_div_3625bf0a_0", props.canUse ? "v-canUse" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "applyBtn", "applyTokenDisabled", "badge", "canUse", "children", "className", "goToSourceDisabled", "k", "meta", "name", "onApplyToken", "onGoToSource", "openBtn", "path", "pcStyle", "root", "row", "stage", "style", "tokenValue", "v", "val"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_stageTag {..._omit(props.stage as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewValueToken_div_5d782e43_0", props.stage?.className].filter(Boolean).join(" ")}>
          {props.stage?.children !== undefined ? props.stage.children : (<>
            <_badgeTag {..._omit(props.badge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewValueToken_span_e02f9779_0", props.badge?.className].filter(Boolean).join(" ")}>
              {props.badge?.children !== undefined ? props.badge.children : (<>
                {props.name ?? "radiusMd"}
              </>)}
            </_badgeTag>
            <_valTag {..._omit(props.val as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewValueToken_span_e8c25e21_0", props.val?.className].filter(Boolean).join(" ")}>
              {props.val?.children !== undefined ? props.val.children : (<>
                {props.tokenValue ?? "8px"}
              </>)}
            </_valTag>
          </>)}
        </_stageTag>
        <_metaTag {..._omit(props.meta as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewValueToken_div_e43f2cea_0", props.meta?.className].filter(Boolean).join(" ")}>
          {props.meta?.children !== undefined ? props.meta.children : (<>
            <_rowTag {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewValueToken_div_872a4d4a_0", props.row?.className].filter(Boolean).join(" ")}>
              {props.row?.children !== undefined ? props.row.children : (<>
                <_kTag {..._omit(props.k as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewValueToken_span_9de5c521_0", props.k?.className].filter(Boolean).join(" ")}>
                  {props.k?.children !== undefined ? props.k.children : (<>
                    Source
                  </>)}
                </_kTag>
                <_vTag {..._omit(props.v as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewValueToken_span_88e5a412_0", props.v?.className].filter(Boolean).join(" ")}>
                  {props.v?.children !== undefined ? props.v.children : (<>
                    {props.path ?? ""}
                  </>)}
                </_vTag>
              </>)}
            </_rowTag>
            <_actionsTag {..._omit(props.actions as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewValueToken_div_1f65f61d_0", props.actions?.className].filter(Boolean).join(" ")}>
              {props.actions?.children !== undefined ? props.actions.children : (<>
                <_openBtnTag type="button" onClick={() => { if (!props.goToSourceDisabled) props.onGoToSource?.(); }} disabled={Boolean(props.goToSourceDisabled)} {..._omit(props.openBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewValueToken_button_dff3da1c_0", props.openBtn?.className].filter(Boolean).join(" ")}>
                  {props.openBtn?.children !== undefined ? props.openBtn.children : (<>
                    Go to token
                  </>)}
                </_openBtnTag>
                <_applyBtnTag type="button" onClick={() => { if (!props.applyTokenDisabled) props.onApplyToken?.(); }} disabled={Boolean(props.applyTokenDisabled)} {..._omit(props.applyBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewValueToken_button_6a960188_0", props.applyBtn?.className].filter(Boolean).join(" ")}>
                  {props.applyBtn?.children !== undefined ? props.applyBtn.children : (<>
                    Apply to selection
                  </>)}
                </_applyBtnTag>
              </>)}
            </_actionsTag>
          </>)}
        </_metaTag>
      </>)}
    </_rootTag>
  );
});

export type QfPreviewValueTokenProps = BaseQfPreviewValueTokenProps;
export const QfPreviewValueToken = React.memo(_QfPreviewValueToken);

export type BaseQfPreviewCommandProps = {
  name?: string;
  statusBadge?: string;
  description?: string;
  snippet?: string;
  hintText?: string;
  statusActive?: boolean;
  hasBadge?: boolean;
  hasSnippet?: boolean;
  onRunCommand?: () => void;
  runCommandDisabled?: boolean;
  badge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  card?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  code?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  desc?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  footer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  hint?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  n?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  runBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "badge" | "card" | "children" | "className" | "code" | "desc" | "description" | "footer" | "hasBadge" | "hasSnippet" | "head" | "hint" | "hintText" | "left" | "n" | "name" | "onRunCommand" | "pcStyle" | "root" | "runBtn" | "runCommandDisabled" | "snippet" | "statusActive" | "statusBadge" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfPreviewCommand = React.forwardRef<HTMLElement, BaseQfPreviewCommandProps>(function _QfPreviewCommand(props, ref) {
  const _badgeTag = (props.badge?.as ?? "span") as React.ElementType;
  const _cardTag = (props.card?.as ?? "div") as React.ElementType;
  const _codeTag = (props.code?.as ?? "div") as React.ElementType;
  const _descTag = (props.desc?.as ?? "span") as React.ElementType;
  const _footerTag = (props.footer?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _hintTag = (props.hint?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "span") as React.ElementType;
  const _nTag = (props.n?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _runBtnTag = (props.runBtn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_QfPreviewCommand_div_adefc983_0", props.statusActive ? "v-statusActive" : "", props.hasBadge ? "v-hasBadge" : "", props.hasSnippet ? "v-hasSnippet" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "badge", "card", "children", "className", "code", "desc", "description", "footer", "hasBadge", "hasSnippet", "head", "hint", "hintText", "left", "n", "name", "onRunCommand", "pcStyle", "root", "runBtn", "runCommandDisabled", "snippet", "statusActive", "statusBadge", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_cardTag {..._omit(props.card as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewCommand_div_096b5a42_0", props.card?.className].filter(Boolean).join(" ")}>
          {props.card?.children !== undefined ? props.card.children : (<>
            <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewCommand_div_50d1835f_0", props.head?.className].filter(Boolean).join(" ")}>
              {props.head?.children !== undefined ? props.head.children : (<>
                <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewCommand_span_79ac19ff_0", props.left?.className].filter(Boolean).join(" ")}>
                  {props.left?.children !== undefined ? props.left.children : (<>
                    <icons.IconSliders $$scopeClassName="_pc_inst_4f078bd0_0" size="sm" />
                    <_nTag {..._omit(props.n as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewCommand_span_bf6ab7de_0", props.n?.className].filter(Boolean).join(" ")}>
                      {props.n?.children !== undefined ? props.n.children : (<>
                        {props.name ?? "Command"}
                      </>)}
                    </_nTag>
                  </>)}
                </_leftTag>
                <_badgeTag {..._omit(props.badge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewCommand_span_9657e2d9_0", props.badge?.className].filter(Boolean).join(" ")}>
                  {props.badge?.children !== undefined ? props.badge.children : (<>
                    {props.statusBadge ?? ""}
                  </>)}
                </_badgeTag>
              </>)}
            </_headTag>
            <_descTag {..._omit(props.desc as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewCommand_span_aa2ce107_0", props.desc?.className].filter(Boolean).join(" ")}>
              {props.desc?.children !== undefined ? props.desc.children : (<>
                {props.description ?? ""}
              </>)}
            </_descTag>
            <_codeTag {..._omit(props.code as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewCommand_div_4804f578_0", props.code?.className].filter(Boolean).join(" ")}>
              {props.code?.children !== undefined ? props.code.children : (<>
                {props.snippet ?? ""}
              </>)}
            </_codeTag>
          </>)}
        </_cardTag>
        <_footerTag {..._omit(props.footer as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewCommand_div_8fd52b07_0", props.footer?.className].filter(Boolean).join(" ")}>
          {props.footer?.children !== undefined ? props.footer.children : (<>
            <_hintTag {..._omit(props.hint as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewCommand_span_a7eebd52_0", props.hint?.className].filter(Boolean).join(" ")}>
              {props.hint?.children !== undefined ? props.hint.children : (<>
                {props.hintText ?? "Press ↵ to run"}
              </>)}
            </_hintTag>
            <_runBtnTag type="button" onClick={() => { if (!props.runCommandDisabled) props.onRunCommand?.(); }} disabled={Boolean(props.runCommandDisabled)} {..._omit(props.runBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewCommand_button_5d73894c_0", props.runBtn?.className].filter(Boolean).join(" ")}>
              {props.runBtn?.children !== undefined ? props.runBtn.children : (<>
                Run
              </>)}
            </_runBtnTag>
          </>)}
        </_footerTag>
      </>)}
    </_rootTag>
  );
});

export type QfPreviewCommandProps = BaseQfPreviewCommandProps;
export const QfPreviewCommand = React.memo(_QfPreviewCommand);

export type BaseQfStandardSwitchRowProps = {
  label?: string;
  detail?: string;
  enabled?: boolean;
  onToggled?: () => void;
  toggledDisabled?: boolean;
  d?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  info?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  knob?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  l?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "d" | "detail" | "enabled" | "info" | "knob" | "l" | "label" | "onToggled" | "pcStyle" | "pill" | "root" | "style" | "toggledDisabled"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfStandardSwitchRow = React.forwardRef<HTMLButtonElement, BaseQfStandardSwitchRowProps>(function _QfStandardSwitchRow(props, ref) {
  const _dTag = (props.d?.as ?? "span") as React.ElementType;
  const _infoTag = (props.info?.as ?? "div") as React.ElementType;
  const _knobTag = (props.knob?.as ?? "span") as React.ElementType;
  const _lTag = (props.l?.as ?? "span") as React.ElementType;
  const _pillTag = (props.pill?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_QfStandardSwitchRow_button_3c141a34_0", props.enabled ? "v-enabled" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-checked={props.enabled ? "true" : "false"} role="switch" type="button" onClick={() => { if (!props.toggledDisabled) props.onToggled?.(); }} disabled={Boolean(props.toggledDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "d", "detail", "enabled", "info", "knob", "l", "label", "onToggled", "pcStyle", "pill", "root", "style", "toggledDisabled"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_infoTag {..._omit(props.info as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfStandardSwitchRow_div_09af2ef9_0", props.info?.className].filter(Boolean).join(" ")}>
          {props.info?.children !== undefined ? props.info.children : (<>
            <_lTag {..._omit(props.l as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfStandardSwitchRow_span_1faaddf6_0", props.l?.className].filter(Boolean).join(" ")}>
              {props.l?.children !== undefined ? props.l.children : (<>
                {props.label ?? "Switch"}
              </>)}
            </_lTag>
            <_dTag {..._omit(props.d as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfStandardSwitchRow_span_27aaea8e_0", props.d?.className].filter(Boolean).join(" ")}>
              {props.d?.children !== undefined ? props.d.children : (<>
                {props.detail ?? ""}
              </>)}
            </_dTag>
          </>)}
        </_infoTag>
        <_pillTag {..._omit(props.pill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfStandardSwitchRow_span_28104be1_0", props.pill?.className].filter(Boolean).join(" ")}>
          {props.pill?.children !== undefined ? props.pill.children : (<>
            <_knobTag {..._omit(props.knob as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_QfStandardSwitchRow_span_3579a573_0", props.knob?.className].filter(Boolean).join(" ")} />
          </>)}
        </_pillTag>
      </>)}
    </_rootTag>
  );
});

export type QfStandardSwitchRowProps = BaseQfStandardSwitchRowProps;
export const QfStandardSwitchRow = React.memo(_QfStandardSwitchRow);

export type BaseQfPreviewStandardsProps = {
  title?: string;
  syncLabel?: string;
  tomlText?: string;
  tomlBtnLabel?: string;
  postureFreeform?: boolean;
  postureCrafted?: boolean;
  postureStrict?: boolean;
  readOff?: boolean;
  readAa?: boolean;
  readAaPlus?: boolean;
  readAaa?: boolean;
  showToml?: boolean;
  showPosture?: boolean;
  hasHiddenStandards?: boolean;
  switches?: React.ReactNode;
  onSelectFreeform?: () => void;
  selectFreeformDisabled?: boolean;
  onSelectCrafted?: () => void;
  selectCraftedDisabled?: boolean;
  onSelectStrict?: () => void;
  selectStrictDisabled?: boolean;
  onSelectReadOff?: () => void;
  selectReadOffDisabled?: boolean;
  onSelectReadAa?: () => void;
  selectReadAaDisabled?: boolean;
  onSelectReadAaPlus?: () => void;
  selectReadAaPlusDisabled?: boolean;
  onSelectReadAaa?: () => void;
  selectReadAaaDisabled?: boolean;
  onShowAllPressed?: () => void;
  showAllPressedDisabled?: boolean;
  onToggleToml?: () => void;
  toggleTomlDisabled?: boolean;
  bCraft?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  bFree?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  bStrict?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  postureRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  postureRow_lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  postureRow_seg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rAa?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  rAaa?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  rAap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  rOff?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  readRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  readRow_lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  readRow_seg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  showAllBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  switchesList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sync?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  syncDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  syncLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  t?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tomlBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  tomlCode?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tomlFoot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "bCraft" | "bFree" | "bStrict" | "children" | "className" | "hasHiddenStandards" | "head" | "left" | "onSelectCrafted" | "onSelectFreeform" | "onSelectReadAa" | "onSelectReadAaPlus" | "onSelectReadAaa" | "onSelectReadOff" | "onSelectStrict" | "onShowAllPressed" | "onToggleToml" | "pcStyle" | "postureCrafted" | "postureFreeform" | "postureRow" | "postureRow_lbl" | "postureRow_seg" | "postureStrict" | "rAa" | "rAaa" | "rAap" | "rOff" | "readAa" | "readAaPlus" | "readAaa" | "readOff" | "readRow" | "readRow_lbl" | "readRow_seg" | "root" | "selectCraftedDisabled" | "selectFreeformDisabled" | "selectReadAaDisabled" | "selectReadAaPlusDisabled" | "selectReadAaaDisabled" | "selectReadOffDisabled" | "selectStrictDisabled" | "showAllBtn" | "showAllPressedDisabled" | "showPosture" | "showToml" | "style" | "switches" | "switchesList" | "sync" | "syncDot" | "syncLabel" | "syncLbl" | "t" | "title" | "toggleTomlDisabled" | "tomlBtn" | "tomlBtnLabel" | "tomlCode" | "tomlFoot" | "tomlText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfPreviewStandards = React.forwardRef<HTMLElement, BaseQfPreviewStandardsProps>(function _QfPreviewStandards(props, ref) {
  const _bCraftTag = (props.bCraft?.as ?? "button") as React.ElementType;
  const _bFreeTag = (props.bFree?.as ?? "button") as React.ElementType;
  const _bStrictTag = (props.bStrict?.as ?? "button") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _leftTag = (props.left?.as ?? "span") as React.ElementType;
  const _postureRowTag = (props.postureRow?.as ?? "div") as React.ElementType;
  const _postureRow_lblTag = (props.postureRow_lbl?.as ?? "span") as React.ElementType;
  const _postureRow_segTag = (props.postureRow_seg?.as ?? "div") as React.ElementType;
  const _rAaTag = (props.rAa?.as ?? "button") as React.ElementType;
  const _rAaaTag = (props.rAaa?.as ?? "button") as React.ElementType;
  const _rAapTag = (props.rAap?.as ?? "button") as React.ElementType;
  const _rOffTag = (props.rOff?.as ?? "button") as React.ElementType;
  const _readRowTag = (props.readRow?.as ?? "div") as React.ElementType;
  const _readRow_lblTag = (props.readRow_lbl?.as ?? "span") as React.ElementType;
  const _readRow_segTag = (props.readRow_seg?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _showAllBtnTag = (props.showAllBtn?.as ?? "button") as React.ElementType;
  const _switchesListTag = (props.switchesList?.as ?? "div") as React.ElementType;
  const _syncTag = (props.sync?.as ?? "span") as React.ElementType;
  const _syncDotTag = (props.syncDot?.as ?? "span") as React.ElementType;
  const _syncLblTag = (props.syncLbl?.as ?? "span") as React.ElementType;
  const _tTag = (props.t?.as ?? "span") as React.ElementType;
  const _tomlBtnTag = (props.tomlBtn?.as ?? "button") as React.ElementType;
  const _tomlCodeTag = (props.tomlCode?.as ?? "pre") as React.ElementType;
  const _tomlFootTag = (props.tomlFoot?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_QfPreviewStandards_div_16cfa2b4_0", props.postureFreeform ? "v-postureFreeform" : "", props.postureCrafted ? "v-postureCrafted" : "", props.postureStrict ? "v-postureStrict" : "", props.readOff ? "v-readOff" : "", props.readAa ? "v-readAa" : "", props.readAaPlus ? "v-readAaPlus" : "", props.readAaa ? "v-readAaa" : "", props.showToml ? "v-showToml" : "", props.showPosture ? "v-showPosture" : "", props.hasHiddenStandards ? "v-hasHiddenStandards" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid="spotlight-standards-pane-all" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "bCraft", "bFree", "bStrict", "children", "className", "hasHiddenStandards", "head", "left", "onSelectCrafted", "onSelectFreeform", "onSelectReadAa", "onSelectReadAaPlus", "onSelectReadAaa", "onSelectReadOff", "onSelectStrict", "onShowAllPressed", "onToggleToml", "pcStyle", "postureCrafted", "postureFreeform", "postureRow", "postureRow_lbl", "postureRow_seg", "postureStrict", "rAa", "rAaa", "rAap", "rOff", "readAa", "readAaPlus", "readAaa", "readOff", "readRow", "readRow_lbl", "readRow_seg", "root", "selectCraftedDisabled", "selectFreeformDisabled", "selectReadAaDisabled", "selectReadAaPlusDisabled", "selectReadAaaDisabled", "selectReadOffDisabled", "selectStrictDisabled", "showAllBtn", "showAllPressedDisabled", "showPosture", "showToml", "style", "switches", "switchesList", "sync", "syncDot", "syncLabel", "syncLbl", "t", "title", "toggleTomlDisabled", "tomlBtn", "tomlBtnLabel", "tomlCode", "tomlFoot", "tomlText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_div_53f5ebdf_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_span_a9fd7ef3_0", props.left?.className].filter(Boolean).join(" ")}>
              {props.left?.children !== undefined ? props.left.children : (<>
                <icons.IconSliders $$scopeClassName="_pc_inst_3669af13_0" size="sm" />
                <_tTag {..._omit(props.t as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_span_34cb77fd_0", props.t?.className].filter(Boolean).join(" ")}>
                  {props.t?.children !== undefined ? props.t.children : (<>
                    {props.title ?? "AI Standards"}
                  </>)}
                </_tTag>
              </>)}
            </_leftTag>
            <_syncTag {..._omit(props.sync as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_span_57402f75_0", props.sync?.className].filter(Boolean).join(" ")}>
              {props.sync?.children !== undefined ? props.sync.children : (<>
                <_syncDotTag aria-hidden="true" {..._omit(props.syncDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_QfPreviewStandards_span_31d54594_0", props.syncDot?.className].filter(Boolean).join(" ")} />
                <_syncLblTag {..._omit(props.syncLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_span_b6bd1d91_0", props.syncLbl?.className].filter(Boolean).join(" ")}>
                  {props.syncLbl?.children !== undefined ? props.syncLbl.children : (<>
                    {props.syncLabel ?? "AI Auto"}
                  </>)}
                </_syncLblTag>
              </>)}
            </_syncTag>
          </>)}
        </_headTag>
        <_postureRowTag {..._omit(props.postureRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_div_be4a0d3d_0", props.postureRow?.className].filter(Boolean).join(" ")}>
          {props.postureRow?.children !== undefined ? props.postureRow.children : (<>
            <_postureRow_lblTag {..._omit(props.postureRow_lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_span_04144b15_0", props.postureRow_lbl?.className].filter(Boolean).join(" ")}>
              {props.postureRow_lbl?.children !== undefined ? props.postureRow_lbl.children : (<>
                Posture
              </>)}
            </_postureRow_lblTag>
            <_postureRow_segTag {..._omit(props.postureRow_seg as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_div_ec2d2ff5_0", props.postureRow_seg?.className].filter(Boolean).join(" ")}>
              {props.postureRow_seg?.children !== undefined ? props.postureRow_seg.children : (<>
                <_bFreeTag data-testid="spotlight-posture-freeform" type="button" onClick={() => { if (!props.selectFreeformDisabled) props.onSelectFreeform?.(); }} disabled={Boolean(props.selectFreeformDisabled)} {..._omit(props.bFree as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_button_7b66201a_0", props.bFree?.className].filter(Boolean).join(" ")}>
                  {props.bFree?.children !== undefined ? props.bFree.children : (<>
                    Freeform
                  </>)}
                </_bFreeTag>
                <_bCraftTag data-testid="spotlight-posture-crafted" type="button" onClick={() => { if (!props.selectCraftedDisabled) props.onSelectCrafted?.(); }} disabled={Boolean(props.selectCraftedDisabled)} {..._omit(props.bCraft as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_button_62cf098e_0", props.bCraft?.className].filter(Boolean).join(" ")}>
                  {props.bCraft?.children !== undefined ? props.bCraft.children : (<>
                    Crafted
                  </>)}
                </_bCraftTag>
                <_bStrictTag data-testid="spotlight-posture-strict" type="button" onClick={() => { if (!props.selectStrictDisabled) props.onSelectStrict?.(); }} disabled={Boolean(props.selectStrictDisabled)} {..._omit(props.bStrict as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_button_7f657e79_0", props.bStrict?.className].filter(Boolean).join(" ")}>
                  {props.bStrict?.children !== undefined ? props.bStrict.children : (<>
                    Strict
                  </>)}
                </_bStrictTag>
              </>)}
            </_postureRow_segTag>
          </>)}
        </_postureRowTag>
        <_readRowTag {..._omit(props.readRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_div_6afe7ecf_0", props.readRow?.className].filter(Boolean).join(" ")}>
          {props.readRow?.children !== undefined ? props.readRow.children : (<>
            <_readRow_lblTag {..._omit(props.readRow_lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_span_6be3a4e5_0", props.readRow_lbl?.className].filter(Boolean).join(" ")}>
              {props.readRow_lbl?.children !== undefined ? props.readRow_lbl.children : (<>
                Readability
              </>)}
            </_readRow_lblTag>
            <_readRow_segTag {..._omit(props.readRow_seg as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_div_8a3b78a5_0", props.readRow_seg?.className].filter(Boolean).join(" ")}>
              {props.readRow_seg?.children !== undefined ? props.readRow_seg.children : (<>
                <_rOffTag type="button" onClick={() => { if (!props.selectReadOffDisabled) props.onSelectReadOff?.(); }} disabled={Boolean(props.selectReadOffDisabled)} {..._omit(props.rOff as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_button_c935bc65_0", props.rOff?.className].filter(Boolean).join(" ")}>
                  {props.rOff?.children !== undefined ? props.rOff.children : (<>
                    Off
                  </>)}
                </_rOffTag>
                <_rAaTag type="button" onClick={() => { if (!props.selectReadAaDisabled) props.onSelectReadAa?.(); }} disabled={Boolean(props.selectReadAaDisabled)} {..._omit(props.rAa as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_button_bcfd3516_0", props.rAa?.className].filter(Boolean).join(" ")}>
                  {props.rAa?.children !== undefined ? props.rAa.children : (<>
                    AA
                  </>)}
                </_rAaTag>
                <_rAapTag type="button" onClick={() => { if (!props.selectReadAaPlusDisabled) props.onSelectReadAaPlus?.(); }} disabled={Boolean(props.selectReadAaPlusDisabled)} {..._omit(props.rAap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_button_e89b0f92_0", props.rAap?.className].filter(Boolean).join(" ")}>
                  {props.rAap?.children !== undefined ? props.rAap.children : (<>
                    AA+
                  </>)}
                </_rAapTag>
                <_rAaaTag type="button" onClick={() => { if (!props.selectReadAaaDisabled) props.onSelectReadAaa?.(); }} disabled={Boolean(props.selectReadAaaDisabled)} {..._omit(props.rAaa as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_button_f99b2a55_0", props.rAaa?.className].filter(Boolean).join(" ")}>
                  {props.rAaa?.children !== undefined ? props.rAaa.children : (<>
                    AAA
                  </>)}
                </_rAaaTag>
              </>)}
            </_readRow_segTag>
          </>)}
        </_readRowTag>
        <_switchesListTag {..._omit(props.switchesList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_div_6eae836d_0", props.switchesList?.className].filter(Boolean).join(" ")}>
          {props.switchesList?.children !== undefined ? props.switchesList.children : (<>
            {props.switches}
          </>)}
        </_switchesListTag>
        <_showAllBtnTag data-testid="spotlight-standards-show-all" type="button" onClick={() => { if (!props.showAllPressedDisabled) props.onShowAllPressed?.(); }} disabled={Boolean(props.showAllPressedDisabled)} {..._omit(props.showAllBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_button_6b8d6caa_0", props.showAllBtn?.className].filter(Boolean).join(" ")}>
          {props.showAllBtn?.children !== undefined ? props.showAllBtn.children : (<>
            Show all standards
          </>)}
        </_showAllBtnTag>
        <_tomlFootTag {..._omit(props.tomlFoot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_div_386246c5_0", props.tomlFoot?.className].filter(Boolean).join(" ")}>
          {props.tomlFoot?.children !== undefined ? props.tomlFoot.children : (<>
            <_tomlBtnTag type="button" onClick={() => { if (!props.toggleTomlDisabled) props.onToggleToml?.(); }} disabled={Boolean(props.toggleTomlDisabled)} {..._omit(props.tomlBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_button_b7393b0f_0", props.tomlBtn?.className].filter(Boolean).join(" ")}>
              {props.tomlBtn?.children !== undefined ? props.tomlBtn.children : (<>
                {props.tomlBtnLabel ?? "View TOML"}
              </>)}
            </_tomlBtnTag>
            <_tomlCodeTag {..._omit(props.tomlCode as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewStandards_pre_d2340df7_0", props.tomlCode?.className].filter(Boolean).join(" ")}>
              {props.tomlCode?.children !== undefined ? props.tomlCode.children : (<>
                {props.tomlText ?? ""}
              </>)}
            </_tomlCodeTag>
          </>)}
        </_tomlFootTag>
      </>)}
    </_rootTag>
  );
});

export type QfPreviewStandardsProps = BaseQfPreviewStandardsProps;
export const QfPreviewStandards = React.memo(_QfPreviewStandards);

export type BaseQfPropertyGroupCardProps = {
  title?: string;
  keywords?: string;
  heading?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kw?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "heading" | "keywords" | "kw" | "pcStyle" | "root" | "style" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfPropertyGroupCard = React.forwardRef<HTMLElement, BaseQfPropertyGroupCardProps>(function _QfPropertyGroupCard(props, ref) {
  const _headingTag = (props.heading?.as ?? "span") as React.ElementType;
  const _kwTag = (props.kw?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_QfPropertyGroupCard_div_0ffab3c6_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "heading", "keywords", "kw", "pcStyle", "root", "style", "title"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headingTag {..._omit(props.heading as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPropertyGroupCard_span_bf43be8c_0", props.heading?.className].filter(Boolean).join(" ")}>
          {props.heading?.children !== undefined ? props.heading.children : (<>
            {props.title ?? "Layout"}
          </>)}
        </_headingTag>
        <_kwTag {..._omit(props.kw as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPropertyGroupCard_span_0b9bd374_0", props.kw?.className].filter(Boolean).join(" ")}>
          {props.kw?.children !== undefined ? props.kw.children : (<>
            {props.keywords ?? ""}
          </>)}
        </_kwTag>
      </>)}
    </_rootTag>
  );
});

export type QfPropertyGroupCardProps = BaseQfPropertyGroupCardProps;
export const QfPropertyGroupCard = React.memo(_QfPropertyGroupCard);

export type BaseQfPropTokenRowProps = {
  name?: string;
  valueLabel?: string;
  swatchBg?: string;
  hasColor?: boolean;
  hovered?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  n?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  swatch?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  v?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "hasColor" | "hovered" | "left" | "n" | "name" | "onSelected" | "pcStyle" | "root" | "selectedDisabled" | "style" | "swatch" | "swatchBg" | "v" | "valueLabel"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfPropTokenRow = React.forwardRef<HTMLButtonElement, BaseQfPropTokenRowProps>(function _QfPropTokenRow(props, ref) {
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _nTag = (props.n?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const _swatchTag = (props.swatch?.as ?? "span") as React.ElementType;
  const _vTag = (props.v?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_QfPropTokenRow_button_7e12d905_0", props.hasColor ? "v-hasColor" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.swatchBg !== undefined ? { "--pc-swatchBg": props.swatchBg } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} disabled={Boolean(props.selectedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "hasColor", "hovered", "left", "n", "name", "onSelected", "pcStyle", "root", "selectedDisabled", "style", "swatch", "swatchBg", "v", "valueLabel"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPropTokenRow_div_26cf9880_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            <_swatchTag {..._omit(props.swatch as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_QfPropTokenRow_span_3601aa06_0", props.swatch?.className].filter(Boolean).join(" ")} />
            <_nTag {..._omit(props.n as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPropTokenRow_span_133d0938_0", props.n?.className].filter(Boolean).join(" ")}>
              {props.n?.children !== undefined ? props.n.children : (<>
                {props.name ?? "accent"}
              </>)}
            </_nTag>
          </>)}
        </_leftTag>
        <_vTag {..._omit(props.v as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPropTokenRow_span_7d75f5d4_0", props.v?.className].filter(Boolean).join(" ")}>
          {props.v?.children !== undefined ? props.v.children : (<>
            {props.valueLabel ?? "#85aed1"}
          </>)}
        </_vTag>
      </>)}
    </_rootTag>
  );
});

export type QfPropTokenRowProps = BaseQfPropTokenRowProps;
export const QfPropTokenRow = React.memo(_QfPropTokenRow);

export type BaseQfPreviewPropertiesProps = {
  heading?: string;
  groups?: React.ReactNode;
  tokens?: React.ReactNode;
  onOpenInspector?: () => void;
  openInspectorDisabled?: boolean;
  groupsList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  inspectorBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  title?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tokensList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "groups" | "groupsList" | "head" | "heading" | "inspectorBtn" | "onOpenInspector" | "openInspectorDisabled" | "pcStyle" | "root" | "style" | "title" | "tokens" | "tokensList"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QfPreviewProperties = React.forwardRef<HTMLElement, BaseQfPreviewPropertiesProps>(function _QfPreviewProperties(props, ref) {
  const _groupsListTag = (props.groupsList?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _inspectorBtnTag = (props.inspectorBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _titleTag = (props.title?.as ?? "span") as React.ElementType;
  const _tokensListTag = (props.tokensList?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_QfPreviewProperties_div_cd1e6ee9_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "groups", "groupsList", "head", "heading", "inspectorBtn", "onOpenInspector", "openInspectorDisabled", "pcStyle", "root", "style", "title", "tokens", "tokensList"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewProperties_div_fa3561e9_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_titleTag {..._omit(props.title as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewProperties_span_f5046fa0_0", props.title?.className].filter(Boolean).join(" ")}>
              {props.title?.children !== undefined ? props.title.children : (<>
                {props.heading ?? "Paperclip & CSS Properties"}
              </>)}
            </_titleTag>
            <_inspectorBtnTag data-testid="spotlight-open-inspector" type="button" onClick={() => { if (!props.openInspectorDisabled) props.onOpenInspector?.(); }} disabled={Boolean(props.openInspectorDisabled)} {..._omit(props.inspectorBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewProperties_button_300e0a0d_0", props.inspectorBtn?.className].filter(Boolean).join(" ")}>
              {props.inspectorBtn?.children !== undefined ? props.inspectorBtn.children : (<>
                Open Inspector
              </>)}
            </_inspectorBtnTag>
          </>)}
        </_headTag>
        <_groupsListTag {..._omit(props.groupsList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewProperties_div_7bc6cc63_0", props.groupsList?.className].filter(Boolean).join(" ")}>
          {props.groupsList?.children !== undefined ? props.groupsList.children : (<>
            {props.groups}
          </>)}
        </_groupsListTag>
        <_tokensListTag {..._omit(props.tokensList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QfPreviewProperties_div_bbfc09e5_0", props.tokensList?.className].filter(Boolean).join(" ")}>
          {props.tokensList?.children !== undefined ? props.tokensList.children : (<>
            {props.tokens}
          </>)}
        </_tokensListTag>
      </>)}
    </_rootTag>
  );
});

export type QfPreviewPropertiesProps = BaseQfPreviewPropertiesProps;
export const QfPreviewProperties = React.memo(_QfPreviewProperties);

export type BaseQuickFindModalViewProps = {
  query?: string;
  placeholder?: string;
  primaryActionLabel?: string;
  secondaryKeyLabel?: string;
  secondaryActionLabel?: string;
  aiMode?: boolean;
  dragging?: boolean;
  showSecondary?: boolean;
  preview?: React.ReactNode;
  results?: React.ReactNode;
  onQueryChanged?: (value: string) => void;
  queryChangedDisabled?: boolean;
  onItemActivated?: (value: string) => void;
  itemActivatedDisabled?: boolean;
  onItemUsed?: (value: string) => void;
  itemUsedDisabled?: boolean;
  onMovedNext?: () => void;
  movedNextDisabled?: boolean;
  onMovedPrev?: () => void;
  movedPrevDisabled?: boolean;
  onAskAiToggled?: () => void;
  askAiToggledDisabled?: boolean;
  onSettingsOpened?: () => void;
  settingsOpenedDisabled?: boolean;
  onClosed?: () => void;
  closedDisabled?: boolean;
  aiSearchIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  askAiBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  backdrop?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  btnText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  footer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  header?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  hints?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kAlt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kEnter?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kStd?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kTab?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lAlt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lEnter?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lStd?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lTab?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  listPane?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modal?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  previewPane?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  primaryHint?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rightHints?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  searchIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  searchInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  searchWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  secondaryHint?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  shortcutHint?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  split?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stdHint?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tabHint?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "aiMode" | "aiSearchIcon" | "askAiBtn" | "askAiToggledDisabled" | "backdrop" | "btnText" | "children" | "className" | "closedDisabled" | "dragging" | "footer" | "header" | "hints" | "itemActivatedDisabled" | "itemUsedDisabled" | "kAlt" | "kEnter" | "kStd" | "kTab" | "lAlt" | "lEnter" | "lStd" | "lTab" | "listPane" | "modal" | "movedNextDisabled" | "movedPrevDisabled" | "onAskAiToggled" | "onClosed" | "onItemActivated" | "onItemUsed" | "onMovedNext" | "onMovedPrev" | "onQueryChanged" | "onSettingsOpened" | "pcStyle" | "placeholder" | "preview" | "previewPane" | "primaryActionLabel" | "primaryHint" | "query" | "queryChangedDisabled" | "results" | "rightHints" | "searchIcon" | "searchInput" | "searchWrap" | "secondaryActionLabel" | "secondaryHint" | "secondaryKeyLabel" | "settingsOpenedDisabled" | "shortcutHint" | "showSecondary" | "split" | "stdHint" | "style" | "tabHint"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _QuickFindModalView = React.forwardRef<HTMLElement, BaseQuickFindModalViewProps>(function _QuickFindModalView(props, ref) {
  const _aiSearchIconTag = (props.aiSearchIcon?.as ?? "span") as React.ElementType;
  const _askAiBtnTag = (props.askAiBtn?.as ?? "button") as React.ElementType;
  const _backdropTag = (props.backdrop?.as ?? "div") as React.ElementType;
  const _btnTextTag = (props.btnText?.as ?? "span") as React.ElementType;
  const _footerTag = (props.footer?.as ?? "div") as React.ElementType;
  const _headerTag = (props.header?.as ?? "div") as React.ElementType;
  const _hintsTag = (props.hints?.as ?? "div") as React.ElementType;
  const _kAltTag = (props.kAlt?.as ?? "kbd") as React.ElementType;
  const _kEnterTag = (props.kEnter?.as ?? "kbd") as React.ElementType;
  const _kStdTag = (props.kStd?.as ?? "kbd") as React.ElementType;
  const _kTabTag = (props.kTab?.as ?? "kbd") as React.ElementType;
  const _lAltTag = (props.lAlt?.as ?? "span") as React.ElementType;
  const _lEnterTag = (props.lEnter?.as ?? "span") as React.ElementType;
  const _lStdTag = (props.lStd?.as ?? "span") as React.ElementType;
  const _lTabTag = (props.lTab?.as ?? "span") as React.ElementType;
  const _listPaneTag = (props.listPane?.as ?? "div") as React.ElementType;
  const _modalTag = (props.modal?.as ?? "div") as React.ElementType;
  const _previewPaneTag = (props.previewPane?.as ?? "div") as React.ElementType;
  const _primaryHintTag = (props.primaryHint?.as ?? "span") as React.ElementType;
  const _rightHintsTag = (props.rightHints?.as ?? "div") as React.ElementType;
  const _searchIconTag = (props.searchIcon?.as ?? "span") as React.ElementType;
  const _searchInputTag = (props.searchInput?.as ?? "input") as React.ElementType;
  const _searchWrapTag = (props.searchWrap?.as ?? "div") as React.ElementType;
  const _secondaryHintTag = (props.secondaryHint?.as ?? "span") as React.ElementType;
  const _shortcutHintTag = (props.shortcutHint?.as ?? "kbd") as React.ElementType;
  const _splitTag = (props.split?.as ?? "div") as React.ElementType;
  const _stdHintTag = (props.stdHint?.as ?? "span") as React.ElementType;
  const _tabHintTag = (props.tabHint?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_QuickFindModalView_div_e2e9bf43_0", props.aiMode ? "v-aiMode" : "", props.dragging ? "v-dragging" : "", props.showSecondary ? "v-showSecondary" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.backdrop?.className, props.className].filter(Boolean).join(" ");
  return (
    <_backdropTag ref={ref as React.Ref<never>} data-testid="quick-find-backdrop" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "aiMode", "aiSearchIcon", "askAiBtn", "askAiToggledDisabled", "backdrop", "btnText", "children", "className", "closedDisabled", "dragging", "footer", "header", "hints", "itemActivatedDisabled", "itemUsedDisabled", "kAlt", "kEnter", "kStd", "kTab", "lAlt", "lEnter", "lStd", "lTab", "listPane", "modal", "movedNextDisabled", "movedPrevDisabled", "onAskAiToggled", "onClosed", "onItemActivated", "onItemUsed", "onMovedNext", "onMovedPrev", "onQueryChanged", "onSettingsOpened", "pcStyle", "placeholder", "preview", "previewPane", "primaryActionLabel", "primaryHint", "query", "queryChangedDisabled", "results", "rightHints", "searchIcon", "searchInput", "searchWrap", "secondaryActionLabel", "secondaryHint", "secondaryKeyLabel", "settingsOpenedDisabled", "shortcutHint", "showSecondary", "split", "stdHint", "style", "tabHint"])} {..._omit(props.backdrop as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.backdrop?.style, ...props.style }}>
      {props.backdrop?.children !== undefined ? props.backdrop.children : (<>
        <_modalTag aria-label="Quick Find" aria-modal="true" data-testid="quick-find-modal" role="dialog" {..._omit(props.modal as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_div_adc791f2_0", props.modal?.className].filter(Boolean).join(" ")}>
          {props.modal?.children !== undefined ? props.modal.children : (<>
            <_headerTag {..._omit(props.header as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_div_b05d1fed_0", props.header?.className].filter(Boolean).join(" ")}>
              {props.header?.children !== undefined ? props.header.children : (<>
                <_searchWrapTag {..._omit(props.searchWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_div_4ad6c273_0", props.searchWrap?.className].filter(Boolean).join(" ")}>
                  {props.searchWrap?.children !== undefined ? props.searchWrap.children : (<>
                    <_searchIconTag {..._omit(props.searchIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_span_435da7db_0", props.searchIcon?.className].filter(Boolean).join(" ")}>
                      {props.searchIcon?.children !== undefined ? props.searchIcon.children : (<>
                        <icons.IconSearch $$scopeClassName="_pc_inst_dc125292_0" size="sm" />
                      </>)}
                    </_searchIconTag>
                    <_aiSearchIconTag {..._omit(props.aiSearchIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_span_e0a78821_0", props.aiSearchIcon?.className].filter(Boolean).join(" ")}>
                      {props.aiSearchIcon?.children !== undefined ? props.aiSearchIcon.children : (<>
                        <icons.IconSparkles $$scopeClassName="_pc_inst_a2ff4ddf_0" size="sm" />
                      </>)}
                    </_aiSearchIconTag>
                    <_searchInputTag aria-label="Search workspace or ask AI" autofocus="true" data-testid="quick-find-input" placeholder={props.placeholder ?? "Search components, files, tokens, commands…"} type="text" value={props.query ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.queryChangedDisabled) props.onQueryChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.closedDisabled) props.onClosed?.(); } }} disabled={Boolean(props.queryChangedDisabled && props.itemActivatedDisabled && props.itemUsedDisabled && props.closedDisabled && props.movedNextDisabled && props.movedPrevDisabled && props.askAiToggledDisabled && props.settingsOpenedDisabled)} {..._omit(props.searchInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_QuickFindModalView_input_572e46e0_0", props.searchInput?.className].filter(Boolean).join(" ")} />
                  </>)}
                </_searchWrapTag>
                <_askAiBtnTag data-testid="quick-find-ask-ai" type="button" onClick={() => { if (!props.askAiToggledDisabled) props.onAskAiToggled?.(); }} disabled={Boolean(props.askAiToggledDisabled)} {..._omit(props.askAiBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_button_3e03671d_0", props.askAiBtn?.className].filter(Boolean).join(" ")}>
                  {props.askAiBtn?.children !== undefined ? props.askAiBtn.children : (<>
                    <icons.IconSparkles $$scopeClassName="_pc_inst_08e8c8ee_0" size="xs" />
                    <_btnTextTag {..._omit(props.btnText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_span_54325dfc_0", props.btnText?.className].filter(Boolean).join(" ")}>
                      {props.btnText?.children !== undefined ? props.btnText.children : (<>
                        Ask AI
                      </>)}
                    </_btnTextTag>
                  </>)}
                </_askAiBtnTag>
              </>)}
            </_headerTag>
            <_splitTag {..._omit(props.split as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_div_5b0980f8_0", props.split?.className].filter(Boolean).join(" ")}>
              {props.split?.children !== undefined ? props.split.children : (<>
                <_listPaneTag aria-label="Quick Find results" data-testid="quick-find-list" role="listbox" {..._omit(props.listPane as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_div_25646706_0", props.listPane?.className].filter(Boolean).join(" ")}>
                  {props.listPane?.children !== undefined ? props.listPane.children : (<>
                    {props.results}
                  </>)}
                </_listPaneTag>
                <_previewPaneTag data-testid="quick-find-preview" {..._omit(props.previewPane as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_div_044a6e82_0", props.previewPane?.className].filter(Boolean).join(" ")}>
                  {props.previewPane?.children !== undefined ? props.previewPane.children : (<>
                    {props.preview}
                  </>)}
                </_previewPaneTag>
              </>)}
            </_splitTag>
            <_footerTag {..._omit(props.footer as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_div_b4fec67b_0", props.footer?.className].filter(Boolean).join(" ")}>
              {props.footer?.children !== undefined ? props.footer.children : (<>
                <_hintsTag {..._omit(props.hints as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_div_bb46b021_0", props.hints?.className].filter(Boolean).join(" ")}>
                  {props.hints?.children !== undefined ? props.hints.children : (<>
                    <_primaryHintTag {..._omit(props.primaryHint as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_span_dbfb906c_0", props.primaryHint?.className].filter(Boolean).join(" ")}>
                      {props.primaryHint?.children !== undefined ? props.primaryHint.children : (<>
                        <_kEnterTag {..._omit(props.kEnter as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_kbd_89dc63e3_0", props.kEnter?.className].filter(Boolean).join(" ")}>
                          {props.kEnter?.children !== undefined ? props.kEnter.children : (<>
                            ↵
                          </>)}
                        </_kEnterTag>
                        <_lEnterTag {..._omit(props.lEnter as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_span_acff5921_0", props.lEnter?.className].filter(Boolean).join(" ")}>
                          {props.lEnter?.children !== undefined ? props.lEnter.children : (<>
                            {props.primaryActionLabel ?? "Go to source"}
                          </>)}
                        </_lEnterTag>
                      </>)}
                    </_primaryHintTag>
                    <_secondaryHintTag {..._omit(props.secondaryHint as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_span_d153d974_0", props.secondaryHint?.className].filter(Boolean).join(" ")}>
                      {props.secondaryHint?.children !== undefined ? props.secondaryHint.children : (<>
                        <_kAltTag {..._omit(props.kAlt as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_kbd_7c0c4ad1_0", props.kAlt?.className].filter(Boolean).join(" ")}>
                          {props.kAlt?.children !== undefined ? props.kAlt.children : (<>
                            {props.secondaryKeyLabel ?? "⌘↵"}
                          </>)}
                        </_kAltTag>
                        <_lAltTag {..._omit(props.lAlt as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_span_56aa830d_0", props.lAlt?.className].filter(Boolean).join(" ")}>
                          {props.lAlt?.children !== undefined ? props.lAlt.children : (<>
                            {props.secondaryActionLabel ?? "Insert instance"}
                          </>)}
                        </_lAltTag>
                      </>)}
                    </_secondaryHintTag>
                    <_tabHintTag {..._omit(props.tabHint as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_span_e9e6c895_0", props.tabHint?.className].filter(Boolean).join(" ")}>
                      {props.tabHint?.children !== undefined ? props.tabHint.children : (<>
                        <_kTabTag {..._omit(props.kTab as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_kbd_b391e446_0", props.kTab?.className].filter(Boolean).join(" ")}>
                          {props.kTab?.children !== undefined ? props.kTab.children : (<>
                            Tab
                          </>)}
                        </_kTabTag>
                        <_lTabTag {..._omit(props.lTab as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_span_dcac0130_0", props.lTab?.className].filter(Boolean).join(" ")}>
                          {props.lTab?.children !== undefined ? props.lTab.children : (<>
                            Ask AI
                          </>)}
                        </_lTabTag>
                      </>)}
                    </_tabHintTag>
                  </>)}
                </_hintsTag>
                <_rightHintsTag {..._omit(props.rightHints as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_div_0ed91e81_0", props.rightHints?.className].filter(Boolean).join(" ")}>
                  {props.rightHints?.children !== undefined ? props.rightHints.children : (<>
                    <_stdHintTag {..._omit(props.stdHint as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_span_e2a991df_0", props.stdHint?.className].filter(Boolean).join(" ")}>
                      {props.stdHint?.children !== undefined ? props.stdHint.children : (<>
                        <_kStdTag {..._omit(props.kStd as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_kbd_42ee907d_0", props.kStd?.className].filter(Boolean).join(" ")}>
                          {props.kStd?.children !== undefined ? props.kStd.children : (<>
                            ⌘,
                          </>)}
                        </_kStdTag>
                        <_lStdTag {..._omit(props.lStd as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_span_bf1aa2b1_0", props.lStd?.className].filter(Boolean).join(" ")}>
                          {props.lStd?.children !== undefined ? props.lStd.children : (<>
                            Standards
                          </>)}
                        </_lStdTag>
                      </>)}
                    </_stdHintTag>
                    <_shortcutHintTag {..._omit(props.shortcutHint as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_QuickFindModalView_kbd_64cfa38f_0", props.shortcutHint?.className].filter(Boolean).join(" ")}>
                      {props.shortcutHint?.children !== undefined ? props.shortcutHint.children : (<>
                        ⌘/
                      </>)}
                    </_shortcutHintTag>
                  </>)}
                </_rightHintsTag>
              </>)}
            </_footerTag>
          </>)}
        </_modalTag>
      </>)}
    </_backdropTag>
  );
});

export type QuickFindModalViewProps = BaseQuickFindModalViewProps;
export const QuickFindModalView = React.memo(_QuickFindModalView);

