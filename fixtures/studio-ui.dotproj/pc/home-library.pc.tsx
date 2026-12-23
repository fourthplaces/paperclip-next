import React from "react";
import "./tokens.pc.css";
import "./home-library.pc.css";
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

export type BaseHlFilterBtnProps = {
  label?: string;
  testId?: string;
  active?: boolean;
  hovered?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "hovered" | "label" | "onSelected" | "pcStyle" | "root" | "selectedDisabled" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _HlFilterBtn = React.forwardRef<HTMLButtonElement, BaseHlFilterBtnProps>(function _HlFilterBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_HlFilterBtn_button_c1867fcc_0", props.active ? "v-active" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-selected={props.active ? "true" : "false"} data-testid={props.testId ?? ""} role="tab" type="button" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} disabled={Boolean(props.selectedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "hovered", "label", "onSelected", "pcStyle", "root", "selectedDisabled", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? "All"}
      </>)}
    </_rootTag>
  );
});

export type HlFilterBtnProps = BaseHlFilterBtnProps;
export const HlFilterBtn = React.memo(_HlFilterBtn);

export type BaseHlTagChipProps = {
  label?: string;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "label" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _HlTagChip = React.forwardRef<HTMLElement, BaseHlTagChipProps>(function _HlTagChip(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_HlTagChip_span_2099c4a4_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "label", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type HlTagChipProps = BaseHlTagChipProps;
export const HlTagChip = React.memo(_HlTagChip);

export type BaseHlWorkspaceCardProps = {
  path?: string;
  kind?: string;
  title?: string;
  subtitle?: string;
  badgeLabel?: string;
  previewUrl?: string;
  opening?: boolean;
  hasPreview?: boolean;
  hasTags?: boolean;
  hovered?: boolean;
  tags?: React.ReactNode;
  onOpened?: () => void;
  openedDisabled?: boolean;
  badge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  glyphFallback?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  media?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  previewImg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  subtitleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tagsRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "badge" | "badgeLabel" | "body" | "children" | "className" | "glyphFallback" | "hasPreview" | "hasTags" | "hovered" | "kind" | "media" | "onOpened" | "openedDisabled" | "opening" | "path" | "pcStyle" | "previewImg" | "previewUrl" | "root" | "style" | "subtitle" | "subtitleEl" | "tags" | "tagsRow" | "title" | "titleEl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _HlWorkspaceCard = React.forwardRef<HTMLButtonElement, BaseHlWorkspaceCardProps>(function _HlWorkspaceCard(props, ref) {
  const _badgeTag = (props.badge?.as ?? "span") as React.ElementType;
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _glyphFallbackTag = (props.glyphFallback?.as ?? "span") as React.ElementType;
  const _mediaTag = (props.media?.as ?? "div") as React.ElementType;
  const _previewImgTag = (props.previewImg?.as ?? "img") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const _subtitleElTag = (props.subtitleEl?.as ?? "span") as React.ElementType;
  const _tagsRowTag = (props.tagsRow?.as ?? "div") as React.ElementType;
  const _titleElTag = (props.titleEl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_HlWorkspaceCard_button_9b0176e3_0", props.opening ? "v-opening" : "", props.hasPreview ? "v-hasPreview" : "", props.hasTags ? "v-hasTags" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-kind={props.kind ?? ""} data-workspace-path={props.path ?? ""} title={props.path ?? ""} type="button" onClick={() => { if (!props.openedDisabled) props.onOpened?.(); }} disabled={Boolean(props.openedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "badge", "badgeLabel", "body", "children", "className", "glyphFallback", "hasPreview", "hasTags", "hovered", "kind", "media", "onOpened", "openedDisabled", "opening", "path", "pcStyle", "previewImg", "previewUrl", "root", "style", "subtitle", "subtitleEl", "tags", "tagsRow", "title", "titleEl"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_mediaTag {..._omit(props.media as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HlWorkspaceCard_div_b332627b_0", props.media?.className].filter(Boolean).join(" ")}>
          {props.media?.children !== undefined ? props.media.children : (<>
            <_previewImgTag alt={props.title ?? ""} loading="lazy" src={props.previewUrl ?? ""} {..._omit(props.previewImg as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_HlWorkspaceCard_img_02b8cad9_0", props.previewImg?.className].filter(Boolean).join(" ")} />
            <_glyphFallbackTag aria-hidden="true" {..._omit(props.glyphFallback as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HlWorkspaceCard_span_07fc0271_0", props.glyphFallback?.className].filter(Boolean).join(" ")}>
              {props.glyphFallback?.children !== undefined ? props.glyphFallback.children : (<>
                <icons.IconLayers $$scopeClassName="_pc_inst_afe7a05b_0" size="md" />
              </>)}
            </_glyphFallbackTag>
            <_badgeTag {..._omit(props.badge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HlWorkspaceCard_span_ed2a59a2_0", props.badge?.className].filter(Boolean).join(" ")}>
              {props.badge?.children !== undefined ? props.badge.children : (<>
                {props.badgeLabel ?? ""}
              </>)}
            </_badgeTag>
          </>)}
        </_mediaTag>
        <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HlWorkspaceCard_div_91cb7cdd_0", props.body?.className].filter(Boolean).join(" ")}>
          {props.body?.children !== undefined ? props.body.children : (<>
            <_titleElTag {..._omit(props.titleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HlWorkspaceCard_span_42e228cc_0", props.titleEl?.className].filter(Boolean).join(" ")}>
              {props.titleEl?.children !== undefined ? props.titleEl.children : (<>
                {props.title ?? ""}
              </>)}
            </_titleElTag>
            <_subtitleElTag {..._omit(props.subtitleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HlWorkspaceCard_span_bbeef52c_0", props.subtitleEl?.className].filter(Boolean).join(" ")}>
              {props.subtitleEl?.children !== undefined ? props.subtitleEl.children : (<>
                {props.subtitle ?? ""}
              </>)}
            </_subtitleElTag>
            <_tagsRowTag {..._omit(props.tagsRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HlWorkspaceCard_div_24a35707_0", props.tagsRow?.className].filter(Boolean).join(" ")}>
              {props.tagsRow?.children !== undefined ? props.tagsRow.children : (<>
                {props.tags}
              </>)}
            </_tagsRowTag>
          </>)}
        </_bodyTag>
      </>)}
    </_rootTag>
  );
});

export type HlWorkspaceCardProps = BaseHlWorkspaceCardProps;
export const HlWorkspaceCard = React.memo(_HlWorkspaceCard);

export type BaseHlProjectCardProps = {
  projectId?: string;
  title?: string;
  subtitle?: string;
  badgeLabel?: string;
  previewUrl?: string;
  sketch?: boolean;
  hasPreview?: boolean;
  hasBadge?: boolean;
  hovered?: boolean;
  onOpened?: () => void;
  openedDisabled?: boolean;
  badge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  media?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  placeholder?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  previewImg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  subtitleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "badge" | "badgeLabel" | "body" | "children" | "className" | "hasBadge" | "hasPreview" | "hovered" | "media" | "onOpened" | "openedDisabled" | "pcStyle" | "placeholder" | "previewImg" | "previewUrl" | "projectId" | "root" | "sketch" | "style" | "subtitle" | "subtitleEl" | "title" | "titleEl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _HlProjectCard = React.forwardRef<HTMLButtonElement, BaseHlProjectCardProps>(function _HlProjectCard(props, ref) {
  const _badgeTag = (props.badge?.as ?? "span") as React.ElementType;
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _mediaTag = (props.media?.as ?? "div") as React.ElementType;
  const _placeholderTag = (props.placeholder?.as ?? "span") as React.ElementType;
  const _previewImgTag = (props.previewImg?.as ?? "img") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const _subtitleElTag = (props.subtitleEl?.as ?? "span") as React.ElementType;
  const _titleElTag = (props.titleEl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_HlProjectCard_button_06ead793_0", props.sketch ? "v-sketch" : "", props.hasPreview ? "v-hasPreview" : "", props.hasBadge ? "v-hasBadge" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-project-id={props.projectId ?? ""} type="button" onClick={() => { if (!props.openedDisabled) props.onOpened?.(); }} disabled={Boolean(props.openedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "badge", "badgeLabel", "body", "children", "className", "hasBadge", "hasPreview", "hovered", "media", "onOpened", "openedDisabled", "pcStyle", "placeholder", "previewImg", "previewUrl", "projectId", "root", "sketch", "style", "subtitle", "subtitleEl", "title", "titleEl"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_mediaTag {..._omit(props.media as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HlProjectCard_div_ea7cedaf_0", props.media?.className].filter(Boolean).join(" ")}>
          {props.media?.children !== undefined ? props.media.children : (<>
            <_previewImgTag alt={props.title ?? ""} src={props.previewUrl ?? ""} {..._omit(props.previewImg as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_HlProjectCard_img_822a4db0_0", props.previewImg?.className].filter(Boolean).join(" ")} />
            <_placeholderTag aria-hidden="true" {..._omit(props.placeholder as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HlProjectCard_span_b2841115_0", props.placeholder?.className].filter(Boolean).join(" ")}>
              {props.placeholder?.children !== undefined ? props.placeholder.children : (<>
                <icons.IconFrame $$scopeClassName="_pc_inst_f753de0f_0" size="md" />
              </>)}
            </_placeholderTag>
            <_badgeTag {..._omit(props.badge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HlProjectCard_span_b572887b_0", props.badge?.className].filter(Boolean).join(" ")}>
              {props.badge?.children !== undefined ? props.badge.children : (<>
                {props.badgeLabel ?? ""}
              </>)}
            </_badgeTag>
          </>)}
        </_mediaTag>
        <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HlProjectCard_div_282239f1_0", props.body?.className].filter(Boolean).join(" ")}>
          {props.body?.children !== undefined ? props.body.children : (<>
            <_titleElTag {..._omit(props.titleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HlProjectCard_span_b9a6f3f2_0", props.titleEl?.className].filter(Boolean).join(" ")}>
              {props.titleEl?.children !== undefined ? props.titleEl.children : (<>
                {props.title ?? ""}
              </>)}
            </_titleElTag>
            <_subtitleElTag {..._omit(props.subtitleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HlProjectCard_span_68af55ae_0", props.subtitleEl?.className].filter(Boolean).join(" ")}>
              {props.subtitleEl?.children !== undefined ? props.subtitleEl.children : (<>
                {props.subtitle ?? ""}
              </>)}
            </_subtitleElTag>
          </>)}
        </_bodyTag>
      </>)}
    </_rootTag>
  );
});

export type HlProjectCardProps = BaseHlProjectCardProps;
export const HlProjectCard = React.memo(_HlProjectCard);

export type BaseHomeLibraryViewProps = {
  hasWorkspace?: boolean;
  filters?: React.ReactNode;
  projectCards?: React.ReactNode;
  workspaceCards?: React.ReactNode;
  onNewProject?: () => void;
  newProjectDisabled?: boolean;
  filterGroup?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  grid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  newBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  studiesHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  studiesSection?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  studiesTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  title?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  wsGrid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  wsHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  wsSection?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  wsTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "filterGroup" | "filters" | "grid" | "hasWorkspace" | "head" | "newBtn" | "newProjectDisabled" | "onNewProject" | "pcStyle" | "projectCards" | "root" | "studiesHead" | "studiesSection" | "studiesTitle" | "style" | "title" | "workspaceCards" | "wsGrid" | "wsHead" | "wsSection" | "wsTitle"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _HomeLibraryView = React.forwardRef<HTMLElement, BaseHomeLibraryViewProps>(function _HomeLibraryView(props, ref) {
  const _filterGroupTag = (props.filterGroup?.as ?? "div") as React.ElementType;
  const _gridTag = (props.grid?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "header") as React.ElementType;
  const _newBtnTag = (props.newBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _studiesHeadTag = (props.studiesHead?.as ?? "div") as React.ElementType;
  const _studiesSectionTag = (props.studiesSection?.as ?? "section") as React.ElementType;
  const _studiesTitleTag = (props.studiesTitle?.as ?? "h2") as React.ElementType;
  const _titleTag = (props.title?.as ?? "h1") as React.ElementType;
  const _wsGridTag = (props.wsGrid?.as ?? "div") as React.ElementType;
  const _wsHeadTag = (props.wsHead?.as ?? "div") as React.ElementType;
  const _wsSectionTag = (props.wsSection?.as ?? "section") as React.ElementType;
  const _wsTitleTag = (props.wsTitle?.as ?? "h2") as React.ElementType;
  const rootClasses = ["_pc_HomeLibraryView_div_dec9446a_0", props.hasWorkspace ? "v-hasWorkspace" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "filterGroup", "filters", "grid", "hasWorkspace", "head", "newBtn", "newProjectDisabled", "onNewProject", "pcStyle", "projectCards", "root", "studiesHead", "studiesSection", "studiesTitle", "style", "title", "workspaceCards", "wsGrid", "wsHead", "wsSection", "wsTitle"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HomeLibraryView_header_de248b66_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_titleTag {..._omit(props.title as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HomeLibraryView_h1_8978f29d_0", props.title?.className].filter(Boolean).join(" ")}>
              {props.title?.children !== undefined ? props.title.children : (<>
                Dotwork
              </>)}
            </_titleTag>
            <_newBtnTag type="button" onClick={() => { if (!props.newProjectDisabled) props.onNewProject?.(); }} disabled={Boolean(props.newProjectDisabled)} {..._omit(props.newBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HomeLibraryView_button_f64b0fea_0", props.newBtn?.className].filter(Boolean).join(" ")}>
              {props.newBtn?.children !== undefined ? props.newBtn.children : (<>
                <icons.IconPlus $$scopeClassName="_pc_inst_8326663c_0" size="xs" />
                <span className="_pc_HomeLibraryView_span_edcfc9fd_0">
                  New
                </span>
              </>)}
            </_newBtnTag>
          </>)}
        </_headTag>
        <_wsSectionTag data-testid="workspace-gallery" {..._omit(props.wsSection as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HomeLibraryView_section_c5282757_0", props.wsSection?.className].filter(Boolean).join(" ")}>
          {props.wsSection?.children !== undefined ? props.wsSection.children : (<>
            <_wsHeadTag {..._omit(props.wsHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HomeLibraryView_div_0527b6ad_0", props.wsHead?.className].filter(Boolean).join(" ")}>
              {props.wsHead?.children !== undefined ? props.wsHead.children : (<>
                <_wsTitleTag {..._omit(props.wsTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HomeLibraryView_h2_596bb801_0", props.wsTitle?.className].filter(Boolean).join(" ")}>
                  {props.wsTitle?.children !== undefined ? props.wsTitle.children : (<>
                    Workspace
                  </>)}
                </_wsTitleTag>
                <_filterGroupTag aria-label="Kinds" role="tablist" {..._omit(props.filterGroup as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HomeLibraryView_div_3ca3caa1_0", props.filterGroup?.className].filter(Boolean).join(" ")}>
                  {props.filterGroup?.children !== undefined ? props.filterGroup.children : (<>
                    {props.filters}
                  </>)}
                </_filterGroupTag>
              </>)}
            </_wsHeadTag>
            <_wsGridTag {..._omit(props.wsGrid as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HomeLibraryView_div_7e3519fb_0", props.wsGrid?.className].filter(Boolean).join(" ")}>
              {props.wsGrid?.children !== undefined ? props.wsGrid.children : (<>
                {props.workspaceCards}
              </>)}
            </_wsGridTag>
          </>)}
        </_wsSectionTag>
        <_studiesSectionTag {..._omit(props.studiesSection as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HomeLibraryView_section_8084b9c6_0", props.studiesSection?.className].filter(Boolean).join(" ")}>
          {props.studiesSection?.children !== undefined ? props.studiesSection.children : (<>
            <_studiesHeadTag {..._omit(props.studiesHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HomeLibraryView_div_bd854b17_0", props.studiesHead?.className].filter(Boolean).join(" ")}>
              {props.studiesHead?.children !== undefined ? props.studiesHead.children : (<>
                <_studiesTitleTag {..._omit(props.studiesTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HomeLibraryView_h2_c3f91e3d_0", props.studiesTitle?.className].filter(Boolean).join(" ")}>
                  {props.studiesTitle?.children !== undefined ? props.studiesTitle.children : (<>
                    Studies
                  </>)}
                </_studiesTitleTag>
              </>)}
            </_studiesHeadTag>
            <_gridTag data-testid="home-grid" {..._omit(props.grid as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HomeLibraryView_div_27f92368_0", props.grid?.className].filter(Boolean).join(" ")}>
              {props.grid?.children !== undefined ? props.grid.children : (<>
                {props.projectCards}
              </>)}
            </_gridTag>
          </>)}
        </_studiesSectionTag>
      </>)}
    </_rootTag>
  );
});

export type HomeLibraryViewProps = BaseHomeLibraryViewProps;
export const HomeLibraryView = React.memo(_HomeLibraryView);

