import React from "react";
import "./tokens.pc.css";
import "./impact-gallery.pc.css";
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

export type BaseImpactStrategyBtnProps = {
  label?: string;
  hint?: string;
  testId?: string;
  isDisabled?: boolean;
  active?: boolean;
  disabled?: boolean;
  hovered?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "disabled" | "hint" | "hovered" | "isDisabled" | "label" | "onSelected" | "pcStyle" | "root" | "selectedDisabled" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ImpactStrategyBtn = React.forwardRef<HTMLButtonElement, BaseImpactStrategyBtnProps>(function _ImpactStrategyBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_ImpactStrategyBtn_button_5b667591_0", props.active ? "v-active" : "", props.disabled ? "v-disabled" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} disabled={Boolean(props.isDisabled ?? false) || Boolean(props.selectedDisabled)} role="radio" title={props.hint ?? ""} type="button" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "disabled", "hint", "hovered", "isDisabled", "label", "onSelected", "pcStyle", "root", "selectedDisabled", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? "Upstream"}
      </>)}
    </_rootTag>
  );
});

export type ImpactStrategyBtnProps = BaseImpactStrategyBtnProps;
export const ImpactStrategyBtn = React.memo(_ImpactStrategyBtn);

export type BaseImpactAlertLineProps = {
  textVal?: string;
  isError?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "isError" | "pcStyle" | "root" | "style" | "textVal"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ImpactAlertLine = React.forwardRef<HTMLElement, BaseImpactAlertLineProps>(function _ImpactAlertLine(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_ImpactAlertLine_div_d8a31be3_0", props.isError ? "v-isError" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} role="alert" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "isError", "pcStyle", "root", "style", "textVal"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.textVal ?? ""}
      </>)}
    </_rootTag>
  );
});

export type ImpactAlertLineProps = BaseImpactAlertLineProps;
export const ImpactAlertLine = React.memo(_ImpactAlertLine);

export type BaseImpactFileItemProps = {
  pathLabel?: string;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pathLabel" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ImpactFileItem = React.forwardRef<HTMLElement, BaseImpactFileItemProps>(function _ImpactFileItem(props, ref) {
  const _rootTag = (props.root?.as ?? "li") as React.ElementType;
  const rootClasses = ["_pc_ImpactFileItem_li_0d9567b2_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pathLabel", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.pathLabel ?? ""}
      </>)}
    </_rootTag>
  );
});

export type ImpactFileItemProps = BaseImpactFileItemProps;
export const ImpactFileItem = React.memo(_ImpactFileItem);

export type BaseImpactReasonChipProps = {
  reasonText?: string;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "reasonText" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ImpactReasonChip = React.forwardRef<HTMLElement, BaseImpactReasonChipProps>(function _ImpactReasonChip(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_ImpactReasonChip_span_9b2517ca_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "reasonText", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.reasonText ?? ""}
      </>)}
    </_rootTag>
  );
});

export type ImpactReasonChipProps = BaseImpactReasonChipProps;
export const ImpactReasonChip = React.memo(_ImpactReasonChip);

