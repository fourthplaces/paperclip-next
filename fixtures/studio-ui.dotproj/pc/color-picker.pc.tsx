import React from "react";
import "./tokens.pc.css";
import "./color-picker.pc.css";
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

export type BaseColorPickerTriggerProps = {
  label?: string;
  testId?: string;
  titleText?: string;
  isToken?: boolean;
  rainbowDot?: boolean;
  hovered?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  labelText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  swatchFill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  swatchWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  triggerBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "clickedDisabled" | "hovered" | "isToken" | "label" | "labelText" | "onClicked" | "pcStyle" | "rainbowDot" | "root" | "style" | "swatchFill" | "swatchWrap" | "testId" | "titleText" | "triggerBtn"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ColorPickerTrigger = React.forwardRef<HTMLElement, BaseColorPickerTriggerProps>(function _ColorPickerTrigger(props, ref) {
  const _labelTextTag = (props.labelText?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _swatchFillTag = (props.swatchFill?.as ?? "span") as React.ElementType;
  const _swatchWrapTag = (props.swatchWrap?.as ?? "span") as React.ElementType;
  const _triggerBtnTag = (props.triggerBtn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_ColorPickerTrigger_div_0c27961d_0", props.isToken ? "v-isToken" : "", props.rainbowDot ? "v-rainbowDot" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clickedDisabled", "hovered", "isToken", "label", "labelText", "onClicked", "pcStyle", "rainbowDot", "root", "style", "swatchFill", "swatchWrap", "testId", "titleText", "triggerBtn"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_triggerBtnTag aria-haspopup="dialog" aria-label={props.titleText ?? "Color"} data-testid={props.testId ?? ""} title={props.titleText ?? "Color"} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props.triggerBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerTrigger_button_110d6952_0", props.triggerBtn?.className].filter(Boolean).join(" ")}>
          {props.triggerBtn?.children !== undefined ? props.triggerBtn.children : (<>
            <_swatchWrapTag {..._omit(props.swatchWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerTrigger_span_66900c8a_0", props.swatchWrap?.className].filter(Boolean).join(" ")}>
              {props.swatchWrap?.children !== undefined ? props.swatchWrap.children : (<>
                <_swatchFillTag {..._omit(props.swatchFill as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ColorPickerTrigger_span_4bf289a6_0", props.swatchFill?.className].filter(Boolean).join(" ")} />
              </>)}
            </_swatchWrapTag>
            <_labelTextTag {..._omit(props.labelText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerTrigger_span_2839a4a3_0", props.labelText?.className].filter(Boolean).join(" ")}>
              {props.labelText?.children !== undefined ? props.labelText.children : (<>
                {props.label ?? "#85aed1"}
              </>)}
            </_labelTextTag>
          </>)}
        </_triggerBtnTag>
      </>)}
    </_rootTag>
  );
});

export type ColorPickerTriggerProps = BaseColorPickerTriggerProps;
export const ColorPickerTrigger = React.memo(_ColorPickerTrigger);

export type BaseColorPickerBackdropProps = {
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "clickedDisabled" | "onClicked" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ColorPickerBackdrop = React.forwardRef<HTMLElement, BaseColorPickerBackdropProps>(function _ColorPickerBackdrop(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_ColorPickerBackdrop_div_eb1b1c57_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clickedDisabled", "onClicked", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }} />
  );
});

export type ColorPickerBackdropProps = BaseColorPickerBackdropProps;
export const ColorPickerBackdrop = React.memo(_ColorPickerBackdrop);

export type BaseColorPickerGradStopHandleProps = {
  titleText?: string;
  active?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "pcStyle" | "root" | "style" | "titleText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ColorPickerGradStopHandle = React.forwardRef<HTMLButtonElement, BaseColorPickerGradStopHandleProps>(function _ColorPickerGradStopHandle(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_ColorPickerGradStopHandle_button_febffc88_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} title={props.titleText ?? ""} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "pcStyle", "root", "style", "titleText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }} />
  );
});

export type ColorPickerGradStopHandleProps = BaseColorPickerGradStopHandleProps;
export const ColorPickerGradStopHandle = React.memo(_ColorPickerGradStopHandle);

export type BaseColorPickerSwatchBtnProps = {
  titleText?: string;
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
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "clickedDisabled" | "hovered" | "onClicked" | "pcStyle" | "root" | "selected" | "style" | "titleText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ColorPickerSwatchBtn = React.forwardRef<HTMLButtonElement, BaseColorPickerSwatchBtnProps>(function _ColorPickerSwatchBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_ColorPickerSwatchBtn_button_6b7136a2_0", props.selected ? "v-selected" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} title={props.titleText ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clickedDisabled", "hovered", "onClicked", "pcStyle", "root", "selected", "style", "titleText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }} />
  );
});

