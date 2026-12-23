import React from "react";
import "./tokens.pc.css";
import "./history-ui.pc.css";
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

export type BaseHistoryRefOptionProps = {
  label?: string;
  value?: string;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "label" | "pcStyle" | "root" | "style" | "value"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _HistoryRefOption = React.forwardRef<HTMLElement, BaseHistoryRefOptionProps>(function _HistoryRefOption(props, ref) {
  const _rootTag = (props.root?.as ?? "option") as React.ElementType;
  const rootClasses = ["_pc_HistoryRefOption_option_c12b2525_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} value={props.value ?? "main"} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "label", "pcStyle", "root", "style", "value"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? "main"}
      </>)}
    </_rootTag>
  );
});

export type HistoryRefOptionProps = BaseHistoryRefOptionProps;
export const HistoryRefOption = React.memo(_HistoryRefOption);

export type BaseHistoryTopBannerViewProps = {
  activeRef?: string;
  scopeChipText?: string;
  isolateBtnText?: string;
  isolateTitle?: string;
  liveBehindText?: string;
  hasMultipleRefs?: boolean;
  hasElementScope?: boolean;
  canClearScope?: boolean;
  canIsolate?: boolean;
  hasLiveBehind?: boolean;
  showComment?: boolean;
  placingComment?: boolean;
  refsSlot?: React.ReactNode;
  onRefSelected?: (value: string) => void;
  refSelectedDisabled?: boolean;
  onClearScopeClicked?: () => void;
  clearScopeClickedDisabled?: boolean;
  onStartScopeClicked?: () => void;
  startScopeClickedDisabled?: boolean;
  onRefreshLiveClicked?: () => void;
  refreshLiveClickedDisabled?: boolean;
  onCommentToggled?: () => void;
  commentToggledDisabled?: boolean;
  onExitClicked?: () => void;
  exitClickedDisabled?: boolean;
  clearScopeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  commentBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  commentWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  dot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  exitBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  isolateBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  isolateWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  liveBehindBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  liveBehindWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modeBadge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modeLabel?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  refLabel?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.LabelHTMLAttributes<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>;
  refPrefix?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  refSelect?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SelectHTMLAttributes<HTMLSelectElement> & React.RefAttributes<HTMLSelectElement>;
  refWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  scopeChip?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  scopeText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  scopeWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sepComment?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sepExit?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sepIso?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sepLive?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sepRef?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sepScope?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "activeRef" | "canClearScope" | "canIsolate" | "children" | "className" | "clearScopeBtn" | "clearScopeClickedDisabled" | "commentBtn" | "commentToggledDisabled" | "commentWrap" | "dot" | "exitBtn" | "exitClickedDisabled" | "hasElementScope" | "hasLiveBehind" | "hasMultipleRefs" | "isolateBtn" | "isolateBtnText" | "isolateTitle" | "isolateWrap" | "liveBehindBtn" | "liveBehindText" | "liveBehindWrap" | "modeBadge" | "modeLabel" | "onClearScopeClicked" | "onCommentToggled" | "onExitClicked" | "onRefSelected" | "onRefreshLiveClicked" | "onStartScopeClicked" | "pcStyle" | "placingComment" | "refLabel" | "refPrefix" | "refSelect" | "refSelectedDisabled" | "refWrap" | "refreshLiveClickedDisabled" | "refsSlot" | "root" | "scopeChip" | "scopeChipText" | "scopeText" | "scopeWrap" | "sepComment" | "sepExit" | "sepIso" | "sepLive" | "sepRef" | "sepScope" | "showComment" | "startScopeClickedDisabled" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _HistoryTopBannerView = React.forwardRef<HTMLElement, BaseHistoryTopBannerViewProps>(function _HistoryTopBannerView(props, ref) {
  const _clearScopeBtnTag = (props.clearScopeBtn?.as ?? "button") as React.ElementType;
  const _commentBtnTag = (props.commentBtn?.as ?? "button") as React.ElementType;
  const _commentWrapTag = (props.commentWrap?.as ?? "div") as React.ElementType;
  const _dotTag = (props.dot?.as ?? "span") as React.ElementType;
  const _exitBtnTag = (props.exitBtn?.as ?? "button") as React.ElementType;
  const _isolateBtnTag = (props.isolateBtn?.as ?? "button") as React.ElementType;
  const _isolateWrapTag = (props.isolateWrap?.as ?? "div") as React.ElementType;
  const _liveBehindBtnTag = (props.liveBehindBtn?.as ?? "button") as React.ElementType;
  const _liveBehindWrapTag = (props.liveBehindWrap?.as ?? "div") as React.ElementType;
  const _modeBadgeTag = (props.modeBadge?.as ?? "span") as React.ElementType;
  const _modeLabelTag = (props.modeLabel?.as ?? "span") as React.ElementType;
  const _refLabelTag = (props.refLabel?.as ?? "label") as React.ElementType;
  const _refPrefixTag = (props.refPrefix?.as ?? "span") as React.ElementType;
  const _refSelectTag = (props.refSelect?.as ?? "select") as React.ElementType;
  const _refWrapTag = (props.refWrap?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _scopeChipTag = (props.scopeChip?.as ?? "span") as React.ElementType;
  const _scopeTextTag = (props.scopeText?.as ?? "span") as React.ElementType;
  const _scopeWrapTag = (props.scopeWrap?.as ?? "div") as React.ElementType;
  const _sepCommentTag = (props.sepComment?.as ?? "span") as React.ElementType;
  const _sepExitTag = (props.sepExit?.as ?? "span") as React.ElementType;
  const _sepIsoTag = (props.sepIso?.as ?? "span") as React.ElementType;
  const _sepLiveTag = (props.sepLive?.as ?? "span") as React.ElementType;
  const _sepRefTag = (props.sepRef?.as ?? "span") as React.ElementType;
  const _sepScopeTag = (props.sepScope?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_HistoryTopBannerView_div_91c0ae15_0", props.hasMultipleRefs ? "v-hasMultipleRefs" : "", props.hasElementScope ? "v-hasElementScope" : "", props.canClearScope ? "v-canClearScope" : "", props.canIsolate ? "v-canIsolate" : "", props.hasLiveBehind ? "v-hasLiveBehind" : "", props.showComment ? "v-showComment" : "", props.placingComment ? "v-placingComment" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-label="History mode" data-testid="history-top-banner" role="region" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "activeRef", "canClearScope", "canIsolate", "children", "className", "clearScopeBtn", "clearScopeClickedDisabled", "commentBtn", "commentToggledDisabled", "commentWrap", "dot", "exitBtn", "exitClickedDisabled", "hasElementScope", "hasLiveBehind", "hasMultipleRefs", "isolateBtn", "isolateBtnText", "isolateTitle", "isolateWrap", "liveBehindBtn", "liveBehindText", "liveBehindWrap", "modeBadge", "modeLabel", "onClearScopeClicked", "onCommentToggled", "onExitClicked", "onRefSelected", "onRefreshLiveClicked", "onStartScopeClicked", "pcStyle", "placingComment", "refLabel", "refPrefix", "refSelect", "refSelectedDisabled", "refWrap", "refreshLiveClickedDisabled", "refsSlot", "root", "scopeChip", "scopeChipText", "scopeText", "scopeWrap", "sepComment", "sepExit", "sepIso", "sepLive", "sepRef", "sepScope", "showComment", "startScopeClickedDisabled", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_modeBadgeTag {..._omit(props.modeBadge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryTopBannerView_span_dfc2c945_0", props.modeBadge?.className].filter(Boolean).join(" ")}>
          {props.modeBadge?.children !== undefined ? props.modeBadge.children : (<>
            <_dotTag aria-hidden="true" {..._omit(props.dot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_HistoryTopBannerView_span_a415cdb6_0", props.dot?.className].filter(Boolean).join(" ")} />
            <icons.IconHistory $$scopeClassName="_pc_inst_9babdafd_0" size="xs" />
            <_modeLabelTag {..._omit(props.modeLabel as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryTopBannerView_span_080fada2_0", props.modeLabel?.className].filter(Boolean).join(" ")}>
              {props.modeLabel?.children !== undefined ? props.modeLabel.children : (<>
                History Mode
              </>)}
            </_modeLabelTag>
          </>)}
        </_modeBadgeTag>
        <_refWrapTag {..._omit(props.refWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryTopBannerView_div_84840eed_0", props.refWrap?.className].filter(Boolean).join(" ")}>
          {props.refWrap?.children !== undefined ? props.refWrap.children : (<>
            <_sepRefTag aria-hidden="true" {..._omit(props.sepRef as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_HistoryTopBannerView_span_4aac3a48_0", props.sepRef?.className].filter(Boolean).join(" ")} />
            <_refLabelTag title="Switch DAG Take" {..._omit(props.refLabel as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryTopBannerView_label_02fcf65a_0", props.refLabel?.className].filter(Boolean).join(" ")}>
              {props.refLabel?.children !== undefined ? props.refLabel.children : (<>
                <_refPrefixTag {..._omit(props.refPrefix as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryTopBannerView_span_00cf7bb7_0", props.refPrefix?.className].filter(Boolean).join(" ")}>
                  {props.refPrefix?.children !== undefined ? props.refPrefix.children : (<>
                    Take
                  </>)}
                </_refPrefixTag>
                <_refSelectTag aria-label="Active history take" data-testid="history-ref-select" value={props.activeRef ?? "main"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.refSelectedDisabled) props.onRefSelected?.(e.currentTarget.value); }} disabled={Boolean(props.refSelectedDisabled)} {..._omit(props.refSelect as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryTopBannerView_select_707d0ee7_0", props.refSelect?.className].filter(Boolean).join(" ")}>
                  {props.refSelect?.children !== undefined ? props.refSelect.children : (<>
                    {props.refsSlot}
                  </>)}
                </_refSelectTag>
              </>)}
            </_refLabelTag>
          </>)}
        </_refWrapTag>
        <_scopeWrapTag {..._omit(props.scopeWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryTopBannerView_div_d3b16e60_0", props.scopeWrap?.className].filter(Boolean).join(" ")}>
          {props.scopeWrap?.children !== undefined ? props.scopeWrap.children : (<>
            <_sepScopeTag aria-hidden="true" {..._omit(props.sepScope as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_HistoryTopBannerView_span_e8b65fce_0", props.sepScope?.className].filter(Boolean).join(" ")} />
            <_scopeChipTag data-testid="history-element-scope-chip" {..._omit(props.scopeChip as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryTopBannerView_span_8b94d3e8_0", props.scopeChip?.className].filter(Boolean).join(" ")}>
              {props.scopeChip?.children !== undefined ? props.scopeChip.children : (<>
                <_scopeTextTag {..._omit(props.scopeText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryTopBannerView_span_3bf780b6_0", props.scopeText?.className].filter(Boolean).join(" ")}>
                  {props.scopeText?.children !== undefined ? props.scopeText.children : (<>
                    {props.scopeChipText ?? ""}
                  </>)}
                </_scopeTextTag>
                <_clearScopeBtnTag aria-label="Exit element time machine" type="button" onClick={() => { if (!props.clearScopeClickedDisabled) props.onClearScopeClicked?.(); }} disabled={Boolean(props.clearScopeClickedDisabled)} {..._omit(props.clearScopeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryTopBannerView_button_d3b8ebdc_0", props.clearScopeBtn?.className].filter(Boolean).join(" ")}>
                  {props.clearScopeBtn?.children !== undefined ? props.clearScopeBtn.children : (<>
                    <icons.IconClose $$scopeClassName="_pc_inst_25eaf53c_0" size="xs" />
                  </>)}
                </_clearScopeBtnTag>
              </>)}
            </_scopeChipTag>
          </>)}
        </_scopeWrapTag>
        <_isolateWrapTag {..._omit(props.isolateWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryTopBannerView_div_95ab4739_0", props.isolateWrap?.className].filter(Boolean).join(" ")}>
          {props.isolateWrap?.children !== undefined ? props.isolateWrap.children : (<>
            <_sepIsoTag aria-hidden="true" {..._omit(props.sepIso as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_HistoryTopBannerView_span_a378d2aa_0", props.sepIso?.className].filter(Boolean).join(" ")} />
            <_isolateBtnTag data-testid="history-element-scope-btn" title={props.isolateTitle ?? ""} type="button" onClick={() => { if (!props.startScopeClickedDisabled) props.onStartScopeClicked?.(); }} disabled={Boolean(props.startScopeClickedDisabled)} {..._omit(props.isolateBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryTopBannerView_button_0cdf0450_0", props.isolateBtn?.className].filter(Boolean).join(" ")}>
              {props.isolateBtn?.children !== undefined ? props.isolateBtn.children : (<>
                {props.isolateBtnText ?? ""}
              </>)}
            </_isolateBtnTag>
          </>)}
        </_isolateWrapTag>
        <_liveBehindWrapTag {..._omit(props.liveBehindWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryTopBannerView_div_de9cc98a_0", props.liveBehindWrap?.className].filter(Boolean).join(" ")}>
          {props.liveBehindWrap?.children !== undefined ? props.liveBehindWrap.children : (<>
            <_sepLiveTag aria-hidden="true" {..._omit(props.sepLive as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_HistoryTopBannerView_span_d0e0364f_0", props.sepLive?.className].filter(Boolean).join(" ")} />
            <_liveBehindBtnTag data-testid="history-live-behind-btn" title="Live workspace updated while scrubbing — click to refresh timeline" type="button" onClick={() => { if (!props.refreshLiveClickedDisabled) props.onRefreshLiveClicked?.(); }} disabled={Boolean(props.refreshLiveClickedDisabled)} {..._omit(props.liveBehindBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryTopBannerView_button_9c88067f_0", props.liveBehindBtn?.className].filter(Boolean).join(" ")}>
              {props.liveBehindBtn?.children !== undefined ? props.liveBehindBtn.children : (<>
                {props.liveBehindText ?? ""}
              </>)}
            </_liveBehindBtnTag>
          </>)}
        </_liveBehindWrapTag>
        <_commentWrapTag {..._omit(props.commentWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryTopBannerView_div_9c4ecff5_0", props.commentWrap?.className].filter(Boolean).join(" ")}>
          {props.commentWrap?.children !== undefined ? props.commentWrap.children : (<>
            <_sepCommentTag aria-hidden="true" {..._omit(props.sepComment as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_HistoryTopBannerView_span_04826463_0", props.sepComment?.className].filter(Boolean).join(" ")} />
            <_commentBtnTag data-testid="history-comment-btn" title="Drop a comment pin on this frame" type="button" onClick={() => { if (!props.commentToggledDisabled) props.onCommentToggled?.(); }} disabled={Boolean(props.commentToggledDisabled)} {..._omit(props.commentBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryTopBannerView_button_e7d30a0d_0", props.commentBtn?.className].filter(Boolean).join(" ")}>
              {props.commentBtn?.children !== undefined ? props.commentBtn.children : (<>
                Comment
              </>)}
            </_commentBtnTag>
          </>)}
        </_commentWrapTag>
        <_sepExitTag aria-hidden="true" {..._omit(props.sepExit as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_HistoryTopBannerView_span_619872ab_0", props.sepExit?.className].filter(Boolean).join(" ")} />
        <_exitBtnTag data-testid="history-exit-btn" title="Return to live committed stage (Esc)" type="button" onClick={() => { if (!props.exitClickedDisabled) props.onExitClicked?.(); }} disabled={Boolean(props.exitClickedDisabled)} {..._omit(props.exitBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryTopBannerView_button_b15d6aff_0", props.exitBtn?.className].filter(Boolean).join(" ")}>
          {props.exitBtn?.children !== undefined ? props.exitBtn.children : (<>
            Exit
          </>)}
        </_exitBtnTag>
      </>)}
    </_rootTag>
  );
});

export type HistoryTopBannerViewProps = BaseHistoryTopBannerViewProps;
export const HistoryTopBannerView = React.memo(_HistoryTopBannerView);

export type BaseHistoryTickBtnProps = {
  heightPct?: number;
  titleText?: string;
  current?: boolean;
  bookmarked?: boolean;
  live?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "bookmarked" | "children" | "className" | "clickedDisabled" | "current" | "heightPct" | "live" | "onClicked" | "pcStyle" | "root" | "style" | "titleText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _HistoryTickBtn = React.forwardRef<HTMLButtonElement, BaseHistoryTickBtnProps>(function _HistoryTickBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_HistoryTickBtn_button_c1cac62f_0", props.current ? "v-current" : "", props.bookmarked ? "v-bookmarked" : "", props.live ? "v-live" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.heightPct !== undefined ? { "--pc-heightPct": props.heightPct } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} title={props.titleText ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "bookmarked", "children", "className", "clickedDisabled", "current", "heightPct", "live", "onClicked", "pcStyle", "root", "style", "titleText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={rootStyle} />
  );
});

export type HistoryTickBtnProps = BaseHistoryTickBtnProps;
export const HistoryTickBtn = React.memo(_HistoryTickBtn);

export type BaseHistoryReelBarViewProps = {
  errorText?: string;
  counterText?: string;
  beatLabel?: string;
  authorText?: string;
  changedText?: string;
  bookmarkTitle?: string;
  blinkLabel?: string;
  prepareLabel?: string;
  prepareTitle?: string;
  speedText?: string;
  sliderMax?: string;
  sliderValue?: string;
  bookmarkDisabled?: boolean;
  blinkDisabled?: boolean;
  prepareDisabled?: boolean;
  prevDisabled?: boolean;
  playDisabled?: boolean;
  nextDisabled?: boolean;
  speedDisabled?: boolean;
  sliderDisabled?: boolean;
  hasError?: boolean;
  hasActiveBeat?: boolean;
  hasChanged?: boolean;
  bookmarked?: boolean;
  blinkCommitted?: boolean;
  playing?: boolean;
  disableBookmark?: boolean;
  disableBlink?: boolean;
  disablePrepare?: boolean;
  disablePrev?: boolean;
  disablePlay?: boolean;
  disableNext?: boolean;
  disableSpeed?: boolean;
  disableSlider?: boolean;
  ticksSlot?: React.ReactNode;
  onBookmarkClicked?: () => void;
  bookmarkClickedDisabled?: boolean;
  onBlinkClicked?: () => void;
  blinkClickedDisabled?: boolean;
  onPrepareClicked?: () => void;
  prepareClickedDisabled?: boolean;
  onPrevClicked?: () => void;
  prevClickedDisabled?: boolean;
  onPlayToggled?: () => void;
  playToggledDisabled?: boolean;
  onNextClicked?: () => void;
  nextClickedDisabled?: boolean;
  onSpeedCycled?: () => void;
  speedCycledDisabled?: boolean;
  onSliderChanged?: (value: string) => void;
  sliderChangedDisabled?: boolean;
  authorSpan?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  beatInfo?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  blinkBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  bookmarkBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  changedPill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  controlsRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  counter?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  errBanner?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  labelSpan?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  metaRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nextBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  pauseIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  playBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  playIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  prepareBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  prevBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  rangeSlider?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  rightActions?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  scrubberWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  speedBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  ticksRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  transport?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "authorSpan" | "authorText" | "beatInfo" | "beatLabel" | "blinkBtn" | "blinkClickedDisabled" | "blinkCommitted" | "blinkDisabled" | "blinkLabel" | "bookmarkBtn" | "bookmarkClickedDisabled" | "bookmarkDisabled" | "bookmarkTitle" | "bookmarked" | "changedPill" | "changedText" | "children" | "className" | "controlsRow" | "counter" | "counterText" | "disableBlink" | "disableBookmark" | "disableNext" | "disablePlay" | "disablePrepare" | "disablePrev" | "disableSlider" | "disableSpeed" | "errBanner" | "errorText" | "hasActiveBeat" | "hasChanged" | "hasError" | "labelSpan" | "metaRow" | "nextBtn" | "nextClickedDisabled" | "nextDisabled" | "onBlinkClicked" | "onBookmarkClicked" | "onNextClicked" | "onPlayToggled" | "onPrepareClicked" | "onPrevClicked" | "onSliderChanged" | "onSpeedCycled" | "pauseIcon" | "pcStyle" | "playBtn" | "playDisabled" | "playIcon" | "playToggledDisabled" | "playing" | "prepareBtn" | "prepareClickedDisabled" | "prepareDisabled" | "prepareLabel" | "prepareTitle" | "prevBtn" | "prevClickedDisabled" | "prevDisabled" | "rangeSlider" | "rightActions" | "root" | "scrubberWrap" | "sliderChangedDisabled" | "sliderDisabled" | "sliderMax" | "sliderValue" | "speedBtn" | "speedCycledDisabled" | "speedDisabled" | "speedText" | "style" | "ticksRow" | "ticksSlot" | "transport"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _HistoryReelBarView = React.forwardRef<HTMLElement, BaseHistoryReelBarViewProps>(function _HistoryReelBarView(props, ref) {
  const _authorSpanTag = (props.authorSpan?.as ?? "span") as React.ElementType;
  const _beatInfoTag = (props.beatInfo?.as ?? "div") as React.ElementType;
  const _blinkBtnTag = (props.blinkBtn?.as ?? "button") as React.ElementType;
  const _bookmarkBtnTag = (props.bookmarkBtn?.as ?? "button") as React.ElementType;
  const _changedPillTag = (props.changedPill?.as ?? "span") as React.ElementType;
  const _controlsRowTag = (props.controlsRow?.as ?? "div") as React.ElementType;
  const _counterTag = (props.counter?.as ?? "span") as React.ElementType;
  const _errBannerTag = (props.errBanner?.as ?? "div") as React.ElementType;
  const _labelSpanTag = (props.labelSpan?.as ?? "span") as React.ElementType;
  const _metaRowTag = (props.metaRow?.as ?? "div") as React.ElementType;
  const _nextBtnTag = (props.nextBtn?.as ?? "button") as React.ElementType;
  const _pauseIconTag = (props.pauseIcon?.as ?? "span") as React.ElementType;
  const _playBtnTag = (props.playBtn?.as ?? "button") as React.ElementType;
  const _playIconTag = (props.playIcon?.as ?? "span") as React.ElementType;
  const _prepareBtnTag = (props.prepareBtn?.as ?? "button") as React.ElementType;
  const _prevBtnTag = (props.prevBtn?.as ?? "button") as React.ElementType;
  const _rangeSliderTag = (props.rangeSlider?.as ?? "input") as React.ElementType;
  const _rightActionsTag = (props.rightActions?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _scrubberWrapTag = (props.scrubberWrap?.as ?? "div") as React.ElementType;
  const _speedBtnTag = (props.speedBtn?.as ?? "button") as React.ElementType;
  const _ticksRowTag = (props.ticksRow?.as ?? "div") as React.ElementType;
  const _transportTag = (props.transport?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_HistoryReelBarView_div_9a510ff5_0", props.hasError ? "v-hasError" : "", props.hasActiveBeat ? "v-hasActiveBeat" : "", props.hasChanged ? "v-hasChanged" : "", props.bookmarked ? "v-bookmarked" : "", props.blinkCommitted ? "v-blinkCommitted" : "", props.playing ? "v-playing" : "", props.disableBookmark ? "v-disableBookmark" : "", props.disableBlink ? "v-disableBlink" : "", props.disablePrepare ? "v-disablePrepare" : "", props.disablePrev ? "v-disablePrev" : "", props.disablePlay ? "v-disablePlay" : "", props.disableNext ? "v-disableNext" : "", props.disableSpeed ? "v-disableSpeed" : "", props.disableSlider ? "v-disableSlider" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-label="Change reel scrubber" data-testid="history-reel-bar" role="region" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "authorSpan", "authorText", "beatInfo", "beatLabel", "blinkBtn", "blinkClickedDisabled", "blinkCommitted", "blinkDisabled", "blinkLabel", "bookmarkBtn", "bookmarkClickedDisabled", "bookmarkDisabled", "bookmarkTitle", "bookmarked", "changedPill", "changedText", "children", "className", "controlsRow", "counter", "counterText", "disableBlink", "disableBookmark", "disableNext", "disablePlay", "disablePrepare", "disablePrev", "disableSlider", "disableSpeed", "errBanner", "errorText", "hasActiveBeat", "hasChanged", "hasError", "labelSpan", "metaRow", "nextBtn", "nextClickedDisabled", "nextDisabled", "onBlinkClicked", "onBookmarkClicked", "onNextClicked", "onPlayToggled", "onPrepareClicked", "onPrevClicked", "onSliderChanged", "onSpeedCycled", "pauseIcon", "pcStyle", "playBtn", "playDisabled", "playIcon", "playToggledDisabled", "playing", "prepareBtn", "prepareClickedDisabled", "prepareDisabled", "prepareLabel", "prepareTitle", "prevBtn", "prevClickedDisabled", "prevDisabled", "rangeSlider", "rightActions", "root", "scrubberWrap", "sliderChangedDisabled", "sliderDisabled", "sliderMax", "sliderValue", "speedBtn", "speedCycledDisabled", "speedDisabled", "speedText", "style", "ticksRow", "ticksSlot", "transport"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_errBannerTag role="alert" {..._omit(props.errBanner as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_div_d0e06e6f_0", props.errBanner?.className].filter(Boolean).join(" ")}>
          {props.errBanner?.children !== undefined ? props.errBanner.children : (<>
            {props.errorText ?? ""}
          </>)}
        </_errBannerTag>
        <_metaRowTag {..._omit(props.metaRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_div_eb1970fd_0", props.metaRow?.className].filter(Boolean).join(" ")}>
          {props.metaRow?.children !== undefined ? props.metaRow.children : (<>
            <_beatInfoTag {..._omit(props.beatInfo as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_div_6d176608_0", props.beatInfo?.className].filter(Boolean).join(" ")}>
              {props.beatInfo?.children !== undefined ? props.beatInfo.children : (<>
                <_counterTag data-testid="history-reel-counter" {..._omit(props.counter as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_span_28f761eb_0", props.counter?.className].filter(Boolean).join(" ")}>
                  {props.counter?.children !== undefined ? props.counter.children : (<>
                    {props.counterText ?? "0 / 0"}
                  </>)}
                </_counterTag>
                <_labelSpanTag title={props.beatLabel ?? "No revisions yet"} {..._omit(props.labelSpan as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_span_e8ec7481_0", props.labelSpan?.className].filter(Boolean).join(" ")}>
                  {props.labelSpan?.children !== undefined ? props.labelSpan.children : (<>
                    {props.beatLabel ?? "No revisions yet"}
                  </>)}
                </_labelSpanTag>
                <_authorSpanTag {..._omit(props.authorSpan as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_span_b550c696_0", props.authorSpan?.className].filter(Boolean).join(" ")}>
                  {props.authorSpan?.children !== undefined ? props.authorSpan.children : (<>
                    {props.authorText ?? ""}
                  </>)}
                </_authorSpanTag>
                <_changedPillTag {..._omit(props.changedPill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_span_974e6a98_0", props.changedPill?.className].filter(Boolean).join(" ")}>
                  {props.changedPill?.children !== undefined ? props.changedPill.children : (<>
                    {props.changedText ?? ""}
                  </>)}
                </_changedPillTag>
              </>)}
            </_beatInfoTag>
            <_rightActionsTag {..._omit(props.rightActions as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_div_e03cced9_0", props.rightActions?.className].filter(Boolean).join(" ")}>
              {props.rightActions?.children !== undefined ? props.rightActions.children : (<>
                <_bookmarkBtnTag data-testid="history-bookmark-btn" disabled={Boolean(props.bookmarkDisabled ?? false) || Boolean(props.bookmarkClickedDisabled)} title={props.bookmarkTitle ?? "Bookmark this revision"} type="button" onClick={() => { if (!props.bookmarkClickedDisabled) props.onBookmarkClicked?.(); }} {..._omit(props.bookmarkBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_button_68f43ec1_0", props.bookmarkBtn?.className].filter(Boolean).join(" ")}>
                  {props.bookmarkBtn?.children !== undefined ? props.bookmarkBtn.children : (<>
                    <icons.IconStar $$scopeClassName="_pc_inst_f3fdaa91_0" size="xs" />
                  </>)}
                </_bookmarkBtnTag>
                <_blinkBtnTag data-testid="history-blink-btn" disabled={Boolean(props.blinkDisabled ?? false) || Boolean(props.blinkClickedDisabled)} title="Toggle between this historical draft and live committed state" type="button" onClick={() => { if (!props.blinkClickedDisabled) props.onBlinkClicked?.(); }} {..._omit(props.blinkBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_button_f2289909_0", props.blinkBtn?.className].filter(Boolean).join(" ")}>
                  {props.blinkBtn?.children !== undefined ? props.blinkBtn.children : (<>
                    {props.blinkLabel ?? "Compare Live"}
                  </>)}
                </_blinkBtnTag>
                <_prepareBtnTag data-testid="history-prepare-commit-btn" disabled={Boolean(props.prepareDisabled ?? false) || Boolean(props.prepareClickedDisabled)} title={props.prepareTitle ?? "Inspect blast radius and commit this state onto live"} type="button" onClick={() => { if (!props.prepareClickedDisabled) props.onPrepareClicked?.(); }} {..._omit(props.prepareBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_button_8f415b0e_0", props.prepareBtn?.className].filter(Boolean).join(" ")}>
                  {props.prepareBtn?.children !== undefined ? props.prepareBtn.children : (<>
                    {props.prepareLabel ?? "Prepare Commit…"}
                  </>)}
                </_prepareBtnTag>
              </>)}
            </_rightActionsTag>
          </>)}
        </_metaRowTag>
        <_controlsRowTag {..._omit(props.controlsRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_div_ae02fb08_0", props.controlsRow?.className].filter(Boolean).join(" ")}>
          {props.controlsRow?.children !== undefined ? props.controlsRow.children : (<>
            <_transportTag {..._omit(props.transport as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_div_9a3fcad5_0", props.transport?.className].filter(Boolean).join(" ")}>
              {props.transport?.children !== undefined ? props.transport.children : (<>
                <_prevBtnTag aria-label="Previous revision" data-testid="history-step-prev" disabled={Boolean(props.prevDisabled ?? false) || Boolean(props.prevClickedDisabled)} type="button" onClick={() => { if (!props.prevClickedDisabled) props.onPrevClicked?.(); }} {..._omit(props.prevBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_button_88a5d8fe_0", props.prevBtn?.className].filter(Boolean).join(" ")}>
                  {props.prevBtn?.children !== undefined ? props.prevBtn.children : (<>
                    <icons.IconChevronLeft $$scopeClassName="_pc_inst_31e82f28_0" size="xs" />
                  </>)}
                </_prevBtnTag>
                <_playBtnTag aria-label="Play or pause change reel" data-testid="history-play-btn" disabled={Boolean(props.playDisabled ?? false) || Boolean(props.playToggledDisabled)} type="button" onClick={() => { if (!props.playToggledDisabled) props.onPlayToggled?.(); }} {..._omit(props.playBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_button_93f1226f_0", props.playBtn?.className].filter(Boolean).join(" ")}>
                  {props.playBtn?.children !== undefined ? props.playBtn.children : (<>
                    <_playIconTag {..._omit(props.playIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_span_06ed1319_0", props.playIcon?.className].filter(Boolean).join(" ")}>
                      {props.playIcon?.children !== undefined ? props.playIcon.children : (<>
                        <icons.IconPlay $$scopeClassName="_pc_inst_17288963_0" size="xs" />
                      </>)}
                    </_playIconTag>
                    <_pauseIconTag {..._omit(props.pauseIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_span_5c5601a1_0", props.pauseIcon?.className].filter(Boolean).join(" ")}>
                      {props.pauseIcon?.children !== undefined ? props.pauseIcon.children : (<>
                        <icons.IconPause $$scopeClassName="_pc_inst_d94a4698_0" size="xs" />
                      </>)}
                    </_pauseIconTag>
                  </>)}
                </_playBtnTag>
                <_nextBtnTag aria-label="Next revision" data-testid="history-step-next" disabled={Boolean(props.nextDisabled ?? false) || Boolean(props.nextClickedDisabled)} type="button" onClick={() => { if (!props.nextClickedDisabled) props.onNextClicked?.(); }} {..._omit(props.nextBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_button_6d108b3a_0", props.nextBtn?.className].filter(Boolean).join(" ")}>
                  {props.nextBtn?.children !== undefined ? props.nextBtn.children : (<>
                    <icons.IconChevronRight $$scopeClassName="_pc_inst_6993a737_0" size="xs" />
                  </>)}
                </_nextBtnTag>
                <_speedBtnTag data-testid="history-speed-btn" disabled={Boolean(props.speedDisabled ?? false) || Boolean(props.speedCycledDisabled)} title="Cycle playback speed" type="button" onClick={() => { if (!props.speedCycledDisabled) props.onSpeedCycled?.(); }} {..._omit(props.speedBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_button_53dac9fe_0", props.speedBtn?.className].filter(Boolean).join(" ")}>
                  {props.speedBtn?.children !== undefined ? props.speedBtn.children : (<>
                    {props.speedText ?? "1×"}
                  </>)}
                </_speedBtnTag>
              </>)}
            </_transportTag>
            <_scrubberWrapTag {..._omit(props.scrubberWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_div_926dfb74_0", props.scrubberWrap?.className].filter(Boolean).join(" ")}>
              {props.scrubberWrap?.children !== undefined ? props.scrubberWrap.children : (<>
                <_ticksRowTag aria-hidden="true" {..._omit(props.ticksRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_HistoryReelBarView_div_ad94ba1a_0", props.ticksRow?.className].filter(Boolean).join(" ")}>
                  {props.ticksRow?.children !== undefined ? props.ticksRow.children : (<>
                    {props.ticksSlot}
                  </>)}
                </_ticksRowTag>
                <_rangeSliderTag aria-label="Scrub revision timeline" data-testid="history-reel-slider" disabled={Boolean(props.sliderDisabled ?? false) || Boolean(props.sliderChangedDisabled)} max={props.sliderMax ?? "0"} min="0" step="1" type="range" value={props.sliderValue ?? "0"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.sliderChangedDisabled) props.onSliderChanged?.(e.currentTarget.value); }} {..._omit(props.rangeSlider as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_HistoryReelBarView_input_bd1b31d3_0", props.rangeSlider?.className].filter(Boolean).join(" ")} />
              </>)}
            </_scrubberWrapTag>
          </>)}
        </_controlsRowTag>
      </>)}
    </_rootTag>
  );
});

export type HistoryReelBarViewProps = BaseHistoryReelBarViewProps;
export const HistoryReelBarView = React.memo(_HistoryReelBarView);