export type BaseImpactCardProps = {
  componentName?: string;
  filePath?: string;
  changeBadge?: string;
  targetId?: string;
  hopLabel?: string;
  beforeUrl?: string;
  afterUrl?: string;
  beforePlaceholder?: string;
  afterPlaceholder?: string;
  diffSummary?: string;
  visuallyChanged?: boolean;
  selectable?: boolean;
  hasChangeBadge?: boolean;
  isAdded?: boolean;
  isRemoved?: boolean;
  hasTargetId?: boolean;
  hasVisualPair?: boolean;
  hasBeforeImg?: boolean;
  hasAfterImg?: boolean;
  hasDiffSummary?: boolean;
  hasReasons?: boolean;
  reasonsSlot?: React.ReactNode;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  afterCap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  afterEmpty?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  afterFig?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  afterImg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  badges?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  beforeCap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  beforeEmpty?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  beforeFig?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  beforeImg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  changePill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  compTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  compareRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  diffSummaryEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fileLabel?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  hopPill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameGroup?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  reasonsRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  targetPill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "afterCap" | "afterEmpty" | "afterFig" | "afterImg" | "afterPlaceholder" | "afterUrl" | "badges" | "beforeCap" | "beforeEmpty" | "beforeFig" | "beforeImg" | "beforePlaceholder" | "beforeUrl" | "changeBadge" | "changePill" | "children" | "className" | "clickedDisabled" | "compTitle" | "compareRow" | "componentName" | "diffSummary" | "diffSummaryEl" | "fileLabel" | "filePath" | "hasAfterImg" | "hasBeforeImg" | "hasChangeBadge" | "hasDiffSummary" | "hasReasons" | "hasTargetId" | "hasVisualPair" | "head" | "hopLabel" | "hopPill" | "isAdded" | "isRemoved" | "nameGroup" | "onClicked" | "pcStyle" | "reasonsRow" | "reasonsSlot" | "root" | "selectable" | "style" | "targetId" | "targetPill" | "visuallyChanged"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ImpactCard = React.forwardRef<HTMLElement, BaseImpactCardProps>(function _ImpactCard(props, ref) {
  const _afterCapTag = (props.afterCap?.as ?? "figcaption") as React.ElementType;
  const _afterEmptyTag = (props.afterEmpty?.as ?? "div") as React.ElementType;
  const _afterFigTag = (props.afterFig?.as ?? "figure") as React.ElementType;
  const _afterImgTag = (props.afterImg?.as ?? "img") as React.ElementType;
  const _badgesTag = (props.badges?.as ?? "div") as React.ElementType;
  const _beforeCapTag = (props.beforeCap?.as ?? "figcaption") as React.ElementType;
  const _beforeEmptyTag = (props.beforeEmpty?.as ?? "div") as React.ElementType;
  const _beforeFigTag = (props.beforeFig?.as ?? "figure") as React.ElementType;
  const _beforeImgTag = (props.beforeImg?.as ?? "img") as React.ElementType;
  const _changePillTag = (props.changePill?.as ?? "span") as React.ElementType;
  const _compTitleTag = (props.compTitle?.as ?? "strong") as React.ElementType;
  const _compareRowTag = (props.compareRow?.as ?? "div") as React.ElementType;
  const _diffSummaryElTag = (props.diffSummaryEl?.as ?? "div") as React.ElementType;
  const _fileLabelTag = (props.fileLabel?.as ?? "span") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _hopPillTag = (props.hopPill?.as ?? "span") as React.ElementType;
  const _nameGroupTag = (props.nameGroup?.as ?? "div") as React.ElementType;
  const _reasonsRowTag = (props.reasonsRow?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _targetPillTag = (props.targetPill?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_ImpactCard_div_f3972d49_0", props.visuallyChanged ? "v-visuallyChanged" : "", props.selectable ? "v-selectable" : "", props.hasChangeBadge ? "v-hasChangeBadge" : "", props.isAdded ? "v-isAdded" : "", props.isRemoved ? "v-isRemoved" : "", props.hasTargetId ? "v-hasTargetId" : "", props.hasVisualPair ? "v-hasVisualPair" : "", props.hasBeforeImg ? "v-hasBeforeImg" : "", props.hasAfterImg ? "v-hasAfterImg" : "", props.hasDiffSummary ? "v-hasDiffSummary" : "", props.hasReasons ? "v-hasReasons" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "afterCap", "afterEmpty", "afterFig", "afterImg", "afterPlaceholder", "afterUrl", "badges", "beforeCap", "beforeEmpty", "beforeFig", "beforeImg", "beforePlaceholder", "beforeUrl", "changeBadge", "changePill", "children", "className", "clickedDisabled", "compTitle", "compareRow", "componentName", "diffSummary", "diffSummaryEl", "fileLabel", "filePath", "hasAfterImg", "hasBeforeImg", "hasChangeBadge", "hasDiffSummary", "hasReasons", "hasTargetId", "hasVisualPair", "head", "hopLabel", "hopPill", "isAdded", "isRemoved", "nameGroup", "onClicked", "pcStyle", "reasonsRow", "reasonsSlot", "root", "selectable", "style", "targetId", "targetPill", "visuallyChanged"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactCard_div_ac04e331_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_nameGroupTag {..._omit(props.nameGroup as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactCard_div_08d92aa7_0", props.nameGroup?.className].filter(Boolean).join(" ")}>
              {props.nameGroup?.children !== undefined ? props.nameGroup.children : (<>
                <_compTitleTag {..._omit(props.compTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactCard_strong_b09d52e6_0", props.compTitle?.className].filter(Boolean).join(" ")}>
                  {props.compTitle?.children !== undefined ? props.compTitle.children : (<>
                    {props.componentName ?? "Component"}
                  </>)}
                </_compTitleTag>
                <_fileLabelTag {..._omit(props.fileLabel as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactCard_span_d2dc5a76_0", props.fileLabel?.className].filter(Boolean).join(" ")}>
                  {props.fileLabel?.children !== undefined ? props.fileLabel.children : (<>
                    {props.filePath ?? ""}
                  </>)}
                </_fileLabelTag>
              </>)}
            </_nameGroupTag>
            <_badgesTag {..._omit(props.badges as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactCard_div_305c2f5f_0", props.badges?.className].filter(Boolean).join(" ")}>
              {props.badges?.children !== undefined ? props.badges.children : (<>
                <_changePillTag {..._omit(props.changePill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactCard_span_8153818f_0", props.changePill?.className].filter(Boolean).join(" ")}>
                  {props.changePill?.children !== undefined ? props.changePill.children : (<>
                    {props.changeBadge ?? ""}
                  </>)}
                </_changePillTag>
                <_targetPillTag {..._omit(props.targetPill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactCard_span_ec300e6a_0", props.targetPill?.className].filter(Boolean).join(" ")}>
                  {props.targetPill?.children !== undefined ? props.targetPill.children : (<>
                    {props.targetId ?? ""}
                  </>)}
                </_targetPillTag>
                <_hopPillTag {..._omit(props.hopPill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactCard_span_34d17b58_0", props.hopPill?.className].filter(Boolean).join(" ")}>
                  {props.hopPill?.children !== undefined ? props.hopPill.children : (<>
                    {props.hopLabel ?? "Direct"}
                  </>)}
                </_hopPillTag>
              </>)}
            </_badgesTag>
          </>)}
        </_headTag>
        <_compareRowTag {..._omit(props.compareRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactCard_div_bf93b186_0", props.compareRow?.className].filter(Boolean).join(" ")}>
          {props.compareRow?.children !== undefined ? props.compareRow.children : (<>
            <_beforeFigTag {..._omit(props.beforeFig as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactCard_figure_3f27c4cc_0", props.beforeFig?.className].filter(Boolean).join(" ")}>
              {props.beforeFig?.children !== undefined ? props.beforeFig.children : (<>
                <_beforeCapTag {..._omit(props.beforeCap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactCard_figcaption_44c74edf_0", props.beforeCap?.className].filter(Boolean).join(" ")}>
                  {props.beforeCap?.children !== undefined ? props.beforeCap.children : (<>
                    Before (Live)
                  </>)}
                </_beforeCapTag>
                <_beforeImgTag alt={props.componentName ?? "Component"} src={props.beforeUrl ?? ""} {..._omit(props.beforeImg as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ImpactCard_img_cb8acc09_0", props.beforeImg?.className].filter(Boolean).join(" ")} />
                <_beforeEmptyTag {..._omit(props.beforeEmpty as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactCard_div_365ea173_0", props.beforeEmpty?.className].filter(Boolean).join(" ")}>
                  {props.beforeEmpty?.children !== undefined ? props.beforeEmpty.children : (<>
                    {props.beforePlaceholder ?? "No preview"}
                  </>)}
                </_beforeEmptyTag>
              </>)}
            </_beforeFigTag>
            <_afterFigTag {..._omit(props.afterFig as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactCard_figure_52f1aa11_0", props.afterFig?.className].filter(Boolean).join(" ")}>
              {props.afterFig?.children !== undefined ? props.afterFig.children : (<>
                <_afterCapTag {..._omit(props.afterCap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactCard_figcaption_4f537323_0", props.afterCap?.className].filter(Boolean).join(" ")}>
                  {props.afterCap?.children !== undefined ? props.afterCap.children : (<>
                    After (Draft)
                  </>)}
                </_afterCapTag>
                <_afterImgTag alt={props.componentName ?? "Component"} src={props.afterUrl ?? ""} {..._omit(props.afterImg as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ImpactCard_img_f33da271_0", props.afterImg?.className].filter(Boolean).join(" ")} />
                <_afterEmptyTag {..._omit(props.afterEmpty as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactCard_div_7996c0a3_0", props.afterEmpty?.className].filter(Boolean).join(" ")}>
                  {props.afterEmpty?.children !== undefined ? props.afterEmpty.children : (<>
                    {props.afterPlaceholder ?? "No preview"}
                  </>)}
                </_afterEmptyTag>
              </>)}
            </_afterFigTag>
          </>)}
        </_compareRowTag>
        <_diffSummaryElTag {..._omit(props.diffSummaryEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactCard_div_445e8579_0", props.diffSummaryEl?.className].filter(Boolean).join(" ")}>
          {props.diffSummaryEl?.children !== undefined ? props.diffSummaryEl.children : (<>
            {props.diffSummary ?? ""}
          </>)}
        </_diffSummaryElTag>
        <_reasonsRowTag {..._omit(props.reasonsRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactCard_div_efc4ceb0_0", props.reasonsRow?.className].filter(Boolean).join(" ")}>
          {props.reasonsRow?.children !== undefined ? props.reasonsRow.children : (<>
            {props.reasonsSlot}
          </>)}
        </_reasonsRowTag>
      </>)}
    </_rootTag>
  );
});

export type ImpactCardProps = BaseImpactCardProps;
export const ImpactCard = React.memo(_ImpactCard);

export type BaseImpactGalleryViewProps = {
  titleText?: string;
  subtitleText?: string;
  compatLabel?: string;
  gateSummaryText?: string;
  commitBtnLabel?: string;
  cancelDisabled?: boolean;
  commitDisabled?: boolean;
  open?: boolean;
  compatClean?: boolean;
  compatWarn?: boolean;
  compatBlocked?: boolean;
  showStrategies?: boolean;
  showGateBanner?: boolean;
  hasAlerts?: boolean;
  preparing?: boolean;
  hasCards?: boolean;
  hasChangedPaths?: boolean;
  isEmpty?: boolean;
  disableCancel?: boolean;
  disableCommit?: boolean;
  alertsSlot?: React.ReactNode;
  cardsSlot?: React.ReactNode;
  filesSlot?: React.ReactNode;
  strategiesSlot?: React.ReactNode;
  onCancelClicked?: () => void;
  cancelClickedDisabled?: boolean;
  onCommitClicked?: () => void;
  commitClickedDisabled?: boolean;
  alertsWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  backdrop?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  cancelBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  cardsGrid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  closeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  commitBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  compatBadge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  drawer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  emptyMsg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  filesList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  filesTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  filesWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  foot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  footActions?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  footHint?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gateBanner?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  headRight?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  preparingMsg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  strategyBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  subtitleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleGroup?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleHeading?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "alertsSlot" | "alertsWrap" | "backdrop" | "body" | "cancelBtn" | "cancelClickedDisabled" | "cancelDisabled" | "cardsGrid" | "cardsSlot" | "children" | "className" | "closeBtn" | "commitBtn" | "commitBtnLabel" | "commitClickedDisabled" | "commitDisabled" | "compatBadge" | "compatBlocked" | "compatClean" | "compatLabel" | "compatWarn" | "disableCancel" | "disableCommit" | "drawer" | "emptyMsg" | "filesList" | "filesSlot" | "filesTitle" | "filesWrap" | "foot" | "footActions" | "footHint" | "gateBanner" | "gateSummaryText" | "hasAlerts" | "hasCards" | "hasChangedPaths" | "head" | "headRight" | "isEmpty" | "onCancelClicked" | "onCommitClicked" | "open" | "pcStyle" | "preparing" | "preparingMsg" | "showGateBanner" | "showStrategies" | "strategiesSlot" | "strategyBar" | "style" | "subtitleEl" | "subtitleText" | "titleGroup" | "titleHeading" | "titleText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ImpactGalleryView = React.forwardRef<HTMLElement, BaseImpactGalleryViewProps>(function _ImpactGalleryView(props, ref) {
  const _alertsWrapTag = (props.alertsWrap?.as ?? "div") as React.ElementType;
  const _backdropTag = (props.backdrop?.as ?? "div") as React.ElementType;
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _cancelBtnTag = (props.cancelBtn?.as ?? "button") as React.ElementType;
  const _cardsGridTag = (props.cardsGrid?.as ?? "div") as React.ElementType;
  const _closeBtnTag = (props.closeBtn?.as ?? "button") as React.ElementType;
  const _commitBtnTag = (props.commitBtn?.as ?? "button") as React.ElementType;
  const _compatBadgeTag = (props.compatBadge?.as ?? "span") as React.ElementType;
  const _drawerTag = (props.drawer?.as ?? "div") as React.ElementType;
  const _emptyMsgTag = (props.emptyMsg?.as ?? "div") as React.ElementType;
  const _filesListTag = (props.filesList?.as ?? "ul") as React.ElementType;
  const _filesTitleTag = (props.filesTitle?.as ?? "div") as React.ElementType;
  const _filesWrapTag = (props.filesWrap?.as ?? "div") as React.ElementType;
  const _footTag = (props.foot?.as ?? "div") as React.ElementType;
  const _footActionsTag = (props.footActions?.as ?? "div") as React.ElementType;
  const _footHintTag = (props.footHint?.as ?? "span") as React.ElementType;
  const _gateBannerTag = (props.gateBanner?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _headRightTag = (props.headRight?.as ?? "div") as React.ElementType;
  const _preparingMsgTag = (props.preparingMsg?.as ?? "div") as React.ElementType;
  const _strategyBarTag = (props.strategyBar?.as ?? "div") as React.ElementType;
  const _subtitleElTag = (props.subtitleEl?.as ?? "div") as React.ElementType;
  const _titleGroupTag = (props.titleGroup?.as ?? "div") as React.ElementType;
  const _titleHeadingTag = (props.titleHeading?.as ?? "h3") as React.ElementType;
  const rootClasses = ["_pc_ImpactGalleryView_div_e9f46d76_0", props.open ? "v-open" : "", props.compatClean ? "v-compatClean" : "", props.compatWarn ? "v-compatWarn" : "", props.compatBlocked ? "v-compatBlocked" : "", props.showStrategies ? "v-showStrategies" : "", props.showGateBanner ? "v-showGateBanner" : "", props.hasAlerts ? "v-hasAlerts" : "", props.preparing ? "v-preparing" : "", props.hasCards ? "v-hasCards" : "", props.hasChangedPaths ? "v-hasChangedPaths" : "", props.isEmpty ? "v-isEmpty" : "", props.disableCancel ? "v-disableCancel" : "", props.disableCommit ? "v-disableCommit" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.backdrop?.className, props.className].filter(Boolean).join(" ");
  return (
    <_backdropTag ref={ref as React.Ref<never>} aria-label="Prepare history commit" aria-modal="true" data-testid="impact-gallery-drawer" role="dialog" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "alertsSlot", "alertsWrap", "backdrop", "body", "cancelBtn", "cancelClickedDisabled", "cancelDisabled", "cardsGrid", "cardsSlot", "children", "className", "closeBtn", "commitBtn", "commitBtnLabel", "commitClickedDisabled", "commitDisabled", "compatBadge", "compatBlocked", "compatClean", "compatLabel", "compatWarn", "disableCancel", "disableCommit", "drawer", "emptyMsg", "filesList", "filesSlot", "filesTitle", "filesWrap", "foot", "footActions", "footHint", "gateBanner", "gateSummaryText", "hasAlerts", "hasCards", "hasChangedPaths", "head", "headRight", "isEmpty", "onCancelClicked", "onCommitClicked", "open", "pcStyle", "preparing", "preparingMsg", "showGateBanner", "showStrategies", "strategiesSlot", "strategyBar", "style", "subtitleEl", "subtitleText", "titleGroup", "titleHeading", "titleText"])} {..._omit(props.backdrop as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.backdrop?.style, ...props.style }}>
      {props.backdrop?.children !== undefined ? props.backdrop.children : (<>
        <_drawerTag {..._omit(props.drawer as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_div_8da78614_0", props.drawer?.className].filter(Boolean).join(" ")}>
          {props.drawer?.children !== undefined ? props.drawer.children : (<>
            <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_div_5410b668_0", props.head?.className].filter(Boolean).join(" ")}>
              {props.head?.children !== undefined ? props.head.children : (<>
                <_titleGroupTag {..._omit(props.titleGroup as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_div_79e1108b_0", props.titleGroup?.className].filter(Boolean).join(" ")}>
                  {props.titleGroup?.children !== undefined ? props.titleGroup.children : (<>
                    <_titleHeadingTag {..._omit(props.titleHeading as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_h3_19220775_0", props.titleHeading?.className].filter(Boolean).join(" ")}>
                      {props.titleHeading?.children !== undefined ? props.titleHeading.children : (<>
                        {props.titleText ?? "Prepare Commit"}
                      </>)}
                    </_titleHeadingTag>
                    <_subtitleElTag {..._omit(props.subtitleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_div_c1bbe178_0", props.subtitleEl?.className].filter(Boolean).join(" ")}>
                      {props.subtitleEl?.children !== undefined ? props.subtitleEl.children : (<>
                        {props.subtitleText ?? "0 files · 0 components in blast radius"}
                      </>)}
                    </_subtitleElTag>
                  </>)}
                </_titleGroupTag>
                <_headRightTag {..._omit(props.headRight as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_div_04aa731a_0", props.headRight?.className].filter(Boolean).join(" ")}>
                  {props.headRight?.children !== undefined ? props.headRight.children : (<>
                    <_compatBadgeTag data-testid="impact-compat-badge" {..._omit(props.compatBadge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_span_5f44e40c_0", props.compatBadge?.className].filter(Boolean).join(" ")}>
                      {props.compatBadge?.children !== undefined ? props.compatBadge.children : (<>
                        {props.compatLabel ?? "Clean"}
                      </>)}
                    </_compatBadgeTag>
                    <_closeBtnTag aria-label="Close prepare commit drawer" disabled={Boolean(props.cancelDisabled ?? false) || Boolean(props.cancelClickedDisabled)} type="button" onClick={() => { if (!props.cancelClickedDisabled) props.onCancelClicked?.(); }} {..._omit(props.closeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_button_218db24f_0", props.closeBtn?.className].filter(Boolean).join(" ")}>
                      {props.closeBtn?.children !== undefined ? props.closeBtn.children : (<>
                        <icons.IconClose $$scopeClassName="_pc_inst_880c034e_0" size="sm" />
                      </>)}
                    </_closeBtnTag>
                  </>)}
                </_headRightTag>
              </>)}
            </_headTag>
            <_strategyBarTag aria-label="Graft strategy" role="radiogroup" {..._omit(props.strategyBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_div_c2a8ed88_0", props.strategyBar?.className].filter(Boolean).join(" ")}>
              {props.strategyBar?.children !== undefined ? props.strategyBar.children : (<>
                {props.strategiesSlot}
              </>)}
            </_strategyBarTag>
            <_gateBannerTag data-testid="impact-gate-banner" {..._omit(props.gateBanner as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_div_f5c2b803_0", props.gateBanner?.className].filter(Boolean).join(" ")}>
              {props.gateBanner?.children !== undefined ? props.gateBanner.children : (<>
                {props.gateSummaryText ?? ""}
              </>)}
            </_gateBannerTag>
            <_alertsWrapTag {..._omit(props.alertsWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_div_f2651bfd_0", props.alertsWrap?.className].filter(Boolean).join(" ")}>
              {props.alertsWrap?.children !== undefined ? props.alertsWrap.children : (<>
                {props.alertsSlot}
              </>)}
            </_alertsWrapTag>
            <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_div_7b54a902_0", props.body?.className].filter(Boolean).join(" ")}>
              {props.body?.children !== undefined ? props.body.children : (<>
                <_preparingMsgTag {..._omit(props.preparingMsg as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_div_bec6c8f9_0", props.preparingMsg?.className].filter(Boolean).join(" ")}>
                  {props.preparingMsg?.children !== undefined ? props.preparingMsg.children : (<>
                    Computing isolated blast-radius previews…
                  </>)}
                </_preparingMsgTag>
                <_cardsGridTag data-testid="impact-gallery-grid" {..._omit(props.cardsGrid as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_div_9b06677f_0", props.cardsGrid?.className].filter(Boolean).join(" ")}>
                  {props.cardsGrid?.children !== undefined ? props.cardsGrid.children : (<>
                    {props.cardsSlot}
                  </>)}
                </_cardsGridTag>
                <_filesWrapTag {..._omit(props.filesWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_div_8d5ac4d3_0", props.filesWrap?.className].filter(Boolean).join(" ")}>
                  {props.filesWrap?.children !== undefined ? props.filesWrap.children : (<>
                    <_filesTitleTag {..._omit(props.filesTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_div_4a3f0c45_0", props.filesTitle?.className].filter(Boolean).join(" ")}>
                      {props.filesTitle?.children !== undefined ? props.filesTitle.children : (<>
                        Files to update on Live
                      </>)}
                    </_filesTitleTag>
                    <_filesListTag {..._omit(props.filesList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_ul_b75a855b_0", props.filesList?.className].filter(Boolean).join(" ")}>
                      {props.filesList?.children !== undefined ? props.filesList.children : (<>
                        {props.filesSlot}
                      </>)}
                    </_filesListTag>
                  </>)}
                </_filesWrapTag>
                <_emptyMsgTag {..._omit(props.emptyMsg as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_div_0a96ab72_0", props.emptyMsg?.className].filter(Boolean).join(" ")}>
                  {props.emptyMsg?.children !== undefined ? props.emptyMsg.children : (<>
                    No visual or file differences detected between this revision and Live.
                  </>)}
                </_emptyMsgTag>
              </>)}
            </_bodyTag>
            <_footTag {..._omit(props.foot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_div_f4c426ae_0", props.foot?.className].filter(Boolean).join(" ")}>
              {props.foot?.children !== undefined ? props.foot.children : (<>
                <_footHintTag {..._omit(props.footHint as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_span_00fb6149_0", props.footHint?.className].filter(Boolean).join(" ")}>
                  {props.footHint?.children !== undefined ? props.footHint.children : (<>
                    Applies atomically onto Live as a single forward beat (1× Undo).
                  </>)}
                </_footHintTag>
                <_footActionsTag {..._omit(props.footActions as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_div_96966f9a_0", props.footActions?.className].filter(Boolean).join(" ")}>
                  {props.footActions?.children !== undefined ? props.footActions.children : (<>
                    <_cancelBtnTag disabled={Boolean(props.cancelDisabled ?? false) || Boolean(props.cancelClickedDisabled)} type="button" onClick={() => { if (!props.cancelClickedDisabled) props.onCancelClicked?.(); }} {..._omit(props.cancelBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_button_137e7940_0", props.cancelBtn?.className].filter(Boolean).join(" ")}>
                      {props.cancelBtn?.children !== undefined ? props.cancelBtn.children : (<>
                        Cancel
                      </>)}
                    </_cancelBtnTag>
                    <_commitBtnTag data-testid="impact-commit-btn" disabled={Boolean(props.commitDisabled ?? false) || Boolean(props.commitClickedDisabled)} type="button" onClick={() => { if (!props.commitClickedDisabled) props.onCommitClicked?.(); }} {..._omit(props.commitBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ImpactGalleryView_button_244a34ed_0", props.commitBtn?.className].filter(Boolean).join(" ")}>
                      {props.commitBtn?.children !== undefined ? props.commitBtn.children : (<>
                        {props.commitBtnLabel ?? "Commit to Live"}
                      </>)}
                    </_commitBtnTag>
                  </>)}
                </_footActionsTag>
              </>)}
            </_footTag>
          </>)}
        </_drawerTag>
      </>)}
    </_backdropTag>
  );
});

export type ImpactGalleryViewProps = BaseImpactGalleryViewProps;
export const ImpactGalleryView = React.memo(_ImpactGalleryView);

