import React from "react";
import "./tokens.pc.css";
import "./preview-hud-panel.pc.css";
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

export type BasePreviewCanvasOptionRowProps = {
  indexLabel?: string;
  label?: string;
  active?: boolean;
  hovered?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  checkWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  idxBadge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  titleText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "checkWrap" | "children" | "className" | "hovered" | "idxBadge" | "indexLabel" | "label" | "onSelected" | "pcStyle" | "root" | "selectedDisabled" | "style" | "titleText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PreviewCanvasOptionRow = React.forwardRef<HTMLButtonElement, BasePreviewCanvasOptionRowProps>(function _PreviewCanvasOptionRow(props, ref) {
  const _checkWrapTag = (props.checkWrap?.as ?? "span") as React.ElementType;
  const _idxBadgeTag = (props.idxBadge?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const _titleTextTag = (props.titleText?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_PreviewCanvasOptionRow_button_6fb2ded1_0", props.active ? "v-active" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} role="option" type="button" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} disabled={Boolean(props.selectedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "checkWrap", "children", "className", "hovered", "idxBadge", "indexLabel", "label", "onSelected", "pcStyle", "root", "selectedDisabled", "style", "titleText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_idxBadgeTag {..._omit(props.idxBadge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewCanvasOptionRow_span_aea1c3ed_0", props.idxBadge?.className].filter(Boolean).join(" ")}>
          {props.idxBadge?.children !== undefined ? props.idxBadge.children : (<>
            {props.indexLabel ?? "1"}
          </>)}
        </_idxBadgeTag>
        <_titleTextTag {..._omit(props.titleText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewCanvasOptionRow_span_019bd618_0", props.titleText?.className].filter(Boolean).join(" ")}>
          {props.titleText?.children !== undefined ? props.titleText.children : (<>
            {props.label ?? "Canvas"}
          </>)}
        </_titleTextTag>
        <_checkWrapTag {..._omit(props.checkWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewCanvasOptionRow_span_9291aa71_0", props.checkWrap?.className].filter(Boolean).join(" ")}>
          {props.checkWrap?.children !== undefined ? props.checkWrap.children : (<>
            <icons.IconCheck $$scopeClassName="_pc_inst_69afef9a_0" size="xs" />
          </>)}
        </_checkWrapTag>
      </>)}
    </_rootTag>
  );
});

export type PreviewCanvasOptionRowProps = BasePreviewCanvasOptionRowProps;
export const PreviewCanvasOptionRow = React.memo(_PreviewCanvasOptionRow);

export type BasePreviewHudViewProps = {
  currentLabel?: string;
  indexBadge?: string;
  dimmed?: boolean;
  hovered?: boolean;
  hasCanvases?: boolean;
  hasMultipleCanvases?: boolean;
  menuOpen?: boolean;
  vpFill?: boolean;
  vpWide?: boolean;
  vpMobile?: boolean;
  showComment?: boolean;
  placingComment?: boolean;
  showRestart?: boolean;
  canvasOptionsSlot?: React.ReactNode;
  onHoverEntered?: () => void;
  hoverEnteredDisabled?: boolean;
  onPrevClicked?: () => void;
  prevClickedDisabled?: boolean;
  onNextClicked?: () => void;
  nextClickedDisabled?: boolean;
  onMenuToggled?: () => void;
  menuToggledDisabled?: boolean;
  onBackdropClicked?: () => void;
  backdropClickedDisabled?: boolean;
  onVpFillClicked?: () => void;
  vpFillClickedDisabled?: boolean;
  onVpWideClicked?: () => void;
  vpWideClickedDisabled?: boolean;
  onVpMobileClicked?: () => void;
  vpMobileClickedDisabled?: boolean;
  onCommentToggled?: () => void;
  commentToggledDisabled?: boolean;
  onRestartClicked?: () => void;
  restartClickedDisabled?: boolean;
  onExitClicked?: () => void;
  exitClickedDisabled?: boolean;
  canvasTrigger?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  caretWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  commentBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  curLabel?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  dot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  exitBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  idxPill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  liveBadge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  liveText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  menuBackdrop?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  menuPopover?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nextBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  prevBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  restartBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sep1?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sep2?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sep3?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  shell?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stepperWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  vpFillBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  vpGroup?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  vpMobileBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  vpWideBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "backdropClickedDisabled" | "canvasOptionsSlot" | "canvasTrigger" | "caretWrap" | "children" | "className" | "commentBtn" | "commentToggledDisabled" | "curLabel" | "currentLabel" | "dimmed" | "dot" | "exitBtn" | "exitClickedDisabled" | "hasCanvases" | "hasMultipleCanvases" | "hoverEnteredDisabled" | "hovered" | "idxPill" | "indexBadge" | "liveBadge" | "liveText" | "menuBackdrop" | "menuOpen" | "menuPopover" | "menuToggledDisabled" | "nextBtn" | "nextClickedDisabled" | "onBackdropClicked" | "onCommentToggled" | "onExitClicked" | "onHoverEntered" | "onMenuToggled" | "onNextClicked" | "onPrevClicked" | "onRestartClicked" | "onVpFillClicked" | "onVpMobileClicked" | "onVpWideClicked" | "pcStyle" | "placingComment" | "prevBtn" | "prevClickedDisabled" | "restartBtn" | "restartClickedDisabled" | "root" | "sep1" | "sep2" | "sep3" | "shell" | "showComment" | "showRestart" | "stepperWrap" | "style" | "vpFill" | "vpFillBtn" | "vpFillClickedDisabled" | "vpGroup" | "vpMobile" | "vpMobileBtn" | "vpMobileClickedDisabled" | "vpWide" | "vpWideBtn" | "vpWideClickedDisabled"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PreviewHudView = React.forwardRef<HTMLElement, BasePreviewHudViewProps>(function _PreviewHudView(props, ref) {
  const _canvasTriggerTag = (props.canvasTrigger?.as ?? "button") as React.ElementType;
  const _caretWrapTag = (props.caretWrap?.as ?? "span") as React.ElementType;
  const _commentBtnTag = (props.commentBtn?.as ?? "button") as React.ElementType;
  const _curLabelTag = (props.curLabel?.as ?? "span") as React.ElementType;
  const _dotTag = (props.dot?.as ?? "span") as React.ElementType;
  const _exitBtnTag = (props.exitBtn?.as ?? "button") as React.ElementType;
  const _idxPillTag = (props.idxPill?.as ?? "span") as React.ElementType;
  const _liveBadgeTag = (props.liveBadge?.as ?? "span") as React.ElementType;
  const _liveTextTag = (props.liveText?.as ?? "span") as React.ElementType;
  const _menuBackdropTag = (props.menuBackdrop?.as ?? "div") as React.ElementType;
  const _menuPopoverTag = (props.menuPopover?.as ?? "div") as React.ElementType;
  const _nextBtnTag = (props.nextBtn?.as ?? "button") as React.ElementType;
  const _prevBtnTag = (props.prevBtn?.as ?? "button") as React.ElementType;
  const _restartBtnTag = (props.restartBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _sep1Tag = (props.sep1?.as ?? "span") as React.ElementType;
  const _sep2Tag = (props.sep2?.as ?? "span") as React.ElementType;
  const _sep3Tag = (props.sep3?.as ?? "span") as React.ElementType;
  const _shellTag = (props.shell?.as ?? "div") as React.ElementType;
  const _stepperWrapTag = (props.stepperWrap?.as ?? "div") as React.ElementType;
  const _vpFillBtnTag = (props.vpFillBtn?.as ?? "button") as React.ElementType;
  const _vpGroupTag = (props.vpGroup?.as ?? "div") as React.ElementType;
  const _vpMobileBtnTag = (props.vpMobileBtn?.as ?? "button") as React.ElementType;
  const _vpWideBtnTag = (props.vpWideBtn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_PreviewHudView_div_89d957c7_0", props.dimmed ? "v-dimmed" : "", props.hovered ? "v-hovered" : "", props.hasCanvases ? "v-hasCanvases" : "", props.hasMultipleCanvases ? "v-hasMultipleCanvases" : "", props.menuOpen ? "v-menuOpen" : "", props.vpFill ? "v-vpFill" : "", props.vpWide ? "v-vpWide" : "", props.vpMobile ? "v-vpMobile" : "", props.showComment ? "v-showComment" : "", props.placingComment ? "v-placingComment" : "", props.showRestart ? "v-showRestart" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.shell?.className, props.className].filter(Boolean).join(" ");
  return (
    <_shellTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "backdropClickedDisabled", "canvasOptionsSlot", "canvasTrigger", "caretWrap", "children", "className", "commentBtn", "commentToggledDisabled", "curLabel", "currentLabel", "dimmed", "dot", "exitBtn", "exitClickedDisabled", "hasCanvases", "hasMultipleCanvases", "hoverEnteredDisabled", "hovered", "idxPill", "indexBadge", "liveBadge", "liveText", "menuBackdrop", "menuOpen", "menuPopover", "menuToggledDisabled", "nextBtn", "nextClickedDisabled", "onBackdropClicked", "onCommentToggled", "onExitClicked", "onHoverEntered", "onMenuToggled", "onNextClicked", "onPrevClicked", "onRestartClicked", "onVpFillClicked", "onVpMobileClicked", "onVpWideClicked", "pcStyle", "placingComment", "prevBtn", "prevClickedDisabled", "restartBtn", "restartClickedDisabled", "root", "sep1", "sep2", "sep3", "shell", "showComment", "showRestart", "stepperWrap", "style", "vpFill", "vpFillBtn", "vpFillClickedDisabled", "vpGroup", "vpMobile", "vpMobileBtn", "vpMobileClickedDisabled", "vpWide", "vpWideBtn", "vpWideClickedDisabled"])} {..._omit(props.shell as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.shell?.style, ...props.style }}>
      {props.shell?.children !== undefined ? props.shell.children : (<>
        <_menuBackdropTag onClick={() => { if (!props.backdropClickedDisabled) props.onBackdropClicked?.(); }} {..._omit(props.menuBackdrop as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PreviewHudView_div_f10e0a64_0", props.menuBackdrop?.className].filter(Boolean).join(" ")} />
        <_rootTag aria-label="Interactive Preview Controls" data-testid="preview-hud" role="region" {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_div_14c746a1_0", props.root?.className].filter(Boolean).join(" ")}>
          {props.root?.children !== undefined ? props.root.children : (<>
            <_liveBadgeTag title="Live interactive preview — all input goes to the engine" {..._omit(props.liveBadge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_span_ebb69ab0_0", props.liveBadge?.className].filter(Boolean).join(" ")}>
              {props.liveBadge?.children !== undefined ? props.liveBadge.children : (<>
                <_dotTag aria-hidden="true" {..._omit(props.dot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PreviewHudView_span_dba92fab_0", props.dot?.className].filter(Boolean).join(" ")} />
                <_liveTextTag {..._omit(props.liveText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_span_c7775c1d_0", props.liveText?.className].filter(Boolean).join(" ")}>
                  {props.liveText?.children !== undefined ? props.liveText.children : (<>
                    Preview
                  </>)}
                </_liveTextTag>
              </>)}
            </_liveBadgeTag>
            <_stepperWrapTag {..._omit(props.stepperWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_div_cb68d41b_0", props.stepperWrap?.className].filter(Boolean).join(" ")}>
              {props.stepperWrap?.children !== undefined ? props.stepperWrap.children : (<>
                <_sep1Tag aria-hidden="true" {..._omit(props.sep1 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PreviewHudView_span_ee0ce652_0", props.sep1?.className].filter(Boolean).join(" ")} />
                <_prevBtnTag aria-label="Previous Canvas" data-testid="preview-prev-canvas" title="Previous Canvas (⌘←)" type="button" onClick={() => { if (!props.prevClickedDisabled) props.onPrevClicked?.(); }} disabled={Boolean(props.prevClickedDisabled)} {..._omit(props.prevBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_button_bb5bd5a4_0", props.prevBtn?.className].filter(Boolean).join(" ")}>
                  {props.prevBtn?.children !== undefined ? props.prevBtn.children : (<>
                    <icons.IconChevronLeft $$scopeClassName="_pc_inst_847dd168_0" size="xs" />
                  </>)}
                </_prevBtnTag>
                <_canvasTriggerTag aria-haspopup="listbox" data-testid="preview-canvas-switcher" type="button" onClick={() => { if (!props.menuToggledDisabled) props.onMenuToggled?.(); }} disabled={Boolean(props.menuToggledDisabled)} {..._omit(props.canvasTrigger as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_button_d706c583_0", props.canvasTrigger?.className].filter(Boolean).join(" ")}>
                  {props.canvasTrigger?.children !== undefined ? props.canvasTrigger.children : (<>
                    <_idxPillTag {..._omit(props.idxPill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_span_fa0a48df_0", props.idxPill?.className].filter(Boolean).join(" ")}>
                      {props.idxPill?.children !== undefined ? props.idxPill.children : (<>
                        {props.indexBadge ?? "1/1"}
                      </>)}
                    </_idxPillTag>
                    <_curLabelTag {..._omit(props.curLabel as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_span_69f29419_0", props.curLabel?.className].filter(Boolean).join(" ")}>
                      {props.curLabel?.children !== undefined ? props.curLabel.children : (<>
                        {props.currentLabel ?? "Preview"}
                      </>)}
                    </_curLabelTag>
                    <_caretWrapTag aria-hidden="true" {..._omit(props.caretWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_span_508e70a8_0", props.caretWrap?.className].filter(Boolean).join(" ")}>
                      {props.caretWrap?.children !== undefined ? props.caretWrap.children : (<>
                        <icons.IconChevronDown $$scopeClassName="_pc_inst_72b64a8a_0" size="xs" />
                      </>)}
                    </_caretWrapTag>
                  </>)}
                </_canvasTriggerTag>
                <_nextBtnTag aria-label="Next Canvas" data-testid="preview-next-canvas" title="Next Canvas (⌘→)" type="button" onClick={() => { if (!props.nextClickedDisabled) props.onNextClicked?.(); }} disabled={Boolean(props.nextClickedDisabled)} {..._omit(props.nextBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_button_4e8de044_0", props.nextBtn?.className].filter(Boolean).join(" ")}>
                  {props.nextBtn?.children !== undefined ? props.nextBtn.children : (<>
                    <icons.IconChevronRight $$scopeClassName="_pc_inst_bb0e930a_0" size="xs" />
                  </>)}
                </_nextBtnTag>
                <_menuPopoverTag data-testid="preview-canvas-menu" role="listbox" {..._omit(props.menuPopover as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_div_ed66910c_0", props.menuPopover?.className].filter(Boolean).join(" ")}>
                  {props.menuPopover?.children !== undefined ? props.menuPopover.children : (<>
                    {props.canvasOptionsSlot}
                  </>)}
                </_menuPopoverTag>
              </>)}
            </_stepperWrapTag>
            <_sep2Tag aria-hidden="true" {..._omit(props.sep2 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PreviewHudView_span_3d0af779_0", props.sep2?.className].filter(Boolean).join(" ")} />
            <_vpGroupTag aria-label="Preview viewport" role="group" {..._omit(props.vpGroup as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_div_eda8f3b3_0", props.vpGroup?.className].filter(Boolean).join(" ")}>
              {props.vpGroup?.children !== undefined ? props.vpGroup.children : (<>
                <_vpFillBtnTag aria-label="Fill" data-testid="preview-vp-fill" title="Fill viewport" type="button" onClick={() => { if (!props.vpFillClickedDisabled) props.onVpFillClicked?.(); }} disabled={Boolean(props.vpFillClickedDisabled)} {..._omit(props.vpFillBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_button_0427a7f2_0", props.vpFillBtn?.className].filter(Boolean).join(" ")}>
                  {props.vpFillBtn?.children !== undefined ? props.vpFillBtn.children : (<>
                    <icons.IconMonitor $$scopeClassName="_pc_inst_ba75fd5e_0" size="xs" />
                  </>)}
                </_vpFillBtnTag>
                <_vpWideBtnTag aria-label="16:9" data-testid="preview-vp-16:9" title="16:9 widescreen frame" type="button" onClick={() => { if (!props.vpWideClickedDisabled) props.onVpWideClicked?.(); }} disabled={Boolean(props.vpWideClickedDisabled)} {..._omit(props.vpWideBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_button_09b188e8_0", props.vpWideBtn?.className].filter(Boolean).join(" ")}>
                  {props.vpWideBtn?.children !== undefined ? props.vpWideBtn.children : (<>
                    16:9
                  </>)}
                </_vpWideBtnTag>
                <_vpMobileBtnTag aria-label="Mobile" data-testid="preview-vp-mobile" title="Mobile frame (390px)" type="button" onClick={() => { if (!props.vpMobileClickedDisabled) props.onVpMobileClicked?.(); }} disabled={Boolean(props.vpMobileClickedDisabled)} {..._omit(props.vpMobileBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_button_5ad5264b_0", props.vpMobileBtn?.className].filter(Boolean).join(" ")}>
                  {props.vpMobileBtn?.children !== undefined ? props.vpMobileBtn.children : (<>
                    <icons.IconSmartphone $$scopeClassName="_pc_inst_02a50be7_0" size="xs" />
                  </>)}
                </_vpMobileBtnTag>
              </>)}
            </_vpGroupTag>
            <_commentBtnTag aria-label="Comment on Preview" data-testid="preview-comment-btn" title="Comment on Preview" type="button" onClick={() => { if (!props.commentToggledDisabled) props.onCommentToggled?.(); }} disabled={Boolean(props.commentToggledDisabled)} {..._omit(props.commentBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_button_53b76bd0_0", props.commentBtn?.className].filter(Boolean).join(" ")}>
              {props.commentBtn?.children !== undefined ? props.commentBtn.children : (<>
                <icons.IconComment $$scopeClassName="_pc_inst_104b9d2f_0" size="sm" />
              </>)}
            </_commentBtnTag>
            <_restartBtnTag aria-label="Restart Preview" data-testid="preview-restart" title="Restart Preview" type="button" onClick={() => { if (!props.restartClickedDisabled) props.onRestartClicked?.(); }} disabled={Boolean(props.restartClickedDisabled)} {..._omit(props.restartBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_button_642735c2_0", props.restartBtn?.className].filter(Boolean).join(" ")}>
              {props.restartBtn?.children !== undefined ? props.restartBtn.children : (<>
                <icons.IconUndo $$scopeClassName="_pc_inst_a40c3c4f_0" size="sm" />
              </>)}
            </_restartBtnTag>
            <_sep3Tag aria-hidden="true" {..._omit(props.sep3 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PreviewHudView_span_3c0af5e6_0", props.sep3?.className].filter(Boolean).join(" ")} />
            <_exitBtnTag data-testid="preview-exit-btn" title="Exit Preview (Esc or ⌘P)" type="button" onClick={() => { if (!props.exitClickedDisabled) props.onExitClicked?.(); }} disabled={Boolean(props.exitClickedDisabled)} {..._omit(props.exitBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PreviewHudView_button_baa025c5_0", props.exitBtn?.className].filter(Boolean).join(" ")}>
              {props.exitBtn?.children !== undefined ? props.exitBtn.children : (<>
                Done
              </>)}
            </_exitBtnTag>
          </>)}
        </_rootTag>
      </>)}
    </_shellTag>
  );
});

export type PreviewHudViewProps = BasePreviewHudViewProps;
export const PreviewHudView = React.memo(_PreviewHudView);

