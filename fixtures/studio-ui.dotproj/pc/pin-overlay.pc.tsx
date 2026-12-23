import React from "react";
import "./tokens.pc.css";
import "./pin-overlay.pc.css";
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

export type BasePinOverlayRootProps = {
  draftLayer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  markersLayer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  popoverLayer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "draftLayer" | "markersLayer" | "pcStyle" | "popoverLayer" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PinOverlayRoot = React.forwardRef<HTMLElement, BasePinOverlayRootProps>(function _PinOverlayRoot(props, ref) {
  const _draftLayerTag = (props.draftLayer?.as ?? "div") as React.ElementType;
  const _markersLayerTag = (props.markersLayer?.as ?? "div") as React.ElementType;
  const _popoverLayerTag = (props.popoverLayer?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_PinOverlayRoot_div_4b0908f1_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "draftLayer", "markersLayer", "pcStyle", "popoverLayer", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_markersLayerTag {..._omit(props.markersLayer as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PinOverlayRoot_div_109acd81_0", props.markersLayer?.className].filter(Boolean).join(" ")} />
        <_draftLayerTag {..._omit(props.draftLayer as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PinOverlayRoot_div_4a888641_0", props.draftLayer?.className].filter(Boolean).join(" ")} />
        <_popoverLayerTag {..._omit(props.popoverLayer as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PinOverlayRoot_div_51bceeef_0", props.popoverLayer?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type PinOverlayRootProps = BasePinOverlayRootProps;
export const PinOverlayRoot = React.memo(_PinOverlayRoot);

export type BasePinMarkerChipProps = {
  leftPx?: number;
  topPx?: number;
  badgeText?: string;
  markerTestId?: string;
  markerTitle?: string;
  activityLabel?: string;
  activityTestId?: string;
  active?: boolean;
  resolved?: boolean;
  hasActivity?: boolean;
  hovered?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  activityPill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  checkGlyph?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconCheck>>;
  indexLabel?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  marker?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  resolvedIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "activityLabel" | "activityPill" | "activityTestId" | "badgeText" | "checkGlyph" | "children" | "className" | "clickedDisabled" | "hasActivity" | "hovered" | "indexLabel" | "leftPx" | "marker" | "markerTestId" | "markerTitle" | "onClicked" | "pcStyle" | "resolved" | "resolvedIcon" | "root" | "style" | "topPx"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PinMarkerChip = React.forwardRef<HTMLElement, BasePinMarkerChipProps>(function _PinMarkerChip(props, ref) {
  const _activityPillTag = (props.activityPill?.as ?? "span") as React.ElementType;
  const _indexLabelTag = (props.indexLabel?.as ?? "span") as React.ElementType;
  const _markerTag = (props.marker?.as ?? "button") as React.ElementType;
  const _resolvedIconTag = (props.resolvedIcon?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_PinMarkerChip_div_725b3415_0", props.active ? "v-active" : "", props.resolved ? "v-resolved" : "", props.hasActivity ? "v-hasActivity" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.leftPx !== undefined ? { "--pc-leftPx": props.leftPx } : {}),
    ...(props.topPx !== undefined ? { "--pc-topPx": props.topPx } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "activityLabel", "activityPill", "activityTestId", "badgeText", "checkGlyph", "children", "className", "clickedDisabled", "hasActivity", "hovered", "indexLabel", "leftPx", "marker", "markerTestId", "markerTitle", "onClicked", "pcStyle", "resolved", "resolvedIcon", "root", "style", "topPx"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_markerTag data-testid={props.markerTestId ?? ""} title={props.markerTitle ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props.marker as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PinMarkerChip_button_fef05b71_0", props.marker?.className].filter(Boolean).join(" ")}>
          {props.marker?.children !== undefined ? props.marker.children : (<>
            <_indexLabelTag {..._omit(props.indexLabel as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PinMarkerChip_span_847ddc33_0", props.indexLabel?.className].filter(Boolean).join(" ")}>
              {props.indexLabel?.children !== undefined ? props.indexLabel.children : (<>
                {props.badgeText ?? "1"}
              </>)}
            </_indexLabelTag>
            <_resolvedIconTag {..._omit(props.resolvedIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PinMarkerChip_span_29bd1ca0_0", props.resolvedIcon?.className].filter(Boolean).join(" ")}>
              {props.resolvedIcon?.children !== undefined ? props.resolvedIcon.children : (<>
                <icons.IconCheck $$scopeClassName="_pc_inst_3882151e_0" size="xs" {..._omit(props.checkGlyph as Record<string, unknown> | undefined, ["as", "className"])} className={props.checkGlyph?.className} />
              </>)}
            </_resolvedIconTag>
          </>)}
        </_markerTag>
        <_activityPillTag data-testid={props.activityTestId ?? ""} {..._omit(props.activityPill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PinMarkerChip_span_df4bb75d_0", props.activityPill?.className].filter(Boolean).join(" ")}>
          {props.activityPill?.children !== undefined ? props.activityPill.children : (<>
            {props.activityLabel ?? ""}
          </>)}
        </_activityPillTag>
      </>)}
    </_rootTag>
  );
});

export type PinMarkerChipProps = BasePinMarkerChipProps;
export const PinMarkerChip = React.memo(_PinMarkerChip);

export type BasePinContextSepProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PinContextSep = React.forwardRef<HTMLElement, BasePinContextSepProps>(function _PinContextSep(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_PinContextSep_span_1ce81d1d_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        ›
      </>)}
    </_rootTag>
  );
});

export type PinContextSepProps = BasePinContextSepProps;
export const PinContextSep = React.memo(_PinContextSep);

export type BasePinContextChipProps = {
  label?: string;
  hovered?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "clickedDisabled" | "hovered" | "label" | "onClicked" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PinContextChip = React.forwardRef<HTMLButtonElement, BasePinContextChipProps>(function _PinContextChip(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_PinContextChip_button_0f9d54f1_0", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clickedDisabled", "hovered", "label", "onClicked", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type PinContextChipProps = BasePinContextChipProps;
export const PinContextChip = React.memo(_PinContextChip);

export type BasePinEntityBadgeProps = {
  label?: string;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "label" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PinEntityBadge = React.forwardRef<HTMLElement, BasePinEntityBadgeProps>(function _PinEntityBadge(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_PinEntityBadge_span_107e7f4c_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "label", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type PinEntityBadgeProps = BasePinEntityBadgeProps;
export const PinEntityBadge = React.memo(_PinEntityBadge);

export type BasePinSketchBadgeProps = {
  label?: string;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "label" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PinSketchBadge = React.forwardRef<HTMLElement, BasePinSketchBadgeProps>(function _PinSketchBadge(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_PinSketchBadge_span_8955b193_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "label", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type PinSketchBadgeProps = BasePinSketchBadgeProps;
export const PinSketchBadge = React.memo(_PinSketchBadge);

export type BasePinDraftCardProps = {
  leftPx?: number;
  topPx?: number;
  submitLabel?: string;
  hasChips?: boolean;
  onCancelClicked?: () => void;
  cancelClickedDisabled?: boolean;
  onSubmitClicked?: () => void;
  submitClickedDisabled?: boolean;
  cancelBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  chips?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  foot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  input?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.TextareaHTMLAttributes<HTMLTextAreaElement> & React.RefAttributes<HTMLTextAreaElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  submitBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "cancelBtn" | "cancelClickedDisabled" | "children" | "chips" | "className" | "foot" | "hasChips" | "input" | "leftPx" | "onCancelClicked" | "onSubmitClicked" | "pcStyle" | "root" | "style" | "submitBtn" | "submitClickedDisabled" | "submitLabel" | "topPx"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PinDraftCard = React.forwardRef<HTMLElement, BasePinDraftCardProps>(function _PinDraftCard(props, ref) {
  const _cancelBtnTag = (props.cancelBtn?.as ?? "button") as React.ElementType;
  const _chipsTag = (props.chips?.as ?? "div") as React.ElementType;
  const _footTag = (props.foot?.as ?? "div") as React.ElementType;
  const _inputTag = (props.input?.as ?? "textarea") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _submitBtnTag = (props.submitBtn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_PinDraftCard_div_345eb8c0_0", props.hasChips ? "v-hasChips" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.leftPx !== undefined ? { "--pc-leftPx": props.leftPx } : {}),
    ...(props.topPx !== undefined ? { "--pc-topPx": props.topPx } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "cancelBtn", "cancelClickedDisabled", "children", "chips", "className", "foot", "hasChips", "input", "leftPx", "onCancelClicked", "onSubmitClicked", "pcStyle", "root", "style", "submitBtn", "submitClickedDisabled", "submitLabel", "topPx"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_chipsTag data-testid="pin-context-chips" {..._omit(props.chips as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PinDraftCard_div_6b93f46d_0", props.chips?.className].filter(Boolean).join(" ")} />
        <_inputTag placeholder="Leave a comment or request…" {..._omit(props.input as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PinDraftCard_textarea_9bf768db_0", props.input?.className].filter(Boolean).join(" ")} />
        <_footTag {..._omit(props.foot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PinDraftCard_div_8b59a046_0", props.foot?.className].filter(Boolean).join(" ")}>
          {props.foot?.children !== undefined ? props.foot.children : (<>
            <_cancelBtnTag type="button" onClick={() => { if (!props.cancelClickedDisabled) props.onCancelClicked?.(); }} disabled={Boolean(props.cancelClickedDisabled)} {..._omit(props.cancelBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PinDraftCard_button_5ca8ddea_0", props.cancelBtn?.className].filter(Boolean).join(" ")}>
              {props.cancelBtn?.children !== undefined ? props.cancelBtn.children : (<>
                Cancel
              </>)}
            </_cancelBtnTag>
            <_submitBtnTag type="button" onClick={() => { if (!props.submitClickedDisabled) props.onSubmitClicked?.(); }} disabled={Boolean(props.submitClickedDisabled)} {..._omit(props.submitBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PinDraftCard_button_f2558a3c_0", props.submitBtn?.className].filter(Boolean).join(" ")}>
              {props.submitBtn?.children !== undefined ? props.submitBtn.children : (<>
                {props.submitLabel ?? "Pin"}
              </>)}
            </_submitBtnTag>
          </>)}
        </_footTag>
      </>)}
    </_rootTag>
  );
});

export type PinDraftCardProps = BasePinDraftCardProps;
export const PinDraftCard = React.memo(_PinDraftCard);

export type BasePinPopoverFrameProps = {
  leftPx?: number;
  topPx?: number;
  testId?: string;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "leftPx" | "pcStyle" | "root" | "style" | "testId" | "topPx"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PinPopoverFrame = React.forwardRef<HTMLElement, BasePinPopoverFrameProps>(function _PinPopoverFrame(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_PinPopoverFrame_div_0305eaef_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.leftPx !== undefined ? { "--pc-leftPx": props.leftPx } : {}),
    ...(props.topPx !== undefined ? { "--pc-topPx": props.topPx } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "leftPx", "pcStyle", "root", "style", "testId", "topPx"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={rootStyle} />
  );
});

export type PinPopoverFrameProps = BasePinPopoverFrameProps;
export const PinPopoverFrame = React.memo(_PinPopoverFrame);

export type BasePinFallbackBodyProps = {
  label?: string;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "label" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PinFallbackBody = React.forwardRef<HTMLElement, BasePinFallbackBodyProps>(function _PinFallbackBody(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_PinFallbackBody_div_fec40dcb_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "label", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type PinFallbackBodyProps = BasePinFallbackBodyProps;
export const PinFallbackBody = React.memo(_PinFallbackBody);

