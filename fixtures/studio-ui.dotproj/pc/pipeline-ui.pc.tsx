import React from "react";
import "./tokens.pc.css";
import "./pipeline-ui.pc.css";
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

export type BasePipeStageTabProps = {
  label?: string;
  countBadge?: string;
  testId?: string;
  showSep?: boolean;
  active?: boolean;
  disabled?: boolean;
  hasCount?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  btn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  countSpan?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  labelSpan?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sep?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "btn" | "children" | "className" | "countBadge" | "countSpan" | "disabled" | "hasCount" | "label" | "labelSpan" | "onSelected" | "pcStyle" | "root" | "selectedDisabled" | "sep" | "showSep" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PipeStageTab = React.forwardRef<HTMLElement, BasePipeStageTabProps>(function _PipeStageTab(props, ref) {
  const _btnTag = (props.btn?.as ?? "button") as React.ElementType;
  const _countSpanTag = (props.countSpan?.as ?? "span") as React.ElementType;
  const _labelSpanTag = (props.labelSpan?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const _sepTag = (props.sep?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_PipeStageTab_span_4f79832f_0", props.showSep ? "v-showSep" : "", props.active ? "v-active" : "", props.disabled ? "v-disabled" : "", props.hasCount ? "v-hasCount" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "btn", "children", "className", "countBadge", "countSpan", "disabled", "hasCount", "label", "labelSpan", "onSelected", "pcStyle", "root", "selectedDisabled", "sep", "showSep", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_sepTag aria-hidden="true" {..._omit(props.sep as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeStageTab_span_952075c8_0", props.sep?.className].filter(Boolean).join(" ")}>
          {props.sep?.children !== undefined ? props.sep.children : (<>
            ›
          </>)}
        </_sepTag>
        <_btnTag data-testid={props.testId ?? ""} role="tab" type="button" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} disabled={Boolean(props.selectedDisabled)} {..._omit(props.btn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeStageTab_button_6c7ae8d0_0", props.btn?.className].filter(Boolean).join(" ")}>
          {props.btn?.children !== undefined ? props.btn.children : (<>
            <_labelSpanTag {..._omit(props.labelSpan as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeStageTab_span_ac95a764_0", props.labelSpan?.className].filter(Boolean).join(" ")}>
              {props.labelSpan?.children !== undefined ? props.labelSpan.children : (<>
                {props.label ?? "Canvas"}
              </>)}
            </_labelSpanTag>
            <_countSpanTag {..._omit(props.countSpan as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeStageTab_span_ca30b981_0", props.countSpan?.className].filter(Boolean).join(" ")}>
              {props.countSpan?.children !== undefined ? props.countSpan.children : (<>
                {props.countBadge ?? ""}
              </>)}
            </_countSpanTag>
          </>)}
        </_btnTag>
      </>)}
    </_rootTag>
  );
});

export type PipeStageTabProps = BasePipeStageTabProps;
export const PipeStageTab = React.memo(_PipeStageTab);

export type BasePipeStudyCardProps = {
  label?: string;
  imgUrl?: string;
  active?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  labelText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  thumb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "imgUrl" | "label" | "labelText" | "onSelected" | "pcStyle" | "root" | "selectedDisabled" | "style" | "thumb"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PipeStudyCard = React.forwardRef<HTMLButtonElement, BasePipeStudyCardProps>(function _PipeStudyCard(props, ref) {
  const _labelTextTag = (props.labelText?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const _thumbTag = (props.thumb?.as ?? "img") as React.ElementType;
  const rootClasses = ["_pc_PipeStudyCard_button_a7456241_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} disabled={Boolean(props.selectedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "imgUrl", "label", "labelText", "onSelected", "pcStyle", "root", "selectedDisabled", "style", "thumb"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_thumbTag alt={props.label ?? "Study"} src={props.imgUrl ?? ""} {..._omit(props.thumb as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PipeStudyCard_img_1fb89bf2_0", props.thumb?.className].filter(Boolean).join(" ")} />
        <_labelTextTag {..._omit(props.labelText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeStudyCard_span_43aecbb8_0", props.labelText?.className].filter(Boolean).join(" ")}>
          {props.labelText?.children !== undefined ? props.labelText.children : (<>
            {props.label ?? "Study"}
          </>)}
        </_labelTextTag>
      </>)}
    </_rootTag>
  );
});

export type PipeStudyCardProps = BasePipeStudyCardProps;
export const PipeStudyCard = React.memo(_PipeStudyCard);

export type BasePipeLayerCardProps = {
  label?: string;
  roleLabel?: string;
  imgUrl?: string;
  starTitle?: string;
  depthValue?: string;
  depthReadout?: string;
  notes?: string;
  soloLabel?: string;
  hideLabel?: string;
  cardTestId?: string;
  starTestId?: string;
  planeTestId?: string;
  particlesTestId?: string;
  hasImg?: boolean;
  focused?: boolean;
  hiddenLayer?: boolean;
  savedToPlaybook?: boolean;
  canSwitchMode?: boolean;
  modePlane?: boolean;
  modeParticles?: boolean;
  hasNotes?: boolean;
  onSavePlaybookClicked?: () => void;
  savePlaybookClickedDisabled?: boolean;
  onPlaneClicked?: () => void;
  planeClickedDisabled?: boolean;
  onParticlesClicked?: () => void;
  particlesClickedDisabled?: boolean;
  onDepthChanged?: (value: string) => void;
  depthChangedDisabled?: boolean;
  onFocusToggled?: () => void;
  focusToggledDisabled?: boolean;
  onVisibilityToggled?: () => void;
  visibilityToggledDisabled?: boolean;
  actions?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  depthLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  depthRange?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  depthRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  depthVal?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fallbackRole?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  hideBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  modeToggle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  notesText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  particlesBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  planeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  previewImg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  primitiveTag?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  roleBadge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  soloBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  starBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  thumbWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actions" | "body" | "canSwitchMode" | "cardTestId" | "children" | "className" | "depthChangedDisabled" | "depthLbl" | "depthRange" | "depthReadout" | "depthRow" | "depthVal" | "depthValue" | "fallbackRole" | "focusToggledDisabled" | "focused" | "hasImg" | "hasNotes" | "hiddenLayer" | "hideBtn" | "hideLabel" | "imgUrl" | "label" | "modeParticles" | "modePlane" | "modeToggle" | "nameText" | "notes" | "notesText" | "onDepthChanged" | "onFocusToggled" | "onParticlesClicked" | "onPlaneClicked" | "onSavePlaybookClicked" | "onVisibilityToggled" | "particlesBtn" | "particlesClickedDisabled" | "particlesTestId" | "pcStyle" | "planeBtn" | "planeClickedDisabled" | "planeTestId" | "previewImg" | "primitiveTag" | "roleBadge" | "roleLabel" | "root" | "savePlaybookClickedDisabled" | "savedToPlaybook" | "soloBtn" | "soloLabel" | "starBtn" | "starTestId" | "starTitle" | "style" | "thumbWrap" | "visibilityToggledDisabled"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PipeLayerCard = React.forwardRef<HTMLElement, BasePipeLayerCardProps>(function _PipeLayerCard(props, ref) {
  const _actionsTag = (props.actions?.as ?? "div") as React.ElementType;
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _depthLblTag = (props.depthLbl?.as ?? "span") as React.ElementType;
  const _depthRangeTag = (props.depthRange?.as ?? "input") as React.ElementType;
  const _depthRowTag = (props.depthRow?.as ?? "div") as React.ElementType;
  const _depthValTag = (props.depthVal?.as ?? "span") as React.ElementType;
  const _fallbackRoleTag = (props.fallbackRole?.as ?? "span") as React.ElementType;
  const _hideBtnTag = (props.hideBtn?.as ?? "button") as React.ElementType;
  const _modeToggleTag = (props.modeToggle?.as ?? "div") as React.ElementType;
  const _nameTextTag = (props.nameText?.as ?? "div") as React.ElementType;
  const _notesTextTag = (props.notesText?.as ?? "p") as React.ElementType;
  const _particlesBtnTag = (props.particlesBtn?.as ?? "button") as React.ElementType;
  const _planeBtnTag = (props.planeBtn?.as ?? "button") as React.ElementType;
  const _previewImgTag = (props.previewImg?.as ?? "img") as React.ElementType;
  const _primitiveTagTag = (props.primitiveTag?.as ?? "div") as React.ElementType;
  const _roleBadgeTag = (props.roleBadge?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _soloBtnTag = (props.soloBtn?.as ?? "button") as React.ElementType;
  const _starBtnTag = (props.starBtn?.as ?? "button") as React.ElementType;
  const _thumbWrapTag = (props.thumbWrap?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_PipeLayerCard_div_2fa98c14_0", props.hasImg ? "v-hasImg" : "", props.focused ? "v-focused" : "", props.hiddenLayer ? "v-hiddenLayer" : "", props.savedToPlaybook ? "v-savedToPlaybook" : "", props.canSwitchMode ? "v-canSwitchMode" : "", props.modePlane ? "v-modePlane" : "", props.modeParticles ? "v-modeParticles" : "", props.hasNotes ? "v-hasNotes" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.cardTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actions", "body", "canSwitchMode", "cardTestId", "children", "className", "depthChangedDisabled", "depthLbl", "depthRange", "depthReadout", "depthRow", "depthVal", "depthValue", "fallbackRole", "focusToggledDisabled", "focused", "hasImg", "hasNotes", "hiddenLayer", "hideBtn", "hideLabel", "imgUrl", "label", "modeParticles", "modePlane", "modeToggle", "nameText", "notes", "notesText", "onDepthChanged", "onFocusToggled", "onParticlesClicked", "onPlaneClicked", "onSavePlaybookClicked", "onVisibilityToggled", "particlesBtn", "particlesClickedDisabled", "particlesTestId", "pcStyle", "planeBtn", "planeClickedDisabled", "planeTestId", "previewImg", "primitiveTag", "roleBadge", "roleLabel", "root", "savePlaybookClickedDisabled", "savedToPlaybook", "soloBtn", "soloLabel", "starBtn", "starTestId", "starTitle", "style", "thumbWrap", "visibilityToggledDisabled"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_thumbWrapTag {..._omit(props.thumbWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeLayerCard_div_55bfbeac_0", props.thumbWrap?.className].filter(Boolean).join(" ")}>
          {props.thumbWrap?.children !== undefined ? props.thumbWrap.children : (<>
            <_previewImgTag alt={props.label ?? "Layer"} src={props.imgUrl ?? ""} {..._omit(props.previewImg as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PipeLayerCard_img_2bdf2a0e_0", props.previewImg?.className].filter(Boolean).join(" ")} />
            <_fallbackRoleTag {..._omit(props.fallbackRole as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeLayerCard_span_1b8c18fc_0", props.fallbackRole?.className].filter(Boolean).join(" ")}>
              {props.fallbackRole?.children !== undefined ? props.fallbackRole.children : (<>
                {props.roleLabel ?? "layer"}
              </>)}
            </_fallbackRoleTag>
            <_roleBadgeTag {..._omit(props.roleBadge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeLayerCard_span_449bf3ed_0", props.roleBadge?.className].filter(Boolean).join(" ")}>
              {props.roleBadge?.children !== undefined ? props.roleBadge.children : (<>
                {props.roleLabel ?? "layer"}
              </>)}
            </_roleBadgeTag>
            <_starBtnTag data-testid={props.starTestId ?? ""} title={props.starTitle ?? "Save recipe to Studio Playbook"} type="button" onClick={() => { if (!props.savePlaybookClickedDisabled) props.onSavePlaybookClicked?.(); }} disabled={Boolean(props.savePlaybookClickedDisabled)} {..._omit(props.starBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeLayerCard_button_bfb7bf2a_0", props.starBtn?.className].filter(Boolean).join(" ")}>
              {props.starBtn?.children !== undefined ? props.starBtn.children : (<>
                <icons.IconStar $$scopeClassName="_pc_inst_6a2237a2_0" size="xs" />
              </>)}
            </_starBtnTag>
          </>)}
        </_thumbWrapTag>
        <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeLayerCard_div_c138de04_0", props.body?.className].filter(Boolean).join(" ")}>
          {props.body?.children !== undefined ? props.body.children : (<>
            <_nameTextTag title={props.label ?? "Layer"} {..._omit(props.nameText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeLayerCard_div_20fa1552_0", props.nameText?.className].filter(Boolean).join(" ")}>
              {props.nameText?.children !== undefined ? props.nameText.children : (<>
                {props.label ?? "Layer"}
              </>)}
            </_nameTextTag>
            <_modeToggleTag aria-label="Render mode" role="group" {..._omit(props.modeToggle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeLayerCard_div_52067fe1_0", props.modeToggle?.className].filter(Boolean).join(" ")}>
              {props.modeToggle?.children !== undefined ? props.modeToggle.children : (<>
                <_planeBtnTag data-testid={props.planeTestId ?? ""} type="button" onClick={() => { if (!props.planeClickedDisabled) props.onPlaneClicked?.(); }} disabled={Boolean(props.planeClickedDisabled)} {..._omit(props.planeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeLayerCard_button_0839e975_0", props.planeBtn?.className].filter(Boolean).join(" ")}>
                  {props.planeBtn?.children !== undefined ? props.planeBtn.children : (<>
                    Plane
                  </>)}
                </_planeBtnTag>
                <_particlesBtnTag data-testid={props.particlesTestId ?? ""} type="button" onClick={() => { if (!props.particlesClickedDisabled) props.onParticlesClicked?.(); }} disabled={Boolean(props.particlesClickedDisabled)} {..._omit(props.particlesBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeLayerCard_button_20d37bea_0", props.particlesBtn?.className].filter(Boolean).join(" ")}>
                  {props.particlesBtn?.children !== undefined ? props.particlesBtn.children : (<>
                    Particles
                  </>)}
                </_particlesBtnTag>
              </>)}
            </_modeToggleTag>
            <_primitiveTagTag {..._omit(props.primitiveTag as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeLayerCard_div_8eeb9fad_0", props.primitiveTag?.className].filter(Boolean).join(" ")}>
              {props.primitiveTag?.children !== undefined ? props.primitiveTag.children : (<>
                Native 3D Primitive
              </>)}
            </_primitiveTagTag>
            <_depthRowTag {..._omit(props.depthRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeLayerCard_div_cb1cd899_0", props.depthRow?.className].filter(Boolean).join(" ")}>
              {props.depthRow?.children !== undefined ? props.depthRow.children : (<>
                <_depthLblTag {..._omit(props.depthLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeLayerCard_span_dcd44a01_0", props.depthLbl?.className].filter(Boolean).join(" ")}>
                  {props.depthLbl?.children !== undefined ? props.depthLbl.children : (<>
                    Depth
                  </>)}
                </_depthLblTag>
                <_depthRangeTag aria-label="Layer depth" max="0.55" min="-0.30" step="0.01" type="range" value={props.depthValue ?? "0"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.depthChangedDisabled) props.onDepthChanged?.(e.currentTarget.value); }} disabled={Boolean(props.depthChangedDisabled)} {..._omit(props.depthRange as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PipeLayerCard_input_284c2b8c_0", props.depthRange?.className].filter(Boolean).join(" ")} />
                <_depthValTag {..._omit(props.depthVal as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeLayerCard_span_496fbee8_0", props.depthVal?.className].filter(Boolean).join(" ")}>
                  {props.depthVal?.children !== undefined ? props.depthVal.children : (<>
                    {props.depthReadout ?? "0.00"}
                  </>)}
                </_depthValTag>
              </>)}
            </_depthRowTag>
            <_notesTextTag title={props.notes ?? ""} {..._omit(props.notesText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeLayerCard_p_62dccabb_0", props.notesText?.className].filter(Boolean).join(" ")}>
              {props.notesText?.children !== undefined ? props.notesText.children : (<>
                {props.notes ?? ""}
              </>)}
            </_notesTextTag>
            <_actionsTag {..._omit(props.actions as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeLayerCard_div_6f278411_0", props.actions?.className].filter(Boolean).join(" ")}>
              {props.actions?.children !== undefined ? props.actions.children : (<>
                <_soloBtnTag type="button" onClick={() => { if (!props.focusToggledDisabled) props.onFocusToggled?.(); }} disabled={Boolean(props.focusToggledDisabled)} {..._omit(props.soloBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeLayerCard_button_a864be4b_0", props.soloBtn?.className].filter(Boolean).join(" ")}>
                  {props.soloBtn?.children !== undefined ? props.soloBtn.children : (<>
                    {props.soloLabel ?? "Solo"}
                  </>)}
                </_soloBtnTag>
                <_hideBtnTag type="button" onClick={() => { if (!props.visibilityToggledDisabled) props.onVisibilityToggled?.(); }} disabled={Boolean(props.visibilityToggledDisabled)} {..._omit(props.hideBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipeLayerCard_button_9d7c1dd2_0", props.hideBtn?.className].filter(Boolean).join(" ")}>
                  {props.hideBtn?.children !== undefined ? props.hideBtn.children : (<>
                    {props.hideLabel ?? "Hide"}
                  </>)}
                </_hideBtnTag>
              </>)}
            </_actionsTag>
          </>)}
        </_bodyTag>
      </>)}
    </_rootTag>
  );
});

export type PipeLayerCardProps = BasePipeLayerCardProps;
export const PipeLayerCard = React.memo(_PipeLayerCard);

export type BasePipelineUiViewProps = {
  providerMeta?: string;
  doodleUrl?: string;
  layersSubLabel?: string;
  redirectBtnLabel?: string;
  showStrip?: boolean;
  hasProviderMeta?: boolean;
  showDoodleCard?: boolean;
  hasDoodleUrl?: boolean;
  showStudyCard?: boolean;
  showLayersDrawer?: boolean;
  rechoreographing?: boolean;
  layersSlot?: React.ReactNode;
  stagesSlot?: React.ReactNode;
  studiesSlot?: React.ReactNode;
  onOpenDoodleClicked?: () => void;
  openDoodleClickedDisabled?: boolean;
  onBackToCanvasClicked?: () => void;
  backToCanvasClickedDisabled?: boolean;
  onRechoreographClicked?: () => void;
  rechoreographClickedDisabled?: boolean;
  onCloseLayersClicked?: () => void;
  closeLayersClickedDisabled?: boolean;
  closeLayersBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  doneDoodleBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  doneStudyBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  doodleBtns?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  doodleCard?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  doodleEmpty?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  doodleFrame?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  doodleHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  doodleImg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  doodleTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  editDoodleBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  layersActions?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  layersDrawer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  layersHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  layersStrip?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  layersSub?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  layersTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  layersTitleWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  metaBadge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pillBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  redirectBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stripWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  studyCard?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  studyGrid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  studyHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  studyTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "backToCanvasClickedDisabled" | "children" | "className" | "closeLayersBtn" | "closeLayersClickedDisabled" | "doneDoodleBtn" | "doneStudyBtn" | "doodleBtns" | "doodleCard" | "doodleEmpty" | "doodleFrame" | "doodleHead" | "doodleImg" | "doodleTitle" | "doodleUrl" | "editDoodleBtn" | "hasDoodleUrl" | "hasProviderMeta" | "layersActions" | "layersDrawer" | "layersHead" | "layersSlot" | "layersStrip" | "layersSub" | "layersSubLabel" | "layersTitle" | "layersTitleWrap" | "metaBadge" | "onBackToCanvasClicked" | "onCloseLayersClicked" | "onOpenDoodleClicked" | "onRechoreographClicked" | "openDoodleClickedDisabled" | "pcStyle" | "pillBar" | "providerMeta" | "rechoreographClickedDisabled" | "rechoreographing" | "redirectBtn" | "redirectBtnLabel" | "root" | "showDoodleCard" | "showLayersDrawer" | "showStrip" | "showStudyCard" | "stagesSlot" | "stripWrap" | "studiesSlot" | "studyCard" | "studyGrid" | "studyHead" | "studyTitle" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _PipelineUiView = React.forwardRef<HTMLElement, BasePipelineUiViewProps>(function _PipelineUiView(props, ref) {
  const _closeLayersBtnTag = (props.closeLayersBtn?.as ?? "button") as React.ElementType;
  const _doneDoodleBtnTag = (props.doneDoodleBtn?.as ?? "button") as React.ElementType;
  const _doneStudyBtnTag = (props.doneStudyBtn?.as ?? "button") as React.ElementType;
  const _doodleBtnsTag = (props.doodleBtns?.as ?? "div") as React.ElementType;
  const _doodleCardTag = (props.doodleCard?.as ?? "div") as React.ElementType;
  const _doodleEmptyTag = (props.doodleEmpty?.as ?? "div") as React.ElementType;
  const _doodleFrameTag = (props.doodleFrame?.as ?? "div") as React.ElementType;
  const _doodleHeadTag = (props.doodleHead?.as ?? "div") as React.ElementType;
  const _doodleImgTag = (props.doodleImg?.as ?? "img") as React.ElementType;
  const _doodleTitleTag = (props.doodleTitle?.as ?? "span") as React.ElementType;
  const _editDoodleBtnTag = (props.editDoodleBtn?.as ?? "button") as React.ElementType;
  const _layersActionsTag = (props.layersActions?.as ?? "div") as React.ElementType;
  const _layersDrawerTag = (props.layersDrawer?.as ?? "div") as React.ElementType;
  const _layersHeadTag = (props.layersHead?.as ?? "div") as React.ElementType;
  const _layersStripTag = (props.layersStrip?.as ?? "div") as React.ElementType;
  const _layersSubTag = (props.layersSub?.as ?? "span") as React.ElementType;
  const _layersTitleTag = (props.layersTitle?.as ?? "strong") as React.ElementType;
  const _layersTitleWrapTag = (props.layersTitleWrap?.as ?? "div") as React.ElementType;
  const _metaBadgeTag = (props.metaBadge?.as ?? "span") as React.ElementType;
  const _pillBarTag = (props.pillBar?.as ?? "div") as React.ElementType;
  const _redirectBtnTag = (props.redirectBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _stripWrapTag = (props.stripWrap?.as ?? "div") as React.ElementType;
  const _studyCardTag = (props.studyCard?.as ?? "div") as React.ElementType;
  const _studyGridTag = (props.studyGrid?.as ?? "div") as React.ElementType;
  const _studyHeadTag = (props.studyHead?.as ?? "div") as React.ElementType;
  const _studyTitleTag = (props.studyTitle?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_PipelineUiView_div_a2fccaee_0", props.showStrip ? "v-showStrip" : "", props.hasProviderMeta ? "v-hasProviderMeta" : "", props.showDoodleCard ? "v-showDoodleCard" : "", props.hasDoodleUrl ? "v-hasDoodleUrl" : "", props.showStudyCard ? "v-showStudyCard" : "", props.showLayersDrawer ? "v-showLayersDrawer" : "", props.rechoreographing ? "v-rechoreographing" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "backToCanvasClickedDisabled", "children", "className", "closeLayersBtn", "closeLayersClickedDisabled", "doneDoodleBtn", "doneStudyBtn", "doodleBtns", "doodleCard", "doodleEmpty", "doodleFrame", "doodleHead", "doodleImg", "doodleTitle", "doodleUrl", "editDoodleBtn", "hasDoodleUrl", "hasProviderMeta", "layersActions", "layersDrawer", "layersHead", "layersSlot", "layersStrip", "layersSub", "layersSubLabel", "layersTitle", "layersTitleWrap", "metaBadge", "onBackToCanvasClicked", "onCloseLayersClicked", "onOpenDoodleClicked", "onRechoreographClicked", "openDoodleClickedDisabled", "pcStyle", "pillBar", "providerMeta", "rechoreographClickedDisabled", "rechoreographing", "redirectBtn", "redirectBtnLabel", "root", "showDoodleCard", "showLayersDrawer", "showStrip", "showStudyCard", "stagesSlot", "stripWrap", "studiesSlot", "studyCard", "studyGrid", "studyHead", "studyTitle", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_stripWrapTag data-testid="pipeline-strip" {..._omit(props.stripWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_div_e54ac768_0", props.stripWrap?.className].filter(Boolean).join(" ")}>
          {props.stripWrap?.children !== undefined ? props.stripWrap.children : (<>
            <_pillBarTag aria-label="Creation pipeline stages" role="tablist" {..._omit(props.pillBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_div_b51081c7_0", props.pillBar?.className].filter(Boolean).join(" ")}>
              {props.pillBar?.children !== undefined ? props.pillBar.children : (<>
                {props.stagesSlot}
                <_metaBadgeTag title="Active layer extraction engine" {..._omit(props.metaBadge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_span_9dd8a66b_0", props.metaBadge?.className].filter(Boolean).join(" ")}>
                  {props.metaBadge?.children !== undefined ? props.metaBadge.children : (<>
                    {props.providerMeta ?? ""}
                  </>)}
                </_metaBadgeTag>
              </>)}
            </_pillBarTag>
            <_doodleCardTag data-testid="pipeline-doodle-card" {..._omit(props.doodleCard as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_div_1c5eef8e_0", props.doodleCard?.className].filter(Boolean).join(" ")}>
              {props.doodleCard?.children !== undefined ? props.doodleCard.children : (<>
                <_doodleHeadTag {..._omit(props.doodleHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_div_5c51cf04_0", props.doodleHead?.className].filter(Boolean).join(" ")}>
                  {props.doodleHead?.children !== undefined ? props.doodleHead.children : (<>
                    <_doodleTitleTag {..._omit(props.doodleTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_span_b0ae129a_0", props.doodleTitle?.className].filter(Boolean).join(" ")}>
                      {props.doodleTitle?.children !== undefined ? props.doodleTitle.children : (<>
                        Source Doodle
                      </>)}
                    </_doodleTitleTag>
                    <_doodleBtnsTag {..._omit(props.doodleBtns as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_div_440b62d0_0", props.doodleBtns?.className].filter(Boolean).join(" ")}>
                      {props.doodleBtns?.children !== undefined ? props.doodleBtns.children : (<>
                        <_editDoodleBtnTag type="button" onClick={() => { if (!props.openDoodleClickedDisabled) props.onOpenDoodleClicked?.(); }} disabled={Boolean(props.openDoodleClickedDisabled)} {..._omit(props.editDoodleBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_button_0a50aefc_0", props.editDoodleBtn?.className].filter(Boolean).join(" ")}>
                          {props.editDoodleBtn?.children !== undefined ? props.editDoodleBtn.children : (<>
                            Sketch / Edit Doodle
                          </>)}
                        </_editDoodleBtnTag>
                        <_doneDoodleBtnTag type="button" onClick={() => { if (!props.backToCanvasClickedDisabled) props.onBackToCanvasClicked?.(); }} disabled={Boolean(props.backToCanvasClickedDisabled)} {..._omit(props.doneDoodleBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_button_2891c034_0", props.doneDoodleBtn?.className].filter(Boolean).join(" ")}>
                          {props.doneDoodleBtn?.children !== undefined ? props.doneDoodleBtn.children : (<>
                            Done
                          </>)}
                        </_doneDoodleBtnTag>
                      </>)}
                    </_doodleBtnsTag>
                  </>)}
                </_doodleHeadTag>
                <_doodleFrameTag {..._omit(props.doodleFrame as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_div_15d16c9b_0", props.doodleFrame?.className].filter(Boolean).join(" ")}>
                  {props.doodleFrame?.children !== undefined ? props.doodleFrame.children : (<>
                    <_doodleImgTag alt="Source doodle sketch" src={props.doodleUrl ?? ""} {..._omit(props.doodleImg as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_PipelineUiView_img_c9689ae2_0", props.doodleImg?.className].filter(Boolean).join(" ")} />
                  </>)}
                </_doodleFrameTag>
                <_doodleEmptyTag {..._omit(props.doodleEmpty as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_div_cb4e419f_0", props.doodleEmpty?.className].filter(Boolean).join(" ")}>
                  {props.doodleEmpty?.children !== undefined ? props.doodleEmpty.children : (<>
                    No reference doodle attached yet. Click Sketch / Edit Doodle to draw one directly over the canvas.
                  </>)}
                </_doodleEmptyTag>
              </>)}
            </_doodleCardTag>
            <_studyCardTag data-testid="pipeline-study-card" {..._omit(props.studyCard as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_div_1d73d2d0_0", props.studyCard?.className].filter(Boolean).join(" ")}>
              {props.studyCard?.children !== undefined ? props.studyCard.children : (<>
                <_studyHeadTag {..._omit(props.studyHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_div_aa6bfb6b_0", props.studyHead?.className].filter(Boolean).join(" ")}>
                  {props.studyHead?.children !== undefined ? props.studyHead.children : (<>
                    <_studyTitleTag {..._omit(props.studyTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_span_0db12468_0", props.studyTitle?.className].filter(Boolean).join(" ")}>
                      {props.studyTitle?.children !== undefined ? props.studyTitle.children : (<>
                        Illustration Studies
                      </>)}
                    </_studyTitleTag>
                    <_doneStudyBtnTag type="button" onClick={() => { if (!props.backToCanvasClickedDisabled) props.onBackToCanvasClicked?.(); }} disabled={Boolean(props.backToCanvasClickedDisabled)} {..._omit(props.doneStudyBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_button_d617a6e2_0", props.doneStudyBtn?.className].filter(Boolean).join(" ")}>
                      {props.doneStudyBtn?.children !== undefined ? props.doneStudyBtn.children : (<>
                        Done
                      </>)}
                    </_doneStudyBtnTag>
                  </>)}
                </_studyHeadTag>
                <_studyGridTag {..._omit(props.studyGrid as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_div_aab2b019_0", props.studyGrid?.className].filter(Boolean).join(" ")}>
                  {props.studyGrid?.children !== undefined ? props.studyGrid.children : (<>
                    {props.studiesSlot}
                  </>)}
                </_studyGridTag>
              </>)}
            </_studyCardTag>
          </>)}
        </_stripWrapTag>
        <_layersDrawerTag data-testid="layers-drawer" {..._omit(props.layersDrawer as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_div_08f01441_0", props.layersDrawer?.className].filter(Boolean).join(" ")}>
          {props.layersDrawer?.children !== undefined ? props.layersDrawer.children : (<>
            <_layersHeadTag {..._omit(props.layersHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_div_edc9215c_0", props.layersHead?.className].filter(Boolean).join(" ")}>
              {props.layersHead?.children !== undefined ? props.layersHead.children : (<>
                <_layersTitleWrapTag {..._omit(props.layersTitleWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_div_32c0a78a_0", props.layersTitleWrap?.className].filter(Boolean).join(" ")}>
                  {props.layersTitleWrap?.children !== undefined ? props.layersTitleWrap.children : (<>
                    <_layersTitleTag {..._omit(props.layersTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_strong_599b6ddd_0", props.layersTitle?.className].filter(Boolean).join(" ")}>
                      {props.layersTitle?.children !== undefined ? props.layersTitle.children : (<>
                        Multiplane Layers
                      </>)}
                    </_layersTitleTag>
                    <_layersSubTag {..._omit(props.layersSub as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_span_4092b0de_0", props.layersSub?.className].filter(Boolean).join(" ")}>
                      {props.layersSub?.children !== undefined ? props.layersSub.children : (<>
                        {props.layersSubLabel ?? ""}
                      </>)}
                    </_layersSubTag>
                  </>)}
                </_layersTitleWrapTag>
                <_layersActionsTag {..._omit(props.layersActions as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_div_79063653_0", props.layersActions?.className].filter(Boolean).join(" ")}>
                  {props.layersActions?.children !== undefined ? props.layersActions.children : (<>
                    <_redirectBtnTag data-testid="rechoreograph-btn" title="Re-run Stage 2 Vision Director on these layers using your saved Playbook recipes" type="button" onClick={() => { if (!props.rechoreographClickedDisabled) props.onRechoreographClicked?.(); }} disabled={Boolean(props.rechoreographClickedDisabled)} {..._omit(props.redirectBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_button_5300d728_0", props.redirectBtn?.className].filter(Boolean).join(" ")}>
                      {props.redirectBtn?.children !== undefined ? props.redirectBtn.children : (<>
                        {props.redirectBtnLabel ?? "Re-direct with Playbook"}
                      </>)}
                    </_redirectBtnTag>
                    <_closeLayersBtnTag type="button" onClick={() => { if (!props.closeLayersClickedDisabled) props.onCloseLayersClicked?.(); }} disabled={Boolean(props.closeLayersClickedDisabled)} {..._omit(props.closeLayersBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_button_93f12b4a_0", props.closeLayersBtn?.className].filter(Boolean).join(" ")}>
                      {props.closeLayersBtn?.children !== undefined ? props.closeLayersBtn.children : (<>
                        Done
                      </>)}
                    </_closeLayersBtnTag>
                  </>)}
                </_layersActionsTag>
              </>)}
            </_layersHeadTag>
            <_layersStripTag {..._omit(props.layersStrip as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_PipelineUiView_div_2d6a1a2c_0", props.layersStrip?.className].filter(Boolean).join(" ")}>
              {props.layersStrip?.children !== undefined ? props.layersStrip.children : (<>
                {props.layersSlot}
              </>)}
            </_layersStripTag>
          </>)}
        </_layersDrawerTag>
      </>)}
    </_rootTag>
  );
});

export type PipelineUiViewProps = BasePipelineUiViewProps;
export const PipelineUiView = React.memo(_PipelineUiView);

