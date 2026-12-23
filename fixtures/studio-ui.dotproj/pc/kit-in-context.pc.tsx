import React from "react";
import "./tokens.pc.css";
import "./kit-in-context.pc.css";
import * as i from "./kit-icons.pc.tsx";
import * as a from "./kit-atoms.pc.tsx";
import * as kit from "./kit-chrome.pc.tsx";
import * as chat from "./kit-chat.pc.tsx";
import * as left from "./left-sidebar.pc.tsx";
import * as insp from "./inspector-controls.pc.tsx";
import * as mod from "./modals.pc.tsx";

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

export type BaseStudioLeftPanelProps = {
  bar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  panel?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stage?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tree?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "bar" | "children" | "className" | "panel" | "pcStyle" | "stage" | "style" | "tree"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StudioLeftPanel = React.forwardRef<HTMLElement, BaseStudioLeftPanelProps>(function _StudioLeftPanel(props, ref) {
  const _barTag = (props.bar?.as ?? "div") as React.ElementType;
  const _panelTag = (props.panel?.as ?? "div") as React.ElementType;
  const _stageTag = (props.stage?.as ?? "div") as React.ElementType;
  const _treeTag = (props.tree?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_StudioLeftPanel_div_71950955_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.stage?.className, props.className].filter(Boolean).join(" ");
  return (
    <_stageTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "bar", "children", "className", "panel", "pcStyle", "stage", "style", "tree"])} {..._omit(props.stage as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.stage?.style, ...props.style }}>
      {props.stage?.children !== undefined ? props.stage.children : (<>
        <_panelTag {..._omit(props.panel as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioLeftPanel_div_a97c3534_0", props.panel?.className].filter(Boolean).join(" ")}>
          {props.panel?.children !== undefined ? props.panel.children : (<>
            <kit.KitPanelHeader $$scopeClassName="_pc_inst_32fac5ee_0" left={<><a.KitText $$scopeClassName="_pc_inst_e34fcda1_0" role="body" tone="primary" weight="semibold">
  Dotwork Studio UI
</a.KitText>
</>} right={<><a.KitIconButton $$scopeClassName="_pc_inst_35ca8857_0" size="xs" tone="ghost">
  <i.IconSearch $$scopeClassName="_pc_inst_b5845e43_0" size="xs" />
</a.KitIconButton>
<a.KitIconButton $$scopeClassName="_pc_inst_35ca8857_1" size="xs" tone="ghost">
  <i.IconPanelLeft $$scopeClassName="_pc_inst_41b6760f_0" size="xs" />
</a.KitIconButton>
</>} />
            <kit.KitTabBar $$scopeClassName="_pc_inst_0f762def_0" spread="even">
              <kit.KitTab $$scopeClassName="_pc_inst_12e5921c_0" active={true} grow={true} icon={<><i.IconLayers $$scopeClassName="_pc_inst_1f1cadc3_0" size="xs" />
</>}>
                Layers
              </kit.KitTab>
              <kit.KitTab $$scopeClassName="_pc_inst_12e5921c_1" grow={true} icon={<><i.IconFolder $$scopeClassName="_pc_inst_e1e6a70a_0" size="xs" />
</>}>
                Files
              </kit.KitTab>
            </kit.KitTabBar>
            <_barTag {..._omit(props.bar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioLeftPanel_div_bcdf9c64_0", props.bar?.className].filter(Boolean).join(" ")}>
              {props.bar?.children !== undefined ? props.bar.children : (<>
                <a.KitText $$scopeClassName="_pc_inst_3ddbf702_0" role="micro" tone="faint">
                  LAYERS
                </a.KitText>
                <a.KitIconButton $$scopeClassName="_pc_inst_b087d878_0" size="xs" tone="ghost">
                  <i.IconPlus $$scopeClassName="_pc_inst_bc49cb44_0" size="xs" />
                </a.KitIconButton>
              </>)}
            </_barTag>
            <_treeTag {..._omit(props.tree as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioLeftPanel_div_61a05a07_0", props.tree?.className].filter(Boolean).join(" ")}>
              {props.tree?.children !== undefined ? props.tree.children : (<>
                <left.LayerRow $$scopeClassName="_pc_inst_69d7d06a_0" depth={0} kind="component" chevron={<><i.IconChevronDown $$scopeClassName="_pc_inst_b3f733f8_0" size="xs" />
</>} icon={<><i.IconComponent $$scopeClassName="_pc_inst_9d1d9b44_0" size="xs" />
</>}>
                  InspectorSection
                </left.LayerRow>
                <left.LayerRow $$scopeClassName="_pc_inst_69d7d06a_1" depth={1} kind="element" selected={true} chevron={<><i.IconChevronDown $$scopeClassName="_pc_inst_6f06469d_0" size="xs" />
</>} icon={<><i.IconBox $$scopeClassName="_pc_inst_6c4b850f_0" size="xs" />
</>}>
                  head
                </left.LayerRow>
                <left.LayerRow $$scopeClassName="_pc_inst_69d7d06a_2" depth={2} kind="element" chevron={<><i.IconChevronDown $$scopeClassName="_pc_inst_5c76e8d2_0" size="xs" />
</>} icon={<><i.IconBox $$scopeClassName="_pc_inst_4e6ba408_0" size="xs" />
</>}>
                  titleGroup
                </left.LayerRow>
                <left.LayerRow $$scopeClassName="_pc_inst_69d7d06a_3" depth={3} kind="slot" icon={<><i.IconSlot $$scopeClassName="_pc_inst_49c6ed3c_0" size="xs" />
</>}>
                  title
                </left.LayerRow>
                <left.LayerRow $$scopeClassName="_pc_inst_69d7d06a_4" depth={4} kind="text" icon={<><i.IconType $$scopeClassName="_pc_inst_3cbd601d_0" size="xs" />
</>}>
                  Brushwork
                </left.LayerRow>
                <left.LayerRow $$scopeClassName="_pc_inst_69d7d06a_5" depth={2} kind="slot" icon={<><i.IconSlot $$scopeClassName="_pc_inst_965d9a2a_0" size="xs" />
</>}>
                  meta
                </left.LayerRow>
                <left.LayerRow $$scopeClassName="_pc_inst_69d7d06a_6" depth={1} kind="element" chevron={<><i.IconChevronDown $$scopeClassName="_pc_inst_24ba1756_0" size="xs" />
</>} icon={<><i.IconBox $$scopeClassName="_pc_inst_8ccb5c74_0" size="xs" />
</>}>
                  body
                </left.LayerRow>
                <left.LayerRow $$scopeClassName="_pc_inst_69d7d06a_7" depth={2} kind="instance" icon={<><i.IconDiamond $$scopeClassName="_pc_inst_f3f520a8_0" size="xs" />
</>}>
                  KitSlider
                </left.LayerRow>
                <left.LayerRow $$scopeClassName="_pc_inst_69d7d06a_8" depth={2} kind="instance" icon={<><i.IconDiamond $$scopeClassName="_pc_inst_96126a03_0" size="xs" />
</>}>
                  InspectorSelect
                </left.LayerRow>
                <left.LayerRow $$scopeClassName="_pc_inst_69d7d06a_9" depth={2} kind="element" dim={true} icon={<><i.IconEyeOff $$scopeClassName="_pc_inst_91598918_0" size="xs" />
</>}>
                  LegacyOverlay
                </left.LayerRow>
                <left.LayerRow $$scopeClassName="_pc_inst_69d7d06a_10" depth={0} kind="component" chevron={<><i.IconChevronRight $$scopeClassName="_pc_inst_5248e81f_0" size="xs" />
</>} icon={<><i.IconComponent $$scopeClassName="_pc_inst_93d28d87_0" size="xs" />
</>}>
                  SpotlightModal
                </left.LayerRow>
              </>)}
            </_treeTag>
            <kit.KitPanelFooter $$scopeClassName="_pc_inst_8529eee4_0" left={<><a.KitText $$scopeClassName="_pc_inst_093d30e8_0" role="mono" tone="faint">
  kit-in-context.pc
</a.KitText>
</>} right={<><a.KitText $$scopeClassName="_pc_inst_093d30e8_1" role="mono" tone="faint">
  21 files
</a.KitText>
</>} />
          </>)}
        </_panelTag>
      </>)}
    </_stageTag>
  );
});

export type StudioLeftPanelProps = BaseStudioLeftPanelProps;
export const StudioLeftPanel = React.memo(_StudioLeftPanel);

export type BaseStudioInspectorProps = {
  btnRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chkRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  panel?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  scroll?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stage?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "btnRow" | "children" | "chkRow" | "className" | "panel" | "pcStyle" | "scroll" | "stage" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StudioInspector = React.forwardRef<HTMLElement, BaseStudioInspectorProps>(function _StudioInspector(props, ref) {
  const _btnRowTag = (props.btnRow?.as ?? "div") as React.ElementType;
  const _chkRowTag = (props.chkRow?.as ?? "div") as React.ElementType;
  const _panelTag = (props.panel?.as ?? "div") as React.ElementType;
  const _scrollTag = (props.scroll?.as ?? "div") as React.ElementType;
  const _stageTag = (props.stage?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_StudioInspector_div_325776dd_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.stage?.className, props.className].filter(Boolean).join(" ");
  return (
    <_stageTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "btnRow", "children", "chkRow", "className", "panel", "pcStyle", "scroll", "stage", "style"])} {..._omit(props.stage as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.stage?.style, ...props.style }}>
      {props.stage?.children !== undefined ? props.stage.children : (<>
        <_panelTag {..._omit(props.panel as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioInspector_div_6b4671dd_0", props.panel?.className].filter(Boolean).join(" ")}>
          {props.panel?.children !== undefined ? props.panel.children : (<>
            <kit.KitTabBar $$scopeClassName="_pc_inst_d050e37b_0" spread="icons">
              <kit.KitTab $$scopeClassName="_pc_inst_f5bace2a_0" active={true} iconOnly={true} icon={<><i.IconPalette $$scopeClassName="_pc_inst_e102161b_0" size="sm" />
</>} />
              <kit.KitTab $$scopeClassName="_pc_inst_f5bace2a_1" iconOnly={true} icon={<><i.IconSliders $$scopeClassName="_pc_inst_3c2756a3_0" size="sm" />
</>} />
            </kit.KitTabBar>
            <kit.KitVariantScopeBar $$scopeClassName="_pc_inst_2c5d9845_0" label={"Variant"}>
              <a.KitDot $$scopeClassName="_pc_inst_c96fec3b_0" tone="muted" />
              <a.KitText $$scopeClassName="_pc_inst_ac5c05a3_0" role="caption" tone="primary" weight="medium">
                Base
              </a.KitText>
            </kit.KitVariantScopeBar>
            <_scrollTag {..._omit(props.scroll as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioInspector_div_0064da3e_0", props.scroll?.className].filter(Boolean).join(" ")}>
              {props.scroll?.children !== undefined ? props.scroll.children : (<>
                <insp.InspectorSection $$scopeClassName="_pc_inst_8610e3a0_0" meta={"6"} title={"LAYOUT"}>
                  <insp.InspectorRow $$scopeClassName="_pc_inst_ccf10667_0" layout="stack">
                    <insp.InspectorLabel $$scopeClassName="_pc_inst_ad044549_0">
                      Display
                    </insp.InspectorLabel>
                    <insp.InspectorSegmented $$scopeClassName="_pc_inst_ff73454b_0">
                      <insp.InspectorSegmentedOption $$scopeClassName="_pc_inst_00ac0029_0">
                        Block
                      </insp.InspectorSegmentedOption>
                      <insp.InspectorSegmentedOption $$scopeClassName="_pc_inst_00ac0029_1" active={true}>
                        Flex
                      </insp.InspectorSegmentedOption>
                      <insp.InspectorSegmentedOption $$scopeClassName="_pc_inst_00ac0029_2">
                        Grid
                      </insp.InspectorSegmentedOption>
                      <insp.InspectorSegmentedOption $$scopeClassName="_pc_inst_00ac0029_3">
                        None
                      </insp.InspectorSegmentedOption>
                    </insp.InspectorSegmented>
                  </insp.InspectorRow>
                  <insp.InspectorRow $$scopeClassName="_pc_inst_ccf10667_1" layout="inline">
                    <insp.InspectorLabel $$scopeClassName="_pc_inst_2cbf6c5c_0">
                      Align
                    </insp.InspectorLabel>
                    <insp.InspectorSelect $$scopeClassName="_pc_inst_bf4f6b8e_0" />
                  </insp.InspectorRow>
                  <insp.InspectorRow $$scopeClassName="_pc_inst_ccf10667_2" layout="stack">
                    <insp.InspectorLabel $$scopeClassName="_pc_inst_f9eeaefb_0">
                      Size
                    </insp.InspectorLabel>
                    <insp.InspectorPairedGrid $$scopeClassName="_pc_inst_38bbdb4a_0" columns="two">
                      <insp.InspectorNumberBox $$scopeClassName="_pc_inst_0d525183_0" prefix={"W"} unit={"px"} />
                      <insp.InspectorNumberBox $$scopeClassName="_pc_inst_0d525183_1" prefix={"H"} unit={"px"} />
                    </insp.InspectorPairedGrid>
                  </insp.InspectorRow>
                </insp.InspectorSection>
                <insp.InspectorSection $$scopeClassName="_pc_inst_8610e3a0_1" meta={"4"} title={"BRUSHWORK & MOTION"}>
                  <insp.InspectorRow $$scopeClassName="_pc_inst_8f758df2_0" layout="stack">
                    <insp.InspectorRowHeader $$scopeClassName="_pc_inst_296207e5_0" left={<><insp.InspectorLabel $$scopeClassName="_pc_inst_69f51548_0" scrub={true}>
  Pigment Opacity
</insp.InspectorLabel>
</>} right={<><insp.InspectorValue $$scopeClassName="_pc_inst_35bb7e1b_0">
  0.72
</insp.InspectorValue>
</>} />
                    <a.KitSlider $$scopeClassName="_pc_inst_45eddd3d_0" pct={72} sweetLeft={30} sweetWidth={45} compact={true} sweet={true} readout={null} />
                  </insp.InspectorRow>
                  <insp.InspectorRow $$scopeClassName="_pc_inst_8f758df2_1" layout="stack">
                    <insp.InspectorRowHeader $$scopeClassName="_pc_inst_b6f2d6f8_0" left={<><insp.InspectorLabel $$scopeClassName="_pc_inst_34ea1df5_0" scrub={true}>
  Flow Turbulence
</insp.InspectorLabel>
</>} right={<><insp.InspectorValue $$scopeClassName="_pc_inst_2e42f7f2_0">
  0.34
</insp.InspectorValue>
</>} />
                    <a.KitSlider $$scopeClassName="_pc_inst_811b4690_0" pct={34} compact={true} readout={null} />
                  </insp.InspectorRow>
                  <insp.InspectorRow $$scopeClassName="_pc_inst_8f758df2_2" layout="inline">
                    <insp.InspectorLabel $$scopeClassName="_pc_inst_2cc9a9f8_0">
                      Paper Grain
                    </insp.InspectorLabel>
                    <insp.InspectorToggle $$scopeClassName="_pc_inst_008db13a_0" on={true} />
                  </insp.InspectorRow>
                  <insp.InspectorRow $$scopeClassName="_pc_inst_8f758df2_3" layout="inline">
                    <insp.InspectorLabel $$scopeClassName="_pc_inst_9814c415_0">
                      Clip Bounds
                    </insp.InspectorLabel>
                    <insp.InspectorToggle $$scopeClassName="_pc_inst_812b408d_0" />
                  </insp.InspectorRow>
                  <insp.InspectorPillGroup $$scopeClassName="_pc_inst_a8f1f170_0">
                    <insp.InspectorPill $$scopeClassName="_pc_inst_2649b05f_0" active={true}>
                      Impasto
                    </insp.InspectorPill>
                    <insp.InspectorPill $$scopeClassName="_pc_inst_2649b05f_1">
                      Ink Wash
                    </insp.InspectorPill>
                    <insp.InspectorPill $$scopeClassName="_pc_inst_2649b05f_2">
                      Chalk
                    </insp.InspectorPill>
                  </insp.InspectorPillGroup>
                </insp.InspectorSection>
                <insp.InspectorSection $$scopeClassName="_pc_inst_8610e3a0_2" meta={"kit"} title={"ACTIONS & CHECKS"}>
                  <_chkRowTag {..._omit(props.chkRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioInspector_div_6709a9f8_0", props.chkRow?.className].filter(Boolean).join(" ")}>
                    {props.chkRow?.children !== undefined ? props.chkRow.children : (<>
                      <a.KitCheckbox $$scopeClassName="_pc_inst_16dfd80a_0" state="checked" mark={<><i.IconCheck $$scopeClassName="_pc_inst_b4f92bc0_0" size="xs" />
</>} />
                      <a.KitText $$scopeClassName="_pc_inst_c5c780ac_0" role="small" tone="secondary">
                        Sync light &amp; dark tokens
                      </a.KitText>
                    </>)}
                  </_chkRowTag>
                  <_btnRowTag {..._omit(props.btnRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioInspector_div_c3601808_0", props.btnRow?.className].filter(Boolean).join(" ")}>
                    {props.btnRow?.children !== undefined ? props.btnRow.children : (<>
                      <a.KitButton $$scopeClassName="_pc_inst_cc259b30_0" size="sm" tone="subtle">
                        Reset
                      </a.KitButton>
                      <a.KitButton $$scopeClassName="_pc_inst_cc259b30_1" size="sm" tone="accent">
                        Apply
                      </a.KitButton>
                      <a.KitButton $$scopeClassName="_pc_inst_cc259b30_2" size="sm" tone="solid">
                        Save
                      </a.KitButton>
                    </>)}
                  </_btnRowTag>
                </insp.InspectorSection>
              </>)}
            </_scrollTag>
          </>)}
        </_panelTag>
      </>)}
    </_stageTag>
  );
});

export type StudioInspectorProps = BaseStudioInspectorProps;
export const StudioInspector = React.memo(_StudioInspector);

export type BaseStudioOverlaysProps = {
  h1?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  h2?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  hints?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  searchLeft?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  spotBody?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  spotWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stage?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "h1" | "h2" | "hints" | "pcStyle" | "searchLeft" | "spotBody" | "spotWrap" | "stage" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StudioOverlays = React.forwardRef<HTMLElement, BaseStudioOverlaysProps>(function _StudioOverlays(props, ref) {
  const _h1Tag = (props.h1?.as ?? "div") as React.ElementType;
  const _h2Tag = (props.h2?.as ?? "div") as React.ElementType;
  const _hintsTag = (props.hints?.as ?? "div") as React.ElementType;
  const _searchLeftTag = (props.searchLeft?.as ?? "div") as React.ElementType;
  const _spotBodyTag = (props.spotBody?.as ?? "div") as React.ElementType;
  const _spotWrapTag = (props.spotWrap?.as ?? "div") as React.ElementType;
  const _stageTag = (props.stage?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_StudioOverlays_div_bc061543_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.stage?.className, props.className].filter(Boolean).join(" ");
  return (
    <_stageTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "h1", "h2", "hints", "pcStyle", "searchLeft", "spotBody", "spotWrap", "stage", "style"])} {..._omit(props.stage as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.stage?.style, ...props.style }}>
      {props.stage?.children !== undefined ? props.stage.children : (<>
        <kit.KitTopModeBar $$scopeClassName="_pc_inst_ac70bcac_0" />
        <_spotWrapTag {..._omit(props.spotWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioOverlays_div_48e0921d_0", props.spotWrap?.className].filter(Boolean).join(" ")}>
          {props.spotWrap?.children !== undefined ? props.spotWrap.children : (<>
            <mod.SpotlightHeader $$scopeClassName="_pc_inst_fa7d3919_0">
              <_searchLeftTag {..._omit(props.searchLeft as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioOverlays_div_623f59dd_0", props.searchLeft?.className].filter(Boolean).join(" ")}>
                {props.searchLeft?.children !== undefined ? props.searchLeft.children : (<>
                  <i.IconSearch $$scopeClassName="_pc_inst_61a04b9f_0" size="md" />
                  <a.KitText $$scopeClassName="_pc_inst_b2c2118d_0" role="title" tone="primary">
                    KitSlider
                  </a.KitText>
                </>)}
              </_searchLeftTag>
              <mod.SpotlightAskAiBtn $$scopeClassName="_pc_inst_4bac26ab_0">
                <i.IconSparkles $$scopeClassName="_pc_inst_94db42be_0" size="xs" />
                Ask AI
              </mod.SpotlightAskAiBtn>
            </mod.SpotlightHeader>
            <_spotBodyTag {..._omit(props.spotBody as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioOverlays_div_d108ec3e_0", props.spotBody?.className].filter(Boolean).join(" ")}>
              {props.spotBody?.children !== undefined ? props.spotBody.children : (<>
                <kit.KitMenuLabel $$scopeClassName="_pc_inst_879023b2_0">
                  <a.KitText $$scopeClassName="_pc_inst_0fc0c46a_0" role="micro" tone="faint">
                    COMPONENTS
                  </a.KitText>
                </kit.KitMenuLabel>
                <mod.SpotlightRow $$scopeClassName="_pc_inst_ea07920d_0" tone="active" icon={<><i.IconComponent $$scopeClassName="_pc_inst_00b9b63c_0" size="sm" />
</>} label={<><a.KitText $$scopeClassName="_pc_inst_bc14a16b_0" role="body" tone="prop" weight="medium">
  KitSlider
</a.KitText>
</>} trailing={<><a.KitIconButton $$scopeClassName="_pc_inst_3e522a69_0" size="xs" tone="accent">
  <i.IconPlus $$scopeClassName="_pc_inst_92b77dce_0" size="xs" />
</a.KitIconButton>
</>} />
                <mod.SpotlightRow $$scopeClassName="_pc_inst_ea07920d_1" icon={<><i.IconFile $$scopeClassName="_pc_inst_bfc59c8c_0" size="sm" />
</>} label={"kit-atoms.pc"} trailing={<><a.KitText $$scopeClassName="_pc_inst_67cbb74e_0" role="small" tone="faint">
  18 exports
</a.KitText>
</>} />
                <mod.SpotlightRow $$scopeClassName="_pc_inst_ea07920d_2" icon={<><i.IconToken $$scopeClassName="_pc_inst_3805fda4_0" size="sm" />
</>} label={"accent"} trailing={<><a.KitText $$scopeClassName="_pc_inst_9f84ad8d_0" role="mono" tone="faint">
  #85aed1
</a.KitText>
</>} />
              </>)}
            </_spotBodyTag>
            <mod.SpotlightFooter $$scopeClassName="_pc_inst_1b5e45c7_0">
              <_hintsTag {..._omit(props.hints as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioOverlays_div_6c32a966_0", props.hints?.className].filter(Boolean).join(" ")}>
                {props.hints?.children !== undefined ? props.hints.children : (<>
                  <_h1Tag {..._omit(props.h1 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioOverlays_div_66fa5889_0", props.h1?.className].filter(Boolean).join(" ")}>
                    {props.h1?.children !== undefined ? props.h1.children : (<>
                      <a.KitKbd $$scopeClassName="_pc_inst_66e2daf3_0">
                        ↵
                      </a.KitKbd>
                      <a.KitText $$scopeClassName="_pc_inst_b9c144cb_0" role="small" tone="muted">
                        Go to source
                      </a.KitText>
                    </>)}
                  </_h1Tag>
                  <_h2Tag {..._omit(props.h2 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioOverlays_div_63fa53d0_0", props.h2?.className].filter(Boolean).join(" ")}>
                    {props.h2?.children !== undefined ? props.h2.children : (<>
                      <a.KitKbd $$scopeClassName="_pc_inst_8d56daea_0">
                        ⌘↵
                      </a.KitKbd>
                      <a.KitText $$scopeClassName="_pc_inst_cd4aee78_0" role="small" tone="muted">
                        Insert
                      </a.KitText>
                    </>)}
                  </_h2Tag>
                </>)}
              </_hintsTag>
              <a.KitKbd $$scopeClassName="_pc_inst_8d5de078_0">
                ⌘/
              </a.KitKbd>
            </mod.SpotlightFooter>
          </>)}
        </_spotWrapTag>
        <chat.KitPinCard $$scopeClassName="_pc_inst_f7720fd2_0" context={<><chat.KitPinBreadcrumb $$scopeClassName="_pc_inst_a84f9247_0">
  <a.KitText $$scopeClassName="_pc_inst_135b2afc_0" role="small" tone="prop" weight="semibold">
    KitSlider
  </a.KitText>
  <a.KitText $$scopeClassName="_pc_inst_135b2afc_1" role="small" tone="faint">
    ›
  </a.KitText>
  <a.KitText $$scopeClassName="_pc_inst_135b2afc_2" role="small" tone="secondary">
    track
  </a.KitText>
</chat.KitPinBreadcrumb>
</>}>
          <a.KitText $$scopeClassName="_pc_inst_ae6e6473_0" role="caption" tone="primary">
            Match the 4px accent fill bar across all inspector and motion sliders.
          </a.KitText>
        </chat.KitPinCard>
        <kit.KitBottomDock $$scopeClassName="_pc_inst_3295e9b1_0" />
      </>)}
    </_stageTag>
  );
});

export type StudioOverlaysProps = BaseStudioOverlaysProps;
export const StudioOverlays = React.memo(_StudioOverlays);

export type BaseStudioFilesProps = {
  acts?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  bar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  panel?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stage?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tree?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "acts" | "bar" | "children" | "className" | "panel" | "pcStyle" | "stage" | "style" | "tree"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _StudioFiles = React.forwardRef<HTMLElement, BaseStudioFilesProps>(function _StudioFiles(props, ref) {
  const _actsTag = (props.acts?.as ?? "div") as React.ElementType;
  const _barTag = (props.bar?.as ?? "div") as React.ElementType;
  const _panelTag = (props.panel?.as ?? "div") as React.ElementType;
  const _stageTag = (props.stage?.as ?? "div") as React.ElementType;
  const _treeTag = (props.tree?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_StudioFiles_div_1743ad93_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.stage?.className, props.className].filter(Boolean).join(" ");
  return (
    <_stageTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "acts", "bar", "children", "className", "panel", "pcStyle", "stage", "style", "tree"])} {..._omit(props.stage as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.stage?.style, ...props.style }}>
      {props.stage?.children !== undefined ? props.stage.children : (<>
        <_panelTag {..._omit(props.panel as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioFiles_div_c70df193_0", props.panel?.className].filter(Boolean).join(" ")}>
          {props.panel?.children !== undefined ? props.panel.children : (<>
            <kit.KitPanelHeader $$scopeClassName="_pc_inst_f395614d_0" left={<><a.KitText $$scopeClassName="_pc_inst_67f10cc0_0" role="body" tone="primary" weight="semibold">
  Dotwork Studio UI
</a.KitText>
</>} right={<><a.KitIconButton $$scopeClassName="_pc_inst_4c32eae6_0" size="xs" tone="ghost">
  <i.IconSearch $$scopeClassName="_pc_inst_316bd92f_0" size="xs" />
</a.KitIconButton>
<a.KitIconButton $$scopeClassName="_pc_inst_4c32eae6_1" size="xs" tone="ghost">
  <i.IconPanelLeft $$scopeClassName="_pc_inst_7db5f593_0" size="xs" />
</a.KitIconButton>
</>} />
            <kit.KitTabBar $$scopeClassName="_pc_inst_373a9646_0" spread="even">
              <kit.KitTab $$scopeClassName="_pc_inst_58645e68_0" grow={true} icon={<><i.IconLayers $$scopeClassName="_pc_inst_629f3de2_0" size="xs" />
</>}>
                Layers
              </kit.KitTab>
              <kit.KitTab $$scopeClassName="_pc_inst_58645e68_1" active={true} grow={true} icon={<><i.IconFolder $$scopeClassName="_pc_inst_258beb13_0" size="xs" />
</>}>
                Files
              </kit.KitTab>
            </kit.KitTabBar>
            <_barTag {..._omit(props.bar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioFiles_div_d0116275_0", props.bar?.className].filter(Boolean).join(" ")}>
              {props.bar?.children !== undefined ? props.bar.children : (<>
                <a.KitText $$scopeClassName="_pc_inst_6f3642a6_0" role="micro" tone="faint">
                  FILES
                </a.KitText>
                <_actsTag {..._omit(props.acts as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioFiles_div_b7ac3749_0", props.acts?.className].filter(Boolean).join(" ")}>
                  {props.acts?.children !== undefined ? props.acts.children : (<>
                    <a.KitIconButton $$scopeClassName="_pc_inst_b4609c9c_0" size="xs" tone="ghost">
                      <i.IconSearch $$scopeClassName="_pc_inst_f4902e7c_0" size="xs" />
                    </a.KitIconButton>
                    <a.KitIconButton $$scopeClassName="_pc_inst_b4609c9c_1" size="xs" tone="ghost">
                      <i.IconPlus $$scopeClassName="_pc_inst_26dfdbfb_0" size="xs" />
                    </a.KitIconButton>
                  </>)}
                </_actsTag>
              </>)}
            </_barTag>
            <_treeTag {..._omit(props.tree as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_StudioFiles_div_ec3f69e8_0", props.tree?.className].filter(Boolean).join(" ")}>
              {props.tree?.children !== undefined ? props.tree.children : (<>
                <left.FileNavRow $$scopeClassName="_pc_inst_27444285_0" depth={0} kind="token" chevron={<><i.IconChevronDown $$scopeClassName="_pc_inst_f3590d06_0" size="xs" />
</>} icon={<><i.IconToken $$scopeClassName="_pc_inst_2e8979a0_0" size="xs" />
</>} meta={"120"}>
                  tokens.pc
                </left.FileNavRow>
                <left.FileNavRow $$scopeClassName="_pc_inst_27444285_1" depth={1} kind="token" icon={<><i.IconToken $$scopeClassName="_pc_inst_43d47a99_0" size="xs" />
</>}>
                  accent
                </left.FileNavRow>
                <left.FileNavRow $$scopeClassName="_pc_inst_27444285_2" depth={1} kind="token" icon={<><i.IconToken $$scopeClassName="_pc_inst_51a55412_0" size="xs" />
</>}>
                  textCaption
                </left.FileNavRow>
                <left.FileNavRow $$scopeClassName="_pc_inst_27444285_3" depth={0} kind="file" active={true} chevron={<><i.IconChevronDown $$scopeClassName="_pc_inst_57443851_0" size="xs" />
</>} icon={<><i.IconFile $$scopeClassName="_pc_inst_3eca5a18_0" size="xs" />
</>} meta={"18"}>
                  kit-atoms.pc
                </left.FileNavRow>
                <left.FileNavRow $$scopeClassName="_pc_inst_27444285_4" depth={1} kind="component" icon={<><i.IconComponent $$scopeClassName="_pc_inst_564088e2_0" size="xs" />
</>}>
                  KitSlider
                </left.FileNavRow>
                <left.FileNavRow $$scopeClassName="_pc_inst_27444285_5" depth={1} kind="component" icon={<><i.IconComponent $$scopeClassName="_pc_inst_4908592f_0" size="xs" />
</>}>
                  KitSwitch
                </left.FileNavRow>
                <left.FileNavRow $$scopeClassName="_pc_inst_27444285_6" depth={1} kind="component" icon={<><i.IconComponent $$scopeClassName="_pc_inst_6671f0d4_0" size="xs" />
</>}>
                  KitCheckbox
                </left.FileNavRow>
                <left.FileNavRow $$scopeClassName="_pc_inst_27444285_7" depth={1} kind="component" icon={<><i.IconComponent $$scopeClassName="_pc_inst_22ec2021_0" size="xs" />
</>}>
                  KitButton
                </left.FileNavRow>
                <left.FileNavRow $$scopeClassName="_pc_inst_27444285_8" depth={0} kind="file" chevron={<><i.IconChevronRight $$scopeClassName="_pc_inst_b7d3e52c_0" size="xs" />
</>} icon={<><i.IconFile $$scopeClassName="_pc_inst_d587aac5_0" size="xs" />
</>} meta={"21"}>
                  kit-chrome.pc
                </left.FileNavRow>
                <left.FileNavRow $$scopeClassName="_pc_inst_27444285_9" depth={0} kind="file" chevron={<><i.IconChevronRight $$scopeClassName="_pc_inst_ee475afb_0" size="xs" />
</>} icon={<><i.IconFile $$scopeClassName="_pc_inst_cbc993b2_0" size="xs" />
</>} meta={"16"}>
                  kit-chat.pc
                </left.FileNavRow>
              </>)}
            </_treeTag>
            <kit.KitPanelFooter $$scopeClassName="_pc_inst_f83707db_0" left={<><a.KitText $$scopeClassName="_pc_inst_efbb8ae5_0" role="mono" tone="faint">
  kit-atoms.pc
</a.KitText>
</>} right={<><a.KitText $$scopeClassName="_pc_inst_efbb8ae5_1" role="mono" tone="faint">
  21 files
</a.KitText>
</>} />
          </>)}
        </_panelTag>
      </>)}
    </_stageTag>
  );
});

export type StudioFilesProps = BaseStudioFilesProps;
export const StudioFiles = React.memo(_StudioFiles);

