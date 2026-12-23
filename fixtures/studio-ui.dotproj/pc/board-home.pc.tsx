import React from "react";
import "./tokens.pc.css";
import "./board-home.pc.css";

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

export type BaseHomeLibraryShellProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _HomeLibraryShell = React.forwardRef<HTMLElement, BaseHomeLibraryShellProps>(function _HomeLibraryShell(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_HomeLibraryShell_div_b6e20c8a_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type HomeLibraryShellProps = BaseHomeLibraryShellProps;
export const HomeLibraryShell = React.memo(_HomeLibraryShell);

export type BaseHomeLibraryHeadProps = {
  actions?: React.ReactNode;
  title?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "children" | "className" | "pcStyle" | "root" | "style" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _HomeLibraryHead = React.forwardRef<HTMLElement, BaseHomeLibraryHeadProps>(function _HomeLibraryHead(props, ref) {
  const _rootTag = (props.root?.as ?? "header") as React.ElementType;
  const rootClasses = ["_pc_HomeLibraryHead_header_a3275fce_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "children", "className", "pcStyle", "root", "style", "title"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <h1 className="_pc_HomeLibraryHead_h1_d4d6cef0_0">
          {props.title}
        </h1>
        <div className="_pc_HomeLibraryHead_div_aee1053d_0">
          {props.actions}
        </div>
      </>)}
    </_rootTag>
  );
});

export type HomeLibraryHeadProps = BaseHomeLibraryHeadProps;
export const HomeLibraryHead = React.memo(_HomeLibraryHead);

export type BaseFilterPillGroupProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _FilterPillGroup = React.forwardRef<HTMLElement, BaseFilterPillGroupProps>(function _FilterPillGroup(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_FilterPillGroup_div_6cfc6480_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type FilterPillGroupProps = BaseFilterPillGroupProps;
export const FilterPillGroup = React.memo(_FilterPillGroup);

export type BaseFilterPillBtnProps = {
  active?: boolean;
  disabled?: boolean;
  hovered?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "disabled" | "hovered" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _FilterPillBtn = React.forwardRef<HTMLButtonElement, BaseFilterPillBtnProps>(function _FilterPillBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_FilterPillBtn_button_f2e6d14c_0", props.active ? "v-active" : "", props.disabled ? "v-disabled" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "disabled", "hovered", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type FilterPillBtnProps = BaseFilterPillBtnProps;
export const FilterPillBtn = React.memo(_FilterPillBtn);

export type BaseProjectCardProps = {
  opening?: boolean;
  sketch?: boolean;
  hovered?: boolean;
  badge?: React.ReactNode;
  media?: React.ReactNode;
  subtitle?: React.ReactNode;
  tags?: React.ReactNode;
  title?: React.ReactNode;
  badgeSlot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "badge" | "badgeSlot" | "body" | "children" | "className" | "hovered" | "media" | "opening" | "pcStyle" | "root" | "sketch" | "style" | "subtitle" | "tags" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ProjectCard = React.forwardRef<HTMLButtonElement, BaseProjectCardProps>(function _ProjectCard(props, ref) {
  const _badgeSlotTag = (props.badgeSlot?.as ?? "div") as React.ElementType;
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_ProjectCard_button_aa14759c_0", props.opening ? "v-opening" : "", props.sketch ? "v-sketch" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "badge", "badgeSlot", "body", "children", "className", "hovered", "media", "opening", "pcStyle", "root", "sketch", "style", "subtitle", "tags", "title"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <div className="_pc_ProjectCard_div_0337d440_0">
          {props.media}
          <_badgeSlotTag {..._omit(props.badgeSlot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ProjectCard_div_ad208cb4_0", props.badgeSlot?.className].filter(Boolean).join(" ")}>
            {props.badgeSlot?.children !== undefined ? props.badgeSlot.children : (<>
              {props.badge}
            </>)}
          </_badgeSlotTag>
        </div>
        <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ProjectCard_div_5684fb28_0", props.body?.className].filter(Boolean).join(" ")}>
          {props.body?.children !== undefined ? props.body.children : (<>
            <span className="_pc_ProjectCard_span_5f7a3eaa_0">
              {props.title}
            </span>
            <span className="_pc_ProjectCard_span_a5976558_0">
              {props.subtitle}
            </span>
            <div className="_pc_ProjectCard_div_a85abec2_0">
              {props.tags}
            </div>
          </>)}
        </_bodyTag>
      </>)}
    </_rootTag>
  );
});

export type ProjectCardProps = BaseProjectCardProps;
export const ProjectCard = React.memo(_ProjectCard);

export type BasePaletteTileProps = {
  hovered?: boolean;
  label?: React.ReactNode;
  swatch?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "hovered" | "label" | "pcStyle" | "root" | "style" | "swatch"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PaletteTile = React.forwardRef<HTMLButtonElement, BasePaletteTileProps>(function _PaletteTile(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_PaletteTile_button_160d7774_0", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "hovered", "label", "pcStyle", "root", "style", "swatch"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <div className="_pc_PaletteTile_div_256cc55d_0">
          {props.swatch}
        </div>
        <span className="_pc_PaletteTile_span_aa63e494_0">
          {props.label}
        </span>
      </>)}
    </_rootTag>
  );
});

export type PaletteTileProps = BasePaletteTileProps;
export const PaletteTile = React.memo(_PaletteTile);

