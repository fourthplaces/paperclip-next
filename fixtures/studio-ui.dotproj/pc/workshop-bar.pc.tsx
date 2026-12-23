import React from "react";
import "./tokens.pc.css";
import "./workshop-bar.pc.css";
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

export type BaseWorkshopExclBtnProps = {
  label?: string;
  titleText?: string;
  testId?: string;
  isDisabled?: boolean;
  active?: boolean;
  derived?: boolean;
  hovered?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "clickedDisabled" | "derived" | "hovered" | "isDisabled" | "label" | "onClicked" | "pcStyle" | "root" | "style" | "testId" | "titleText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _WorkshopExclBtn = React.forwardRef<HTMLButtonElement, BaseWorkshopExclBtnProps>(function _WorkshopExclBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_WorkshopExclBtn_button_0bfd00dd_0", props.active ? "v-active" : "", props.derived ? "v-derived" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} disabled={Boolean(props.isDisabled ?? false) || Boolean(props.clickedDisabled)} role="radio" title={props.titleText ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "clickedDisabled", "derived", "hovered", "isDisabled", "label", "onClicked", "pcStyle", "root", "style", "testId", "titleText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? "state"}
      </>)}
    </_rootTag>
  );
});

export type WorkshopExclBtnProps = BaseWorkshopExclBtnProps;
export const WorkshopExclBtn = React.memo(_WorkshopExclBtn);

export type BaseWorkshopExclGroupProps = {
  testId?: string;
  statesSlot?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "statesSlot" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _WorkshopExclGroup = React.forwardRef<HTMLElement, BaseWorkshopExclGroupProps>(function _WorkshopExclGroup(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_WorkshopExclGroup_div_90f66bcf_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} role="radiogroup" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "statesSlot", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.statesSlot}
      </>)}
    </_rootTag>
  );
});

export type WorkshopExclGroupProps = BaseWorkshopExclGroupProps;
export const WorkshopExclGroup = React.memo(_WorkshopExclGroup);