export type ColorPickerSwatchBtnProps = BaseColorPickerSwatchBtnProps;
export const ColorPickerSwatchBtn = React.memo(_ColorPickerSwatchBtn);

export type BaseColorPickerPopoverProps = {
  leftPx?: number;
  topPx?: number;
  titleText?: string;
  ariaLabel?: string;
  formatLabel?: string;
  textTestId?: string;
  contrastText?: string;
  saveButtonLabel?: string;
  glassBlurLabel?: string;
  showModeTabs?: boolean;
  allowGradient?: boolean;
  allowGlass?: boolean;
  modeSolid?: boolean;
  modeGradient?: boolean;
  modeGlass?: boolean;
  showEyedropper?: boolean;
  showGradAngle?: boolean;
  showRemoveStop?: boolean;
  showSnapAa?: boolean;
  hasSwatches?: boolean;
  hasTokenSwatches?: boolean;
  showSaveToken?: boolean;
  savingToken?: boolean;
  onModeSolidClicked?: () => void;
  modeSolidClickedDisabled?: boolean;
  onModeGradientClicked?: () => void;
  modeGradientClickedDisabled?: boolean;
  onModeGlassClicked?: () => void;
  modeGlassClickedDisabled?: boolean;
  onEyedropperClicked?: () => void;
  eyedropperClickedDisabled?: boolean;
  onCloseClicked?: () => void;
  closeClickedDisabled?: boolean;
  onRemoveStopClicked?: () => void;
  removeStopClickedDisabled?: boolean;
  onFormatCycled?: () => void;
  formatCycledDisabled?: boolean;
  onSnapAaClicked?: () => void;
  snapAaClickedDisabled?: boolean;
  onSaveOpenClicked?: () => void;
  saveOpenClickedDisabled?: boolean;
  onSaveConfirmClicked?: () => void;
  saveConfirmClickedDisabled?: boolean;
  aaPath?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  aaSvg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  alphaBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.LabelHTMLAttributes<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>;
  alphaGrad?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  alphaInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  alphaThumb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  alphaTrack?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  blackGrad?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  closeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  closeIcon?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconClose>>;
  contrastLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  contrastRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  eyeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  eyeIcon?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconPipette>>;
  formatBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  glassBlurRange?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  glassBlurVal?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  glassHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  glassLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  glassSection?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gradAngleInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  gradBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gradControls?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  gradKindSelect?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SelectHTMLAttributes<HTMLSelectElement> & React.RefAttributes<HTMLSelectElement>;
  gradSection?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  headTools?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  hueThumb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  hueTrack?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modeGlassBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  modeGradBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  modeGroup?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modeSolidBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  optConic?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  optLinear?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  optRadial?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pctSign?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  removeStopBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  saveConfirmBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  saveOpenBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  saveRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  saveTokenInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  saveTokenWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  snapBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  svBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  svThumb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  swatchesGrid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  textInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  title?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tokenSwatchesGrid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  valRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  whiteGrad?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "aaPath" | "aaSvg" | "allowGlass" | "allowGradient" | "alphaBox" | "alphaGrad" | "alphaInput" | "alphaThumb" | "alphaTrack" | "ariaLabel" | "blackGrad" | "children" | "className" | "closeBtn" | "closeClickedDisabled" | "closeIcon" | "contrastLbl" | "contrastRow" | "contrastText" | "eyeBtn" | "eyeIcon" | "eyedropperClickedDisabled" | "formatBtn" | "formatCycledDisabled" | "formatLabel" | "glassBlurLabel" | "glassBlurRange" | "glassBlurVal" | "glassHead" | "glassLbl" | "glassSection" | "gradAngleInput" | "gradBar" | "gradControls" | "gradKindSelect" | "gradSection" | "hasSwatches" | "hasTokenSwatches" | "head" | "headTools" | "hueThumb" | "hueTrack" | "leftPx" | "modeGlass" | "modeGlassBtn" | "modeGlassClickedDisabled" | "modeGradBtn" | "modeGradient" | "modeGradientClickedDisabled" | "modeGroup" | "modeSolid" | "modeSolidBtn" | "modeSolidClickedDisabled" | "onCloseClicked" | "onEyedropperClicked" | "onFormatCycled" | "onModeGlassClicked" | "onModeGradientClicked" | "onModeSolidClicked" | "onRemoveStopClicked" | "onSaveConfirmClicked" | "onSaveOpenClicked" | "onSnapAaClicked" | "optConic" | "optLinear" | "optRadial" | "pcStyle" | "pctSign" | "removeStopBtn" | "removeStopClickedDisabled" | "root" | "saveButtonLabel" | "saveConfirmBtn" | "saveConfirmClickedDisabled" | "saveOpenBtn" | "saveOpenClickedDisabled" | "saveRow" | "saveTokenInput" | "saveTokenWrap" | "savingToken" | "showEyedropper" | "showGradAngle" | "showModeTabs" | "showRemoveStop" | "showSaveToken" | "showSnapAa" | "snapAaClickedDisabled" | "snapBtn" | "style" | "svBox" | "svThumb" | "swatchesGrid" | "textInput" | "textTestId" | "title" | "titleText" | "tokenSwatchesGrid" | "topPx" | "valRow" | "whiteGrad"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ColorPickerPopover = React.forwardRef<HTMLElement, BaseColorPickerPopoverProps>(function _ColorPickerPopover(props, ref) {
  const _aaPathTag = (props.aaPath?.as ?? "path") as React.ElementType;
  const _aaSvgTag = (props.aaSvg?.as ?? "svg") as React.ElementType;
  const _alphaBoxTag = (props.alphaBox?.as ?? "label") as React.ElementType;
  const _alphaGradTag = (props.alphaGrad?.as ?? "div") as React.ElementType;
  const _alphaInputTag = (props.alphaInput?.as ?? "input") as React.ElementType;
  const _alphaThumbTag = (props.alphaThumb?.as ?? "div") as React.ElementType;
  const _alphaTrackTag = (props.alphaTrack?.as ?? "div") as React.ElementType;
  const _blackGradTag = (props.blackGrad?.as ?? "div") as React.ElementType;
  const _closeBtnTag = (props.closeBtn?.as ?? "button") as React.ElementType;
  const _contrastLblTag = (props.contrastLbl?.as ?? "span") as React.ElementType;
  const _contrastRowTag = (props.contrastRow?.as ?? "div") as React.ElementType;
  const _eyeBtnTag = (props.eyeBtn?.as ?? "button") as React.ElementType;
  const _formatBtnTag = (props.formatBtn?.as ?? "button") as React.ElementType;
  const _glassBlurRangeTag = (props.glassBlurRange?.as ?? "input") as React.ElementType;
  const _glassBlurValTag = (props.glassBlurVal?.as ?? "span") as React.ElementType;
  const _glassHeadTag = (props.glassHead?.as ?? "div") as React.ElementType;
  const _glassLblTag = (props.glassLbl?.as ?? "span") as React.ElementType;
  const _glassSectionTag = (props.glassSection?.as ?? "div") as React.ElementType;
  const _gradAngleInputTag = (props.gradAngleInput?.as ?? "input") as React.ElementType;
  const _gradBarTag = (props.gradBar?.as ?? "div") as React.ElementType;
  const _gradControlsTag = (props.gradControls?.as ?? "div") as React.ElementType;
  const _gradKindSelectTag = (props.gradKindSelect?.as ?? "select") as React.ElementType;
  const _gradSectionTag = (props.gradSection?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _headToolsTag = (props.headTools?.as ?? "div") as React.ElementType;
  const _hueThumbTag = (props.hueThumb?.as ?? "div") as React.ElementType;
  const _hueTrackTag = (props.hueTrack?.as ?? "div") as React.ElementType;
  const _modeGlassBtnTag = (props.modeGlassBtn?.as ?? "button") as React.ElementType;
  const _modeGradBtnTag = (props.modeGradBtn?.as ?? "button") as React.ElementType;
  const _modeGroupTag = (props.modeGroup?.as ?? "div") as React.ElementType;
  const _modeSolidBtnTag = (props.modeSolidBtn?.as ?? "button") as React.ElementType;
  const _optConicTag = (props.optConic?.as ?? "option") as React.ElementType;
  const _optLinearTag = (props.optLinear?.as ?? "option") as React.ElementType;
  const _optRadialTag = (props.optRadial?.as ?? "option") as React.ElementType;
  const _pctSignTag = (props.pctSign?.as ?? "span") as React.ElementType;
  const _removeStopBtnTag = (props.removeStopBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _saveConfirmBtnTag = (props.saveConfirmBtn?.as ?? "button") as React.ElementType;
  const _saveOpenBtnTag = (props.saveOpenBtn?.as ?? "button") as React.ElementType;
  const _saveRowTag = (props.saveRow?.as ?? "div") as React.ElementType;
  const _saveTokenInputTag = (props.saveTokenInput?.as ?? "input") as React.ElementType;
  const _saveTokenWrapTag = (props.saveTokenWrap?.as ?? "div") as React.ElementType;
  const _snapBtnTag = (props.snapBtn?.as ?? "button") as React.ElementType;
  const _svBoxTag = (props.svBox?.as ?? "div") as React.ElementType;
  const _svThumbTag = (props.svThumb?.as ?? "div") as React.ElementType;
  const _swatchesGridTag = (props.swatchesGrid?.as ?? "div") as React.ElementType;
  const _textInputTag = (props.textInput?.as ?? "input") as React.ElementType;
  const _titleTag = (props.title?.as ?? "span") as React.ElementType;
  const _tokenSwatchesGridTag = (props.tokenSwatchesGrid?.as ?? "div") as React.ElementType;
  const _valRowTag = (props.valRow?.as ?? "div") as React.ElementType;
  const _whiteGradTag = (props.whiteGrad?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_ColorPickerPopover_div_322d5308_0", props.showModeTabs ? "v-showModeTabs" : "", props.allowGradient ? "v-allowGradient" : "", props.allowGlass ? "v-allowGlass" : "", props.modeSolid ? "v-modeSolid" : "", props.modeGradient ? "v-modeGradient" : "", props.modeGlass ? "v-modeGlass" : "", props.showEyedropper ? "v-showEyedropper" : "", props.showGradAngle ? "v-showGradAngle" : "", props.showRemoveStop ? "v-showRemoveStop" : "", props.showSnapAa ? "v-showSnapAa" : "", props.hasSwatches ? "v-hasSwatches" : "", props.hasTokenSwatches ? "v-hasTokenSwatches" : "", props.showSaveToken ? "v-showSaveToken" : "", props.savingToken ? "v-savingToken" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.leftPx !== undefined ? { "--pc-leftPx": props.leftPx } : {}),
    ...(props.topPx !== undefined ? { "--pc-topPx": props.topPx } : {}),
    ...props.root?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-label={props.ariaLabel ?? "Color picker"} data-testid="color-picker-popover" role="dialog" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "aaPath", "aaSvg", "allowGlass", "allowGradient", "alphaBox", "alphaGrad", "alphaInput", "alphaThumb", "alphaTrack", "ariaLabel", "blackGrad", "children", "className", "closeBtn", "closeClickedDisabled", "closeIcon", "contrastLbl", "contrastRow", "contrastText", "eyeBtn", "eyeIcon", "eyedropperClickedDisabled", "formatBtn", "formatCycledDisabled", "formatLabel", "glassBlurLabel", "glassBlurRange", "glassBlurVal", "glassHead", "glassLbl", "glassSection", "gradAngleInput", "gradBar", "gradControls", "gradKindSelect", "gradSection", "hasSwatches", "hasTokenSwatches", "head", "headTools", "hueThumb", "hueTrack", "leftPx", "modeGlass", "modeGlassBtn", "modeGlassClickedDisabled", "modeGradBtn", "modeGradient", "modeGradientClickedDisabled", "modeGroup", "modeSolid", "modeSolidBtn", "modeSolidClickedDisabled", "onCloseClicked", "onEyedropperClicked", "onFormatCycled", "onModeGlassClicked", "onModeGradientClicked", "onModeSolidClicked", "onRemoveStopClicked", "onSaveConfirmClicked", "onSaveOpenClicked", "onSnapAaClicked", "optConic", "optLinear", "optRadial", "pcStyle", "pctSign", "removeStopBtn", "removeStopClickedDisabled", "root", "saveButtonLabel", "saveConfirmBtn", "saveConfirmClickedDisabled", "saveOpenBtn", "saveOpenClickedDisabled", "saveRow", "saveTokenInput", "saveTokenWrap", "savingToken", "showEyedropper", "showGradAngle", "showModeTabs", "showRemoveStop", "showSaveToken", "showSnapAa", "snapAaClickedDisabled", "snapBtn", "style", "svBox", "svThumb", "swatchesGrid", "textInput", "textTestId", "title", "titleText", "tokenSwatchesGrid", "topPx", "valRow", "whiteGrad"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_div_65e61e17_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_titleTag {..._omit(props.title as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_span_7e217d80_0", props.title?.className].filter(Boolean).join(" ")}>
              {props.title?.children !== undefined ? props.title.children : (<>
                {props.titleText ?? "Color"}
              </>)}
            </_titleTag>
            <_headToolsTag {..._omit(props.headTools as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_div_2d91e98e_0", props.headTools?.className].filter(Boolean).join(" ")}>
              {props.headTools?.children !== undefined ? props.headTools.children : (<>
                <_modeGroupTag {..._omit(props.modeGroup as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_div_98674452_0", props.modeGroup?.className].filter(Boolean).join(" ")}>
                  {props.modeGroup?.children !== undefined ? props.modeGroup.children : (<>
                    <_modeSolidBtnTag type="button" onClick={() => { if (!props.modeSolidClickedDisabled) props.onModeSolidClicked?.(); }} disabled={Boolean(props.modeSolidClickedDisabled)} {..._omit(props.modeSolidBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_button_8479b3de_0", props.modeSolidBtn?.className].filter(Boolean).join(" ")}>
                      {props.modeSolidBtn?.children !== undefined ? props.modeSolidBtn.children : (<>
                        Solid
                      </>)}
                    </_modeSolidBtnTag>
                    <_modeGradBtnTag type="button" onClick={() => { if (!props.modeGradientClickedDisabled) props.onModeGradientClicked?.(); }} disabled={Boolean(props.modeGradientClickedDisabled)} {..._omit(props.modeGradBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_button_55f2b2e9_0", props.modeGradBtn?.className].filter(Boolean).join(" ")}>
                      {props.modeGradBtn?.children !== undefined ? props.modeGradBtn.children : (<>
                        Grad
                      </>)}
                    </_modeGradBtnTag>
                    <_modeGlassBtnTag type="button" onClick={() => { if (!props.modeGlassClickedDisabled) props.onModeGlassClicked?.(); }} disabled={Boolean(props.modeGlassClickedDisabled)} {..._omit(props.modeGlassBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_button_dd05af1f_0", props.modeGlassBtn?.className].filter(Boolean).join(" ")}>
                      {props.modeGlassBtn?.children !== undefined ? props.modeGlassBtn.children : (<>
                        Glass
                      </>)}
                    </_modeGlassBtnTag>
                  </>)}
                </_modeGroupTag>
                <_eyeBtnTag aria-label="Eyedropper" title="Eyedropper" type="button" onClick={() => { if (!props.eyedropperClickedDisabled) props.onEyedropperClicked?.(); }} disabled={Boolean(props.eyedropperClickedDisabled)} {..._omit(props.eyeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_button_0f20f46e_0", props.eyeBtn?.className].filter(Boolean).join(" ")}>
                  {props.eyeBtn?.children !== undefined ? props.eyeBtn.children : (<>
                    <icons.IconPipette $$scopeClassName="_pc_inst_510174cc_0" size="xs" {..._omit(props.eyeIcon as Record<string, unknown> | undefined, ["as", "className"])} className={props.eyeIcon?.className} />
                  </>)}
                </_eyeBtnTag>
                <_closeBtnTag aria-label="Close color picker" title="Close (Esc)" type="button" onClick={() => { if (!props.closeClickedDisabled) props.onCloseClicked?.(); }} disabled={Boolean(props.closeClickedDisabled)} {..._omit(props.closeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_button_291a96f1_0", props.closeBtn?.className].filter(Boolean).join(" ")}>
                  {props.closeBtn?.children !== undefined ? props.closeBtn.children : (<>
                    <icons.IconClose $$scopeClassName="_pc_inst_a6744d8c_0" size="xs" {..._omit(props.closeIcon as Record<string, unknown> | undefined, ["as", "className"])} className={props.closeIcon?.className} />
                  </>)}
                </_closeBtnTag>
              </>)}
            </_headToolsTag>
          </>)}
        </_headTag>
        <_glassSectionTag {..._omit(props.glassSection as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_div_500326b2_0", props.glassSection?.className].filter(Boolean).join(" ")}>
          {props.glassSection?.children !== undefined ? props.glassSection.children : (<>
            <_glassHeadTag {..._omit(props.glassHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_div_ac600059_0", props.glassHead?.className].filter(Boolean).join(" ")}>
              {props.glassHead?.children !== undefined ? props.glassHead.children : (<>
                <_glassLblTag {..._omit(props.glassLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_span_c1bacb9c_0", props.glassLbl?.className].filter(Boolean).join(" ")}>
                  {props.glassLbl?.children !== undefined ? props.glassLbl.children : (<>
                    Backdrop Blur
                  </>)}
                </_glassLblTag>
                <_glassBlurValTag {..._omit(props.glassBlurVal as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_span_3116edd2_0", props.glassBlurVal?.className].filter(Boolean).join(" ")}>
                  {props.glassBlurVal?.children !== undefined ? props.glassBlurVal.children : (<>
                    {props.glassBlurLabel ?? "16px"}
                  </>)}
                </_glassBlurValTag>
              </>)}
            </_glassHeadTag>
            <_glassBlurRangeTag aria-label="Glass blur" max="48" min="0" step="1" type="range" {..._omit(props.glassBlurRange as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ColorPickerPopover_input_b6e3f486_0", props.glassBlurRange?.className].filter(Boolean).join(" ")} />
          </>)}
        </_glassSectionTag>
        <_gradSectionTag {..._omit(props.gradSection as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_div_dd6ded94_0", props.gradSection?.className].filter(Boolean).join(" ")}>
          {props.gradSection?.children !== undefined ? props.gradSection.children : (<>
            <_gradControlsTag {..._omit(props.gradControls as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_div_f42aa8a1_0", props.gradControls?.className].filter(Boolean).join(" ")}>
              {props.gradControls?.children !== undefined ? props.gradControls.children : (<>
                <_gradKindSelectTag aria-label="Gradient kind" {..._omit(props.gradKindSelect as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_select_e18abf3e_0", props.gradKindSelect?.className].filter(Boolean).join(" ")}>
                  {props.gradKindSelect?.children !== undefined ? props.gradKindSelect.children : (<>
                    <_optLinearTag value="linear" {..._omit(props.optLinear as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_option_4dc47364_0", props.optLinear?.className].filter(Boolean).join(" ")}>
                      {props.optLinear?.children !== undefined ? props.optLinear.children : (<>
                        Linear
                      </>)}
                    </_optLinearTag>
                    <_optRadialTag value="radial" {..._omit(props.optRadial as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_option_8d49f1aa_0", props.optRadial?.className].filter(Boolean).join(" ")}>
                      {props.optRadial?.children !== undefined ? props.optRadial.children : (<>
                        Radial
                      </>)}
                    </_optRadialTag>
                    <_optConicTag value="conic" {..._omit(props.optConic as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_option_d19d85e3_0", props.optConic?.className].filter(Boolean).join(" ")}>
                      {props.optConic?.children !== undefined ? props.optConic.children : (<>
                        Conic
                      </>)}
                    </_optConicTag>
                  </>)}
                </_gradKindSelectTag>
                <_gradAngleInputTag aria-label="Gradient angle" title="Angle (deg)" type="number" {..._omit(props.gradAngleInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ColorPickerPopover_input_54330437_0", props.gradAngleInput?.className].filter(Boolean).join(" ")} />
                <_removeStopBtnTag title="Remove active stop" type="button" onClick={() => { if (!props.removeStopClickedDisabled) props.onRemoveStopClicked?.(); }} disabled={Boolean(props.removeStopClickedDisabled)} {..._omit(props.removeStopBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_button_c6eb8e64_0", props.removeStopBtn?.className].filter(Boolean).join(" ")}>
                  {props.removeStopBtn?.children !== undefined ? props.removeStopBtn.children : (<>
                    Remove stop
                  </>)}
                </_removeStopBtnTag>
              </>)}
            </_gradControlsTag>
            <_gradBarTag title="Click bar to add stop; drag handles to reposition" {..._omit(props.gradBar as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ColorPickerPopover_div_38393b38_0", props.gradBar?.className].filter(Boolean).join(" ")} />
          </>)}
        </_gradSectionTag>
        <_svBoxTag {..._omit(props.svBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_div_cf744231_0", props.svBox?.className].filter(Boolean).join(" ")}>
          {props.svBox?.children !== undefined ? props.svBox.children : (<>
            <_whiteGradTag {..._omit(props.whiteGrad as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ColorPickerPopover_div_06c3acb6_0", props.whiteGrad?.className].filter(Boolean).join(" ")} />
            <_blackGradTag {..._omit(props.blackGrad as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ColorPickerPopover_div_5c4f8bdc_0", props.blackGrad?.className].filter(Boolean).join(" ")} />
            <_aaSvgTag preserveAspectRatio="none" viewBox="0 0 100 100" {..._omit(props.aaSvg as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_svg_559aa75e_0", props.aaSvg?.className].filter(Boolean).join(" ")}>
              {props.aaSvg?.children !== undefined ? props.aaSvg.children : (<>
                <_aaPathTag d="" fill="none" stroke="rgba(255,255,255,0.78)" stroke-dasharray="3 2" stroke-width="1.4" {..._omit(props.aaPath as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ColorPickerPopover_path_77b0acdc_0", props.aaPath?.className].filter(Boolean).join(" ")} />
              </>)}
            </_aaSvgTag>
            <_svThumbTag {..._omit(props.svThumb as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ColorPickerPopover_div_dc5a51bc_0", props.svThumb?.className].filter(Boolean).join(" ")} />
          </>)}
        </_svBoxTag>
        <_hueTrackTag aria-label="Hue" aria-valuemax="360" aria-valuemin="0" role="slider" {..._omit(props.hueTrack as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_div_c840f73c_0", props.hueTrack?.className].filter(Boolean).join(" ")}>
          {props.hueTrack?.children !== undefined ? props.hueTrack.children : (<>
            <_hueThumbTag {..._omit(props.hueThumb as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ColorPickerPopover_div_926b7165_0", props.hueThumb?.className].filter(Boolean).join(" ")} />
          </>)}
        </_hueTrackTag>
        <_alphaTrackTag aria-label="Opacity" aria-valuemax="100" aria-valuemin="0" role="slider" {..._omit(props.alphaTrack as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_div_dcfbac9e_0", props.alphaTrack?.className].filter(Boolean).join(" ")}>
          {props.alphaTrack?.children !== undefined ? props.alphaTrack.children : (<>
            <_alphaGradTag {..._omit(props.alphaGrad as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ColorPickerPopover_div_2995d4c2_0", props.alphaGrad?.className].filter(Boolean).join(" ")} />
            <_alphaThumbTag {..._omit(props.alphaThumb as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ColorPickerPopover_div_e0dbf352_0", props.alphaThumb?.className].filter(Boolean).join(" ")} />
          </>)}
        </_alphaTrackTag>
        <_valRowTag {..._omit(props.valRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_div_c6afed6c_0", props.valRow?.className].filter(Boolean).join(" ")}>
          {props.valRow?.children !== undefined ? props.valRow.children : (<>
            <_textInputTag data-testid={props.textTestId ?? ""} type="text" {..._omit(props.textInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ColorPickerPopover_input_751467e9_0", props.textInput?.className].filter(Boolean).join(" ")} />
            <_alphaBoxTag {..._omit(props.alphaBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_label_a2184593_0", props.alphaBox?.className].filter(Boolean).join(" ")}>
              {props.alphaBox?.children !== undefined ? props.alphaBox.children : (<>
                <_alphaInputTag aria-label="Alpha percent" inputmode="numeric" type="text" {..._omit(props.alphaInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ColorPickerPopover_input_d12e97ed_0", props.alphaInput?.className].filter(Boolean).join(" ")} />
                <_pctSignTag {..._omit(props.pctSign as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_span_d14bd9c1_0", props.pctSign?.className].filter(Boolean).join(" ")}>
                  {props.pctSign?.children !== undefined ? props.pctSign.children : (<>
                    %
                  </>)}
                </_pctSignTag>
              </>)}
            </_alphaBoxTag>
            <_formatBtnTag title="Cycle color format (HEX / RGB / HSL / OKLCH)" type="button" onClick={() => { if (!props.formatCycledDisabled) props.onFormatCycled?.(); }} disabled={Boolean(props.formatCycledDisabled)} {..._omit(props.formatBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_button_5ec8f2db_0", props.formatBtn?.className].filter(Boolean).join(" ")}>
              {props.formatBtn?.children !== undefined ? props.formatBtn.children : (<>
                {props.formatLabel ?? "HEX"}
              </>)}
            </_formatBtnTag>
          </>)}
        </_valRowTag>
        <_contrastRowTag {..._omit(props.contrastRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_div_93c98ab5_0", props.contrastRow?.className].filter(Boolean).join(" ")}>
          {props.contrastRow?.children !== undefined ? props.contrastRow.children : (<>
            <_contrastLblTag {..._omit(props.contrastLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_span_409b3a8c_0", props.contrastLbl?.className].filter(Boolean).join(" ")}>
              {props.contrastLbl?.children !== undefined ? props.contrastLbl.children : (<>
                {props.contrastText ?? ""}
              </>)}
            </_contrastLblTag>
            <_snapBtnTag title="Snap lightness to meet WCAG AA (4.5:1)" type="button" onClick={() => { if (!props.snapAaClickedDisabled) props.onSnapAaClicked?.(); }} disabled={Boolean(props.snapAaClickedDisabled)} {..._omit(props.snapBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_button_9184ebf0_0", props.snapBtn?.className].filter(Boolean).join(" ")}>
              {props.snapBtn?.children !== undefined ? props.snapBtn.children : (<>
                Snap AA
              </>)}
            </_snapBtnTag>
          </>)}
        </_contrastRowTag>
        <_swatchesGridTag {..._omit(props.swatchesGrid as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ColorPickerPopover_div_bd0a0e3d_0", props.swatchesGrid?.className].filter(Boolean).join(" ")} />
        <_tokenSwatchesGridTag {..._omit(props.tokenSwatchesGrid as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ColorPickerPopover_div_d33106ce_0", props.tokenSwatchesGrid?.className].filter(Boolean).join(" ")} />
        <_saveTokenWrapTag {..._omit(props.saveTokenWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_div_a1516f31_0", props.saveTokenWrap?.className].filter(Boolean).join(" ")}>
          {props.saveTokenWrap?.children !== undefined ? props.saveTokenWrap.children : (<>
            <_saveOpenBtnTag type="button" onClick={() => { if (!props.saveOpenClickedDisabled) props.onSaveOpenClicked?.(); }} disabled={Boolean(props.saveOpenClickedDisabled)} {..._omit(props.saveOpenBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_button_f88e11a5_0", props.saveOpenBtn?.className].filter(Boolean).join(" ")}>
              {props.saveOpenBtn?.children !== undefined ? props.saveOpenBtn.children : (<>
                {props.saveButtonLabel ?? "+ Save as token"}
              </>)}
            </_saveOpenBtnTag>
            <_saveRowTag {..._omit(props.saveRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_div_ac4d6aa0_0", props.saveRow?.className].filter(Boolean).join(" ")}>
              {props.saveRow?.children !== undefined ? props.saveRow.children : (<>
                <_saveTokenInputTag placeholder="tokenName" type="text" {..._omit(props.saveTokenInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ColorPickerPopover_input_e9bef3e2_0", props.saveTokenInput?.className].filter(Boolean).join(" ")} />
                <_saveConfirmBtnTag type="button" onClick={() => { if (!props.saveConfirmClickedDisabled) props.onSaveConfirmClicked?.(); }} disabled={Boolean(props.saveConfirmClickedDisabled)} {..._omit(props.saveConfirmBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ColorPickerPopover_button_0b2aa5e3_0", props.saveConfirmBtn?.className].filter(Boolean).join(" ")}>
                  {props.saveConfirmBtn?.children !== undefined ? props.saveConfirmBtn.children : (<>
                    Save
                  </>)}
                </_saveConfirmBtnTag>
              </>)}
            </_saveRowTag>
          </>)}
        </_saveTokenWrapTag>
      </>)}
    </_rootTag>
  );
});

export type ColorPickerPopoverProps = BaseColorPickerPopoverProps;
export const ColorPickerPopover = React.memo(_ColorPickerPopover);

