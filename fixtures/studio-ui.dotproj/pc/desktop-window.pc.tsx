import React from "react";
import "./tokens.pc.css";
import "./desktop-window.pc.css";
import * as studio from "./studio-workspace.pc.tsx";
import * as gallery from "./board-home.pc.tsx";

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

export type BaseDesktopWindowProps = {
  overlays?: React.ReactNode;
  popovers?: React.ReactNode;
  tabBar?: React.ReactNode;
  workspace?: React.ReactNode;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "body" | "children" | "className" | "overlays" | "pcStyle" | "popovers" | "root" | "style" | "tabBar" | "workspace"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopWindow = React.forwardRef<HTMLElement, BaseDesktopWindowProps>(function _DesktopWindow(props, ref) {
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopWindow_div_2237e0bb_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "body", "children", "className", "overlays", "pcStyle", "popovers", "root", "style", "tabBar", "workspace"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.tabBar}
        {props.popovers}
        <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopWindow_div_e33cd598_0", props.body?.className].filter(Boolean).join(" ")}>
          {props.body?.children !== undefined ? props.body.children : (<>
            {props.workspace}
          </>)}
        </_bodyTag>
        {props.overlays}
      </>)}
    </_rootTag>
  );
});

export type DesktopWindowProps = BaseDesktopWindowProps;
export const DesktopWindow = React.memo(_DesktopWindow);

export type BaseDesktopPreviewArtboardProps = {
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
};

const _DesktopPreviewArtboard = React.forwardRef<HTMLElement, BaseDesktopPreviewArtboardProps>(function _DesktopPreviewArtboard(_props, _ref) {
  return (
    <DesktopWindow $$scopeClassName="_pc_inst_b5584758_0" workspace={<><studio.StudioPreviewArtboard $$scopeClassName="_pc_inst_ae98ab87_0" />
</>} />
  );
});

export type DesktopPreviewArtboardProps = BaseDesktopPreviewArtboardProps;
export const DesktopPreviewArtboard = React.memo(_DesktopPreviewArtboard);

export type BaseDesktopHomeArtboardProps = {
  homeGrid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  homeTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  homeWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
};

const _DesktopHomeArtboard = React.forwardRef<HTMLElement, BaseDesktopHomeArtboardProps>(function _DesktopHomeArtboard(props, _ref) {
  const _homeGridTag = (props.homeGrid?.as ?? "div") as React.ElementType;
  const _homeTitleTag = (props.homeTitle?.as ?? "div") as React.ElementType;
  const _homeWrapTag = (props.homeWrap?.as ?? "div") as React.ElementType;
  return (
    <DesktopWindow $$scopeClassName="_pc_inst_1df92e01_0" workspace={<><_homeWrapTag {..._omit(props.homeWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopHomeArtboard_div_d023ae36_0", props.homeWrap?.className].filter(Boolean).join(" ")}>
  {props.homeWrap?.children !== undefined ? props.homeWrap.children : (<>
    <_homeTitleTag {..._omit(props.homeTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopHomeArtboard_div_4862b67c_0", props.homeTitle?.className].filter(Boolean).join(" ")}>
      {props.homeTitle?.children !== undefined ? props.homeTitle.children : (<>
        Dotwork Projects
      </>)}
    </_homeTitleTag>
    <_homeGridTag {..._omit(props.homeGrid as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopHomeArtboard_div_496651b2_0", props.homeGrid?.className].filter(Boolean).join(" ")}>
      {props.homeGrid?.children !== undefined ? props.homeGrid.children : (<>
        <gallery.ProjectCard $$scopeClassName="_pc_inst_38de909f_0" title={"Dotwork Studio UI"} />
        <gallery.ProjectCard $$scopeClassName="_pc_inst_38de909f_1" title={"Twin Orbs"} />
        <gallery.ProjectCard $$scopeClassName="_pc_inst_38de909f_2" title={"Landing Hero"} />
      </>)}
    </_homeGridTag>
  </>)}
</_homeWrapTag>
</>} />
  );
});

export type DesktopHomeArtboardProps = BaseDesktopHomeArtboardProps;
export const DesktopHomeArtboard = React.memo(_DesktopHomeArtboard);