export type BaseWorkshopFlagBtnProps = {
  label?: string;
  titleText?: string;
  testId?: string;
  isDisabled?: boolean;
  active?: boolean;
  derived?: boolean;
  hovered?: boolean;
  onClicked?: (stack: boolean) => void;
  clickedDisabled?: boolean;
  autoTag?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "autoTag" | "children" | "className" | "clickedDisabled" | "derived" | "hovered" | "isDisabled" | "label" | "nameText" | "onClicked" | "pcStyle" | "root" | "style" | "testId" | "titleText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _WorkshopFlagBtn = React.forwardRef<HTMLButtonElement, BaseWorkshopFlagBtnProps>(function _WorkshopFlagBtn(props, ref) {
  const _autoTagTag = (props.autoTag?.as ?? "span") as React.ElementType;
  const _nameTextTag = (props.nameText?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_WorkshopFlagBtn_button_5c8dbc09_0", props.active ? "v-active" : "", props.derived ? "v-derived" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} disabled={Boolean(props.isDisabled ?? false) || Boolean(props.clickedDisabled)} role="tab" title={props.titleText ?? ""} type="button" onClick={(e: React.MouseEvent) => { if (!props.clickedDisabled) props.onClicked?.(Boolean(e.shiftKey || e.metaKey || e.ctrlKey)); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "autoTag", "children", "className", "clickedDisabled", "derived", "hovered", "isDisabled", "label", "nameText", "onClicked", "pcStyle", "root", "style", "testId", "titleText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_nameTextTag {..._omit(props.nameText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopFlagBtn_span_2ef710ab_0", props.nameText?.className].filter(Boolean).join(" ")}>
          {props.nameText?.children !== undefined ? props.nameText.children : (<>
            {props.label ?? "hover"}
          </>)}
        </_nameTextTag>
        <_autoTagTag {..._omit(props.autoTag as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopFlagBtn_span_e20258b4_0", props.autoTag?.className].filter(Boolean).join(" ")}>
          {props.autoTag?.children !== undefined ? props.autoTag.children : (<>
            auto
          </>)}
        </_autoTagTag>
      </>)}
    </_rootTag>
  );
});

export type WorkshopFlagBtnProps = BaseWorkshopFlagBtnProps;
export const WorkshopFlagBtn = React.memo(_WorkshopFlagBtn);

export type BaseWorkshopBarViewProps = {
  rootLabel?: string;
  componentName?: string;
  usageBadge?: string;
  variantDraft?: string;
  inline?: boolean;
  hasUsage?: boolean;
  baseActive?: boolean;
  canAddVariant?: boolean;
  addingVariant?: boolean;
  supportsViewToggle?: boolean;
  contextActive?: boolean;
  isolatedActive?: boolean;
  exclGroupsSlot?: React.ReactNode;
  flagsSlot?: React.ReactNode;
  onBackClicked?: () => void;
  backClickedDisabled?: boolean;
  onResetVariantsClicked?: () => void;
  resetVariantsClickedDisabled?: boolean;
  onOpenAddVariantClicked?: () => void;
  openAddVariantClickedDisabled?: boolean;
  onVariantDraftChanged?: (value: string) => void;
  variantDraftChangedDisabled?: boolean;
  onVariantSubmitted?: (value: string) => void;
  variantSubmittedDisabled?: boolean;
  onVariantCancelled?: () => void;
  variantCancelledDisabled?: boolean;
  onVariantConfirmClicked?: () => void;
  variantConfirmClickedDisabled?: boolean;
  onContextModeClicked?: () => void;
  contextModeClickedDisabled?: boolean;
  onIsolateModeClicked?: () => void;
  isolateModeClickedDisabled?: boolean;
  addBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  addConfirmBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  addForm?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  addInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  backBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  backLabel?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  bar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  baseBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  compName?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  contextBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  glyph?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  isolateBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  modeGroup?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sep1?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sep2?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sepChevron?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  shell?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  usagePill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  variantsStrip?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  viewToggleWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "addBtn" | "addConfirmBtn" | "addForm" | "addInput" | "addingVariant" | "backBtn" | "backClickedDisabled" | "backLabel" | "bar" | "baseActive" | "baseBtn" | "canAddVariant" | "children" | "className" | "compName" | "componentName" | "contextActive" | "contextBtn" | "contextModeClickedDisabled" | "exclGroupsSlot" | "flagsSlot" | "glyph" | "hasUsage" | "inline" | "isolateBtn" | "isolateModeClickedDisabled" | "isolatedActive" | "modeGroup" | "onBackClicked" | "onContextModeClicked" | "onIsolateModeClicked" | "onOpenAddVariantClicked" | "onResetVariantsClicked" | "onVariantCancelled" | "onVariantConfirmClicked" | "onVariantDraftChanged" | "onVariantSubmitted" | "openAddVariantClickedDisabled" | "pcStyle" | "resetVariantsClickedDisabled" | "rootLabel" | "sep1" | "sep2" | "sepChevron" | "shell" | "style" | "supportsViewToggle" | "titleWrap" | "usageBadge" | "usagePill" | "variantCancelledDisabled" | "variantConfirmClickedDisabled" | "variantDraft" | "variantDraftChangedDisabled" | "variantSubmittedDisabled" | "variantsStrip" | "viewToggleWrap"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _WorkshopBarView = React.forwardRef<HTMLElement, BaseWorkshopBarViewProps>(function _WorkshopBarView(props, ref) {
  const _addBtnTag = (props.addBtn?.as ?? "button") as React.ElementType;
  const _addConfirmBtnTag = (props.addConfirmBtn?.as ?? "button") as React.ElementType;
  const _addFormTag = (props.addForm?.as ?? "div") as React.ElementType;
  const _addInputTag = (props.addInput?.as ?? "input") as React.ElementType;
  const _backBtnTag = (props.backBtn?.as ?? "button") as React.ElementType;
  const _backLabelTag = (props.backLabel?.as ?? "span") as React.ElementType;
  const _barTag = (props.bar?.as ?? "div") as React.ElementType;
  const _baseBtnTag = (props.baseBtn?.as ?? "button") as React.ElementType;
  const _compNameTag = (props.compName?.as ?? "span") as React.ElementType;
  const _contextBtnTag = (props.contextBtn?.as ?? "button") as React.ElementType;
  const _glyphTag = (props.glyph?.as ?? "span") as React.ElementType;
  const _isolateBtnTag = (props.isolateBtn?.as ?? "button") as React.ElementType;
  const _modeGroupTag = (props.modeGroup?.as ?? "div") as React.ElementType;
  const _sep1Tag = (props.sep1?.as ?? "span") as React.ElementType;
  const _sep2Tag = (props.sep2?.as ?? "span") as React.ElementType;
  const _sepChevronTag = (props.sepChevron?.as ?? "span") as React.ElementType;
  const _shellTag = (props.shell?.as ?? "div") as React.ElementType;
  const _titleWrapTag = (props.titleWrap?.as ?? "span") as React.ElementType;
  const _usagePillTag = (props.usagePill?.as ?? "span") as React.ElementType;
  const _variantsStripTag = (props.variantsStrip?.as ?? "div") as React.ElementType;
  const _viewToggleWrapTag = (props.viewToggleWrap?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_WorkshopBarView_div_0b25f49c_0", props.inline ? "v-inline" : "", props.hasUsage ? "v-hasUsage" : "", props.baseActive ? "v-baseActive" : "", props.canAddVariant ? "v-canAddVariant" : "", props.addingVariant ? "v-addingVariant" : "", props.supportsViewToggle ? "v-supportsViewToggle" : "", props.contextActive ? "v-contextActive" : "", props.isolatedActive ? "v-isolatedActive" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.shell?.className, props.className].filter(Boolean).join(" ");
  return (
    <_shellTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "addBtn", "addConfirmBtn", "addForm", "addInput", "addingVariant", "backBtn", "backClickedDisabled", "backLabel", "bar", "baseActive", "baseBtn", "canAddVariant", "children", "className", "compName", "componentName", "contextActive", "contextBtn", "contextModeClickedDisabled", "exclGroupsSlot", "flagsSlot", "glyph", "hasUsage", "inline", "isolateBtn", "isolateModeClickedDisabled", "isolatedActive", "modeGroup", "onBackClicked", "onContextModeClicked", "onIsolateModeClicked", "onOpenAddVariantClicked", "onResetVariantsClicked", "onVariantCancelled", "onVariantConfirmClicked", "onVariantDraftChanged", "onVariantSubmitted", "openAddVariantClickedDisabled", "pcStyle", "resetVariantsClickedDisabled", "rootLabel", "sep1", "sep2", "sepChevron", "shell", "style", "supportsViewToggle", "titleWrap", "usageBadge", "usagePill", "variantCancelledDisabled", "variantConfirmClickedDisabled", "variantDraft", "variantDraftChangedDisabled", "variantSubmittedDisabled", "variantsStrip", "viewToggleWrap"])} {..._omit(props.shell as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.shell?.style, ...props.style }}>
      {props.shell?.children !== undefined ? props.shell.children : (<>
        <_barTag data-testid="component-workshop-bar" {..._omit(props.bar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopBarView_div_ac50da72_0", props.bar?.className].filter(Boolean).join(" ")}>
          {props.bar?.children !== undefined ? props.bar.children : (<>
            <_backBtnTag data-testid="workshop-back-btn" title="Return to Scene (Esc)" type="button" onClick={() => { if (!props.backClickedDisabled) props.onBackClicked?.(); }} disabled={Boolean(props.backClickedDisabled)} {..._omit(props.backBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopBarView_button_c1d76d30_0", props.backBtn?.className].filter(Boolean).join(" ")}>
              {props.backBtn?.children !== undefined ? props.backBtn.children : (<>
                <icons.IconArrowLeft $$scopeClassName="_pc_inst_7b2b2abb_0" size="xs" />
                <_backLabelTag {..._omit(props.backLabel as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopBarView_span_d5eab858_0", props.backLabel?.className].filter(Boolean).join(" ")}>
                  {props.backLabel?.children !== undefined ? props.backLabel.children : (<>
                    {props.rootLabel ?? "Scene"}
                  </>)}
                </_backLabelTag>
              </>)}
            </_backBtnTag>
            <_sepChevronTag aria-hidden="true" {..._omit(props.sepChevron as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopBarView_span_2ca80924_0", props.sepChevron?.className].filter(Boolean).join(" ")}>
              {props.sepChevron?.children !== undefined ? props.sepChevron.children : (<>
                <icons.IconChevronRight $$scopeClassName="_pc_inst_44a2c51d_0" size="xs" />
              </>)}
            </_sepChevronTag>
            <_titleWrapTag data-testid="workshop-component-title" {..._omit(props.titleWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopBarView_span_25292127_0", props.titleWrap?.className].filter(Boolean).join(" ")}>
              {props.titleWrap?.children !== undefined ? props.titleWrap.children : (<>
                <_glyphTag aria-hidden="true" {..._omit(props.glyph as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopBarView_span_71b0ddbf_0", props.glyph?.className].filter(Boolean).join(" ")}>
                  {props.glyph?.children !== undefined ? props.glyph.children : (<>
                    <icons.IconComponent $$scopeClassName="_pc_inst_938a881e_0" size="xs" />
                  </>)}
                </_glyphTag>
                <_compNameTag {..._omit(props.compName as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopBarView_span_0bf90e77_0", props.compName?.className].filter(Boolean).join(" ")}>
                  {props.compName?.children !== undefined ? props.compName.children : (<>
                    {props.componentName ?? "Component"}
                  </>)}
                </_compNameTag>
                <_usagePillTag {..._omit(props.usagePill as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopBarView_span_4a469e69_0", props.usagePill?.className].filter(Boolean).join(" ")}>
                  {props.usagePill?.children !== undefined ? props.usagePill.children : (<>
                    {props.usageBadge ?? ""}
                  </>)}
                </_usagePillTag>
              </>)}
            </_titleWrapTag>
            <_sep1Tag aria-hidden="true" {..._omit(props.sep1 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_WorkshopBarView_span_97ff4bf0_0", props.sep1?.className].filter(Boolean).join(" ")} />
            <_variantsStripTag data-testid="workshop-variant-strip" role="tablist" {..._omit(props.variantsStrip as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopBarView_div_541801c2_0", props.variantsStrip?.className].filter(Boolean).join(" ")}>
              {props.variantsStrip?.children !== undefined ? props.variantsStrip.children : (<>
                <_baseBtnTag data-testid="workshop-variant-base" role="tab" type="button" onClick={() => { if (!props.resetVariantsClickedDisabled) props.onResetVariantsClicked?.(); }} disabled={Boolean(props.resetVariantsClickedDisabled)} {..._omit(props.baseBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopBarView_button_961c01ba_0", props.baseBtn?.className].filter(Boolean).join(" ")}>
                  {props.baseBtn?.children !== undefined ? props.baseBtn.children : (<>
                    Base
                  </>)}
                </_baseBtnTag>
                {props.exclGroupsSlot}
                {props.flagsSlot}
                <_addBtnTag data-testid="workshop-add-variant-btn" type="button" onClick={() => { if (!props.openAddVariantClickedDisabled) props.onOpenAddVariantClicked?.(); }} disabled={Boolean(props.openAddVariantClickedDisabled)} {..._omit(props.addBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopBarView_button_65e79612_0", props.addBtn?.className].filter(Boolean).join(" ")}>
                  {props.addBtn?.children !== undefined ? props.addBtn.children : (<>
                    + Variant
                  </>)}
                </_addBtnTag>
                <_addFormTag {..._omit(props.addForm as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopBarView_div_93ad596b_0", props.addForm?.className].filter(Boolean).join(" ")}>
                  {props.addForm?.children !== undefined ? props.addForm.children : (<>
                    <_addInputTag autofocus="true" data-testid="workshop-add-variant-input" placeholder="stormy…" type="text" value={props.variantDraft ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.variantDraftChangedDisabled) props.onVariantDraftChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.variantCancelledDisabled) props.onVariantCancelled?.(); } }} disabled={Boolean(props.variantDraftChangedDisabled && props.variantSubmittedDisabled && props.variantCancelledDisabled)} {..._omit(props.addInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_WorkshopBarView_input_cec8496b_0", props.addInput?.className].filter(Boolean).join(" ")} />
                    <_addConfirmBtnTag data-testid="workshop-add-variant-confirm" type="button" onClick={() => { if (!props.variantConfirmClickedDisabled) props.onVariantConfirmClicked?.(); }} disabled={Boolean(props.variantConfirmClickedDisabled)} {..._omit(props.addConfirmBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopBarView_button_e3427e8f_0", props.addConfirmBtn?.className].filter(Boolean).join(" ")}>
                      {props.addConfirmBtn?.children !== undefined ? props.addConfirmBtn.children : (<>
                        Add
                      </>)}
                    </_addConfirmBtnTag>
                  </>)}
                </_addFormTag>
              </>)}
            </_variantsStripTag>
            <_viewToggleWrapTag {..._omit(props.viewToggleWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopBarView_div_0f3860bb_0", props.viewToggleWrap?.className].filter(Boolean).join(" ")}>
              {props.viewToggleWrap?.children !== undefined ? props.viewToggleWrap.children : (<>
                <_sep2Tag aria-hidden="true" {..._omit(props.sep2 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_WorkshopBarView_span_988a4f2a_0", props.sep2?.className].filter(Boolean).join(" ")} />
                <_modeGroupTag aria-label="Workshop view mode" data-testid="workshop-mode-toggle" role="radiogroup" {..._omit(props.modeGroup as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopBarView_div_2d63a4ff_0", props.modeGroup?.className].filter(Boolean).join(" ")}>
                  {props.modeGroup?.children !== undefined ? props.modeGroup.children : (<>
                    <_contextBtnTag data-testid="workshop-mode-context" role="radio" type="button" onClick={() => { if (!props.contextModeClickedDisabled) props.onContextModeClicked?.(); }} disabled={Boolean(props.contextModeClickedDisabled)} {..._omit(props.contextBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopBarView_button_12b19eb9_0", props.contextBtn?.className].filter(Boolean).join(" ")}>
                      {props.contextBtn?.children !== undefined ? props.contextBtn.children : (<>
                        In Context
                      </>)}
                    </_contextBtnTag>
                    <_isolateBtnTag data-testid="workshop-mode-isolate" role="radio" type="button" onClick={() => { if (!props.isolateModeClickedDisabled) props.onIsolateModeClicked?.(); }} disabled={Boolean(props.isolateModeClickedDisabled)} {..._omit(props.isolateBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_WorkshopBarView_button_89ed4993_0", props.isolateBtn?.className].filter(Boolean).join(" ")}>
                      {props.isolateBtn?.children !== undefined ? props.isolateBtn.children : (<>
                        Isolate
                      </>)}
                    </_isolateBtnTag>
                  </>)}
                </_modeGroupTag>
              </>)}
            </_viewToggleWrapTag>
          </>)}
        </_barTag>
      </>)}
    </_shellTag>
  );
});

export type WorkshopBarViewProps = BaseWorkshopBarViewProps;
export const WorkshopBarView = React.memo(_WorkshopBarView);

