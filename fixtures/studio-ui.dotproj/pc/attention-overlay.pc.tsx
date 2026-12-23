import React from "react";
import "./tokens.pc.css";
import "./attention-overlay.pc.css";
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

export type BaseAttentionOverlayViewProps = {
  arrowX?: string | number;
  arrowY?: string | number;
  arrowAngleDeg?: number;
  authorColor?: string | number;
  arrowText?: string;
  haloX?: string | number;
  haloY?: string | number;
  haloW?: string | number;
  haloH?: string | number;
  haloAuthor?: string;
  haloLabel?: string;
  instanceText?: string;
  showEdgeArrow?: boolean;
  showHalo?: boolean;
  isGhost?: boolean;
  hasMultipleInstances?: boolean;
  onCenterClicked?: () => void;
  centerClickedDisabled?: boolean;
  onCycleClicked?: () => void;
  cycleClickedDisabled?: boolean;
  onDismissClicked?: () => void;
  dismissClickedDisabled?: boolean;
  arrowGlyph?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  arrowLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  authorEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  dismissBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  dot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  edgeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  haloBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  labelEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nextInstBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  pill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "arrowAngleDeg" | "arrowGlyph" | "arrowLbl" | "arrowText" | "arrowX" | "arrowY" | "authorColor" | "authorEl" | "centerClickedDisabled" | "children" | "className" | "cycleClickedDisabled" | "dismissBtn" | "dismissClickedDisabled" | "dot" | "edgeBtn" | "haloAuthor" | "haloBox" | "haloH" | "haloLabel" | "haloW" | "haloX" | "haloY" | "hasMultipleInstances" | "instanceText" | "isGhost" | "labelEl" | "nextInstBtn" | "onCenterClicked" | "onCycleClicked" | "onDismissClicked" | "pcStyle" | "pill" | "root" | "showEdgeArrow" | "showHalo" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _AttentionOverlayView = React.forwardRef<HTMLElement, BaseAttentionOverlayViewProps>(function _AttentionOverlayView(props, ref) {
  const _arrowGlyphTag = (props.arrowGlyph?.as ?? "span") as React.ElementType;
  const _arrowLblTag = (props.arrowLbl?.as ?? "span") as React.ElementType;
  const _authorElTag = (props.authorEl?.as ?? "span") as React.ElementType;
  const _dismissBtnTag = (props.dismissBtn?.as ?? "button") as React.ElementType;
  const _dotTag = (props.dot?.as ?? "span") as React.ElementType;
  const _edgeBtnTag = (props.edgeBtn?.as ?? "button") as React.ElementType;
  const _haloBoxTag = (props.haloBox?.as ?? "div") as React.ElementType;
  const _labelElTag = (props.labelEl?.as ?? "span") as React.ElementType;
  const _nextInstBtnTag = (props.nextInstBtn?.as ?? "button") as React.ElementType;
  const _pillTag = (props.pill?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_AttentionOverlayView_div_a598e7e4_0", props.showEdgeArrow ? "v-showEdgeArrow" : "", props.showHalo ? "v-showHalo" : "", props.isGhost ? "v-isGhost" : "", props.hasMultipleInstances ? "v-hasMultipleInstances" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.arrowAngleDeg !== undefined ? { "--pc-arrowAngleDeg": props.arrowAngleDeg } : {}),
    ...(props.arrowX !== undefined ? { "--pc-arrowX": props.arrowX } : {}),
    ...(props.arrowY !== undefined ? { "--pc-arrowY": props.arrowY } : {}),
    ...(props.authorColor !== undefined ? { "--pc-authorColor": props.authorColor } : {}),
    ...(props.haloH !== undefined ? { "--pc-haloH": props.haloH } : {}),
    ...(props.haloW !== undefined ? { "--pc-haloW": props.haloW } : {}),
    ...(props.haloX !== undefined ? { "--pc-haloX": props.haloX } : {}),
    ...(props.haloY !== undefined ? { "--pc-haloY": props.haloY } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "arrowAngleDeg", "arrowGlyph", "arrowLbl", "arrowText", "arrowX", "arrowY", "authorColor", "authorEl", "centerClickedDisabled", "children", "className", "cycleClickedDisabled", "dismissBtn", "dismissClickedDisabled", "dot", "edgeBtn", "haloAuthor", "haloBox", "haloH", "haloLabel", "haloW", "haloX", "haloY", "hasMultipleInstances", "instanceText", "isGhost", "labelEl", "nextInstBtn", "onCenterClicked", "onCycleClicked", "onDismissClicked", "pcStyle", "pill", "root", "showEdgeArrow", "showHalo", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_edgeBtnTag data-testid="attention-edge-arrow" type="button" onClick={() => { if (!props.centerClickedDisabled) props.onCenterClicked?.(); }} disabled={Boolean(props.centerClickedDisabled)} {..._omit(props.edgeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_AttentionOverlayView_button_b91e52ec_0", props.edgeBtn?.className].filter(Boolean).join(" ")}>
          {props.edgeBtn?.children !== undefined ? props.edgeBtn.children : (<>
            <_arrowGlyphTag aria-hidden="true" {..._omit(props.arrowGlyph as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_AttentionOverlayView_span_e9b905be_0", props.arrowGlyph?.className].filter(Boolean).join(" ")}>
              {props.arrowGlyph?.children !== undefined ? props.arrowGlyph.children : (<>
                <icons.IconChevronRight $$scopeClassName="_pc_inst_a04b03e7_0" size="xs" />
              </>)}
            </_arrowGlyphTag>
            <_arrowLblTag {..._omit(props.arrowLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_AttentionOverlayView_span_1d2a89ca_0", props.arrowLbl?.className].filter(Boolean).join(" ")}>
              {props.arrowLbl?.children !== undefined ? props.arrowLbl.children : (<>
                {props.arrowText ?? ""}
              </>)}
            </_arrowLblTag>
          </>)}
        </_edgeBtnTag>
        <_haloBoxTag data-testid="attention-canvas-beacon" {..._omit(props.haloBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_AttentionOverlayView_div_e1883253_0", props.haloBox?.className].filter(Boolean).join(" ")}>
          {props.haloBox?.children !== undefined ? props.haloBox.children : (<>
            <_pillTag data-testid="attention-caption-pill" {..._omit(props.pill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_AttentionOverlayView_div_cb7385e2_0", props.pill?.className].filter(Boolean).join(" ")}>
              {props.pill?.children !== undefined ? props.pill.children : (<>
                <_dotTag {..._omit(props.dot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_AttentionOverlayView_span_f8d5e7ee_0", props.dot?.className].filter(Boolean).join(" ")} />
                <_authorElTag {..._omit(props.authorEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_AttentionOverlayView_span_2878baf5_0", props.authorEl?.className].filter(Boolean).join(" ")}>
                  {props.authorEl?.children !== undefined ? props.authorEl.children : (<>
                    {props.haloAuthor ?? ""}
                  </>)}
                </_authorElTag>
                <_labelElTag {..._omit(props.labelEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_AttentionOverlayView_span_2a1d2682_0", props.labelEl?.className].filter(Boolean).join(" ")}>
                  {props.labelEl?.children !== undefined ? props.labelEl.children : (<>
                    {props.haloLabel ?? ""}
                  </>)}
                </_labelElTag>
                <_nextInstBtnTag data-testid="attention-next-instance-btn" type="button" onClick={() => { if (!props.cycleClickedDisabled) props.onCycleClicked?.(); }} disabled={Boolean(props.cycleClickedDisabled)} {..._omit(props.nextInstBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_AttentionOverlayView_button_8d11937e_0", props.nextInstBtn?.className].filter(Boolean).join(" ")}>
                  {props.nextInstBtn?.children !== undefined ? props.nextInstBtn.children : (<>
                    {props.instanceText ?? ""}
                  </>)}
                </_nextInstBtnTag>
                <_dismissBtnTag aria-label="Dismiss pointer" type="button" onClick={() => { if (!props.dismissClickedDisabled) props.onDismissClicked?.(); }} disabled={Boolean(props.dismissClickedDisabled)} {..._omit(props.dismissBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_AttentionOverlayView_button_17b0430b_0", props.dismissBtn?.className].filter(Boolean).join(" ")}>
                  {props.dismissBtn?.children !== undefined ? props.dismissBtn.children : (<>
                    <icons.IconClose $$scopeClassName="_pc_inst_7b98d49c_0" size="xs" />
                  </>)}
                </_dismissBtnTag>
              </>)}
            </_pillTag>
          </>)}
        </_haloBoxTag>
      </>)}
    </_rootTag>
  );
});

export type AttentionOverlayViewProps = BaseAttentionOverlayViewProps;
export const AttentionOverlayView = React.memo(_AttentionOverlayView);

