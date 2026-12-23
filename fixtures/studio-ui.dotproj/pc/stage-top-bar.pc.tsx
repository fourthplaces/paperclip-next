import React from "react";
import "./tokens.pc.css";
import "./stage-top-bar.pc.css";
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

export type BaseStageTopModeRowProps = {
  label?: string;
  titleText?: string;
  testId?: string;
  active?: boolean;
  isDesign?: boolean;
  isPreview?: boolean;
  isCustom?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  customLabel?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  designIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  previewIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "clickedDisabled" | "customLabel" | "designIcon" | "isCustom" | "isDesign" | "isPreview" | "label" | "onClicked" | "pcStyle" | "previewIcon" | "root" | "style" | "testId" | "titleText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StageTopModeRow = React.forwardRef<HTMLButtonElement, BaseStageTopModeRowProps>(function _StageTopModeRow(props, ref) {
  const _customLabelTag = (props.customLabel?.as ?? "span") as React.ElementType;
  const _designIconTag = (props.designIcon?.as ?? "span") as React.ElementType;
  const _previewIconTag = (props.previewIcon?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_StageTopModeRow_button_acee05ff_0", props.active ? "v-active" : "", props.isDesign ? "v-isDesign" : "", props.isPreview ? "v-isPreview" : "", props.isCustom ? "v-isCustom" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-label={props.label ?? ""} data-testid={props.testId ?? ""} title={props.titleText ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "clickedDisabled", "customLabel", "designIcon", "isCustom", "isDesign", "isPreview", "label", "onClicked", "pcStyle", "previewIcon", "root", "style", "testId", "titleText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_designIconTag {..._omit(props.designIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopModeRow_span_e04ed09d_0", props.designIcon?.className].filter(Boolean).join(" ")}>
          {props.designIcon?.children !== undefined ? props.designIcon.children : (<>
            <icons.IconLayout $$scopeClassName="_pc_inst_1e847e05_0" size="sm" />
          </>)}
        </_designIconTag>
        <_previewIconTag {..._omit(props.previewIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopModeRow_span_9c49bb63_0", props.previewIcon?.className].filter(Boolean).join(" ")}>
          {props.previewIcon?.children !== undefined ? props.previewIcon.children : (<>
            <icons.IconPlay $$scopeClassName="_pc_inst_70dba98a_0" size="sm" />
          </>)}
        </_previewIconTag>
        <_customLabelTag {..._omit(props.customLabel as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopModeRow_span_ad248969_0", props.customLabel?.className].filter(Boolean).join(" ")}>
          {props.customLabel?.children !== undefined ? props.customLabel.children : (<>
            {props.label ?? ""}
          </>)}
        </_customLabelTag>
      </>)}
    </_rootTag>
  );
});

export type StageTopModeRowProps = BaseStageTopModeRowProps;
export const StageTopModeRow = React.memo(_StageTopModeRow);

export type BaseStageTopPlaytestRowProps = {
  label?: string;
  testId?: string;
  active?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  dot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "clickedDisabled" | "dot" | "label" | "lbl" | "onClicked" | "pcStyle" | "root" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StageTopPlaytestRow = React.forwardRef<HTMLButtonElement, BaseStageTopPlaytestRowProps>(function _StageTopPlaytestRow(props, ref) {
  const _dotTag = (props.dot?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_StageTopPlaytestRow_button_0ac52ef6_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} role="menuitemradio" type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "clickedDisabled", "dot", "label", "lbl", "onClicked", "pcStyle", "root", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_dotTag aria-hidden="true" {..._omit(props.dot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StageTopPlaytestRow_span_e82687ab_0", props.dot?.className].filter(Boolean).join(" ")} />
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPlaytestRow_span_393c5c06_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.label ?? ""}
          </>)}
        </_lblTag>
      </>)}
    </_rootTag>
  );
});

export type StageTopPlaytestRowProps = BaseStageTopPlaytestRowProps;
export const StageTopPlaytestRow = React.memo(_StageTopPlaytestRow);

export type BaseStageTopHistoryRowProps = {
  stepText?: string;
  label?: string;
  active?: boolean;
  future?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  idx?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "clickedDisabled" | "future" | "idx" | "label" | "lbl" | "onClicked" | "pcStyle" | "root" | "stepText" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StageTopHistoryRow = React.forwardRef<HTMLButtonElement, BaseStageTopHistoryRowProps>(function _StageTopHistoryRow(props, ref) {
  const _idxTag = (props.idx?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_StageTopHistoryRow_button_4170b8f4_0", props.active ? "v-active" : "", props.future ? "v-future" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "clickedDisabled", "future", "idx", "label", "lbl", "onClicked", "pcStyle", "root", "stepText", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_idxTag {..._omit(props.idx as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopHistoryRow_span_f5e5e7a3_0", props.idx?.className].filter(Boolean).join(" ")}>
          {props.idx?.children !== undefined ? props.idx.children : (<>
            {props.stepText ?? "0"}
          </>)}
        </_idxTag>
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopHistoryRow_span_cad42726_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.label ?? ""}
          </>)}
        </_lblTag>
      </>)}
    </_rootTag>
  );
});

export type StageTopHistoryRowProps = BaseStageTopHistoryRowProps;
export const StageTopHistoryRow = React.memo(_StageTopHistoryRow);

