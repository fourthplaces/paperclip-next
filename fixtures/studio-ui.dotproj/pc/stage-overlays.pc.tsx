import React from "react";
import "./tokens.pc.css";
import "./stage-overlays.pc.css";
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

export type BaseStageContextMenuDividerRowProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StageContextMenuDividerRow = React.forwardRef<HTMLElement, BaseStageContextMenuDividerRowProps>(function _StageContextMenuDividerRow(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_StageContextMenuDividerRow_div_5f07c79f_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} role="separator" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }} />
  );
});

export type StageContextMenuDividerRowProps = BaseStageContextMenuDividerRowProps;
export const StageContextMenuDividerRow = React.memo(_StageContextMenuDividerRow);

export type BaseStageContextMenuItemRowProps = {
  label?: string;
  shortcut?: string;
  testId?: string;
  hasShortcut?: boolean;
  danger?: boolean;
  hovered?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  meta?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "clickedDisabled" | "danger" | "hasShortcut" | "hovered" | "label" | "lbl" | "meta" | "onClicked" | "pcStyle" | "root" | "shortcut" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StageContextMenuItemRow = React.forwardRef<HTMLButtonElement, BaseStageContextMenuItemRowProps>(function _StageContextMenuItemRow(props, ref) {
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _metaTag = (props.meta?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_StageContextMenuItemRow_button_ee580c78_0", props.hasShortcut ? "v-hasShortcut" : "", props.danger ? "v-danger" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} role="menuitem" type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clickedDisabled", "danger", "hasShortcut", "hovered", "label", "lbl", "meta", "onClicked", "pcStyle", "root", "shortcut", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageContextMenuItemRow_span_3ba47cdf_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.label ?? "Action"}
          </>)}
        </_lblTag>
        <_metaTag {..._omit(props.meta as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageContextMenuItemRow_span_e12bb5aa_0", props.meta?.className].filter(Boolean).join(" ")}>
          {props.meta?.children !== undefined ? props.meta.children : (<>
            {props.shortcut ?? ""}
          </>)}
        </_metaTag>
      </>)}
    </_rootTag>
  );
});

export type StageContextMenuItemRowProps = BaseStageContextMenuItemRowProps;
export const StageContextMenuItemRow = React.memo(_StageContextMenuItemRow);

