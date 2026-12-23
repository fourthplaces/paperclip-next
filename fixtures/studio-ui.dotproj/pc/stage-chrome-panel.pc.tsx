import React from "react";
import "./tokens.pc.css";
import "./stage-chrome-panel.pc.css";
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

export type BaseScLensTabBtnProps = {
  label?: string;
  titleText?: string;
  testId?: string;
  badgeText?: string;
  badgeTestId?: string;
  active?: boolean;
  isCanvas?: boolean;
  isAnimate?: boolean;
  isDirect?: boolean;
  hasDot?: boolean;
  hasBadge?: boolean;
  hovered?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  activeDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  animateGlyph?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  badge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  canvasGlyph?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  directGlyph?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "activeDot" | "animateGlyph" | "badge" | "badgeTestId" | "badgeText" | "canvasGlyph" | "children" | "className" | "clickedDisabled" | "directGlyph" | "hasBadge" | "hasDot" | "hovered" | "isAnimate" | "isCanvas" | "isDirect" | "label" | "onClicked" | "pcStyle" | "root" | "style" | "testId" | "titleText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ScLensTabBtn = React.forwardRef<HTMLButtonElement, BaseScLensTabBtnProps>(function _ScLensTabBtn(props, ref) {
  const _activeDotTag = (props.activeDot?.as ?? "span") as React.ElementType;
  const _animateGlyphTag = (props.animateGlyph?.as ?? "span") as React.ElementType;
  const _badgeTag = (props.badge?.as ?? "span") as React.ElementType;
  const _canvasGlyphTag = (props.canvasGlyph?.as ?? "span") as React.ElementType;
  const _directGlyphTag = (props.directGlyph?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_ScLensTabBtn_button_1318fd86_0", props.active ? "v-active" : "", props.isCanvas ? "v-isCanvas" : "", props.isAnimate ? "v-isAnimate" : "", props.isDirect ? "v-isDirect" : "", props.hasDot ? "v-hasDot" : "", props.hasBadge ? "v-hasBadge" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-label={props.label ?? ""} data-testid={props.testId ?? ""} role="tab" title={props.titleText ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "activeDot", "animateGlyph", "badge", "badgeTestId", "badgeText", "canvasGlyph", "children", "className", "clickedDisabled", "directGlyph", "hasBadge", "hasDot", "hovered", "isAnimate", "isCanvas", "isDirect", "label", "onClicked", "pcStyle", "root", "style", "testId", "titleText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_canvasGlyphTag aria-hidden="true" {..._omit(props.canvasGlyph as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScLensTabBtn_span_8cd294f1_0", props.canvasGlyph?.className].filter(Boolean).join(" ")}>
          {props.canvasGlyph?.children !== undefined ? props.canvasGlyph.children : (<>
            <icons.IconFrame $$scopeClassName="_pc_inst_331178c1_0" size="sm" />
          </>)}
        </_canvasGlyphTag>
        <_animateGlyphTag aria-hidden="true" {..._omit(props.animateGlyph as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScLensTabBtn_span_f2aa7456_0", props.animateGlyph?.className].filter(Boolean).join(" ")}>
          {props.animateGlyph?.children !== undefined ? props.animateGlyph.children : (<>
            <icons.IconMotion $$scopeClassName="_pc_inst_7c30d2bf_0" size="sm" />
          </>)}
        </_animateGlyphTag>
        <_directGlyphTag aria-hidden="true" {..._omit(props.directGlyph as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScLensTabBtn_span_574a4dba_0", props.directGlyph?.className].filter(Boolean).join(" ")}>
          {props.directGlyph?.children !== undefined ? props.directGlyph.children : (<>
            <icons.IconSparkles $$scopeClassName="_pc_inst_19e6a43a_0" size="sm" />
          </>)}
        </_directGlyphTag>
        <_activeDotTag aria-hidden="true" {..._omit(props.activeDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ScLensTabBtn_span_99f2cb12_0", props.activeDot?.className].filter(Boolean).join(" ")} />
        <_badgeTag data-testid={props.badgeTestId ?? ""} {..._omit(props.badge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScLensTabBtn_span_34fedd00_0", props.badge?.className].filter(Boolean).join(" ")}>
          {props.badge?.children !== undefined ? props.badge.children : (<>
            {props.badgeText ?? ""}
          </>)}
        </_badgeTag>
      </>)}
    </_rootTag>
  );
});

export type ScLensTabBtnProps = BaseScLensTabBtnProps;
export const ScLensTabBtn = React.memo(_ScLensTabBtn);

export type BaseScCanvasToolBtnProps = {
  label?: string;
  titleText?: string;
  testId?: string;
  active?: boolean;
  hovered?: boolean;
  iconSelect?: boolean;
  iconFrame?: boolean;
  iconCard?: boolean;
  iconRow?: boolean;
  iconBox?: boolean;
  iconText?: boolean;
  iconImage?: boolean;
  iconSymbol?: boolean;
  iconBrush?: boolean;
  iconFlow?: boolean;
  iconParticles?: boolean;
  iconHand?: boolean;
  iconDice?: boolean;
  iconShape?: boolean;
  iconPen?: boolean;
  iconDefault?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  gBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gBrush?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gCard?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gDefault?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gDice?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gFlow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gFrame?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gHand?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gImage?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gParticles?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gPen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gSelect?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gShape?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gSymbol?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "clickedDisabled" | "gBox" | "gBrush" | "gCard" | "gDefault" | "gDice" | "gFlow" | "gFrame" | "gHand" | "gImage" | "gParticles" | "gPen" | "gRow" | "gSelect" | "gShape" | "gSymbol" | "gText" | "hovered" | "iconBox" | "iconBrush" | "iconCard" | "iconDefault" | "iconDice" | "iconFlow" | "iconFrame" | "iconHand" | "iconImage" | "iconParticles" | "iconPen" | "iconRow" | "iconSelect" | "iconShape" | "iconSymbol" | "iconText" | "label" | "onClicked" | "pcStyle" | "root" | "style" | "testId" | "titleText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ScCanvasToolBtn = React.forwardRef<HTMLButtonElement, BaseScCanvasToolBtnProps>(function _ScCanvasToolBtn(props, ref) {
  const _gBoxTag = (props.gBox?.as ?? "span") as React.ElementType;
  const _gBrushTag = (props.gBrush?.as ?? "span") as React.ElementType;
  const _gCardTag = (props.gCard?.as ?? "span") as React.ElementType;
  const _gDefaultTag = (props.gDefault?.as ?? "span") as React.ElementType;
  const _gDiceTag = (props.gDice?.as ?? "span") as React.ElementType;
  const _gFlowTag = (props.gFlow?.as ?? "span") as React.ElementType;
  const _gFrameTag = (props.gFrame?.as ?? "span") as React.ElementType;
  const _gHandTag = (props.gHand?.as ?? "span") as React.ElementType;
  const _gImageTag = (props.gImage?.as ?? "span") as React.ElementType;
  const _gParticlesTag = (props.gParticles?.as ?? "span") as React.ElementType;
  const _gPenTag = (props.gPen?.as ?? "span") as React.ElementType;
  const _gRowTag = (props.gRow?.as ?? "span") as React.ElementType;
  const _gSelectTag = (props.gSelect?.as ?? "span") as React.ElementType;
  const _gShapeTag = (props.gShape?.as ?? "span") as React.ElementType;
  const _gSymbolTag = (props.gSymbol?.as ?? "span") as React.ElementType;
  const _gTextTag = (props.gText?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_ScCanvasToolBtn_button_59a443a1_0", props.active ? "v-active" : "", props.hovered ? "v-hovered" : "", props.iconSelect ? "v-iconSelect" : "", props.iconFrame ? "v-iconFrame" : "", props.iconCard ? "v-iconCard" : "", props.iconRow ? "v-iconRow" : "", props.iconBox ? "v-iconBox" : "", props.iconText ? "v-iconText" : "", props.iconImage ? "v-iconImage" : "", props.iconSymbol ? "v-iconSymbol" : "", props.iconBrush ? "v-iconBrush" : "", props.iconFlow ? "v-iconFlow" : "", props.iconParticles ? "v-iconParticles" : "", props.iconHand ? "v-iconHand" : "", props.iconDice ? "v-iconDice" : "", props.iconShape ? "v-iconShape" : "", props.iconPen ? "v-iconPen" : "", props.iconDefault ? "v-iconDefault" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-label={props.label ?? ""} data-testid={props.testId ?? ""} title={props.titleText ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "clickedDisabled", "gBox", "gBrush", "gCard", "gDefault", "gDice", "gFlow", "gFrame", "gHand", "gImage", "gParticles", "gPen", "gRow", "gSelect", "gShape", "gSymbol", "gText", "hovered", "iconBox", "iconBrush", "iconCard", "iconDefault", "iconDice", "iconFlow", "iconFrame", "iconHand", "iconImage", "iconParticles", "iconPen", "iconRow", "iconSelect", "iconShape", "iconSymbol", "iconText", "label", "onClicked", "pcStyle", "root", "style", "testId", "titleText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_gSelectTag aria-hidden="true" {..._omit(props.gSelect as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScCanvasToolBtn_span_d05dbae0_0", props.gSelect?.className].filter(Boolean).join(" ")}>
          {props.gSelect?.children !== undefined ? props.gSelect.children : (<>
            <icons.IconPointer $$scopeClassName="_pc_inst_6165d29d_0" size="sm" />
          </>)}
        </_gSelectTag>
        <_gFrameTag aria-hidden="true" {..._omit(props.gFrame as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScCanvasToolBtn_span_e74ab235_0", props.gFrame?.className].filter(Boolean).join(" ")}>
          {props.gFrame?.children !== undefined ? props.gFrame.children : (<>
            <icons.IconFrame $$scopeClassName="_pc_inst_48a5eda3_0" size="sm" />
          </>)}
        </_gFrameTag>
        <_gCardTag aria-hidden="true" {..._omit(props.gCard as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScCanvasToolBtn_span_4c69cac6_0", props.gCard?.className].filter(Boolean).join(" ")}>
          {props.gCard?.children !== undefined ? props.gCard.children : (<>
            <icons.IconToolCard $$scopeClassName="_pc_inst_057e0b78_0" size="sm" />
          </>)}
        </_gCardTag>
        <_gRowTag aria-hidden="true" {..._omit(props.gRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScCanvasToolBtn_span_525a862c_0", props.gRow?.className].filter(Boolean).join(" ")}>
          {props.gRow?.children !== undefined ? props.gRow.children : (<>
            <icons.IconToolRow $$scopeClassName="_pc_inst_59268265_0" size="sm" />
          </>)}
        </_gRowTag>
        <_gBoxTag aria-hidden="true" {..._omit(props.gBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScCanvasToolBtn_span_89b25a61_0", props.gBox?.className].filter(Boolean).join(" ")}>
          {props.gBox?.children !== undefined ? props.gBox.children : (<>
            <icons.IconBox $$scopeClassName="_pc_inst_14c98fba_0" size="sm" />
          </>)}
        </_gBoxTag>
        <_gTextTag aria-hidden="true" {..._omit(props.gText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScCanvasToolBtn_span_6b2f10ef_0", props.gText?.className].filter(Boolean).join(" ")}>
          {props.gText?.children !== undefined ? props.gText.children : (<>
            <icons.IconType $$scopeClassName="_pc_inst_1e2272c7_0" size="sm" />
          </>)}
        </_gTextTag>
        <_gImageTag aria-hidden="true" {..._omit(props.gImage as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScCanvasToolBtn_span_174ae8f5_0", props.gImage?.className].filter(Boolean).join(" ")}>
          {props.gImage?.children !== undefined ? props.gImage.children : (<>
            <icons.IconImage $$scopeClassName="_pc_inst_13fff463_0" size="sm" />
          </>)}
        </_gImageTag>
        <_gSymbolTag aria-hidden="true" {..._omit(props.gSymbol as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScCanvasToolBtn_span_c9734ffc_0", props.gSymbol?.className].filter(Boolean).join(" ")}>
          {props.gSymbol?.children !== undefined ? props.gSymbol.children : (<>
            <icons.IconToolSymbol $$scopeClassName="_pc_inst_ecec34f4_0" size="sm" />
          </>)}
        </_gSymbolTag>
        <_gBrushTag aria-hidden="true" {..._omit(props.gBrush as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScCanvasToolBtn_span_2b591768_0", props.gBrush?.className].filter(Boolean).join(" ")}>
          {props.gBrush?.children !== undefined ? props.gBrush.children : (<>
            <icons.IconToolBrush $$scopeClassName="_pc_inst_2cb9e865_0" size="sm" />
          </>)}
        </_gBrushTag>
        <_gFlowTag aria-hidden="true" {..._omit(props.gFlow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScCanvasToolBtn_span_d01ed150_0", props.gFlow?.className].filter(Boolean).join(" ")}>
          {props.gFlow?.children !== undefined ? props.gFlow.children : (<>
            <icons.IconToolFlow $$scopeClassName="_pc_inst_fe67b013_0" size="sm" />
          </>)}
        </_gFlowTag>
        <_gParticlesTag aria-hidden="true" {..._omit(props.gParticles as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScCanvasToolBtn_span_c88a8663_0", props.gParticles?.className].filter(Boolean).join(" ")}>
          {props.gParticles?.children !== undefined ? props.gParticles.children : (<>
            <icons.IconToolParticles $$scopeClassName="_pc_inst_de56a049_0" size="sm" />
          </>)}
        </_gParticlesTag>
        <_gHandTag aria-hidden="true" {..._omit(props.gHand as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScCanvasToolBtn_span_b49350f9_0", props.gHand?.className].filter(Boolean).join(" ")}>
          {props.gHand?.children !== undefined ? props.gHand.children : (<>
            <icons.IconToolHand $$scopeClassName="_pc_inst_8842cd94_0" size="sm" />
          </>)}
        </_gHandTag>
        <_gDiceTag aria-hidden="true" {..._omit(props.gDice as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScCanvasToolBtn_span_3ba5b19b_0", props.gDice?.className].filter(Boolean).join(" ")}>
          {props.gDice?.children !== undefined ? props.gDice.children : (<>
            <icons.IconToolDice $$scopeClassName="_pc_inst_a6bcacf9_0" size="sm" />
          </>)}
        </_gDiceTag>
        <_gShapeTag aria-hidden="true" {..._omit(props.gShape as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScCanvasToolBtn_span_b722a09d_0", props.gShape?.className].filter(Boolean).join(" ")}>
          {props.gShape?.children !== undefined ? props.gShape.children : (<>
            <icons.IconToolShape $$scopeClassName="_pc_inst_40716385_0" size="sm" />
          </>)}
        </_gShapeTag>
        <_gPenTag aria-hidden="true" {..._omit(props.gPen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScCanvasToolBtn_span_9259397b_0", props.gPen?.className].filter(Boolean).join(" ")}>
          {props.gPen?.children !== undefined ? props.gPen.children : (<>
            <icons.IconToolPen $$scopeClassName="_pc_inst_c2026b3e_0" size="sm" />
          </>)}
        </_gPenTag>
        <_gDefaultTag aria-hidden="true" {..._omit(props.gDefault as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScCanvasToolBtn_span_e80506a5_0", props.gDefault?.className].filter(Boolean).join(" ")}>
          {props.gDefault?.children !== undefined ? props.gDefault.children : (<>
            <icons.IconToolAddBox $$scopeClassName="_pc_inst_d80f5861_0" size="sm" />
          </>)}
        </_gDefaultTag>
      </>)}
    </_rootTag>
  );
});

export type ScCanvasToolBtnProps = BaseScCanvasToolBtnProps;
export const ScCanvasToolBtn = React.memo(_ScCanvasToolBtn);

export type BaseScInkSwatchBtnProps = {
  label?: string;
  bgColor?: string | number;
  selected?: boolean;
  hovered?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "bgColor" | "children" | "className" | "clickedDisabled" | "hovered" | "label" | "onClicked" | "pcStyle" | "root" | "selected" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ScInkSwatchBtn = React.forwardRef<HTMLButtonElement, BaseScInkSwatchBtnProps>(function _ScInkSwatchBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_ScInkSwatchBtn_button_1d7d18bd_0", props.selected ? "v-selected" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.bgColor !== undefined ? { "--pc-bgColor": props.bgColor } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-label={props.label ?? ""} title={props.label ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "bgColor", "children", "className", "clickedDisabled", "hovered", "label", "onClicked", "pcStyle", "root", "selected", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={rootStyle} />
  );
});

export type ScInkSwatchBtnProps = BaseScInkSwatchBtnProps;
export const ScInkSwatchBtn = React.memo(_ScInkSwatchBtn);

export type BaseScFilmstripItemProps = {
  timeText?: string;
  titleText?: string;
  url?: string;
  hovered?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  onHoverEntered?: () => void;
  hoverEnteredDisabled?: boolean;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  thumb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "clickedDisabled" | "hoverEnteredDisabled" | "hovered" | "lbl" | "onClicked" | "onHoverEntered" | "pcStyle" | "root" | "style" | "thumb" | "timeText" | "titleText" | "url"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ScFilmstripItem = React.forwardRef<HTMLButtonElement, BaseScFilmstripItemProps>(function _ScFilmstripItem(props, ref) {
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const _thumbTag = (props.thumb?.as ?? "img") as React.ElementType;
  const rootClasses = ["_pc_ScFilmstripItem_button_220a9e0a_0", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} title={props.titleText ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.hoverEnteredDisabled && props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clickedDisabled", "hoverEnteredDisabled", "hovered", "lbl", "onClicked", "onHoverEntered", "pcStyle", "root", "style", "thumb", "timeText", "titleText", "url"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_thumbTag alt={props.timeText ?? "0.0s"} src={props.url ?? ""} {..._omit(props.thumb as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ScFilmstripItem_img_2afb25fd_0", props.thumb?.className].filter(Boolean).join(" ")} />
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ScFilmstripItem_span_2f3faeb2_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.timeText ?? "0.0s"}
          </>)}
        </_lblTag>
      </>)}
    </_rootTag>
  );
});

export type ScFilmstripItemProps = BaseScFilmstripItemProps;
export const ScFilmstripItem = React.memo(_ScFilmstripItem);

export type BaseScPlaytestPillBtnProps = {
  label?: string;
  active?: boolean;
  hovered?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "clickedDisabled" | "hovered" | "label" | "onClicked" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ScPlaytestPillBtn = React.forwardRef<HTMLButtonElement, BaseScPlaytestPillBtnProps>(function _ScPlaytestPillBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_ScPlaytestPillBtn_button_1bd00632_0", props.active ? "v-active" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "clickedDisabled", "hovered", "label", "onClicked", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type ScPlaytestPillBtnProps = BaseScPlaytestPillBtnProps;
export const ScPlaytestPillBtn = React.memo(_ScPlaytestPillBtn);

export type BaseScTimelineChoiceOptionProps = {
  label?: string;
  value?: string;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "label" | "pcStyle" | "root" | "style" | "value"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ScTimelineChoiceOption = React.forwardRef<HTMLElement, BaseScTimelineChoiceOptionProps>(function _ScTimelineChoiceOption(props, ref) {
  const _rootTag = (props.root?.as ?? "option") as React.ElementType;
  const rootClasses = ["_pc_ScTimelineChoiceOption_option_bfaf4481_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} value={props.value ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "label", "pcStyle", "root", "style", "value"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type ScTimelineChoiceOptionProps = BaseScTimelineChoiceOptionProps;
export const ScTimelineChoiceOption = React.memo(_ScTimelineChoiceOption);

export type BaseScTimelineMarkerChipProps = {
  label?: string;
  titleText?: string;
  active?: boolean;
  hovered?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "clickedDisabled" | "hovered" | "label" | "onClicked" | "pcStyle" | "root" | "style" | "titleText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ScTimelineMarkerChip = React.forwardRef<HTMLButtonElement, BaseScTimelineMarkerChipProps>(function _ScTimelineMarkerChip(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_ScTimelineMarkerChip_button_c0f73040_0", props.active ? "v-active" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} title={props.titleText ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "clickedDisabled", "hovered", "label", "onClicked", "pcStyle", "root", "style", "titleText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type ScTimelineMarkerChipProps = BaseScTimelineMarkerChipProps;
export const ScTimelineMarkerChip = React.memo(_ScTimelineMarkerChip);

export type BaseScTimelineKeyframeDotProps = {
  leftPct?: number;
  titleText?: string;
  selected?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "clickedDisabled" | "leftPct" | "onClicked" | "pcStyle" | "root" | "selected" | "style" | "titleText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ScTimelineKeyframeDot = React.forwardRef<HTMLButtonElement, BaseScTimelineKeyframeDotProps>(function _ScTimelineKeyframeDot(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_ScTimelineKeyframeDot_button_ee294b69_0", props.selected ? "v-selected" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.leftPct !== undefined ? { "--pc-leftPct": props.leftPct } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} title={props.titleText ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clickedDisabled", "leftPct", "onClicked", "pcStyle", "root", "selected", "style", "titleText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={rootStyle} />
  );
});

export type ScTimelineKeyframeDotProps = BaseScTimelineKeyframeDotProps;
export const ScTimelineKeyframeDot = React.memo(_ScTimelineKeyframeDot);

export type BaseStageChromeViewProps = {
  loadingText?: string;
  loadingDetail?: string;
  loadingPctText?: string;
  loadingProgressPct?: number;
  zoomText?: string;
  directDraft?: string;
  directPlaceholder?: string;
  directTargetText?: string;
  doodleCountText?: string;
  directSubmitDisabled?: boolean;
  filmstripRefreshLabel?: string;
  filmstripRefreshDisabled?: boolean;
  timelineScopeLabel?: string;
  timelineSelectedId?: string;
  timelineReadout?: string;
  timelineFrameReadout?: string;
  timelineTimeStr?: string;
  timelineDurationStr?: string;
  timelinePct?: number;
  timelineLoopLabel?: string;
  timelineLoopTitle?: string;
  timelineKeyframeLabel?: string;
  timelineKeyframeTitle?: string;
  telemetryText?: string;
  directCollapseTestId?: string;
  timelineCollapseTestId?: string;
  canvasCollapseTestId?: string;
  showLoader?: boolean;
  hasLoadingPct?: boolean;
  hasLoadingProgress?: boolean;
  showToolbar?: boolean;
  showFilmstrip?: boolean;
  showFilmstripRefresh?: boolean;
  showPlaytestPills?: boolean;
  showPinModePill?: boolean;
  showDirectDrawer?: boolean;
  hasDirectTarget?: boolean;
  showDoodleTools?: boolean;
  doodleActive?: boolean;
  doodleStrokeActive?: boolean;
  doodleArrowActive?: boolean;
  hasDoodleStrokes?: boolean;
  placingComment?: boolean;
  directBusy?: boolean;
  showTimelineDrawer?: boolean;
  hasTimelineChoices?: boolean;
  hasTimelineMarkers?: boolean;
  hasTimelineFrames?: boolean;
  canEditKeyframes?: boolean;
  canEditTiming?: boolean;
  hasKeyframeAtTime?: boolean;
  timelinePlaying?: boolean;
  showCanvasDrawer?: boolean;
  showTransportPlay?: boolean;
  transportPlaying?: boolean;
  showTransportReset?: boolean;
  showFallbackPin?: boolean;
  showTelemetry?: boolean;
  autoKeyActive?: boolean;
  canvasToolsSlot?: React.ReactNode;
  doodleColorSlot?: React.ReactNode;
  filmstripSlot?: React.ReactNode;
  inkSwatchesSlot?: React.ReactNode;
  lensesSlot?: React.ReactNode;
  playtestPillsSlot?: React.ReactNode;
  timelineChoicesSlot?: React.ReactNode;
  timelineKeyframesSlot?: React.ReactNode;
  timelineMarkersSlot?: React.ReactNode;
  onDirectDraftChanged?: (value: string) => void;
  directDraftChangedDisabled?: boolean;
  onDirectSubmitted?: () => void;
  directSubmittedDisabled?: boolean;
  onDirectSubmitClicked?: () => void;
  directSubmitClickedDisabled?: boolean;
  onToggleDoodleClicked?: () => void;
  toggleDoodleClickedDisabled?: boolean;
  onToggleCommentClicked?: () => void;
  toggleCommentClickedDisabled?: boolean;
  onDoodleUndoClicked?: () => void;
  doodleUndoClickedDisabled?: boolean;
  onDoodleClearClicked?: () => void;
  doodleClearClickedDisabled?: boolean;
  onDoodleStrokeClicked?: () => void;
  doodleStrokeClickedDisabled?: boolean;
  onDoodleArrowClicked?: () => void;
  doodleArrowClickedDisabled?: boolean;
  onCollapseDrawerClicked?: () => void;
  collapseDrawerClickedDisabled?: boolean;
  onTimelinePlayClicked?: () => void;
  timelinePlayClickedDisabled?: boolean;
  onTimelineScrubbed?: (value: string) => void;
  timelineScrubbedDisabled?: boolean;
  onTimelineAutoKeyClicked?: () => void;
  timelineAutoKeyClickedDisabled?: boolean;
  onTimelineChoiceSelected?: (value: string) => void;
  timelineChoiceSelectedDisabled?: boolean;
  onTimelineLoopCycled?: () => void;
  timelineLoopCycledDisabled?: boolean;
  onTimelineKeyframeToggled?: () => void;
  timelineKeyframeToggledDisabled?: boolean;
  onTransportPlayClicked?: () => void;
  transportPlayClickedDisabled?: boolean;
  onTransportResetClicked?: () => void;
  transportResetClickedDisabled?: boolean;
  onZoomOutClicked?: () => void;
  zoomOutClickedDisabled?: boolean;
  onZoomResetClicked?: () => void;
  zoomResetClickedDisabled?: boolean;
  onZoomInClicked?: () => void;
  zoomInClickedDisabled?: boolean;
  onRefreshFilmstripClicked?: () => void;
  refreshFilmstripClickedDisabled?: boolean;
  onClearFilmstripClicked?: () => void;
  clearFilmstripClickedDisabled?: boolean;
  arrowBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  arrowLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  cClose?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  canvasDrawer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  canvasSep?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  clearDoodleBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  closeFs?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  colBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  colCloseIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  colDoneIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  colorFan?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  customColorWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  dBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  directChips?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  directDrawer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  directHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  directIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  dockShell?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  doodleChip?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  doodleCountLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  doodleLeft?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  doodleRight?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  doodleRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fallbackPinBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  filmstrip?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  framesWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fsActions?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fsHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fsTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lensesWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  loadDetail?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  loadPct?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  loadTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  loader?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  loaderCopy?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  loaderFill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  loaderHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  loaderTitleRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  loaderTrack?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modeToggle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  pinDone?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  pinGlyph?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pinHint?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pinPill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  promptRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ptRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  refreshFs?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sepZoom?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  spinnerWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  strokeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  strokeLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  subBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  tAutoKey?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  tClose?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  tFill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tFrameReadout?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tHeadThumb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tPlay?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  tRail?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tReadout?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tScrub?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  tTrackWell?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tabBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  targetChip?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  targetLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  telemEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  timelineDrawer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tlHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tlHeadLeft?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tlHeadRight?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tlKfBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  tlLoopBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  tlLoopLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tlMarkersRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tlPauseGlyph?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tlPlayGlyph?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tlScopeChip?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tlScopeLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tlSelect?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SelectHTMLAttributes<HTMLSelectElement> & React.RefAttributes<HTMLSelectElement>;
  tlTransportRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  toolsWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  trPauseGlyph?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  trPlay?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  trPlayGlyph?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  trReset?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  undoDoodleBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  zIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  zOut?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  zPct?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  zoomGroup?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "arrowBtn" | "arrowLbl" | "autoKeyActive" | "cClose" | "canEditKeyframes" | "canEditTiming" | "canvasCollapseTestId" | "canvasDrawer" | "canvasSep" | "canvasToolsSlot" | "children" | "className" | "clearDoodleBtn" | "clearFilmstripClickedDisabled" | "closeFs" | "colBtn" | "colCloseIcon" | "colDoneIcon" | "collapseDrawerClickedDisabled" | "colorFan" | "customColorWrap" | "dBtn" | "directBusy" | "directChips" | "directCollapseTestId" | "directDraft" | "directDraftChangedDisabled" | "directDrawer" | "directHead" | "directIn" | "directPlaceholder" | "directSubmitClickedDisabled" | "directSubmitDisabled" | "directSubmittedDisabled" | "directTargetText" | "dockShell" | "doodleActive" | "doodleArrowActive" | "doodleArrowClickedDisabled" | "doodleChip" | "doodleClearClickedDisabled" | "doodleColorSlot" | "doodleCountLbl" | "doodleCountText" | "doodleLeft" | "doodleRight" | "doodleRow" | "doodleStrokeActive" | "doodleStrokeClickedDisabled" | "doodleUndoClickedDisabled" | "fallbackPinBtn" | "filmstrip" | "filmstripRefreshDisabled" | "filmstripRefreshLabel" | "filmstripSlot" | "framesWrap" | "fsActions" | "fsHead" | "fsTitle" | "hasDirectTarget" | "hasDoodleStrokes" | "hasKeyframeAtTime" | "hasLoadingPct" | "hasLoadingProgress" | "hasTimelineChoices" | "hasTimelineFrames" | "hasTimelineMarkers" | "inkSwatchesSlot" | "lensesSlot" | "lensesWrap" | "loadDetail" | "loadPct" | "loadTitle" | "loader" | "loaderCopy" | "loaderFill" | "loaderHead" | "loaderTitleRow" | "loaderTrack" | "loadingDetail" | "loadingPctText" | "loadingProgressPct" | "loadingText" | "modeToggle" | "onClearFilmstripClicked" | "onCollapseDrawerClicked" | "onDirectDraftChanged" | "onDirectSubmitClicked" | "onDirectSubmitted" | "onDoodleArrowClicked" | "onDoodleClearClicked" | "onDoodleStrokeClicked" | "onDoodleUndoClicked" | "onRefreshFilmstripClicked" | "onTimelineAutoKeyClicked" | "onTimelineChoiceSelected" | "onTimelineKeyframeToggled" | "onTimelineLoopCycled" | "onTimelinePlayClicked" | "onTimelineScrubbed" | "onToggleCommentClicked" | "onToggleDoodleClicked" | "onTransportPlayClicked" | "onTransportResetClicked" | "onZoomInClicked" | "onZoomOutClicked" | "onZoomResetClicked" | "pBtn" | "pcStyle" | "pinDone" | "pinGlyph" | "pinHint" | "pinPill" | "placingComment" | "playtestPillsSlot" | "promptRow" | "ptRow" | "refreshFilmstripClickedDisabled" | "refreshFs" | "root" | "sepZoom" | "showCanvasDrawer" | "showDirectDrawer" | "showDoodleTools" | "showFallbackPin" | "showFilmstrip" | "showFilmstripRefresh" | "showLoader" | "showPinModePill" | "showPlaytestPills" | "showTelemetry" | "showTimelineDrawer" | "showToolbar" | "showTransportPlay" | "showTransportReset" | "spinnerWrap" | "strokeBtn" | "strokeLbl" | "style" | "subBtn" | "tAutoKey" | "tClose" | "tFill" | "tFrameReadout" | "tHeadThumb" | "tPlay" | "tRail" | "tReadout" | "tScrub" | "tTrackWell" | "tabBar" | "targetChip" | "targetLbl" | "telemEl" | "telemetryText" | "timelineAutoKeyClickedDisabled" | "timelineChoiceSelectedDisabled" | "timelineChoicesSlot" | "timelineCollapseTestId" | "timelineDrawer" | "timelineDurationStr" | "timelineFrameReadout" | "timelineKeyframeLabel" | "timelineKeyframeTitle" | "timelineKeyframeToggledDisabled" | "timelineKeyframesSlot" | "timelineLoopCycledDisabled" | "timelineLoopLabel" | "timelineLoopTitle" | "timelineMarkersSlot" | "timelinePct" | "timelinePlayClickedDisabled" | "timelinePlaying" | "timelineReadout" | "timelineScopeLabel" | "timelineScrubbedDisabled" | "timelineSelectedId" | "timelineTimeStr" | "tlHead" | "tlHeadLeft" | "tlHeadRight" | "tlKfBtn" | "tlLoopBtn" | "tlLoopLbl" | "tlMarkersRow" | "tlPauseGlyph" | "tlPlayGlyph" | "tlScopeChip" | "tlScopeLbl" | "tlSelect" | "tlTransportRow" | "toggleCommentClickedDisabled" | "toggleDoodleClickedDisabled" | "toolsWrap" | "trPauseGlyph" | "trPlay" | "trPlayGlyph" | "trReset" | "transportPlayClickedDisabled" | "transportPlaying" | "transportResetClickedDisabled" | "undoDoodleBtn" | "zIn" | "zOut" | "zPct" | "zoomGroup" | "zoomInClickedDisabled" | "zoomOutClickedDisabled" | "zoomResetClickedDisabled" | "zoomText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StageChromeView = React.forwardRef<HTMLElement, BaseStageChromeViewProps>(function _StageChromeView(props, ref) {
  const _arrowBtnTag = (props.arrowBtn?.as ?? "button") as React.ElementType;
  const _arrowLblTag = (props.arrowLbl?.as ?? "span") as React.ElementType;
  const _cCloseTag = (props.cClose?.as ?? "button") as React.ElementType;
  const _canvasDrawerTag = (props.canvasDrawer?.as ?? "div") as React.ElementType;
  const _canvasSepTag = (props.canvasSep?.as ?? "span") as React.ElementType;
  const _clearDoodleBtnTag = (props.clearDoodleBtn?.as ?? "button") as React.ElementType;
  const _closeFsTag = (props.closeFs?.as ?? "button") as React.ElementType;
  const _colBtnTag = (props.colBtn?.as ?? "button") as React.ElementType;
  const _colCloseIconTag = (props.colCloseIcon?.as ?? "span") as React.ElementType;
  const _colDoneIconTag = (props.colDoneIcon?.as ?? "span") as React.ElementType;
  const _colorFanTag = (props.colorFan?.as ?? "div") as React.ElementType;
  const _customColorWrapTag = (props.customColorWrap?.as ?? "div") as React.ElementType;
  const _dBtnTag = (props.dBtn?.as ?? "button") as React.ElementType;
  const _directChipsTag = (props.directChips?.as ?? "div") as React.ElementType;
  const _directDrawerTag = (props.directDrawer?.as ?? "div") as React.ElementType;
  const _directHeadTag = (props.directHead?.as ?? "div") as React.ElementType;
  const _directInTag = (props.directIn?.as ?? "input") as React.ElementType;
  const _dockShellTag = (props.dockShell?.as ?? "div") as React.ElementType;
  const _doodleChipTag = (props.doodleChip?.as ?? "span") as React.ElementType;
  const _doodleCountLblTag = (props.doodleCountLbl?.as ?? "span") as React.ElementType;
  const _doodleLeftTag = (props.doodleLeft?.as ?? "div") as React.ElementType;
  const _doodleRightTag = (props.doodleRight?.as ?? "div") as React.ElementType;
  const _doodleRowTag = (props.doodleRow?.as ?? "div") as React.ElementType;
  const _fallbackPinBtnTag = (props.fallbackPinBtn?.as ?? "button") as React.ElementType;
  const _filmstripTag = (props.filmstrip?.as ?? "div") as React.ElementType;
  const _framesWrapTag = (props.framesWrap?.as ?? "div") as React.ElementType;
  const _fsActionsTag = (props.fsActions?.as ?? "div") as React.ElementType;
  const _fsHeadTag = (props.fsHead?.as ?? "div") as React.ElementType;
  const _fsTitleTag = (props.fsTitle?.as ?? "span") as React.ElementType;
  const _lensesWrapTag = (props.lensesWrap?.as ?? "div") as React.ElementType;
  const _loadDetailTag = (props.loadDetail?.as ?? "span") as React.ElementType;
  const _loadPctTag = (props.loadPct?.as ?? "span") as React.ElementType;
  const _loadTitleTag = (props.loadTitle?.as ?? "span") as React.ElementType;
  const _loaderTag = (props.loader?.as ?? "div") as React.ElementType;
  const _loaderCopyTag = (props.loaderCopy?.as ?? "div") as React.ElementType;
  const _loaderFillTag = (props.loaderFill?.as ?? "div") as React.ElementType;
  const _loaderHeadTag = (props.loaderHead?.as ?? "div") as React.ElementType;
  const _loaderTitleRowTag = (props.loaderTitleRow?.as ?? "div") as React.ElementType;
  const _loaderTrackTag = (props.loaderTrack?.as ?? "div") as React.ElementType;
  const _modeToggleTag = (props.modeToggle?.as ?? "div") as React.ElementType;
  const _pBtnTag = (props.pBtn?.as ?? "button") as React.ElementType;
  const _pinDoneTag = (props.pinDone?.as ?? "button") as React.ElementType;
  const _pinGlyphTag = (props.pinGlyph?.as ?? "span") as React.ElementType;
  const _pinHintTag = (props.pinHint?.as ?? "span") as React.ElementType;
  const _pinPillTag = (props.pinPill?.as ?? "div") as React.ElementType;
  const _promptRowTag = (props.promptRow?.as ?? "div") as React.ElementType;
  const _ptRowTag = (props.ptRow?.as ?? "div") as React.ElementType;
  const _refreshFsTag = (props.refreshFs?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _sepZoomTag = (props.sepZoom?.as ?? "span") as React.ElementType;
  const _spinnerWrapTag = (props.spinnerWrap?.as ?? "span") as React.ElementType;
  const _strokeBtnTag = (props.strokeBtn?.as ?? "button") as React.ElementType;
  const _strokeLblTag = (props.strokeLbl?.as ?? "span") as React.ElementType;
  const _subBtnTag = (props.subBtn?.as ?? "button") as React.ElementType;
  const _tAutoKeyTag = (props.tAutoKey?.as ?? "button") as React.ElementType;
  const _tCloseTag = (props.tClose?.as ?? "button") as React.ElementType;
  const _tFillTag = (props.tFill?.as ?? "div") as React.ElementType;
  const _tFrameReadoutTag = (props.tFrameReadout?.as ?? "span") as React.ElementType;
  const _tHeadThumbTag = (props.tHeadThumb?.as ?? "span") as React.ElementType;
  const _tPlayTag = (props.tPlay?.as ?? "button") as React.ElementType;
  const _tRailTag = (props.tRail?.as ?? "div") as React.ElementType;
  const _tReadoutTag = (props.tReadout?.as ?? "span") as React.ElementType;
  const _tScrubTag = (props.tScrub?.as ?? "input") as React.ElementType;
  const _tTrackWellTag = (props.tTrackWell?.as ?? "div") as React.ElementType;
  const _tabBarTag = (props.tabBar?.as ?? "div") as React.ElementType;
  const _targetChipTag = (props.targetChip?.as ?? "span") as React.ElementType;
  const _targetLblTag = (props.targetLbl?.as ?? "span") as React.ElementType;
  const _telemElTag = (props.telemEl?.as ?? "span") as React.ElementType;
  const _timelineDrawerTag = (props.timelineDrawer?.as ?? "div") as React.ElementType;
  const _tlHeadTag = (props.tlHead?.as ?? "div") as React.ElementType;
  const _tlHeadLeftTag = (props.tlHeadLeft?.as ?? "div") as React.ElementType;
  const _tlHeadRightTag = (props.tlHeadRight?.as ?? "div") as React.ElementType;
  const _tlKfBtnTag = (props.tlKfBtn?.as ?? "button") as React.ElementType;
  const _tlLoopBtnTag = (props.tlLoopBtn?.as ?? "button") as React.ElementType;
  const _tlLoopLblTag = (props.tlLoopLbl?.as ?? "span") as React.ElementType;
  const _tlMarkersRowTag = (props.tlMarkersRow?.as ?? "div") as React.ElementType;
  const _tlPauseGlyphTag = (props.tlPauseGlyph?.as ?? "span") as React.ElementType;
  const _tlPlayGlyphTag = (props.tlPlayGlyph?.as ?? "span") as React.ElementType;
  const _tlScopeChipTag = (props.tlScopeChip?.as ?? "span") as React.ElementType;
  const _tlScopeLblTag = (props.tlScopeLbl?.as ?? "span") as React.ElementType;
  const _tlSelectTag = (props.tlSelect?.as ?? "select") as React.ElementType;
  const _tlTransportRowTag = (props.tlTransportRow?.as ?? "div") as React.ElementType;
  const _toolsWrapTag = (props.toolsWrap?.as ?? "div") as React.ElementType;
  const _trPauseGlyphTag = (props.trPauseGlyph?.as ?? "span") as React.ElementType;
  const _trPlayTag = (props.trPlay?.as ?? "button") as React.ElementType;
  const _trPlayGlyphTag = (props.trPlayGlyph?.as ?? "span") as React.ElementType;
  const _trResetTag = (props.trReset?.as ?? "button") as React.ElementType;
  const _undoDoodleBtnTag = (props.undoDoodleBtn?.as ?? "button") as React.ElementType;
  const _zInTag = (props.zIn?.as ?? "button") as React.ElementType;
  const _zOutTag = (props.zOut?.as ?? "button") as React.ElementType;
  const _zPctTag = (props.zPct?.as ?? "button") as React.ElementType;
  const _zoomGroupTag = (props.zoomGroup?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_StageChromeView_div_2c83b59d_0", props.showLoader ? "v-showLoader" : "", props.hasLoadingPct ? "v-hasLoadingPct" : "", props.hasLoadingProgress ? "v-hasLoadingProgress" : "", props.showToolbar ? "v-showToolbar" : "", props.showFilmstrip ? "v-showFilmstrip" : "", props.showFilmstripRefresh ? "v-showFilmstripRefresh" : "", props.showPlaytestPills ? "v-showPlaytestPills" : "", props.showPinModePill ? "v-showPinModePill" : "", props.showDirectDrawer ? "v-showDirectDrawer" : "", props.hasDirectTarget ? "v-hasDirectTarget" : "", props.showDoodleTools ? "v-showDoodleTools" : "", props.doodleActive ? "v-doodleActive" : "", props.doodleStrokeActive ? "v-doodleStrokeActive" : "", props.doodleArrowActive ? "v-doodleArrowActive" : "", props.hasDoodleStrokes ? "v-hasDoodleStrokes" : "", props.placingComment ? "v-placingComment" : "", props.directBusy ? "v-directBusy" : "", props.showTimelineDrawer ? "v-showTimelineDrawer" : "", props.hasTimelineChoices ? "v-hasTimelineChoices" : "", props.hasTimelineMarkers ? "v-hasTimelineMarkers" : "", props.hasTimelineFrames ? "v-hasTimelineFrames" : "", props.canEditKeyframes ? "v-canEditKeyframes" : "", props.canEditTiming ? "v-canEditTiming" : "", props.hasKeyframeAtTime ? "v-hasKeyframeAtTime" : "", props.timelinePlaying ? "v-timelinePlaying" : "", props.showCanvasDrawer ? "v-showCanvasDrawer" : "", props.showTransportPlay ? "v-showTransportPlay" : "", props.transportPlaying ? "v-transportPlaying" : "", props.showTransportReset ? "v-showTransportReset" : "", props.showFallbackPin ? "v-showFallbackPin" : "", props.showTelemetry ? "v-showTelemetry" : "", props.autoKeyActive ? "v-autoKeyActive" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.loadingProgressPct !== undefined ? { "--pc-loadingProgressPct": props.loadingProgressPct } : {}),
    ...(props.timelinePct !== undefined ? { "--pc-timelinePct": props.timelinePct } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "arrowBtn", "arrowLbl", "autoKeyActive", "cClose", "canEditKeyframes", "canEditTiming", "canvasCollapseTestId", "canvasDrawer", "canvasSep", "canvasToolsSlot", "children", "className", "clearDoodleBtn", "clearFilmstripClickedDisabled", "closeFs", "colBtn", "colCloseIcon", "colDoneIcon", "collapseDrawerClickedDisabled", "colorFan", "customColorWrap", "dBtn", "directBusy", "directChips", "directCollapseTestId", "directDraft", "directDraftChangedDisabled", "directDrawer", "directHead", "directIn", "directPlaceholder", "directSubmitClickedDisabled", "directSubmitDisabled", "directSubmittedDisabled", "directTargetText", "dockShell", "doodleActive", "doodleArrowActive", "doodleArrowClickedDisabled", "doodleChip", "doodleClearClickedDisabled", "doodleColorSlot", "doodleCountLbl", "doodleCountText", "doodleLeft", "doodleRight", "doodleRow", "doodleStrokeActive", "doodleStrokeClickedDisabled", "doodleUndoClickedDisabled", "fallbackPinBtn", "filmstrip", "filmstripRefreshDisabled", "filmstripRefreshLabel", "filmstripSlot", "framesWrap", "fsActions", "fsHead", "fsTitle", "hasDirectTarget", "hasDoodleStrokes", "hasKeyframeAtTime", "hasLoadingPct", "hasLoadingProgress", "hasTimelineChoices", "hasTimelineFrames", "hasTimelineMarkers", "inkSwatchesSlot", "lensesSlot", "lensesWrap", "loadDetail", "loadPct", "loadTitle", "loader", "loaderCopy", "loaderFill", "loaderHead", "loaderTitleRow", "loaderTrack", "loadingDetail", "loadingPctText", "loadingProgressPct", "loadingText", "modeToggle", "onClearFilmstripClicked", "onCollapseDrawerClicked", "onDirectDraftChanged", "onDirectSubmitClicked", "onDirectSubmitted", "onDoodleArrowClicked", "onDoodleClearClicked", "onDoodleStrokeClicked", "onDoodleUndoClicked", "onRefreshFilmstripClicked", "onTimelineAutoKeyClicked", "onTimelineChoiceSelected", "onTimelineKeyframeToggled", "onTimelineLoopCycled", "onTimelinePlayClicked", "onTimelineScrubbed", "onToggleCommentClicked", "onToggleDoodleClicked", "onTransportPlayClicked", "onTransportResetClicked", "onZoomInClicked", "onZoomOutClicked", "onZoomResetClicked", "pBtn", "pcStyle", "pinDone", "pinGlyph", "pinHint", "pinPill", "placingComment", "playtestPillsSlot", "promptRow", "ptRow", "refreshFilmstripClickedDisabled", "refreshFs", "root", "sepZoom", "showCanvasDrawer", "showDirectDrawer", "showDoodleTools", "showFallbackPin", "showFilmstrip", "showFilmstripRefresh", "showLoader", "showPinModePill", "showPlaytestPills", "showTelemetry", "showTimelineDrawer", "showToolbar", "showTransportPlay", "showTransportReset", "spinnerWrap", "strokeBtn", "strokeLbl", "style", "subBtn", "tAutoKey", "tClose", "tFill", "tFrameReadout", "tHeadThumb", "tPlay", "tRail", "tReadout", "tScrub", "tTrackWell", "tabBar", "targetChip", "targetLbl", "telemEl", "telemetryText", "timelineAutoKeyClickedDisabled", "timelineChoiceSelectedDisabled", "timelineChoicesSlot", "timelineCollapseTestId", "timelineDrawer", "timelineDurationStr", "timelineFrameReadout", "timelineKeyframeLabel", "timelineKeyframeTitle", "timelineKeyframeToggledDisabled", "timelineKeyframesSlot", "timelineLoopCycledDisabled", "timelineLoopLabel", "timelineLoopTitle", "timelineMarkersSlot", "timelinePct", "timelinePlayClickedDisabled", "timelinePlaying", "timelineReadout", "timelineScopeLabel", "timelineScrubbedDisabled", "timelineSelectedId", "timelineTimeStr", "tlHead", "tlHeadLeft", "tlHeadRight", "tlKfBtn", "tlLoopBtn", "tlLoopLbl", "tlMarkersRow", "tlPauseGlyph", "tlPlayGlyph", "tlScopeChip", "tlScopeLbl", "tlSelect", "tlTransportRow", "toggleCommentClickedDisabled", "toggleDoodleClickedDisabled", "toolsWrap", "trPauseGlyph", "trPlay", "trPlayGlyph", "trReset", "transportPlayClickedDisabled", "transportPlaying", "transportResetClickedDisabled", "undoDoodleBtn", "zIn", "zOut", "zPct", "zoomGroup", "zoomInClickedDisabled", "zoomOutClickedDisabled", "zoomResetClickedDisabled", "zoomText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_loaderTag aria-live="polite" data-testid="stage-loader" role="status" {..._omit(props.loader as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_b2462600_0", props.loader?.className].filter(Boolean).join(" ")}>
          {props.loader?.children !== undefined ? props.loader.children : (<>
            <_loaderHeadTag {..._omit(props.loaderHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_3c099450_0", props.loaderHead?.className].filter(Boolean).join(" ")}>
              {props.loaderHead?.children !== undefined ? props.loaderHead.children : (<>
                <_spinnerWrapTag aria-hidden="true" {..._omit(props.spinnerWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_c393532e_0", props.spinnerWrap?.className].filter(Boolean).join(" ")}>
                  {props.spinnerWrap?.children !== undefined ? props.spinnerWrap.children : (<>
                    <icons.IconOrbitSpinner $$scopeClassName="_pc_inst_d1d85c9d_0" size="md" />
                  </>)}
                </_spinnerWrapTag>
                <_loaderCopyTag {..._omit(props.loaderCopy as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_d103b91a_0", props.loaderCopy?.className].filter(Boolean).join(" ")}>
                  {props.loaderCopy?.children !== undefined ? props.loaderCopy.children : (<>
                    <_loaderTitleRowTag {..._omit(props.loaderTitleRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_e30dee16_0", props.loaderTitleRow?.className].filter(Boolean).join(" ")}>
                      {props.loaderTitleRow?.children !== undefined ? props.loaderTitleRow.children : (<>
                        <_loadTitleTag {..._omit(props.loadTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_0d0f86eb_0", props.loadTitle?.className].filter(Boolean).join(" ")}>
                          {props.loadTitle?.children !== undefined ? props.loadTitle.children : (<>
                            {props.loadingText ?? ""}
                          </>)}
                        </_loadTitleTag>
                        <_loadPctTag {..._omit(props.loadPct as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_1809b376_0", props.loadPct?.className].filter(Boolean).join(" ")}>
                          {props.loadPct?.children !== undefined ? props.loadPct.children : (<>
                            {props.loadingPctText ?? ""}
                          </>)}
                        </_loadPctTag>
                      </>)}
                    </_loaderTitleRowTag>
                    <_loadDetailTag {..._omit(props.loadDetail as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_cf43cce1_0", props.loadDetail?.className].filter(Boolean).join(" ")}>
                      {props.loadDetail?.children !== undefined ? props.loadDetail.children : (<>
                        {props.loadingDetail ?? ""}
                      </>)}
                    </_loadDetailTag>
                  </>)}
                </_loaderCopyTag>
              </>)}
            </_loaderHeadTag>
            <_loaderTrackTag aria-hidden="true" {..._omit(props.loaderTrack as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_8ccaea35_0", props.loaderTrack?.className].filter(Boolean).join(" ")}>
              {props.loaderTrack?.children !== undefined ? props.loaderTrack.children : (<>
                <_loaderFillTag {..._omit(props.loaderFill as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StageChromeView_div_0bbad2a0_0", props.loaderFill?.className].filter(Boolean).join(" ")} />
              </>)}
            </_loaderTrackTag>
          </>)}
        </_loaderTag>
        <_dockShellTag data-testid="stage-toolbar" {..._omit(props.dockShell as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_9cd21936_0", props.dockShell?.className].filter(Boolean).join(" ")}>
          {props.dockShell?.children !== undefined ? props.dockShell.children : (<>
            <_filmstripTag data-testid="stage-filmstrip-popover" {..._omit(props.filmstrip as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_5b5740be_0", props.filmstrip?.className].filter(Boolean).join(" ")}>
              {props.filmstrip?.children !== undefined ? props.filmstrip.children : (<>
                <_fsHeadTag {..._omit(props.fsHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_b1054bc7_0", props.fsHead?.className].filter(Boolean).join(" ")}>
                  {props.fsHead?.children !== undefined ? props.fsHead.children : (<>
                    <_fsTitleTag {..._omit(props.fsTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_e967a5da_0", props.fsTitle?.className].filter(Boolean).join(" ")}>
                      {props.fsTitle?.children !== undefined ? props.fsTitle.children : (<>
                        Motion Filmstrip · click or hover to scrub
                      </>)}
                    </_fsTitleTag>
                    <_fsActionsTag {..._omit(props.fsActions as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_ad4ca564_0", props.fsActions?.className].filter(Boolean).join(" ")}>
                      {props.fsActions?.children !== undefined ? props.fsActions.children : (<>
                        <_refreshFsTag disabled={Boolean(props.filmstripRefreshDisabled ?? false) || Boolean(props.refreshFilmstripClickedDisabled)} type="button" onClick={() => { if (!props.refreshFilmstripClickedDisabled) props.onRefreshFilmstripClicked?.(); }} {..._omit(props.refreshFs as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_7bfd4dc7_0", props.refreshFs?.className].filter(Boolean).join(" ")}>
                          {props.refreshFs?.children !== undefined ? props.refreshFs.children : (<>
                            {props.filmstripRefreshLabel ?? "Refresh"}
                          </>)}
                        </_refreshFsTag>
                        <_closeFsTag aria-label="Close filmstrip" title="Close filmstrip" type="button" onClick={() => { if (!props.clearFilmstripClickedDisabled) props.onClearFilmstripClicked?.(); }} disabled={Boolean(props.clearFilmstripClickedDisabled)} {..._omit(props.closeFs as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_839f5abc_0", props.closeFs?.className].filter(Boolean).join(" ")}>
                          {props.closeFs?.children !== undefined ? props.closeFs.children : (<>
                            <icons.IconClose $$scopeClassName="_pc_inst_c3525460_0" size="xs" />
                          </>)}
                        </_closeFsTag>
                      </>)}
                    </_fsActionsTag>
                  </>)}
                </_fsHeadTag>
                <_framesWrapTag {..._omit(props.framesWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_e6851678_0", props.framesWrap?.className].filter(Boolean).join(" ")}>
                  {props.framesWrap?.children !== undefined ? props.framesWrap.children : (<>
                    {props.filmstripSlot}
                  </>)}
                </_framesWrapTag>
              </>)}
            </_filmstripTag>
            <_ptRowTag {..._omit(props.ptRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_070ea28e_0", props.ptRow?.className].filter(Boolean).join(" ")}>
              {props.ptRow?.children !== undefined ? props.ptRow.children : (<>
                {props.playtestPillsSlot}
              </>)}
            </_ptRowTag>
            <_pinPillTag data-testid="stage-pin-mode-pill" {..._omit(props.pinPill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_2b1ff41a_0", props.pinPill?.className].filter(Boolean).join(" ")}>
              {props.pinPill?.children !== undefined ? props.pinPill.children : (<>
                <_pinGlyphTag aria-hidden="true" {..._omit(props.pinGlyph as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_cbc62cff_0", props.pinGlyph?.className].filter(Boolean).join(" ")}>
                  {props.pinGlyph?.children !== undefined ? props.pinGlyph.children : (<>
                    <icons.IconComment $$scopeClassName="_pc_inst_7cf5faaa_0" size="xs" />
                  </>)}
                </_pinGlyphTag>
                <_pinHintTag {..._omit(props.pinHint as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_6219322e_0", props.pinHint?.className].filter(Boolean).join(" ")}>
                  {props.pinHint?.children !== undefined ? props.pinHint.children : (<>
                    Click anywhere on the canvas to place a comment pin
                  </>)}
                </_pinHintTag>
                <_pinDoneTag type="button" onClick={() => { if (!props.toggleCommentClickedDisabled) props.onToggleCommentClicked?.(); }} disabled={Boolean(props.toggleCommentClickedDisabled)} {..._omit(props.pinDone as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_bddc8777_0", props.pinDone?.className].filter(Boolean).join(" ")}>
                  {props.pinDone?.children !== undefined ? props.pinDone.children : (<>
                    Done
                  </>)}
                </_pinDoneTag>
              </>)}
            </_pinPillTag>
            <_directDrawerTag data-testid="stage-direct-prompt" {..._omit(props.directDrawer as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_3a7c7c8e_0", props.directDrawer?.className].filter(Boolean).join(" ")}>
              {props.directDrawer?.children !== undefined ? props.directDrawer.children : (<>
                <_directHeadTag {..._omit(props.directHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_09437770_0", props.directHead?.className].filter(Boolean).join(" ")}>
                  {props.directHead?.children !== undefined ? props.directHead.children : (<>
                    <_directChipsTag {..._omit(props.directChips as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_000f81f4_0", props.directChips?.className].filter(Boolean).join(" ")}>
                      {props.directChips?.children !== undefined ? props.directChips.children : (<>
                        <_targetChipTag {..._omit(props.targetChip as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_9d352dd9_0", props.targetChip?.className].filter(Boolean).join(" ")}>
                          {props.targetChip?.children !== undefined ? props.targetChip.children : (<>
                            <icons.IconSparkles $$scopeClassName="_pc_inst_35d645b3_0" size="xs" />
                            <_targetLblTag {..._omit(props.targetLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_edc21b5f_0", props.targetLbl?.className].filter(Boolean).join(" ")}>
                              {props.targetLbl?.children !== undefined ? props.targetLbl.children : (<>
                                {props.directTargetText ?? "Canvas"}
                              </>)}
                            </_targetLblTag>
                          </>)}
                        </_targetChipTag>
                        <_doodleChipTag {..._omit(props.doodleChip as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_0d608f9d_0", props.doodleChip?.className].filter(Boolean).join(" ")}>
                          {props.doodleChip?.children !== undefined ? props.doodleChip.children : (<>
                            <icons.IconPencil $$scopeClassName="_pc_inst_0bb5ba88_0" size="xs" />
                            <_doodleCountLblTag {..._omit(props.doodleCountLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_4242f667_0", props.doodleCountLbl?.className].filter(Boolean).join(" ")}>
                              {props.doodleCountLbl?.children !== undefined ? props.doodleCountLbl.children : (<>
                                {props.doodleCountText ?? ""}
                              </>)}
                            </_doodleCountLblTag>
                          </>)}
                        </_doodleChipTag>
                      </>)}
                    </_directChipsTag>
                    <_colBtnTag aria-label="Collapse bar" data-testid={props.directCollapseTestId ?? ""} title="Collapse bar (Esc)" type="button" onClick={() => { if (!props.collapseDrawerClickedDisabled) props.onCollapseDrawerClicked?.(); }} disabled={Boolean(props.collapseDrawerClickedDisabled)} {..._omit(props.colBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_ef6bbeaf_0", props.colBtn?.className].filter(Boolean).join(" ")}>
                      {props.colBtn?.children !== undefined ? props.colBtn.children : (<>
                        <_colCloseIconTag {..._omit(props.colCloseIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_309cddcf_0", props.colCloseIcon?.className].filter(Boolean).join(" ")}>
                          {props.colCloseIcon?.children !== undefined ? props.colCloseIcon.children : (<>
                            <icons.IconClose $$scopeClassName="_pc_inst_84803ab4_0" size="xs" />
                          </>)}
                        </_colCloseIconTag>
                        <_colDoneIconTag {..._omit(props.colDoneIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_38f7230b_0", props.colDoneIcon?.className].filter(Boolean).join(" ")}>
                          {props.colDoneIcon?.children !== undefined ? props.colDoneIcon.children : (<>
                            <icons.IconCheck $$scopeClassName="_pc_inst_952ebd2d_0" size="xs" />
                          </>)}
                        </_colDoneIconTag>
                      </>)}
                    </_colBtnTag>
                  </>)}
                </_directHeadTag>
                <_doodleRowTag {..._omit(props.doodleRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_978d39ba_0", props.doodleRow?.className].filter(Boolean).join(" ")}>
                  {props.doodleRow?.children !== undefined ? props.doodleRow.children : (<>
                    <_doodleLeftTag {..._omit(props.doodleLeft as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_bbfa9632_0", props.doodleLeft?.className].filter(Boolean).join(" ")}>
                      {props.doodleLeft?.children !== undefined ? props.doodleLeft.children : (<>
                        <_modeToggleTag data-testid="doodle-mode-toggle" {..._omit(props.modeToggle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_04f882dc_0", props.modeToggle?.className].filter(Boolean).join(" ")}>
                          {props.modeToggle?.children !== undefined ? props.modeToggle.children : (<>
                            <_strokeBtnTag data-testid="doodle-mode-stroke" title="Freehand sketch pen" type="button" onClick={() => { if (!props.doodleStrokeClickedDisabled) props.onDoodleStrokeClicked?.(); }} disabled={Boolean(props.doodleStrokeClickedDisabled)} {..._omit(props.strokeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_eb9f8a25_0", props.strokeBtn?.className].filter(Boolean).join(" ")}>
                              {props.strokeBtn?.children !== undefined ? props.strokeBtn.children : (<>
                                <icons.IconPencil $$scopeClassName="_pc_inst_e4aac166_0" size="xs" />
                                <_strokeLblTag {..._omit(props.strokeLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_435618a7_0", props.strokeLbl?.className].filter(Boolean).join(" ")}>
                                  {props.strokeLbl?.children !== undefined ? props.strokeLbl.children : (<>
                                    Pen
                                  </>)}
                                </_strokeLblTag>
                              </>)}
                            </_strokeBtnTag>
                            <_arrowBtnTag data-testid="doodle-mode-arrow" title="Motion arrow sketch" type="button" onClick={() => { if (!props.doodleArrowClickedDisabled) props.onDoodleArrowClicked?.(); }} disabled={Boolean(props.doodleArrowClickedDisabled)} {..._omit(props.arrowBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_05d478cc_0", props.arrowBtn?.className].filter(Boolean).join(" ")}>
                              {props.arrowBtn?.children !== undefined ? props.arrowBtn.children : (<>
                                <icons.IconArrowRight $$scopeClassName="_pc_inst_3614f9a6_0" size="xs" />
                                <_arrowLblTag {..._omit(props.arrowLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_dbf0ad1e_0", props.arrowLbl?.className].filter(Boolean).join(" ")}>
                                  {props.arrowLbl?.children !== undefined ? props.arrowLbl.children : (<>
                                    Arrow
                                  </>)}
                                </_arrowLblTag>
                              </>)}
                            </_arrowBtnTag>
                          </>)}
                        </_modeToggleTag>
                        <_colorFanTag data-testid="doodle-color-fan" {..._omit(props.colorFan as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_f2a7fc87_0", props.colorFan?.className].filter(Boolean).join(" ")}>
                          {props.colorFan?.children !== undefined ? props.colorFan.children : (<>
                            {props.inkSwatchesSlot}
                            <_customColorWrapTag {..._omit(props.customColorWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_05d6202d_0", props.customColorWrap?.className].filter(Boolean).join(" ")}>
                              {props.customColorWrap?.children !== undefined ? props.customColorWrap.children : (<>
                                {props.doodleColorSlot}
                              </>)}
                            </_customColorWrapTag>
                          </>)}
                        </_colorFanTag>
                      </>)}
                    </_doodleLeftTag>
                    <_doodleRightTag {..._omit(props.doodleRight as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_1752c3df_0", props.doodleRight?.className].filter(Boolean).join(" ")}>
                      {props.doodleRight?.children !== undefined ? props.doodleRight.children : (<>
                        <_undoDoodleBtnTag aria-label="Undo stroke" data-testid="doodle-undo-btn" title="Undo last stroke (⌘Z)" type="button" onClick={() => { if (!props.doodleUndoClickedDisabled) props.onDoodleUndoClicked?.(); }} disabled={Boolean(props.doodleUndoClickedDisabled)} {..._omit(props.undoDoodleBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_ecb06c49_0", props.undoDoodleBtn?.className].filter(Boolean).join(" ")}>
                          {props.undoDoodleBtn?.children !== undefined ? props.undoDoodleBtn.children : (<>
                            <icons.IconUndo $$scopeClassName="_pc_inst_8d9cb38a_0" size="xs" />
                          </>)}
                        </_undoDoodleBtnTag>
                        <_clearDoodleBtnTag aria-label="Clear sketch" data-testid="doodle-clear-btn" title="Clear sketch" type="button" onClick={() => { if (!props.doodleClearClickedDisabled) props.onDoodleClearClicked?.(); }} disabled={Boolean(props.doodleClearClickedDisabled)} {..._omit(props.clearDoodleBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_a747bf74_0", props.clearDoodleBtn?.className].filter(Boolean).join(" ")}>
                          {props.clearDoodleBtn?.children !== undefined ? props.clearDoodleBtn.children : (<>
                            <icons.IconTrash $$scopeClassName="_pc_inst_639c573e_0" size="xs" />
                          </>)}
                        </_clearDoodleBtnTag>
                      </>)}
                    </_doodleRightTag>
                  </>)}
                </_doodleRowTag>
                <_promptRowTag {..._omit(props.promptRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_a2db679b_0", props.promptRow?.className].filter(Boolean).join(" ")}>
                  {props.promptRow?.children !== undefined ? props.promptRow.children : (<>
                    <_directInTag aria-label="Direct selection with AI" data-testid="stage-direct-input" disabled={Boolean(props.directBusy ?? false) || Boolean(props.directDraftChangedDisabled && props.directSubmittedDisabled && props.collapseDrawerClickedDisabled)} placeholder={props.directPlaceholder ?? "Direct this canvas…"} type="text" value={props.directDraft ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.directDraftChangedDisabled) props.onDirectDraftChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.collapseDrawerClickedDisabled) props.onCollapseDrawerClicked?.(); } }} {..._omit(props.directIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StageChromeView_input_e052179d_0", props.directIn?.className].filter(Boolean).join(" ")} />
                    <_dBtnTag aria-label="Sketch on canvas" data-testid="stage-direct-doodle-btn" title="Sketch on canvas for AI" type="button" onClick={() => { if (!props.toggleDoodleClickedDisabled) props.onToggleDoodleClicked?.(); }} disabled={Boolean(props.toggleDoodleClickedDisabled)} {..._omit(props.dBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_f689ac03_0", props.dBtn?.className].filter(Boolean).join(" ")}>
                      {props.dBtn?.children !== undefined ? props.dBtn.children : (<>
                        <icons.IconPencil $$scopeClassName="_pc_inst_c43916aa_0" size="sm" />
                      </>)}
                    </_dBtnTag>
                    <_pBtnTag aria-label="Drop comment pin" data-testid="stage-direct-pin-btn" title="Drop a spatial pin on canvas (C)" type="button" onClick={() => { if (!props.toggleCommentClickedDisabled) props.onToggleCommentClicked?.(); }} disabled={Boolean(props.toggleCommentClickedDisabled)} {..._omit(props.pBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_1c1357d7_0", props.pBtn?.className].filter(Boolean).join(" ")}>
                      {props.pBtn?.children !== undefined ? props.pBtn.children : (<>
                        <icons.IconComment $$scopeClassName="_pc_inst_654b460d_0" size="sm" />
                      </>)}
                    </_pBtnTag>
                    <_subBtnTag aria-label="Send to AI Designer" data-testid="stage-direct-submit" disabled={Boolean(props.directSubmitDisabled ?? false) || Boolean(props.directSubmitClickedDisabled)} title="Send to AI Designer (Enter)" type="button" onClick={() => { if (!props.directSubmitClickedDisabled) props.onDirectSubmitClicked?.(); }} {..._omit(props.subBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_a5b0eac9_0", props.subBtn?.className].filter(Boolean).join(" ")}>
                      {props.subBtn?.children !== undefined ? props.subBtn.children : (<>
                        <icons.IconSend $$scopeClassName="_pc_inst_67eb5d2d_0" size="xs" />
                      </>)}
                    </_subBtnTag>
                  </>)}
                </_promptRowTag>
              </>)}
            </_directDrawerTag>
            <_timelineDrawerTag data-testid="stage-timeline-pill" {..._omit(props.timelineDrawer as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_c87a76e8_0", props.timelineDrawer?.className].filter(Boolean).join(" ")}>
              {props.timelineDrawer?.children !== undefined ? props.timelineDrawer.children : (<>
                <_tlHeadTag {..._omit(props.tlHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_84a752ad_0", props.tlHead?.className].filter(Boolean).join(" ")}>
                  {props.tlHead?.children !== undefined ? props.tlHead.children : (<>
                    <_tlHeadLeftTag {..._omit(props.tlHeadLeft as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_8c74100a_0", props.tlHeadLeft?.className].filter(Boolean).join(" ")}>
                      {props.tlHeadLeft?.children !== undefined ? props.tlHeadLeft.children : (<>
                        <_tlScopeChipTag {..._omit(props.tlScopeChip as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_29e657f0_0", props.tlScopeChip?.className].filter(Boolean).join(" ")}>
                          {props.tlScopeChip?.children !== undefined ? props.tlScopeChip.children : (<>
                            <icons.IconMotion $$scopeClassName="_pc_inst_4a9faeca_0" size="xs" />
                            <_tlScopeLblTag {..._omit(props.tlScopeLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_7d436fbc_0", props.tlScopeLbl?.className].filter(Boolean).join(" ")}>
                              {props.tlScopeLbl?.children !== undefined ? props.tlScopeLbl.children : (<>
                                {props.timelineScopeLabel ?? "Scene"}
                              </>)}
                            </_tlScopeLblTag>
                          </>)}
                        </_tlScopeChipTag>
                        <_tlSelectTag aria-label="Select timeline track" data-testid="timeline-track-select" value={props.timelineSelectedId ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.timelineChoiceSelectedDisabled) props.onTimelineChoiceSelected?.(e.currentTarget.value); }} disabled={Boolean(props.timelineChoiceSelectedDisabled)} {..._omit(props.tlSelect as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_select_96268f4a_0", props.tlSelect?.className].filter(Boolean).join(" ")}>
                          {props.tlSelect?.children !== undefined ? props.tlSelect.children : (<>
                            {props.timelineChoicesSlot}
                          </>)}
                        </_tlSelectTag>
                        <_tlMarkersRowTag {..._omit(props.tlMarkersRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_0c5f311c_0", props.tlMarkersRow?.className].filter(Boolean).join(" ")}>
                          {props.tlMarkersRow?.children !== undefined ? props.tlMarkersRow.children : (<>
                            {props.timelineMarkersSlot}
                          </>)}
                        </_tlMarkersRowTag>
                      </>)}
                    </_tlHeadLeftTag>
                    <_tlHeadRightTag {..._omit(props.tlHeadRight as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_095d2f57_0", props.tlHeadRight?.className].filter(Boolean).join(" ")}>
                      {props.tlHeadRight?.children !== undefined ? props.tlHeadRight.children : (<>
                        <_tlLoopBtnTag data-testid="timeline-loop-toggle" title={props.timelineLoopTitle ?? "Playback loop mode"} type="button" onClick={() => { if (!props.timelineLoopCycledDisabled) props.onTimelineLoopCycled?.(); }} disabled={Boolean(props.timelineLoopCycledDisabled)} {..._omit(props.tlLoopBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_860fed9a_0", props.tlLoopBtn?.className].filter(Boolean).join(" ")}>
                          {props.tlLoopBtn?.children !== undefined ? props.tlLoopBtn.children : (<>
                            <icons.IconRepeat $$scopeClassName="_pc_inst_f4311336_0" size="xs" />
                            <_tlLoopLblTag {..._omit(props.tlLoopLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_3e08f447_0", props.tlLoopLbl?.className].filter(Boolean).join(" ")}>
                              {props.tlLoopLbl?.children !== undefined ? props.tlLoopLbl.children : (<>
                                {props.timelineLoopLabel ?? "Loop"}
                              </>)}
                            </_tlLoopLblTag>
                          </>)}
                        </_tlLoopBtnTag>
                        <_tlKfBtnTag data-testid="timeline-keyframe-toggle" title={props.timelineKeyframeTitle ?? "Add keyframe at current time"} type="button" onClick={() => { if (!props.timelineKeyframeToggledDisabled) props.onTimelineKeyframeToggled?.(); }} disabled={Boolean(props.timelineKeyframeToggledDisabled)} {..._omit(props.tlKfBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_f7c2d437_0", props.tlKfBtn?.className].filter(Boolean).join(" ")}>
                          {props.tlKfBtn?.children !== undefined ? props.tlKfBtn.children : (<>
                            {props.timelineKeyframeLabel ?? "+ Key"}
                          </>)}
                        </_tlKfBtnTag>
                        <_tAutoKeyTag data-testid="timeline-autokey-toggle" title="Toggle auto-keyframing" type="button" onClick={() => { if (!props.timelineAutoKeyClickedDisabled) props.onTimelineAutoKeyClicked?.(); }} disabled={Boolean(props.timelineAutoKeyClickedDisabled)} {..._omit(props.tAutoKey as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_d05d0212_0", props.tAutoKey?.className].filter(Boolean).join(" ")}>
                          {props.tAutoKey?.children !== undefined ? props.tAutoKey.children : (<>
                            Auto
                          </>)}
                        </_tAutoKeyTag>
                        <_tCloseTag aria-label="Collapse timeline" data-testid={props.timelineCollapseTestId ?? ""} title="Collapse timeline (Esc)" type="button" onClick={() => { if (!props.collapseDrawerClickedDisabled) props.onCollapseDrawerClicked?.(); }} disabled={Boolean(props.collapseDrawerClickedDisabled)} {..._omit(props.tClose as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_1553b760_0", props.tClose?.className].filter(Boolean).join(" ")}>
                          {props.tClose?.children !== undefined ? props.tClose.children : (<>
                            <icons.IconClose $$scopeClassName="_pc_inst_44e9f767_0" size="xs" />
                          </>)}
                        </_tCloseTag>
                      </>)}
                    </_tlHeadRightTag>
                  </>)}
                </_tlHeadTag>
                <_tlTransportRowTag {..._omit(props.tlTransportRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_6b19c2b0_0", props.tlTransportRow?.className].filter(Boolean).join(" ")}>
                  {props.tlTransportRow?.children !== undefined ? props.tlTransportRow.children : (<>
                    <_tPlayTag aria-label="Play or pause timeline" data-testid="timeline-play-toggle" title="Play / Pause timeline (Space)" type="button" onClick={() => { if (!props.timelinePlayClickedDisabled) props.onTimelinePlayClicked?.(); }} disabled={Boolean(props.timelinePlayClickedDisabled)} {..._omit(props.tPlay as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_50e5aa73_0", props.tPlay?.className].filter(Boolean).join(" ")}>
                      {props.tPlay?.children !== undefined ? props.tPlay.children : (<>
                        <_tlPlayGlyphTag {..._omit(props.tlPlayGlyph as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_f07f8ce4_0", props.tlPlayGlyph?.className].filter(Boolean).join(" ")}>
                          {props.tlPlayGlyph?.children !== undefined ? props.tlPlayGlyph.children : (<>
                            <icons.IconPlay $$scopeClassName="_pc_inst_193f1567_0" size="xs" />
                          </>)}
                        </_tlPlayGlyphTag>
                        <_tlPauseGlyphTag {..._omit(props.tlPauseGlyph as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_d2a875d4_0", props.tlPauseGlyph?.className].filter(Boolean).join(" ")}>
                          {props.tlPauseGlyph?.children !== undefined ? props.tlPauseGlyph.children : (<>
                            <icons.IconPause $$scopeClassName="_pc_inst_8ce61015_0" size="xs" />
                          </>)}
                        </_tlPauseGlyphTag>
                      </>)}
                    </_tPlayTag>
                    <_tTrackWellTag {..._omit(props.tTrackWell as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_abda1c5d_0", props.tTrackWell?.className].filter(Boolean).join(" ")}>
                      {props.tTrackWell?.children !== undefined ? props.tTrackWell.children : (<>
                        <_tRailTag {..._omit(props.tRail as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_5436dccf_0", props.tRail?.className].filter(Boolean).join(" ")}>
                          {props.tRail?.children !== undefined ? props.tRail.children : (<>
                            <_tFillTag {..._omit(props.tFill as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StageChromeView_div_66199dc6_0", props.tFill?.className].filter(Boolean).join(" ")} />
                          </>)}
                        </_tRailTag>
                        {props.timelineKeyframesSlot}
                        <_tScrubTag aria-label="Scrub timeline" data-testid="timeline-scrubber" max={props.timelineDurationStr ?? "1"} min="0" step="0.01" type="range" value={props.timelineTimeStr ?? "0"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.timelineScrubbedDisabled) props.onTimelineScrubbed?.(e.currentTarget.value); }} disabled={Boolean(props.timelineScrubbedDisabled)} {..._omit(props.tScrub as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StageChromeView_input_2294c95f_0", props.tScrub?.className].filter(Boolean).join(" ")} />
                        <_tHeadThumbTag aria-hidden="true" {..._omit(props.tHeadThumb as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StageChromeView_span_c2554688_0", props.tHeadThumb?.className].filter(Boolean).join(" ")} />
                      </>)}
                    </_tTrackWellTag>
                    <_tReadoutTag data-testid="timeline-readout" {..._omit(props.tReadout as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_5e0c82f7_0", props.tReadout?.className].filter(Boolean).join(" ")}>
                      {props.tReadout?.children !== undefined ? props.tReadout.children : (<>
                        {props.timelineReadout ?? "0.00s / 1.00s"}
                      </>)}
                    </_tReadoutTag>
                    <_tFrameReadoutTag {..._omit(props.tFrameReadout as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_bff3ddda_0", props.tFrameReadout?.className].filter(Boolean).join(" ")}>
                      {props.tFrameReadout?.children !== undefined ? props.tFrameReadout.children : (<>
                        {props.timelineFrameReadout ?? ""}
                      </>)}
                    </_tFrameReadoutTag>
                  </>)}
                </_tlTransportRowTag>
              </>)}
            </_timelineDrawerTag>
            <_canvasDrawerTag data-testid="dock-drawer-canvas" {..._omit(props.canvasDrawer as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_1d861af3_0", props.canvasDrawer?.className].filter(Boolean).join(" ")}>
              {props.canvasDrawer?.children !== undefined ? props.canvasDrawer.children : (<>
                <_toolsWrapTag {..._omit(props.toolsWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_b3a59659_0", props.toolsWrap?.className].filter(Boolean).join(" ")}>
                  {props.toolsWrap?.children !== undefined ? props.toolsWrap.children : (<>
                    {props.canvasToolsSlot}
                  </>)}
                </_toolsWrapTag>
                <_canvasSepTag aria-hidden="true" {..._omit(props.canvasSep as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StageChromeView_span_73b25be5_0", props.canvasSep?.className].filter(Boolean).join(" ")} />
                <_cCloseTag aria-label="Collapse tools" data-testid={props.canvasCollapseTestId ?? ""} title="Collapse tools (Esc)" type="button" onClick={() => { if (!props.collapseDrawerClickedDisabled) props.onCollapseDrawerClicked?.(); }} disabled={Boolean(props.collapseDrawerClickedDisabled)} {..._omit(props.cClose as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_6fe31ab0_0", props.cClose?.className].filter(Boolean).join(" ")}>
                  {props.cClose?.children !== undefined ? props.cClose.children : (<>
                    <icons.IconClose $$scopeClassName="_pc_inst_fea29ebf_0" size="xs" />
                  </>)}
                </_cCloseTag>
              </>)}
            </_canvasDrawerTag>
            <_tabBarTag data-testid="dock-tab-bar" {..._omit(props.tabBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_709a0a6a_0", props.tabBar?.className].filter(Boolean).join(" ")}>
              {props.tabBar?.children !== undefined ? props.tabBar.children : (<>
                <_lensesWrapTag aria-label="Control bar tabs" role="tablist" {..._omit(props.lensesWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_6f37abe3_0", props.lensesWrap?.className].filter(Boolean).join(" ")}>
                  {props.lensesWrap?.children !== undefined ? props.lensesWrap.children : (<>
                    {props.lensesSlot}
                  </>)}
                </_lensesWrapTag>
                <_fallbackPinBtnTag aria-label="Drop comment pin" data-testid="stage-comment-btn" title="Drop a comment pin on canvas (C)" type="button" onClick={() => { if (!props.toggleCommentClickedDisabled) props.onToggleCommentClicked?.(); }} disabled={Boolean(props.toggleCommentClickedDisabled)} {..._omit(props.fallbackPinBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_aa22b97b_0", props.fallbackPinBtn?.className].filter(Boolean).join(" ")}>
                  {props.fallbackPinBtn?.children !== undefined ? props.fallbackPinBtn.children : (<>
                    <icons.IconComment $$scopeClassName="_pc_inst_0fb4c801_0" size="sm" />
                  </>)}
                </_fallbackPinBtnTag>
                <_trPlayTag aria-label="Play or pause" title="Play / Pause" type="button" onClick={() => { if (!props.transportPlayClickedDisabled) props.onTransportPlayClicked?.(); }} disabled={Boolean(props.transportPlayClickedDisabled)} {..._omit(props.trPlay as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_bbc99620_0", props.trPlay?.className].filter(Boolean).join(" ")}>
                  {props.trPlay?.children !== undefined ? props.trPlay.children : (<>
                    <_trPlayGlyphTag {..._omit(props.trPlayGlyph as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_b777300b_0", props.trPlayGlyph?.className].filter(Boolean).join(" ")}>
                      {props.trPlayGlyph?.children !== undefined ? props.trPlayGlyph.children : (<>
                        <icons.IconPlay $$scopeClassName="_pc_inst_1bce3cc3_0" size="sm" />
                      </>)}
                    </_trPlayGlyphTag>
                    <_trPauseGlyphTag {..._omit(props.trPauseGlyph as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_b1aecadd_0", props.trPauseGlyph?.className].filter(Boolean).join(" ")}>
                      {props.trPauseGlyph?.children !== undefined ? props.trPauseGlyph.children : (<>
                        <icons.IconPause $$scopeClassName="_pc_inst_9202ae30_0" size="sm" />
                      </>)}
                    </_trPauseGlyphTag>
                  </>)}
                </_trPlayTag>
                <_trResetTag aria-label="Reset simulation" data-testid="transport-reset-sim" title="Reset simulation" type="button" onClick={() => { if (!props.transportResetClickedDisabled) props.onTransportResetClicked?.(); }} disabled={Boolean(props.transportResetClickedDisabled)} {..._omit(props.trReset as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_f320bc41_0", props.trReset?.className].filter(Boolean).join(" ")}>
                  {props.trReset?.children !== undefined ? props.trReset.children : (<>
                    <icons.IconUndo $$scopeClassName="_pc_inst_3d303c01_0" size="sm" />
                  </>)}
                </_trResetTag>
                <_sepZoomTag aria-hidden="true" {..._omit(props.sepZoom as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_StageChromeView_span_519c5adf_0", props.sepZoom?.className].filter(Boolean).join(" ")} />
                <_zoomGroupTag aria-label="Zoom" role="group" {..._omit(props.zoomGroup as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_div_ada75d8f_0", props.zoomGroup?.className].filter(Boolean).join(" ")}>
                  {props.zoomGroup?.children !== undefined ? props.zoomGroup.children : (<>
                    <_zOutTag aria-label="Zoom out" data-testid="zoom-out" title="Zoom out (⌘-)" type="button" onClick={() => { if (!props.zoomOutClickedDisabled) props.onZoomOutClicked?.(); }} disabled={Boolean(props.zoomOutClickedDisabled)} {..._omit(props.zOut as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_15b045e8_0", props.zOut?.className].filter(Boolean).join(" ")}>
                      {props.zOut?.children !== undefined ? props.zOut.children : (<>
                        <icons.IconMinus $$scopeClassName="_pc_inst_cd3aaa4e_0" size="xs" />
                      </>)}
                    </_zOutTag>
                    <_zPctTag data-testid="zoom-pct" title="Reset zoom (⌘0)" type="button" onClick={() => { if (!props.zoomResetClickedDisabled) props.onZoomResetClicked?.(); }} disabled={Boolean(props.zoomResetClickedDisabled)} {..._omit(props.zPct as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_eb553b1b_0", props.zPct?.className].filter(Boolean).join(" ")}>
                      {props.zPct?.children !== undefined ? props.zPct.children : (<>
                        {props.zoomText ?? "100%"}
                      </>)}
                    </_zPctTag>
                    <_zInTag aria-label="Zoom in" data-testid="zoom-in" title="Zoom in (⌘+)" type="button" onClick={() => { if (!props.zoomInClickedDisabled) props.onZoomInClicked?.(); }} disabled={Boolean(props.zoomInClickedDisabled)} {..._omit(props.zIn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_button_b0b09abb_0", props.zIn?.className].filter(Boolean).join(" ")}>
                      {props.zIn?.children !== undefined ? props.zIn.children : (<>
                        <icons.IconPlus $$scopeClassName="_pc_inst_baa0045e_0" size="xs" />
                      </>)}
                    </_zInTag>
                  </>)}
                </_zoomGroupTag>
                <_telemElTag {..._omit(props.telemEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StageChromeView_span_c0ec3e8e_0", props.telemEl?.className].filter(Boolean).join(" ")}>
                  {props.telemEl?.children !== undefined ? props.telemEl.children : (<>
                    {props.telemetryText ?? ""}
                  </>)}
                </_telemElTag>
              </>)}
            </_tabBarTag>
          </>)}
        </_dockShellTag>
      </>)}
    </_rootTag>
  );
});

export type StageChromeViewProps = BaseStageChromeViewProps;
export const StageChromeView = React.memo(_StageChromeView);