export type BaseStageTopPeerRowProps = {
  name?: string;
  initials?: string;
  kindLabel?: string;
  statusText?: string;
  fileText?: string;
  scopeText?: string;
  followBtnLabel?: string;
  avatarTitle?: string;
  avatarTestId?: string;
  popoverTestId?: string;
  followTestId?: string;
  bgColor?: string | number;
  inkColor?: string | number;
  borderColor?: string | number;
  isAgent?: boolean;
  isFollowing?: boolean;
  menuOpen?: boolean;
  hasFile?: boolean;
  hasScope?: boolean;
  hasMeta?: boolean;
  onAvatarClicked?: () => void;
  avatarClickedDisabled?: boolean;
  onFollowClicked?: () => void;
  followClickedDisabled?: boolean;
  agentGlyph?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  avatarBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  badge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  badgeBotIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  badgeInitials?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fileTag?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  followBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  initialsText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kindLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  meta?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  popover?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  scopeTag?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  statusLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "agentGlyph" | "avatarBtn" | "avatarClickedDisabled" | "avatarTestId" | "avatarTitle" | "badge" | "badgeBotIcon" | "badgeInitials" | "bgColor" | "borderColor" | "children" | "className" | "fileTag" | "fileText" | "followBtn" | "followBtnLabel" | "followClickedDisabled" | "followTestId" | "hasFile" | "hasMeta" | "hasScope" | "head" | "initials" | "initialsText" | "inkColor" | "isAgent" | "isFollowing" | "kindLabel" | "kindLbl" | "menuOpen" | "meta" | "name" | "nameLbl" | "nameRow" | "onAvatarClicked" | "onFollowClicked" | "pcStyle" | "popover" | "popoverTestId" | "root" | "scopeTag" | "scopeText" | "statusLbl" | "statusText" | "style" | "titleWrap"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StageTopPeerRow = React.forwardRef<HTMLElement, BaseStageTopPeerRowProps>(function _StageTopPeerRow(props, ref) {
  const _agentGlyphTag = (props.agentGlyph?.as ?? "span") as React.ElementType;
  const _avatarBtnTag = (props.avatarBtn?.as ?? "button") as React.ElementType;
  const _badgeTag = (props.badge?.as ?? "span") as React.ElementType;
  const _badgeBotIconTag = (props.badgeBotIcon?.as ?? "span") as React.ElementType;
  const _badgeInitialsTag = (props.badgeInitials?.as ?? "span") as React.ElementType;
  const _fileTagTag = (props.fileTag?.as ?? "span") as React.ElementType;
  const _followBtnTag = (props.followBtn?.as ?? "button") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _initialsTextTag = (props.initialsText?.as ?? "span") as React.ElementType;
  const _kindLblTag = (props.kindLbl?.as ?? "span") as React.ElementType;
  const _metaTag = (props.meta?.as ?? "div") as React.ElementType;
  const _nameLblTag = (props.nameLbl?.as ?? "span") as React.ElementType;
  const _nameRowTag = (props.nameRow?.as ?? "div") as React.ElementType;
  const _popoverTag = (props.popover?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _scopeTagTag = (props.scopeTag?.as ?? "span") as React.ElementType;
  const _statusLblTag = (props.statusLbl?.as ?? "div") as React.ElementType;
  const _titleWrapTag = (props.titleWrap?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_StageTopPeerRow_div_f47dec3b_0", props.isAgent ? "v-isAgent" : "", props.isFollowing ? "v-isFollowing" : "", props.menuOpen ? "v-menuOpen" : "", props.hasFile ? "v-hasFile" : "", props.hasScope ? "v-hasScope" : "", props.hasMeta ? "v-hasMeta" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.bgColor !== undefined ? { "--pc-bgColor": props.bgColor } : {}),
    ...(props.borderColor !== undefined ? { "--pc-borderColor": props.borderColor } : {}),
    ...(props.inkColor !== undefined ? { "--pc-inkColor": props.inkColor } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "agentGlyph", "avatarBtn", "avatarClickedDisabled", "avatarTestId", "avatarTitle", "badge", "badgeBotIcon", "badgeInitials", "bgColor", "borderColor", "children", "className", "fileTag", "fileText", "followBtn", "followBtnLabel", "followClickedDisabled", "followTestId", "hasFile", "hasMeta", "hasScope", "head", "initials", "initialsText", "inkColor", "isAgent", "isFollowing", "kindLabel", "kindLbl", "menuOpen", "meta", "name", "nameLbl", "nameRow", "onAvatarClicked", "onFollowClicked", "pcStyle", "popover", "popoverTestId", "root", "scopeTag", "scopeText", "statusLbl", "statusText", "style", "titleWrap"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_avatarBtnTag data-testid={props.avatarTestId ?? ""} title={props.avatarTitle ?? ""} type="button" onClick={() => { if (!props.avatarClickedDisabled) props.onAvatarClicked?.(); }} disabled={Boolean(props.avatarClickedDisabled)} {..._omit(props.avatarBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPeerRow_button_a3b98f87_0", props.avatarBtn?.className].filter(Boolean).join(" ")}>
          {props.avatarBtn?.children !== undefined ? props.avatarBtn.children : (<>
            <_agentGlyphTag aria-hidden="true" {..._omit(props.agentGlyph as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPeerRow_span_6d25b8bf_0", props.agentGlyph?.className].filter(Boolean).join(" ")}>
              {props.agentGlyph?.children !== undefined ? props.agentGlyph.children : (<>
                <icons.IconBot $$scopeClassName="_pc_inst_0b3bc0f6_0" size="xs" />
              </>)}
            </_agentGlyphTag>
            <_initialsTextTag {..._omit(props.initialsText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPeerRow_span_38aca9a8_0", props.initialsText?.className].filter(Boolean).join(" ")}>
              {props.initialsText?.children !== undefined ? props.initialsText.children : (<>
                {props.initials ?? ""}
              </>)}
            </_initialsTextTag>
          </>)}
        </_avatarBtnTag>
        <_popoverTag data-testid={props.popoverTestId ?? ""} role="dialog" {..._omit(props.popover as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPeerRow_div_26e8274c_0", props.popover?.className].filter(Boolean).join(" ")}>
          {props.popover?.children !== undefined ? props.popover.children : (<>
            <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPeerRow_div_ead8a59a_0", props.head?.className].filter(Boolean).join(" ")}>
              {props.head?.children !== undefined ? props.head.children : (<>
                <_badgeTag {..._omit(props.badge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPeerRow_span_88b93998_0", props.badge?.className].filter(Boolean).join(" ")}>
                  {props.badge?.children !== undefined ? props.badge.children : (<>
                    <_badgeBotIconTag aria-hidden="true" {..._omit(props.badgeBotIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPeerRow_span_1dff066a_0", props.badgeBotIcon?.className].filter(Boolean).join(" ")}>
                      {props.badgeBotIcon?.children !== undefined ? props.badgeBotIcon.children : (<>
                        <icons.IconBot $$scopeClassName="_pc_inst_10644808_0" size="xs" />
                      </>)}
                    </_badgeBotIconTag>
                    <_badgeInitialsTag {..._omit(props.badgeInitials as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPeerRow_span_3f0e1057_0", props.badgeInitials?.className].filter(Boolean).join(" ")}>
                      {props.badgeInitials?.children !== undefined ? props.badgeInitials.children : (<>
                        {props.initials ?? ""}
                      </>)}
                    </_badgeInitialsTag>
                  </>)}
                </_badgeTag>
                <_titleWrapTag {..._omit(props.titleWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPeerRow_div_280bb446_0", props.titleWrap?.className].filter(Boolean).join(" ")}>
                  {props.titleWrap?.children !== undefined ? props.titleWrap.children : (<>
                    <_nameRowTag {..._omit(props.nameRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPeerRow_div_89d99423_0", props.nameRow?.className].filter(Boolean).join(" ")}>
                      {props.nameRow?.children !== undefined ? props.nameRow.children : (<>
                        <_nameLblTag {..._omit(props.nameLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPeerRow_span_bd99de4a_0", props.nameLbl?.className].filter(Boolean).join(" ")}>
                          {props.nameLbl?.children !== undefined ? props.nameLbl.children : (<>
                            {props.name ?? ""}
                          </>)}
                        </_nameLblTag>
                        <_kindLblTag {..._omit(props.kindLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPeerRow_span_886432f9_0", props.kindLbl?.className].filter(Boolean).join(" ")}>
                          {props.kindLbl?.children !== undefined ? props.kindLbl.children : (<>
                            {props.kindLabel ?? "Human"}
                          </>)}
                        </_kindLblTag>
                      </>)}
                    </_nameRowTag>
                    <_statusLblTag {..._omit(props.statusLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPeerRow_div_4952a08a_0", props.statusLbl?.className].filter(Boolean).join(" ")}>
                      {props.statusLbl?.children !== undefined ? props.statusLbl.children : (<>
                        {props.statusText ?? "Online"}
                      </>)}
                    </_statusLblTag>
                  </>)}
                </_titleWrapTag>
              </>)}
            </_headTag>
            <_metaTag {..._omit(props.meta as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPeerRow_div_bc9d399d_0", props.meta?.className].filter(Boolean).join(" ")}>
              {props.meta?.children !== undefined ? props.meta.children : (<>
                <_fileTagTag {..._omit(props.fileTag as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPeerRow_span_76c1468c_0", props.fileTag?.className].filter(Boolean).join(" ")}>
                  {props.fileTag?.children !== undefined ? props.fileTag.children : (<>
                    {props.fileText ?? ""}
                  </>)}
                </_fileTagTag>
                <_scopeTagTag {..._omit(props.scopeTag as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPeerRow_span_35797a66_0", props.scopeTag?.className].filter(Boolean).join(" ")}>
                  {props.scopeTag?.children !== undefined ? props.scopeTag.children : (<>
                    {props.scopeText ?? ""}
                  </>)}
                </_scopeTagTag>
              </>)}
            </_metaTag>
            <_followBtnTag data-testid={props.followTestId ?? ""} type="button" onClick={() => { if (!props.followClickedDisabled) props.onFollowClicked?.(); }} disabled={Boolean(props.followClickedDisabled)} {..._omit(props.followBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopPeerRow_button_508934f8_0", props.followBtn?.className].filter(Boolean).join(" ")}>
              {props.followBtn?.children !== undefined ? props.followBtn.children : (<>
                {props.followBtnLabel ?? "Follow"}
              </>)}
            </_followBtnTag>
          </>)}
        </_popoverTag>
      </>)}
    </_rootTag>
  );
});

export type StageTopPeerRowProps = BaseStageTopPeerRowProps;
export const StageTopPeerRow = React.memo(_StageTopPeerRow);

export type BaseStageTopBarViewProps = {
  followPrefix?: string;
  followName?: string;
  followFile?: string;
  followInitials?: string;
  followAvatarBg?: string | number;
  followAvatarInk?: string | number;
  followAvatarBorder?: string | number;
  followStopLabel?: string;
  drillText?: string;
  drillOpenLabel?: string;
  tourProgress?: string;
  tourLabel?: string;
  backLabel?: string;
  projectTitle?: string;
  activePageLabel?: string;
  breadcrumbTitle?: string;
  playtestActiveLabel?: string;
  historyTitle?: string;
  historyCountText?: string;
  historyCursorStr?: string;
  historyMaxStr?: string;
  takesLabel?: string;
  takesTitle?: string;
  hidden?: boolean;
  hasOpenPopover?: boolean;
  showFollow?: boolean;
  followPaused?: boolean;
  hasFollowFile?: boolean;
  showWorkshop?: boolean;
  showDrill?: boolean;
  showDrillOpenSource?: boolean;
  showTour?: boolean;
  showDefault?: boolean;
  showBack?: boolean;
  showBreadcrumb?: boolean;
  hasActivePage?: boolean;
  showModes?: boolean;
  showPlaytest?: boolean;
  playtestOpen?: boolean;
  playtestFlashing?: boolean;
  showHistory?: boolean;
  historyOpen?: boolean;
  historyAtOriginal?: boolean;
  showTakes?: boolean;
  selfMenuOpen?: boolean;
  themeDark?: boolean;
  themeLight?: boolean;
  themeAtelier?: boolean;
  densityDefault?: boolean;
  densityCompact?: boolean;
  historyItemsSlot?: React.ReactNode;
  modesSlot?: React.ReactNode;
  peersSlot?: React.ReactNode;
  playtestSlot?: React.ReactNode;
  workshopSlot?: React.ReactNode;
  onScrimClicked?: () => void;
  scrimClickedDisabled?: boolean;
  onFollowResumeClicked?: () => void;
  followResumeClickedDisabled?: boolean;
  onFollowStopClicked?: () => void;
  followStopClickedDisabled?: boolean;
  onDrillExitClicked?: () => void;
  drillExitClickedDisabled?: boolean;
  onDrillOpenSourceClicked?: () => void;
  drillOpenSourceClickedDisabled?: boolean;
  onTourPrevClicked?: () => void;
  tourPrevClickedDisabled?: boolean;
  onTourNextClicked?: () => void;
  tourNextClickedDisabled?: boolean;
  onTourDoneClicked?: () => void;
  tourDoneClickedDisabled?: boolean;
  onBackClicked?: () => void;
  backClickedDisabled?: boolean;
  onPlaytestTriggerClicked?: () => void;
  playtestTriggerClickedDisabled?: boolean;
  onHistoryToggleClicked?: () => void;
  historyToggleClickedDisabled?: boolean;
  onHistorySliderInput?: (value: string) => void;
  historySliderInputDisabled?: boolean;
  onHistoryOriginalClicked?: () => void;
  historyOriginalClickedDisabled?: boolean;
  onTakesClicked?: () => void;
  takesClickedDisabled?: boolean;
  onSelfAvatarClicked?: () => void;
  selfAvatarClickedDisabled?: boolean;
  onThemeDarkClicked?: () => void;
  themeDarkClickedDisabled?: boolean;
  onThemeLightClicked?: () => void;
  themeLightClickedDisabled?: boolean;
  onThemeAtelierClicked?: () => void;
  themeAtelierClickedDisabled?: boolean;
  onDensityDefaultClicked?: () => void;
  densityDefaultClickedDisabled?: boolean;
  onDensityCompactClicked?: () => void;
  densityCompactClickedDisabled?: boolean;
  atelierBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  backBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  backWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  breadcrumb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  caret?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  cmpDensBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  darkBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  defDensBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  defaultPill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  densitySeg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  doneBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  dot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  drillExitBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  drillExitLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  drillLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  drillOpenBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  drillPill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  followAvatar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  followFileLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  followPill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  followText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  histCount?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  histHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  histList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  histSlider?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  historyBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  historyPopover?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  historyWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  labelLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lightBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  modeSwitcher?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nextBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  nextLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  origBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  origIdx?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  origLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pageLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pageSlash?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  playtestBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  playtestMenu?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  playtestWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  prefixLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  presenceCluster?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  prevBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  prevLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  progressLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  projLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  resumeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  scrim?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  selfBadge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  selfBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  selfHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  selfItem?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  selfKind?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  selfName?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  selfNameRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  selfPopover?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  selfSub?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  selfTitles?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sepHist?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sepPlaytest?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sepPresence?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stopBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  takesBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  takesDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  takesTxt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  themeSeg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tourPill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tourText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  workshopHost?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "activePageLabel" | "atelierBtn" | "backBtn" | "backClickedDisabled" | "backLabel" | "backWrap" | "breadcrumb" | "breadcrumbTitle" | "caret" | "children" | "className" | "cmpDensBtn" | "darkBtn" | "defDensBtn" | "defaultPill" | "densityCompact" | "densityCompactClickedDisabled" | "densityDefault" | "densityDefaultClickedDisabled" | "densitySeg" | "doneBtn" | "dot" | "drillExitBtn" | "drillExitClickedDisabled" | "drillExitLbl" | "drillLbl" | "drillOpenBtn" | "drillOpenLabel" | "drillOpenSourceClickedDisabled" | "drillPill" | "drillText" | "followAvatar" | "followAvatarBg" | "followAvatarBorder" | "followAvatarInk" | "followFile" | "followFileLbl" | "followInitials" | "followName" | "followPaused" | "followPill" | "followPrefix" | "followResumeClickedDisabled" | "followStopClickedDisabled" | "followStopLabel" | "followText" | "hasActivePage" | "hasFollowFile" | "hasOpenPopover" | "hidden" | "histCount" | "histHead" | "histList" | "histSlider" | "historyAtOriginal" | "historyBtn" | "historyCountText" | "historyCursorStr" | "historyItemsSlot" | "historyMaxStr" | "historyOpen" | "historyOriginalClickedDisabled" | "historyPopover" | "historySliderInputDisabled" | "historyTitle" | "historyToggleClickedDisabled" | "historyWrap" | "labelLbl" | "lbl" | "lightBtn" | "modeSwitcher" | "modesSlot" | "nameLbl" | "nextBtn" | "nextLbl" | "onBackClicked" | "onDensityCompactClicked" | "onDensityDefaultClicked" | "onDrillExitClicked" | "onDrillOpenSourceClicked" | "onFollowResumeClicked" | "onFollowStopClicked" | "onHistoryOriginalClicked" | "onHistorySliderInput" | "onHistoryToggleClicked" | "onPlaytestTriggerClicked" | "onScrimClicked" | "onSelfAvatarClicked" | "onTakesClicked" | "onThemeAtelierClicked" | "onThemeDarkClicked" | "onThemeLightClicked" | "onTourDoneClicked" | "onTourNextClicked" | "onTourPrevClicked" | "origBtn" | "origIdx" | "origLbl" | "pageLbl" | "pageSlash" | "pcStyle" | "peersSlot" | "playtestActiveLabel" | "playtestBtn" | "playtestFlashing" | "playtestMenu" | "playtestOpen" | "playtestSlot" | "playtestTriggerClickedDisabled" | "playtestWrap" | "prefixLbl" | "presenceCluster" | "prevBtn" | "prevLbl" | "progressLbl" | "projLbl" | "projectTitle" | "resumeBtn" | "root" | "scrim" | "scrimClickedDisabled" | "selfAvatarClickedDisabled" | "selfBadge" | "selfBtn" | "selfHead" | "selfItem" | "selfKind" | "selfMenuOpen" | "selfName" | "selfNameRow" | "selfPopover" | "selfSub" | "selfTitles" | "sepHist" | "sepPlaytest" | "sepPresence" | "showBack" | "showBreadcrumb" | "showDefault" | "showDrill" | "showDrillOpenSource" | "showFollow" | "showHistory" | "showModes" | "showPlaytest" | "showTakes" | "showTour" | "showWorkshop" | "stopBtn" | "style" | "takesBtn" | "takesClickedDisabled" | "takesDot" | "takesLabel" | "takesTitle" | "takesTxt" | "themeAtelier" | "themeAtelierClickedDisabled" | "themeDark" | "themeDarkClickedDisabled" | "themeLight" | "themeLightClickedDisabled" | "themeSeg" | "tourDoneClickedDisabled" | "tourLabel" | "tourNextClickedDisabled" | "tourPill" | "tourPrevClickedDisabled" | "tourProgress" | "tourText" | "workshopHost" | "workshopSlot"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StageTopBarView = React.forwardRef<HTMLElement, BaseStageTopBarViewProps>(function _StageTopBarView(props, ref) {
  const _atelierBtnTag = (props.atelierBtn?.as ?? "button") as React.ElementType;
  const _backBtnTag = (props.backBtn?.as ?? "button") as React.ElementType;
  const _backWrapTag = (props.backWrap?.as ?? "span") as React.ElementType;
  const _breadcrumbTag = (props.breadcrumb?.as ?? "div") as React.ElementType;
  const _caretTag = (props.caret?.as ?? "span") as React.ElementType;
  const _cmpDensBtnTag = (props.cmpDensBtn?.as ?? "button") as React.ElementType;
  const _darkBtnTag = (props.darkBtn?.as ?? "button") as React.ElementType;
  const _defDensBtnTag = (props.defDensBtn?.as ?? "button") as React.ElementType;
  const _defaultPillTag = (props.defaultPill?.as ?? "div") as React.ElementType;
  const _densitySegTag = (props.densitySeg?.as ?? "div") as React.ElementType;
  const _doneBtnTag = (props.doneBtn?.as ?? "button") as React.ElementType;
  const _dotTag = (props.dot?.as ?? "span") as React.ElementType;
  const _drillExitBtnTag = (props.drillExitBtn?.as ?? "button") as React.ElementType;
  const _drillExitLblTag = (props.drillExitLbl?.as ?? "span") as React.ElementType;
  const _drillLblTag = (props.drillLbl?.as ?? "span") as React.ElementType;
  const _drillOpenBtnTag = (props.drillOpenBtn?.as ?? "button") as React.ElementType;
  const _drillPillTag = (props.drillPill?.as ?? "div") as React.ElementType;
  const _followAvatarTag = (props.followAvatar?.as ?? "span") as React.ElementType;
  const _followFileLblTag = (props.followFileLbl?.as ?? "span") as React.ElementType;
  const _followPillTag = (props.followPill?.as ?? "div") as React.ElementType;
  const _followTextTag = (props.followText?.as ?? "span") as React.ElementType;
  const _histCountTag = (props.histCount?.as ?? "span") as React.ElementType;
  const _histHeadTag = (props.histHead?.as ?? "div") as React.ElementType;
  const _histListTag = (props.histList?.as ?? "div") as React.ElementType;
  const _histSliderTag = (props.histSlider?.as ?? "input") as React.ElementType;
  const _historyBtnTag = (props.historyBtn?.as ?? "button") as React.ElementType;
  const _historyPopoverTag = (props.historyPopover?.as ?? "div") as React.ElementType;
  const _historyWrapTag = (props.historyWrap?.as ?? "div") as React.ElementType;
  const _labelLblTag = (props.labelLbl?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _lightBtnTag = (props.lightBtn?.as ?? "button") as React.ElementType;
  const _modeSwitcherTag = (props.modeSwitcher?.as ?? "div") as React.ElementType;
  const _nameLblTag = (props.nameLbl?.as ?? "strong") as React.ElementType;
  const _nextBtnTag = (props.nextBtn?.as ?? "button") as React.ElementType;
  const _nextLblTag = (props.nextLbl?.as ?? "span") as React.ElementType;
  const _origBtnTag = (props.origBtn?.as ?? "button") as React.ElementType;
  const _origIdxTag = (props.origIdx?.as ?? "span") as React.ElementType;
  const _origLblTag = (props.origLbl?.as ?? "span") as React.ElementType;
  const _pageLblTag = (props.pageLbl?.as ?? "span") as React.ElementType;
  const _pageSlashTag = (props.pageSlash?.as ?? "span") as React.ElementType;
  const _playtestBtnTag = (props.playtestBtn?.as ?? "button") as React.ElementType;
  const _playtestMenuTag = (props.playtestMenu?.as ?? "div") as React.ElementType;
  const _playtestWrapTag = (props.playtestWrap?.as ?? "div") as React.ElementType;
  const _prefixLblTag = (props.prefixLbl?.as ?? "span") as React.ElementType;
  const _presenceClusterTag = (props.presenceCluster?.as ?? "div") as React.ElementType;
  const _prevBtnTag = (props.prevBtn?.as ?? "button") as React.ElementType;
  const _prevLblTag = (props.prevLbl?.as ?? "span") as React.ElementType;
  const _progressLblTag = (props.progressLbl?.as ?? "strong") as React.ElementType;
  const _projLblTag = (props.projLbl?.as ?? "span") as React.ElementType;
  const _resumeBtnTag = (props.resumeBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _scrimTag = (props.scrim?.as ?? "div") as React.ElementType;
  const _selfBadgeTag = (props.selfBadge?.as ?? "span") as React.ElementType;
  const _selfBtnTag = (props.selfBtn?.as ?? "button") as React.ElementType;
  const _selfHeadTag = (props.selfHead?.as ?? "div") as React.ElementType;
  const _selfItemTag = (props.selfItem?.as ?? "div") as React.ElementType;
  const _selfKindTag = (props.selfKind?.as ?? "span") as React.ElementType;
  const _selfNameTag = (props.selfName?.as ?? "span") as React.ElementType;
  const _selfNameRowTag = (props.selfNameRow?.as ?? "div") as React.ElementType;
  const _selfPopoverTag = (props.selfPopover?.as ?? "div") as React.ElementType;
  const _selfSubTag = (props.selfSub?.as ?? "div") as React.ElementType;
  const _selfTitlesTag = (props.selfTitles?.as ?? "div") as React.ElementType;
  const _sepHistTag = (props.sepHist?.as ?? "span") as React.ElementType;
  const _sepPlaytestTag = (props.sepPlaytest?.as ?? "span") as React.ElementType;
  const _sepPresenceTag = (props.sepPresence?.as ?? "span") as React.ElementType;
  const _stopBtnTag = (props.stopBtn?.as ?? "button") as React.ElementType;
  const _takesBtnTag = (props.takesBtn?.as ?? "button") as React.ElementType;
  const _takesDotTag = (props.takesDot?.as ?? "span") as React.ElementType;
  const _takesTxtTag = (props.takesTxt?.as ?? "span") as React.ElementType;
  const _themeSegTag = (props.themeSeg?.as ?? "div") as React.ElementType;
  const _tourPillTag = (props.tourPill?.as ?? "div") as React.ElementType;
  const _tourTextTag = (props.tourText?.as ?? "span") as React.ElementType;
  const _workshopHostTag = (props.workshopHost?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_StageTopBarView_div_183afefb_0", props.hidden ? "v-hidden" : "", props.hasOpenPopover ? "v-hasOpenPopover" : "", props.showFollow ? "v-showFollow" : "", props.followPaused ? "v-followPaused" : "", props.hasFollowFile ? "v-hasFollowFile" : "", props.showWorkshop ? "v-showWorkshop" : "", props.showDrill ? "v-showDrill" : "", props.showDrillOpenSource ? "v-showDrillOpenSource" : "", props.showTour ? "v-showTour" : "", props.showDefault ? "v-showDefault" : "", props.showBack ? "v-showBack" : "", props.showBreadcrumb ? "v-showBreadcrumb" : "", props.hasActivePage ? "v-hasActivePage" : "", props.showModes ? "v-showModes" : "", props.showPlaytest ? "v-showPlaytest" : "", props.playtestOpen ? "v-playtestOpen" : "", props.playtestFlashing ? "v-playtestFlashing" : "", props.showHistory ? "v-showHistory" : "", props.historyOpen ? "v-historyOpen" : "", props.historyAtOriginal ? "v-historyAtOriginal" : "", props.showTakes ? "v-showTakes" : "", props.selfMenuOpen ? "v-selfMenuOpen" : "", props.themeDark ? "v-themeDark" : "", props.themeLight ? "v-themeLight" : "", props.themeAtelier ? "v-themeAtelier" : "", props.densityDefault ? "v-densityDefault" : "", props.densityCompact ? "v-densityCompact" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.followAvatarBg !== undefined ? { "--pc-followAvatarBg": props.followAvatarBg } : {}),
    ...(props.followAvatarBorder !== undefined ? { "--pc-followAvatarBorder": props.followAvatarBorder } : {}),
    ...(props.followAvatarInk !== undefined ? { "--pc-followAvatarInk": props.followAvatarInk } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-live="polite" data-testid="presence-bar" role="status" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "activePageLabel", "atelierBtn", "backBtn", "backClickedDisabled", "backLabel", "backWrap", "breadcrumb", "breadcrumbTitle", "caret", "children", "className", "cmpDensBtn", "darkBtn", "defDensBtn", "defaultPill", "densityCompact", "densityCompactClickedDisabled", "densityDefault", "densityDefaultClickedDisabled", "densitySeg", "doneBtn", "dot", "drillExitBtn", "drillExitClickedDisabled", "drillExitLbl", "drillLbl", "drillOpenBtn", "drillOpenLabel", "drillOpenSourceClickedDisabled", "drillPill", "drillText", "followAvatar", "followAvatarBg", "followAvatarBorder", "followAvatarInk", "followFile", "followFileLbl", "followInitials", "followName", "followPaused", "followPill", "followPrefix", "followResumeClickedDisabled", "followStopClickedDisabled", "followStopLabel", "followText", "hasActivePage", "hasFollowFile", "hasOpenPopover", "hidden", "histCount", "histHead", "histList", "histSlider", "historyAtOriginal", "historyBtn", "historyCountText", "historyCursorStr", "historyItemsSlot", "historyMaxStr", "historyOpen", "historyOriginalClickedDisabled", "historyPopover", "historySliderInputDisabled", "historyTitle", "historyToggleClickedDisabled", "historyWrap", "labelLbl", "lbl", "lightBtn", "modeSwitcher", "modesSlot", "nameLbl", "nextBtn", "nextLbl", "onBackClicked", "onDensityCompactClicked", "onDensityDefaultClicked", "onDrillExitClicked", "onDrillOpenSourceClicked", "onFollowResumeClicked", "onFollowStopClicked", "onHistoryOriginalClicked", "onHistorySliderInput", "onHistoryToggleClicked", "onPlaytestTriggerClicked", "onScrimClicked", "onSelfAvatarClicked", "onTakesClicked", "onThemeAtelierClicked", "onThemeDarkClicked", "onThemeLightClicked", "onTourDoneClicked", "onTourNextClicked", "onTourPrevClicked", "origBtn", "origIdx", "origLbl", "pageLbl", "pageSlash", "pcStyle", "peersSlot", "playtestActiveLabel", "playtestBtn", "playtestFlashing", "playtestMenu", "playtestOpen", "playtestSlot", "playtestTriggerClickedDisabled", "playtestWrap", "prefixLbl", "presenceCluster", "prevBtn", "prevLbl", "progressLbl", "projLbl", "projectTitle", "resumeBtn", "root", "scrim", "scrimClickedDisabled", "selfAvatarClickedDisabled", "selfBadge", "selfBtn", "selfHead", "selfItem", "selfKind", "selfMenuOpen", "selfName", "selfNameRow", "selfPopover", "selfSub", "selfTitles", "sepHist", "sepPlaytest", "sepPresence", "showBack", "showBreadcrumb", "showDefault", "showDrill", "showDrillOpenSource", "showFollow", "showHistory", "showModes", "showPlaytest", "showTakes", "showTour", "showWorkshop", "stopBtn", "style", "takesBtn", "takesClickedDisabled", "takesDot", "takesLabel", "takesTitle", "takesTxt", "themeAtelier", "themeAtelierClickedDisabled", "themeDark", "themeDarkClickedDisabled", "themeLight", "themeLightClickedDisabled", "themeSeg", "tourDoneClickedDisabled", "tourLabel", "tourNextClickedDisabled", "tourPill", "tourPrevClickedDisabled", "tourProgress", "tourText", "workshopHost", "workshopSlot"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_scrimTag aria-hidden="true" onClick={() => { if (!props.scrimClickedDisabled) props.onScrimClicked?.(); }} {..._omit(props.scrim as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StageTopBarView_div_fc8382db_0", props.scrim?.className].filter(Boolean).join(" ")} />
        <_followPillTag aria-label="Follow mode" data-testid="follow-mode-banner" role="status" {..._omit(props.followPill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_7ab27ded_0", props.followPill?.className].filter(Boolean).join(" ")}>
          {props.followPill?.children !== undefined ? props.followPill.children : (<>
            <_followAvatarTag {..._omit(props.followAvatar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_2ab99b22_0", props.followAvatar?.className].filter(Boolean).join(" ")}>
              {props.followAvatar?.children !== undefined ? props.followAvatar.children : (<>
                <icons.IconBot $$scopeClassName="_pc_inst_0823af3c_0" size="xs" />
              </>)}
            </_followAvatarTag>
            <_followTextTag {..._omit(props.followText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_2e81da0c_0", props.followText?.className].filter(Boolean).join(" ")}>
              {props.followText?.children !== undefined ? props.followText.children : (<>
                <_prefixLblTag {..._omit(props.prefixLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_c4065c34_0", props.prefixLbl?.className].filter(Boolean).join(" ")}>
                  {props.prefixLbl?.children !== undefined ? props.prefixLbl.children : (<>
                    {props.followPrefix ?? "Following"}
                  </>)}
                </_prefixLblTag>
                <_nameLblTag {..._omit(props.nameLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_strong_44f6e98a_0", props.nameLbl?.className].filter(Boolean).join(" ")}>
                  {props.nameLbl?.children !== undefined ? props.nameLbl.children : (<>
                    {props.followName ?? ""}
                  </>)}
                </_nameLblTag>
              </>)}
            </_followTextTag>
            <_followFileLblTag {..._omit(props.followFileLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_bd88f135_0", props.followFileLbl?.className].filter(Boolean).join(" ")}>
              {props.followFileLbl?.children !== undefined ? props.followFileLbl.children : (<>
                {props.followFile ?? ""}
              </>)}
            </_followFileLblTag>
            <_resumeBtnTag data-testid="follow-mode-resume-btn" type="button" onClick={() => { if (!props.followResumeClickedDisabled) props.onFollowResumeClicked?.(); }} disabled={Boolean(props.followResumeClickedDisabled)} {..._omit(props.resumeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_001a7563_0", props.resumeBtn?.className].filter(Boolean).join(" ")}>
              {props.resumeBtn?.children !== undefined ? props.resumeBtn.children : (<>
                Resume
              </>)}
            </_resumeBtnTag>
            <_stopBtnTag data-testid="follow-mode-stop-btn" type="button" onClick={() => { if (!props.followStopClickedDisabled) props.onFollowStopClicked?.(); }} disabled={Boolean(props.followStopClickedDisabled)} {..._omit(props.stopBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_804c9212_0", props.stopBtn?.className].filter(Boolean).join(" ")}>
              {props.stopBtn?.children !== undefined ? props.stopBtn.children : (<>
                {props.followStopLabel ?? "Stop Following"}
              </>)}
            </_stopBtnTag>
          </>)}
        </_followPillTag>
        <_workshopHostTag {..._omit(props.workshopHost as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_753809d0_0", props.workshopHost?.className].filter(Boolean).join(" ")}>
          {props.workshopHost?.children !== undefined ? props.workshopHost.children : (<>
            {props.workshopSlot}
          </>)}
        </_workshopHostTag>
        <_drillPillTag aria-label="Drill-in scope" data-testid="drill-in-breadcrumb" role="toolbar" {..._omit(props.drillPill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_bb4b6a63_0", props.drillPill?.className].filter(Boolean).join(" ")}>
          {props.drillPill?.children !== undefined ? props.drillPill.children : (<>
            <_drillExitBtnTag type="button" onClick={() => { if (!props.drillExitClickedDisabled) props.onDrillExitClicked?.(); }} disabled={Boolean(props.drillExitClickedDisabled)} {..._omit(props.drillExitBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_d1b7071b_0", props.drillExitBtn?.className].filter(Boolean).join(" ")}>
              {props.drillExitBtn?.children !== undefined ? props.drillExitBtn.children : (<>
                <icons.IconArrowLeft $$scopeClassName="_pc_inst_049217b4_0" size="xs" />
                <_drillExitLblTag {..._omit(props.drillExitLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_8a5979f7_0", props.drillExitLbl?.className].filter(Boolean).join(" ")}>
                  {props.drillExitLbl?.children !== undefined ? props.drillExitLbl.children : (<>
                    Exit (Esc)
                  </>)}
                </_drillExitLblTag>
              </>)}
            </_drillExitBtnTag>
            <_drillLblTag {..._omit(props.drillLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_cdbea7f5_0", props.drillLbl?.className].filter(Boolean).join(" ")}>
              {props.drillLbl?.children !== undefined ? props.drillLbl.children : (<>
                {props.drillText ?? ""}
              </>)}
            </_drillLblTag>
            <_drillOpenBtnTag data-testid="drill-in-open-source" type="button" onClick={() => { if (!props.drillOpenSourceClickedDisabled) props.onDrillOpenSourceClicked?.(); }} disabled={Boolean(props.drillOpenSourceClickedDisabled)} {..._omit(props.drillOpenBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_f6b9b7ff_0", props.drillOpenBtn?.className].filter(Boolean).join(" ")}>
              {props.drillOpenBtn?.children !== undefined ? props.drillOpenBtn.children : (<>
                {props.drillOpenLabel ?? ""}
              </>)}
            </_drillOpenBtnTag>
          </>)}
        </_drillPillTag>
        <_tourPillTag aria-label="Guided walkthrough" data-testid="attention-tour-bar" role="region" {..._omit(props.tourPill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_fd672f0a_0", props.tourPill?.className].filter(Boolean).join(" ")}>
          {props.tourPill?.children !== undefined ? props.tourPill.children : (<>
            <_tourTextTag {..._omit(props.tourText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_db7d4177_0", props.tourText?.className].filter(Boolean).join(" ")}>
              {props.tourText?.children !== undefined ? props.tourText.children : (<>
                <_progressLblTag {..._omit(props.progressLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_strong_beadf36e_0", props.progressLbl?.className].filter(Boolean).join(" ")}>
                  {props.progressLbl?.children !== undefined ? props.progressLbl.children : (<>
                    {props.tourProgress ?? ""}
                  </>)}
                </_progressLblTag>
                <_labelLblTag {..._omit(props.labelLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_74920536_0", props.labelLbl?.className].filter(Boolean).join(" ")}>
                  {props.labelLbl?.children !== undefined ? props.labelLbl.children : (<>
                    {props.tourLabel ?? ""}
                  </>)}
                </_labelLblTag>
              </>)}
            </_tourTextTag>
            <_prevBtnTag data-testid="attention-tour-prev" type="button" onClick={() => { if (!props.tourPrevClickedDisabled) props.onTourPrevClicked?.(); }} disabled={Boolean(props.tourPrevClickedDisabled)} {..._omit(props.prevBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_61a7f631_0", props.prevBtn?.className].filter(Boolean).join(" ")}>
              {props.prevBtn?.children !== undefined ? props.prevBtn.children : (<>
                <icons.IconChevronLeft $$scopeClassName="_pc_inst_2cbc3499_0" size="xs" />
                <_prevLblTag {..._omit(props.prevLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_a36d59aa_0", props.prevLbl?.className].filter(Boolean).join(" ")}>
                  {props.prevLbl?.children !== undefined ? props.prevLbl.children : (<>
                    Prev
                  </>)}
                </_prevLblTag>
              </>)}
            </_prevBtnTag>
            <_nextBtnTag data-testid="attention-tour-next" type="button" onClick={() => { if (!props.tourNextClickedDisabled) props.onTourNextClicked?.(); }} disabled={Boolean(props.tourNextClickedDisabled)} {..._omit(props.nextBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_f671c2b1_0", props.nextBtn?.className].filter(Boolean).join(" ")}>
              {props.nextBtn?.children !== undefined ? props.nextBtn.children : (<>
                <_nextLblTag {..._omit(props.nextLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_16fdb033_0", props.nextLbl?.className].filter(Boolean).join(" ")}>
                  {props.nextLbl?.children !== undefined ? props.nextLbl.children : (<>
                    Next
                  </>)}
                </_nextLblTag>
                <icons.IconChevronRight $$scopeClassName="_pc_inst_c6aa6fbf_0" size="xs" />
              </>)}
            </_nextBtnTag>
            <_doneBtnTag data-testid="attention-tour-done" type="button" onClick={() => { if (!props.tourDoneClickedDisabled) props.onTourDoneClicked?.(); }} disabled={Boolean(props.tourDoneClickedDisabled)} {..._omit(props.doneBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_1c3e7ce2_0", props.doneBtn?.className].filter(Boolean).join(" ")}>
              {props.doneBtn?.children !== undefined ? props.doneBtn.children : (<>
                Done
              </>)}
            </_doneBtnTag>
          </>)}
        </_tourPillTag>
        <_defaultPillTag aria-label="Stage navigation" data-testid="stage-top-bar" role="toolbar" {..._omit(props.defaultPill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_c74b6613_0", props.defaultPill?.className].filter(Boolean).join(" ")}>
          {props.defaultPill?.children !== undefined ? props.defaultPill.children : (<>
            <_backWrapTag aria-label="Return to previous view" data-testid="attention-back-breadcrumb" role="navigation" {..._omit(props.backWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_72f1ff0b_0", props.backWrap?.className].filter(Boolean).join(" ")}>
              {props.backWrap?.children !== undefined ? props.backWrap.children : (<>
                <_backBtnTag data-testid="attention-back-btn" title="Return to previous view (Alt+[)" type="button" onClick={() => { if (!props.backClickedDisabled) props.onBackClicked?.(); }} disabled={Boolean(props.backClickedDisabled)} {..._omit(props.backBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_c3433c3b_0", props.backBtn?.className].filter(Boolean).join(" ")}>
                  {props.backBtn?.children !== undefined ? props.backBtn.children : (<>
                    {props.backLabel ?? ""}
                  </>)}
                </_backBtnTag>
              </>)}
            </_backWrapTag>
            <_breadcrumbTag data-testid="stage-top-breadcrumb" title={props.breadcrumbTitle ?? ""} {..._omit(props.breadcrumb as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_fc821a16_0", props.breadcrumb?.className].filter(Boolean).join(" ")}>
              {props.breadcrumb?.children !== undefined ? props.breadcrumb.children : (<>
                <_projLblTag {..._omit(props.projLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_7c2b6d6f_0", props.projLbl?.className].filter(Boolean).join(" ")}>
                  {props.projLbl?.children !== undefined ? props.projLbl.children : (<>
                    {props.projectTitle ?? ""}
                  </>)}
                </_projLblTag>
                <_pageSlashTag {..._omit(props.pageSlash as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_268c06e8_0", props.pageSlash?.className].filter(Boolean).join(" ")}>
                  {props.pageSlash?.children !== undefined ? props.pageSlash.children : (<>
                    /
                  </>)}
                </_pageSlashTag>
                <_pageLblTag {..._omit(props.pageLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_46ce287f_0", props.pageLbl?.className].filter(Boolean).join(" ")}>
                  {props.pageLbl?.children !== undefined ? props.pageLbl.children : (<>
                    {props.activePageLabel ?? ""}
                  </>)}
                </_pageLblTag>
              </>)}
            </_breadcrumbTag>
            <_modeSwitcherTag aria-label="Stage mode" data-testid="stage-mode-switcher" role="group" {..._omit(props.modeSwitcher as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_80cda40f_0", props.modeSwitcher?.className].filter(Boolean).join(" ")}>
              {props.modeSwitcher?.children !== undefined ? props.modeSwitcher.children : (<>
                {props.modesSlot}
              </>)}
            </_modeSwitcherTag>
            <_sepPlaytestTag aria-hidden="true" {..._omit(props.sepPlaytest as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StageTopBarView_span_9de101ae_0", props.sepPlaytest?.className].filter(Boolean).join(" ")} />
            <_playtestWrapTag {..._omit(props.playtestWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_abe80719_0", props.playtestWrap?.className].filter(Boolean).join(" ")}>
              {props.playtestWrap?.children !== undefined ? props.playtestWrap.children : (<>
                <_playtestBtnTag aria-haspopup="menu" data-testid="stage-playtest-trigger" title="Switch active state or marker" type="button" onClick={() => { if (!props.playtestTriggerClickedDisabled) props.onPlaytestTriggerClicked?.(); }} disabled={Boolean(props.playtestTriggerClickedDisabled)} {..._omit(props.playtestBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_f1760f77_0", props.playtestBtn?.className].filter(Boolean).join(" ")}>
                  {props.playtestBtn?.children !== undefined ? props.playtestBtn.children : (<>
                    <_dotTag aria-hidden="true" {..._omit(props.dot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StageTopBarView_span_27a3fbe4_0", props.dot?.className].filter(Boolean).join(" ")} />
                    <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_cf066f41_0", props.lbl?.className].filter(Boolean).join(" ")}>
                      {props.lbl?.children !== undefined ? props.lbl.children : (<>
                        {props.playtestActiveLabel ?? ""}
                      </>)}
                    </_lblTag>
                    <_caretTag aria-hidden="true" {..._omit(props.caret as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_256f8954_0", props.caret?.className].filter(Boolean).join(" ")}>
                      {props.caret?.children !== undefined ? props.caret.children : (<>
                        <icons.IconChevronDown $$scopeClassName="_pc_inst_930d1e5f_0" size="xs" />
                      </>)}
                    </_caretTag>
                  </>)}
                </_playtestBtnTag>
                <_playtestMenuTag aria-label="States and markers" data-testid="stage-playtest-pills" role="menu" {..._omit(props.playtestMenu as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_11e867bb_0", props.playtestMenu?.className].filter(Boolean).join(" ")}>
                  {props.playtestMenu?.children !== undefined ? props.playtestMenu.children : (<>
                    {props.playtestSlot}
                  </>)}
                </_playtestMenuTag>
              </>)}
            </_playtestWrapTag>
            <_sepHistTag aria-hidden="true" {..._omit(props.sepHist as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StageTopBarView_span_661e1560_0", props.sepHist?.className].filter(Boolean).join(" ")} />
            <_historyWrapTag {..._omit(props.historyWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_0fa3933d_0", props.historyWrap?.className].filter(Boolean).join(" ")}>
              {props.historyWrap?.children !== undefined ? props.historyWrap.children : (<>
                <_historyBtnTag aria-label="Open History Mode" data-testid="history-toggle" title={props.historyTitle ?? "History"} type="button" onClick={() => { if (!props.historyToggleClickedDisabled) props.onHistoryToggleClicked?.(); }} disabled={Boolean(props.historyToggleClickedDisabled)} {..._omit(props.historyBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_aa9e309b_0", props.historyBtn?.className].filter(Boolean).join(" ")}>
                  {props.historyBtn?.children !== undefined ? props.historyBtn.children : (<>
                    <icons.IconHistory $$scopeClassName="_pc_inst_35e6b7d3_0" size="sm" />
                  </>)}
                </_historyBtnTag>
                <_historyPopoverTag data-testid="history-popover" {..._omit(props.historyPopover as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_a5f156f7_0", props.historyPopover?.className].filter(Boolean).join(" ")}>
                  {props.historyPopover?.children !== undefined ? props.historyPopover.children : (<>
                    <_histHeadTag {..._omit(props.histHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_4e587bc9_0", props.histHead?.className].filter(Boolean).join(" ")}>
                      {props.histHead?.children !== undefined ? props.histHead.children : (<>
                        <_histSliderTag aria-label="Scrub history" max={props.historyMaxStr ?? "0"} min="0" step="1" type="range" value={props.historyCursorStr ?? "0"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.historySliderInputDisabled) props.onHistorySliderInput?.(e.currentTarget.value); }} disabled={Boolean(props.historySliderInputDisabled)} {..._omit(props.histSlider as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StageTopBarView_input_9812d62c_0", props.histSlider?.className].filter(Boolean).join(" ")} />
                        <_histCountTag {..._omit(props.histCount as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_493d83b8_0", props.histCount?.className].filter(Boolean).join(" ")}>
                          {props.histCount?.children !== undefined ? props.histCount.children : (<>
                            {props.historyCountText ?? "0/0"}
                          </>)}
                        </_histCountTag>
                      </>)}
                    </_histHeadTag>
                    <_histListTag {..._omit(props.histList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_8cfc3a5b_0", props.histList?.className].filter(Boolean).join(" ")}>
                      {props.histList?.children !== undefined ? props.histList.children : (<>
                        <_origBtnTag type="button" onClick={() => { if (!props.historyOriginalClickedDisabled) props.onHistoryOriginalClicked?.(); }} disabled={Boolean(props.historyOriginalClickedDisabled)} {..._omit(props.origBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_e95d597e_0", props.origBtn?.className].filter(Boolean).join(" ")}>
                          {props.origBtn?.children !== undefined ? props.origBtn.children : (<>
                            <_origIdxTag {..._omit(props.origIdx as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_2166891e_0", props.origIdx?.className].filter(Boolean).join(" ")}>
                              {props.origIdx?.children !== undefined ? props.origIdx.children : (<>
                                0
                              </>)}
                            </_origIdxTag>
                            <_origLblTag {..._omit(props.origLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_edea69a7_0", props.origLbl?.className].filter(Boolean).join(" ")}>
                              {props.origLbl?.children !== undefined ? props.origLbl.children : (<>
                                Original
                              </>)}
                            </_origLblTag>
                          </>)}
                        </_origBtnTag>
                        {props.historyItemsSlot}
                      </>)}
                    </_histListTag>
                  </>)}
                </_historyPopoverTag>
                <_takesBtnTag data-testid="stage-active-takes-pill" title={props.takesTitle ?? ""} type="button" onClick={() => { if (!props.takesClickedDisabled) props.onTakesClicked?.(); }} disabled={Boolean(props.takesClickedDisabled)} {..._omit(props.takesBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_23068fff_0", props.takesBtn?.className].filter(Boolean).join(" ")}>
                  {props.takesBtn?.children !== undefined ? props.takesBtn.children : (<>
                    <_takesDotTag aria-hidden="true" {..._omit(props.takesDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StageTopBarView_span_00a14193_0", props.takesDot?.className].filter(Boolean).join(" ")} />
                    <_takesTxtTag {..._omit(props.takesTxt as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_cbe6658c_0", props.takesTxt?.className].filter(Boolean).join(" ")}>
                      {props.takesTxt?.children !== undefined ? props.takesTxt.children : (<>
                        {props.takesLabel ?? ""}
                      </>)}
                    </_takesTxtTag>
                  </>)}
                </_takesBtnTag>
              </>)}
            </_historyWrapTag>
            <_sepPresenceTag aria-hidden="true" {..._omit(props.sepPresence as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StageTopBarView_span_17841909_0", props.sepPresence?.className].filter(Boolean).join(" ")} />
            <_presenceClusterTag data-testid="presence-cluster" {..._omit(props.presenceCluster as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_680416c4_0", props.presenceCluster?.className].filter(Boolean).join(" ")}>
              {props.presenceCluster?.children !== undefined ? props.presenceCluster.children : (<>
                <_selfItemTag {..._omit(props.selfItem as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_0a16fbe4_0", props.selfItem?.className].filter(Boolean).join(" ")}>
                  {props.selfItem?.children !== undefined ? props.selfItem.children : (<>
                    <_selfBtnTag aria-label="Profile and Studio appearance" data-testid="presence-avatar-self" title="You · Online · Studio appearance" type="button" onClick={() => { if (!props.selfAvatarClickedDisabled) props.onSelfAvatarClicked?.(); }} disabled={Boolean(props.selfAvatarClickedDisabled)} {..._omit(props.selfBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_3975d269_0", props.selfBtn?.className].filter(Boolean).join(" ")}>
                      {props.selfBtn?.children !== undefined ? props.selfBtn.children : (<>
                        <icons.IconUser $$scopeClassName="_pc_inst_122e5a07_0" size="xs" />
                      </>)}
                    </_selfBtnTag>
                    <_selfPopoverTag aria-label="Profile and Studio appearance" data-testid="presence-popover-self" role="dialog" {..._omit(props.selfPopover as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_172e862f_0", props.selfPopover?.className].filter(Boolean).join(" ")}>
                      {props.selfPopover?.children !== undefined ? props.selfPopover.children : (<>
                        <_selfHeadTag {..._omit(props.selfHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_23b7b305_0", props.selfHead?.className].filter(Boolean).join(" ")}>
                          {props.selfHead?.children !== undefined ? props.selfHead.children : (<>
                            <_selfBadgeTag {..._omit(props.selfBadge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_7d7efc33_0", props.selfBadge?.className].filter(Boolean).join(" ")}>
                              {props.selfBadge?.children !== undefined ? props.selfBadge.children : (<>
                                <icons.IconUser $$scopeClassName="_pc_inst_e9229829_0" size="xs" />
                              </>)}
                            </_selfBadgeTag>
                            <_selfTitlesTag {..._omit(props.selfTitles as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_6e73ec10_0", props.selfTitles?.className].filter(Boolean).join(" ")}>
                              {props.selfTitles?.children !== undefined ? props.selfTitles.children : (<>
                                <_selfNameRowTag {..._omit(props.selfNameRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_1bbe80aa_0", props.selfNameRow?.className].filter(Boolean).join(" ")}>
                                  {props.selfNameRow?.children !== undefined ? props.selfNameRow.children : (<>
                                    <_selfNameTag {..._omit(props.selfName as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_b9488a35_0", props.selfName?.className].filter(Boolean).join(" ")}>
                                      {props.selfName?.children !== undefined ? props.selfName.children : (<>
                                        You
                                      </>)}
                                    </_selfNameTag>
                                    <_selfKindTag {..._omit(props.selfKind as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_span_0f76a638_0", props.selfKind?.className].filter(Boolean).join(" ")}>
                                      {props.selfKind?.children !== undefined ? props.selfKind.children : (<>
                                        Online
                                      </>)}
                                    </_selfKindTag>
                                  </>)}
                                </_selfNameRowTag>
                                <_selfSubTag {..._omit(props.selfSub as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_2e6dbd65_0", props.selfSub?.className].filter(Boolean).join(" ")}>
                                  {props.selfSub?.children !== undefined ? props.selfSub.children : (<>
                                    Studio appearance
                                  </>)}
                                </_selfSubTag>
                              </>)}
                            </_selfTitlesTag>
                          </>)}
                        </_selfHeadTag>
                        <_themeSegTag aria-label="Studio theme" data-testid="studio-theme-toggle" role="group" {..._omit(props.themeSeg as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_c2dcfab7_0", props.themeSeg?.className].filter(Boolean).join(" ")}>
                          {props.themeSeg?.children !== undefined ? props.themeSeg.children : (<>
                            <_darkBtnTag data-testid="studio-theme-dark" type="button" onClick={() => { if (!props.themeDarkClickedDisabled) props.onThemeDarkClicked?.(); }} disabled={Boolean(props.themeDarkClickedDisabled)} {..._omit(props.darkBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_889a1dc0_0", props.darkBtn?.className].filter(Boolean).join(" ")}>
                              {props.darkBtn?.children !== undefined ? props.darkBtn.children : (<>
                                Obsidian
                              </>)}
                            </_darkBtnTag>
                            <_lightBtnTag data-testid="studio-theme-light" type="button" onClick={() => { if (!props.themeLightClickedDisabled) props.onThemeLightClicked?.(); }} disabled={Boolean(props.themeLightClickedDisabled)} {..._omit(props.lightBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_acee8dc0_0", props.lightBtn?.className].filter(Boolean).join(" ")}>
                              {props.lightBtn?.children !== undefined ? props.lightBtn.children : (<>
                                Daylight
                              </>)}
                            </_lightBtnTag>
                            <_atelierBtnTag data-testid="studio-theme-atelier" type="button" onClick={() => { if (!props.themeAtelierClickedDisabled) props.onThemeAtelierClicked?.(); }} disabled={Boolean(props.themeAtelierClickedDisabled)} {..._omit(props.atelierBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_23179610_0", props.atelierBtn?.className].filter(Boolean).join(" ")}>
                              {props.atelierBtn?.children !== undefined ? props.atelierBtn.children : (<>
                                Atelier
                              </>)}
                            </_atelierBtnTag>
                          </>)}
                        </_themeSegTag>
                        <_densitySegTag aria-label="Studio density" data-testid="studio-density-toggle" role="group" {..._omit(props.densitySeg as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_div_79f2b4e8_0", props.densitySeg?.className].filter(Boolean).join(" ")}>
                          {props.densitySeg?.children !== undefined ? props.densitySeg.children : (<>
                            <_defDensBtnTag data-testid="studio-density-default" type="button" onClick={() => { if (!props.densityDefaultClickedDisabled) props.onDensityDefaultClicked?.(); }} disabled={Boolean(props.densityDefaultClickedDisabled)} {..._omit(props.defDensBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_17fa37d6_0", props.defDensBtn?.className].filter(Boolean).join(" ")}>
                              {props.defDensBtn?.children !== undefined ? props.defDensBtn.children : (<>
                                Default
                              </>)}
                            </_defDensBtnTag>
                            <_cmpDensBtnTag data-testid="studio-density-compact" type="button" onClick={() => { if (!props.densityCompactClickedDisabled) props.onDensityCompactClicked?.(); }} disabled={Boolean(props.densityCompactClickedDisabled)} {..._omit(props.cmpDensBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageTopBarView_button_7f8dec8b_0", props.cmpDensBtn?.className].filter(Boolean).join(" ")}>
                              {props.cmpDensBtn?.children !== undefined ? props.cmpDensBtn.children : (<>
                                Compact
                              </>)}
                            </_cmpDensBtnTag>
                          </>)}
                        </_densitySegTag>
                      </>)}
                    </_selfPopoverTag>
                  </>)}
                </_selfItemTag>
                {props.peersSlot}
              </>)}
            </_presenceClusterTag>
          </>)}
        </_defaultPillTag>
      </>)}
    </_rootTag>
  );
});

export type StageTopBarViewProps = BaseStageTopBarViewProps;
export const StageTopBarView = React.memo(_StageTopBarView);