export type BaseStageContextMenuViewProps = {
  menuX?: number;
  menuY?: number;
  open?: boolean;
  entriesSlot?: React.ReactNode;
  onClosed?: () => void;
  closedDisabled?: boolean;
  menu?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  scrim?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "closedDisabled" | "entriesSlot" | "menu" | "menuX" | "menuY" | "onClosed" | "open" | "pcStyle" | "root" | "scrim" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StageContextMenuView = React.forwardRef<HTMLElement, BaseStageContextMenuViewProps>(function _StageContextMenuView(props, ref) {
  const _menuTag = (props.menu?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _scrimTag = (props.scrim?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_StageContextMenuView_div_ee13639d_0", props.open ? "v-open" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.menuX !== undefined ? { "--pc-menuX": props.menuX } : {}),
    ...(props.menuY !== undefined ? { "--pc-menuY": props.menuY } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "closedDisabled", "entriesSlot", "menu", "menuX", "menuY", "onClosed", "open", "pcStyle", "root", "scrim", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_scrimTag onClick={() => { if (!props.closedDisabled) props.onClosed?.(); }} {..._omit(props.scrim as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StageContextMenuView_div_cd2b4ec1_0", props.scrim?.className].filter(Boolean).join(" ")} />
        <_menuTag data-testid="canvas-context-menu" role="menu" tabindex="-1" {..._omit(props.menu as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageContextMenuView_div_608f3192_0", props.menu?.className].filter(Boolean).join(" ")}>
          {props.menu?.children !== undefined ? props.menu.children : (<>
            {props.entriesSlot}
          </>)}
        </_menuTag>
      </>)}
    </_rootTag>
  );
});

export type StageContextMenuViewProps = BaseStageContextMenuViewProps;
export const StageContextMenuView = React.memo(_StageContextMenuView);

export type BaseStageDockProposalChipProps = {
  label?: string;
  titleText?: string;
  dismissTitle?: string;
  dismissAria?: string;
  active?: boolean;
  hovered?: boolean;
  onHoverEntered?: () => void;
  hoverEnteredDisabled?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  onDismissed?: () => void;
  dismissedDisabled?: boolean;
  chipBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  dismissBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "children" | "chipBtn" | "className" | "clickedDisabled" | "dismissAria" | "dismissBtn" | "dismissTitle" | "dismissedDisabled" | "hoverEnteredDisabled" | "hovered" | "label" | "onClicked" | "onDismissed" | "onHoverEntered" | "pcStyle" | "root" | "style" | "titleText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StageDockProposalChip = React.forwardRef<HTMLElement, BaseStageDockProposalChipProps>(function _StageDockProposalChip(props, ref) {
  const _chipBtnTag = (props.chipBtn?.as ?? "button") as React.ElementType;
  const _dismissBtnTag = (props.dismissBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_StageDockProposalChip_span_1aab8bb2_0", props.active ? "v-active" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "chipBtn", "className", "clickedDisabled", "dismissAria", "dismissBtn", "dismissTitle", "dismissedDisabled", "hoverEnteredDisabled", "hovered", "label", "onClicked", "onDismissed", "onHoverEntered", "pcStyle", "root", "style", "titleText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_chipBtnTag title={props.titleText ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.hoverEnteredDisabled && props.clickedDisabled)} {..._omit(props.chipBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageDockProposalChip_button_95c2199b_0", props.chipBtn?.className].filter(Boolean).join(" ")}>
          {props.chipBtn?.children !== undefined ? props.chipBtn.children : (<>
            {props.label ?? "1. Option"}
          </>)}
        </_chipBtnTag>
        <_dismissBtnTag aria-label={props.dismissAria ?? "Dismiss variation"} title={props.dismissTitle ?? "Dismiss variation"} type="button" onClick={() => { if (!props.dismissedDisabled) props.onDismissed?.(); }} disabled={Boolean(props.dismissedDisabled)} {..._omit(props.dismissBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageDockProposalChip_button_ebb7fe7b_0", props.dismissBtn?.className].filter(Boolean).join(" ")}>
          {props.dismissBtn?.children !== undefined ? props.dismissBtn.children : (<>
            ×
          </>)}
        </_dismissBtnTag>
      </>)}
    </_rootTag>
  );
});

export type StageDockProposalChipProps = BaseStageDockProposalChipProps;
export const StageDockProposalChip = React.memo(_StageDockProposalChip);

export type BaseStageDockTraysViewProps = {
  progressTitle?: string;
  progressTargetId?: string;
  progressDetail?: string;
  progressPct?: number;
  visible?: boolean;
  hasProgress?: boolean;
  hasProgressDetail?: boolean;
  progressDone?: boolean;
  hasProposals?: boolean;
  showKeep?: boolean;
  canDismissAll?: boolean;
  proposalsSlot?: React.ReactNode;
  onProgressDismissed?: () => void;
  progressDismissedDisabled?: boolean;
  onKeepClicked?: () => void;
  keepClickedDisabled?: boolean;
  onDismissAllClicked?: () => void;
  dismissAllClickedDisabled?: boolean;
  chips?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  detailEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  dismissAllBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  dismissProgBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  fill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  keepBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  meta?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  progressTray?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stack?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stagingLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stagingTray?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  targetEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  track?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "canDismissAll" | "children" | "chips" | "className" | "detailEl" | "dismissAllBtn" | "dismissAllClickedDisabled" | "dismissProgBtn" | "fill" | "hasProgress" | "hasProgressDetail" | "hasProposals" | "head" | "keepBtn" | "keepClickedDisabled" | "meta" | "onDismissAllClicked" | "onKeepClicked" | "onProgressDismissed" | "pcStyle" | "progressDetail" | "progressDismissedDisabled" | "progressDone" | "progressPct" | "progressTargetId" | "progressTitle" | "progressTray" | "proposalsSlot" | "showKeep" | "stack" | "stagingLbl" | "stagingTray" | "style" | "targetEl" | "titleEl" | "track" | "visible"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StageDockTraysView = React.forwardRef<HTMLElement, BaseStageDockTraysViewProps>(function _StageDockTraysView(props, ref) {
  const _chipsTag = (props.chips?.as ?? "div") as React.ElementType;
  const _detailElTag = (props.detailEl?.as ?? "div") as React.ElementType;
  const _dismissAllBtnTag = (props.dismissAllBtn?.as ?? "button") as React.ElementType;
  const _dismissProgBtnTag = (props.dismissProgBtn?.as ?? "button") as React.ElementType;
  const _fillTag = (props.fill?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _keepBtnTag = (props.keepBtn?.as ?? "button") as React.ElementType;
  const _metaTag = (props.meta?.as ?? "span") as React.ElementType;
  const _progressTrayTag = (props.progressTray?.as ?? "div") as React.ElementType;
  const _stackTag = (props.stack?.as ?? "div") as React.ElementType;
  const _stagingLblTag = (props.stagingLbl?.as ?? "span") as React.ElementType;
  const _stagingTrayTag = (props.stagingTray?.as ?? "div") as React.ElementType;
  const _targetElTag = (props.targetEl?.as ?? "span") as React.ElementType;
  const _titleElTag = (props.titleEl?.as ?? "span") as React.ElementType;
  const _trackTag = (props.track?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_StageDockTraysView_div_5cb8daab_0", props.visible ? "v-visible" : "", props.hasProgress ? "v-hasProgress" : "", props.hasProgressDetail ? "v-hasProgressDetail" : "", props.progressDone ? "v-progressDone" : "", props.hasProposals ? "v-hasProposals" : "", props.showKeep ? "v-showKeep" : "", props.canDismissAll ? "v-canDismissAll" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.stack?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.progressPct !== undefined ? { "--pc-progressPct": props.progressPct } : {}),
    ...props.stack?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_stackTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "canDismissAll", "children", "chips", "className", "detailEl", "dismissAllBtn", "dismissAllClickedDisabled", "dismissProgBtn", "fill", "hasProgress", "hasProgressDetail", "hasProposals", "head", "keepBtn", "keepClickedDisabled", "meta", "onDismissAllClicked", "onKeepClicked", "onProgressDismissed", "pcStyle", "progressDetail", "progressDismissedDisabled", "progressDone", "progressPct", "progressTargetId", "progressTitle", "progressTray", "proposalsSlot", "showKeep", "stack", "stagingLbl", "stagingTray", "style", "targetEl", "titleEl", "track", "visible"])} {..._omit(props.stack as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.stack?.children !== undefined ? props.stack.children : (<>
        <_progressTrayTag aria-live="polite" data-testid="live-pipeline-progress" role="status" {..._omit(props.progressTray as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageDockTraysView_div_86850e88_0", props.progressTray?.className].filter(Boolean).join(" ")}>
          {props.progressTray?.children !== undefined ? props.progressTray.children : (<>
            <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageDockTraysView_div_785d3b53_0", props.head?.className].filter(Boolean).join(" ")}>
              {props.head?.children !== undefined ? props.head.children : (<>
                <_titleElTag {..._omit(props.titleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageDockTraysView_span_060608c2_0", props.titleEl?.className].filter(Boolean).join(" ")}>
                  {props.titleEl?.children !== undefined ? props.titleEl.children : (<>
                    {props.progressTitle ?? ""}
                  </>)}
                </_titleElTag>
                <_metaTag {..._omit(props.meta as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageDockTraysView_span_40e8e3c6_0", props.meta?.className].filter(Boolean).join(" ")}>
                  {props.meta?.children !== undefined ? props.meta.children : (<>
                    <_targetElTag {..._omit(props.targetEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageDockTraysView_span_0d77deed_0", props.targetEl?.className].filter(Boolean).join(" ")}>
                      {props.targetEl?.children !== undefined ? props.targetEl.children : (<>
                        {props.progressTargetId ?? ""}
                      </>)}
                    </_targetElTag>
                    <_dismissProgBtnTag aria-label="Dismiss pipeline progress" type="button" onClick={() => { if (!props.progressDismissedDisabled) props.onProgressDismissed?.(); }} disabled={Boolean(props.progressDismissedDisabled)} {..._omit(props.dismissProgBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageDockTraysView_button_4a628f15_0", props.dismissProgBtn?.className].filter(Boolean).join(" ")}>
                      {props.dismissProgBtn?.children !== undefined ? props.dismissProgBtn.children : (<>
                        <icons.IconClose $$scopeClassName="_pc_inst_82bf3398_0" size="xs" />
                      </>)}
                    </_dismissProgBtnTag>
                  </>)}
                </_metaTag>
              </>)}
            </_headTag>
            <_detailElTag {..._omit(props.detailEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageDockTraysView_div_dd5f552d_0", props.detailEl?.className].filter(Boolean).join(" ")}>
              {props.detailEl?.children !== undefined ? props.detailEl.children : (<>
                {props.progressDetail ?? ""}
              </>)}
            </_detailElTag>
            <_trackTag {..._omit(props.track as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageDockTraysView_div_62293a2c_0", props.track?.className].filter(Boolean).join(" ")}>
              {props.track?.children !== undefined ? props.track.children : (<>
                <_fillTag {..._omit(props.fill as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StageDockTraysView_div_9b6c1be6_0", props.fill?.className].filter(Boolean).join(" ")} />
              </>)}
            </_trackTag>
          </>)}
        </_progressTrayTag>
        <_stagingTrayTag aria-label="AI proposed variations" role="region" {..._omit(props.stagingTray as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageDockTraysView_div_b6c15cbc_0", props.stagingTray?.className].filter(Boolean).join(" ")}>
          {props.stagingTray?.children !== undefined ? props.stagingTray.children : (<>
            <_stagingLblTag {..._omit(props.stagingLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageDockTraysView_span_586c4dc8_0", props.stagingLbl?.className].filter(Boolean).join(" ")}>
              {props.stagingLbl?.children !== undefined ? props.stagingLbl.children : (<>
                AI Variations
              </>)}
            </_stagingLblTag>
            <_chipsTag {..._omit(props.chips as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageDockTraysView_div_50d912a7_0", props.chips?.className].filter(Boolean).join(" ")}>
              {props.chips?.children !== undefined ? props.chips.children : (<>
                {props.proposalsSlot}
              </>)}
            </_chipsTag>
            <_keepBtnTag type="button" onClick={() => { if (!props.keepClickedDisabled) props.onKeepClicked?.(); }} disabled={Boolean(props.keepClickedDisabled)} {..._omit(props.keepBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageDockTraysView_button_ab631104_0", props.keepBtn?.className].filter(Boolean).join(" ")}>
              {props.keepBtn?.children !== undefined ? props.keepBtn.children : (<>
                Keep
              </>)}
            </_keepBtnTag>
            <_dismissAllBtnTag aria-label="Dismiss proposed variations" title="Dismiss proposed variations" type="button" onClick={() => { if (!props.dismissAllClickedDisabled) props.onDismissAllClicked?.(); }} disabled={Boolean(props.dismissAllClickedDisabled)} {..._omit(props.dismissAllBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageDockTraysView_button_8d9ac166_0", props.dismissAllBtn?.className].filter(Boolean).join(" ")}>
              {props.dismissAllBtn?.children !== undefined ? props.dismissAllBtn.children : (<>
                <icons.IconClose $$scopeClassName="_pc_inst_e133d3a3_0" size="xs" />
              </>)}
            </_dismissAllBtnTag>
          </>)}
        </_stagingTrayTag>
      </>)}
    </_stackTag>
  );
});

export type StageDockTraysViewProps = BaseStageDockTraysViewProps;
export const StageDockTraysView = React.memo(_StageDockTraysView);

export type BasePanelRevealRailProps = {
  toggleTitle?: string;
  toggleTestId?: string;
  sideRight?: boolean;
  showHome?: boolean;
  iconRight?: boolean;
  onHomeClicked?: () => void;
  homeClickedDisabled?: boolean;
  onToggleClicked?: () => void;
  toggleClickedDisabled?: boolean;
  homeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  leftIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rightIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  toggleBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "homeBtn" | "homeClickedDisabled" | "iconRight" | "leftIcon" | "onHomeClicked" | "onToggleClicked" | "pcStyle" | "rightIcon" | "root" | "showHome" | "sideRight" | "style" | "toggleBtn" | "toggleClickedDisabled" | "toggleTestId" | "toggleTitle"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PanelRevealRail = React.forwardRef<HTMLElement, BasePanelRevealRailProps>(function _PanelRevealRail(props, ref) {
  const _homeBtnTag = (props.homeBtn?.as ?? "button") as React.ElementType;
  const _leftIconTag = (props.leftIcon?.as ?? "span") as React.ElementType;
  const _rightIconTag = (props.rightIcon?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _toggleBtnTag = (props.toggleBtn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_PanelRevealRail_div_33537ff3_0", props.sideRight ? "v-sideRight" : "", props.showHome ? "v-showHome" : "", props.iconRight ? "v-iconRight" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "homeBtn", "homeClickedDisabled", "iconRight", "leftIcon", "onHomeClicked", "onToggleClicked", "pcStyle", "rightIcon", "root", "showHome", "sideRight", "style", "toggleBtn", "toggleClickedDisabled", "toggleTestId", "toggleTitle"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_homeBtnTag aria-label="Home" title="Home" type="button" onClick={() => { if (!props.homeClickedDisabled) props.onHomeClicked?.(); }} disabled={Boolean(props.homeClickedDisabled)} {..._omit(props.homeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PanelRevealRail_button_ecf0faf1_0", props.homeBtn?.className].filter(Boolean).join(" ")}>
          {props.homeBtn?.children !== undefined ? props.homeBtn.children : (<>
            <icons.IconHome $$scopeClassName="_pc_inst_8e3bd07f_0" size="sm" />
          </>)}
        </_homeBtnTag>
        <_toggleBtnTag aria-label={props.toggleTitle ?? "Show panel"} data-testid={props.toggleTestId ?? ""} title={props.toggleTitle ?? "Show panel"} type="button" onClick={() => { if (!props.toggleClickedDisabled) props.onToggleClicked?.(); }} disabled={Boolean(props.toggleClickedDisabled)} {..._omit(props.toggleBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PanelRevealRail_button_8e600038_0", props.toggleBtn?.className].filter(Boolean).join(" ")}>
          {props.toggleBtn?.children !== undefined ? props.toggleBtn.children : (<>
            <_leftIconTag {..._omit(props.leftIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PanelRevealRail_span_8c4ea85a_0", props.leftIcon?.className].filter(Boolean).join(" ")}>
              {props.leftIcon?.children !== undefined ? props.leftIcon.children : (<>
                <icons.IconPanelLeft $$scopeClassName="_pc_inst_5148a8e0_0" size="sm" />
              </>)}
            </_leftIconTag>
            <_rightIconTag {..._omit(props.rightIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PanelRevealRail_span_c2836ed5_0", props.rightIcon?.className].filter(Boolean).join(" ")}>
              {props.rightIcon?.children !== undefined ? props.rightIcon.children : (<>
                <icons.IconPanelRight $$scopeClassName="_pc_inst_db0720e6_0" size="sm" />
              </>)}
            </_rightIconTag>
          </>)}
        </_toggleBtnTag>
      </>)}
    </_rootTag>
  );
});

export type PanelRevealRailProps = BasePanelRevealRailProps;
export const PanelRevealRail = React.memo(_PanelRevealRail);

export type BaseViewportDropOverlayProps = {
  active?: boolean;
  pill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "children" | "className" | "pcStyle" | "pill" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ViewportDropOverlay = React.forwardRef<HTMLElement, BaseViewportDropOverlayProps>(function _ViewportDropOverlay(props, ref) {
  const _pillTag = (props.pill?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_ViewportDropOverlay_div_55a768b9_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-hidden="true" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "pcStyle", "pill", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_pillTag {..._omit(props.pill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ViewportDropOverlay_div_56e7eb37_0", props.pill?.className].filter(Boolean).join(" ")}>
          {props.pill?.children !== undefined ? props.pill.children : (<>
            Drop .dotwork file to import into this project
          </>)}
        </_pillTag>
      </>)}
    </_rootTag>
  );
});

export type ViewportDropOverlayProps = BaseViewportDropOverlayProps;
export const ViewportDropOverlay = React.memo(_ViewportDropOverlay);

