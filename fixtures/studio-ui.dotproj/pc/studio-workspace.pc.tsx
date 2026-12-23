import React from "react";
import "./tokens.pc.css";
import "./studio-workspace.pc.css";
import * as a from "./kit-atoms.pc.tsx";
import * as kit from "./kit-chrome.pc.tsx";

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

export type BaseStudioViewportShellProps = {
  content?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "content" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StudioViewportShell = React.forwardRef<HTMLElement, BaseStudioViewportShellProps>(function _StudioViewportShell(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_StudioViewportShell_div_01c5e200_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-studio-viewport="true" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "content", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.content}
      </>)}
    </_rootTag>
  );
});

export type StudioViewportShellProps = BaseStudioViewportShellProps;
export const StudioViewportShell = React.memo(_StudioViewportShell);

export type BaseStudioWorkspaceProps = {
  previewMode?: boolean;
  compactMinimap?: boolean;
  bottomDock?: React.ReactNode;
  leftPanel?: React.ReactNode;
  overlays?: React.ReactNode;
  rightPanel?: React.ReactNode;
  stage?: React.ReactNode;
  topBar?: React.ReactNode;
  bottomChrome?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  centerHud?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  hudLayer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stageLayer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  topChrome?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "bottomChrome" | "bottomDock" | "centerHud" | "children" | "className" | "compactMinimap" | "hudLayer" | "leftPanel" | "overlays" | "pcStyle" | "previewMode" | "rightPanel" | "root" | "stage" | "stageLayer" | "style" | "topBar" | "topChrome"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StudioWorkspace = React.forwardRef<HTMLElement, BaseStudioWorkspaceProps>(function _StudioWorkspace(props, ref) {
  const _bottomChromeTag = (props.bottomChrome?.as ?? "div") as React.ElementType;
  const _centerHudTag = (props.centerHud?.as ?? "div") as React.ElementType;
  const _hudLayerTag = (props.hudLayer?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _stageLayerTag = (props.stageLayer?.as ?? "div") as React.ElementType;
  const _topChromeTag = (props.topChrome?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_StudioWorkspace_div_1c528d1d_0", props.previewMode ? "v-previewMode" : "", props.compactMinimap ? "v-compactMinimap" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "bottomChrome", "bottomDock", "centerHud", "children", "className", "compactMinimap", "hudLayer", "leftPanel", "overlays", "pcStyle", "previewMode", "rightPanel", "root", "stage", "stageLayer", "style", "topBar", "topChrome"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_stageLayerTag {..._omit(props.stageLayer as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioWorkspace_div_b9ec7734_0", props.stageLayer?.className].filter(Boolean).join(" ")}>
          {props.stageLayer?.children !== undefined ? props.stageLayer.children : (<>
            {props.stage}
          </>)}
        </_stageLayerTag>
        <_hudLayerTag {..._omit(props.hudLayer as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioWorkspace_div_87ff4e99_0", props.hudLayer?.className].filter(Boolean).join(" ")}>
          {props.hudLayer?.children !== undefined ? props.hudLayer.children : (<>
            {props.leftPanel}
            <_centerHudTag {..._omit(props.centerHud as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioWorkspace_div_66603da3_0", props.centerHud?.className].filter(Boolean).join(" ")}>
              {props.centerHud?.children !== undefined ? props.centerHud.children : (<>
                <_topChromeTag {..._omit(props.topChrome as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioWorkspace_div_f23930e7_0", props.topChrome?.className].filter(Boolean).join(" ")}>
                  {props.topChrome?.children !== undefined ? props.topChrome.children : (<>
                    {props.topBar}
                  </>)}
                </_topChromeTag>
                <_bottomChromeTag {..._omit(props.bottomChrome as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioWorkspace_div_460c5dab_0", props.bottomChrome?.className].filter(Boolean).join(" ")}>
                  {props.bottomChrome?.children !== undefined ? props.bottomChrome.children : (<>
                    {props.bottomDock}
                  </>)}
                </_bottomChromeTag>
              </>)}
            </_centerHudTag>
            {props.rightPanel}
          </>)}
        </_hudLayerTag>
        {props.overlays}
      </>)}
    </_rootTag>
  );
});

export type StudioWorkspaceProps = BaseStudioWorkspaceProps;
export const StudioWorkspace = React.memo(_StudioWorkspace);

export type BaseStudioPreviewArtboardProps = {
  previewHudWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
};

const _StudioPreviewArtboard = React.forwardRef<HTMLElement, BaseStudioPreviewArtboardProps>(function _StudioPreviewArtboard(props, _ref) {
  const _previewHudWrapTag = (props.previewHudWrap?.as ?? "div") as React.ElementType;
  return (
    <StudioWorkspace $$scopeClassName="_pc_inst_6cebb0ae_0" previewMode={true} leftPanel={null} overlays={<><_previewHudWrapTag {..._omit(props.previewHudWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioPreviewArtboard_div_d59a33c6_0", props.previewHudWrap?.className].filter(Boolean).join(" ")}>
  {props.previewHudWrap?.children !== undefined ? props.previewHudWrap.children : (<>
    <kit.KitFloatingPill $$scopeClassName="_pc_inst_4a772914_0">
      <a.KitSegmentBar $$scopeClassName="_pc_inst_d94c8637_0">
        <a.KitSegmentItem $$scopeClassName="_pc_inst_a9621409_0" active={true}>
          Web
        </a.KitSegmentItem>
        <a.KitSegmentItem $$scopeClassName="_pc_inst_a9621409_1">
          SwiftUI
        </a.KitSegmentItem>
        <a.KitSegmentItem $$scopeClassName="_pc_inst_a9621409_2">
          Compose
        </a.KitSegmentItem>
      </a.KitSegmentBar>
      <a.KitButton $$scopeClassName="_pc_inst_7e880269_0" shape="pill" size="xs" tone="solid">
        Exit Preview
      </a.KitButton>
    </kit.KitFloatingPill>
  </>)}
</_previewHudWrapTag>
</>} rightPanel={null} />
  );
});

export type StudioPreviewArtboardProps = BaseStudioPreviewArtboardProps;
export const StudioPreviewArtboard = React.memo(_StudioPreviewArtboard);

