import React from "react";
import "./tokens.pc.css";
import "./desktop-shell.pc.css";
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

export type BaseDesktopShellRootProps = {
  overlaysSlot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  popoversSlot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tabBarSlot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  workspaceSlot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "overlaysSlot" | "pcStyle" | "popoversSlot" | "root" | "style" | "tabBarSlot" | "workspaceSlot"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopShellRoot = React.forwardRef<HTMLElement, BaseDesktopShellRootProps>(function _DesktopShellRoot(props, ref) {
  const _overlaysSlotTag = (props.overlaysSlot?.as ?? "div") as React.ElementType;
  const _popoversSlotTag = (props.popoversSlot?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _tabBarSlotTag = (props.tabBarSlot?.as ?? "div") as React.ElementType;
  const _workspaceSlotTag = (props.workspaceSlot?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopShellRoot_div_a5cf5b95_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "overlaysSlot", "pcStyle", "popoversSlot", "root", "style", "tabBarSlot", "workspaceSlot"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_tabBarSlotTag {..._omit(props.tabBarSlot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopShellRoot_div_02095243_0", props.tabBarSlot?.className].filter(Boolean).join(" ")} />
        <_workspaceSlotTag {..._omit(props.workspaceSlot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopShellRoot_div_b14bd738_0", props.workspaceSlot?.className].filter(Boolean).join(" ")} />
        <_popoversSlotTag {..._omit(props.popoversSlot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopShellRoot_div_78cd122d_0", props.popoversSlot?.className].filter(Boolean).join(" ")} />
        <_overlaysSlotTag {..._omit(props.overlaysSlot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopShellRoot_div_71fa6f26_0", props.overlaysSlot?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type DesktopShellRootProps = BaseDesktopShellRootProps;
export const DesktopShellRoot = React.memo(_DesktopShellRoot);

export type BaseDesktopTabStripProps = {
  exportPctText?: string;
  showExport?: boolean;
  exportOpen?: boolean;
  onHomeClicked?: () => void;
  homeClickedDisabled?: boolean;
  onAddClicked?: () => void;
  addClickedDisabled?: boolean;
  onExportClicked?: () => void;
  exportClickedDisabled?: boolean;
  addBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  addIcon?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconPlus>>;
  dragSpacer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  exportBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  homeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  homeIcon?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconHome>>;
  pctLabel?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rightSlot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  spinIcon?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconOrbitSpinner>>;
  tabsHost?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tabsScroll?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "addBtn" | "addClickedDisabled" | "addIcon" | "children" | "className" | "dragSpacer" | "exportBtn" | "exportClickedDisabled" | "exportOpen" | "exportPctText" | "homeBtn" | "homeClickedDisabled" | "homeIcon" | "onAddClicked" | "onExportClicked" | "onHomeClicked" | "pcStyle" | "pctLabel" | "rightSlot" | "root" | "showExport" | "spinIcon" | "style" | "tabsHost" | "tabsScroll"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopTabStrip = React.forwardRef<HTMLElement, BaseDesktopTabStripProps>(function _DesktopTabStrip(props, ref) {
  const _addBtnTag = (props.addBtn?.as ?? "button") as React.ElementType;
  const _dragSpacerTag = (props.dragSpacer?.as ?? "div") as React.ElementType;
  const _exportBtnTag = (props.exportBtn?.as ?? "button") as React.ElementType;
  const _homeBtnTag = (props.homeBtn?.as ?? "button") as React.ElementType;
  const _pctLabelTag = (props.pctLabel?.as ?? "span") as React.ElementType;
  const _rightSlotTag = (props.rightSlot?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "header") as React.ElementType;
  const _tabsHostTag = (props.tabsHost?.as ?? "div") as React.ElementType;
  const _tabsScrollTag = (props.tabsScroll?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopTabStrip_header_7f557cbe_0", props.showExport ? "v-showExport" : "", props.exportOpen ? "v-exportOpen" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-tauri-drag-region="true" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "addBtn", "addClickedDisabled", "addIcon", "children", "className", "dragSpacer", "exportBtn", "exportClickedDisabled", "exportOpen", "exportPctText", "homeBtn", "homeClickedDisabled", "homeIcon", "onAddClicked", "onExportClicked", "onHomeClicked", "pcStyle", "pctLabel", "rightSlot", "root", "showExport", "spinIcon", "style", "tabsHost", "tabsScroll"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_homeBtnTag aria-label="Home" title="Home (⌘1)" type="button" onClick={() => { if (!props.homeClickedDisabled) props.onHomeClicked?.(); }} disabled={Boolean(props.homeClickedDisabled)} {..._omit(props.homeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopTabStrip_button_f3d62d94_0", props.homeBtn?.className].filter(Boolean).join(" ")}>
          {props.homeBtn?.children !== undefined ? props.homeBtn.children : (<>
            <icons.IconHome $$scopeClassName="_pc_inst_94d1355b_0" size="sm" {..._omit(props.homeIcon as Record<string, unknown> | undefined, ["as", "className"])} className={props.homeIcon?.className} />
          </>)}
        </_homeBtnTag>
        <_tabsScrollTag data-tauri-drag-region="true" {..._omit(props.tabsScroll as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopTabStrip_div_af0bbe8b_0", props.tabsScroll?.className].filter(Boolean).join(" ")}>
          {props.tabsScroll?.children !== undefined ? props.tabsScroll.children : (<>
            <_tabsHostTag {..._omit(props.tabsHost as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopTabStrip_div_a44cc768_0", props.tabsHost?.className].filter(Boolean).join(" ")} />
            <_addBtnTag aria-label="New Project" title="New Project (⌘N)" type="button" onClick={() => { if (!props.addClickedDisabled) props.onAddClicked?.(); }} disabled={Boolean(props.addClickedDisabled)} {..._omit(props.addBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopTabStrip_button_9087cce2_0", props.addBtn?.className].filter(Boolean).join(" ")}>
              {props.addBtn?.children !== undefined ? props.addBtn.children : (<>
                <icons.IconPlus $$scopeClassName="_pc_inst_de6381d1_0" size="xs" {..._omit(props.addIcon as Record<string, unknown> | undefined, ["as", "className"])} className={props.addIcon?.className} />
              </>)}
            </_addBtnTag>
            <_dragSpacerTag data-tauri-drag-region="true" {..._omit(props.dragSpacer as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopTabStrip_div_dcaefe38_0", props.dragSpacer?.className].filter(Boolean).join(" ")} />
          </>)}
        </_tabsScrollTag>
        <_rightSlotTag {..._omit(props.rightSlot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopTabStrip_div_49733800_0", props.rightSlot?.className].filter(Boolean).join(" ")}>
          {props.rightSlot?.children !== undefined ? props.rightSlot.children : (<>
            <_exportBtnTag title="Export in progress (File → Export… ⇧⌘E)" type="button" onClick={() => { if (!props.exportClickedDisabled) props.onExportClicked?.(); }} disabled={Boolean(props.exportClickedDisabled)} {..._omit(props.exportBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopTabStrip_button_fe7785d3_0", props.exportBtn?.className].filter(Boolean).join(" ")}>
              {props.exportBtn?.children !== undefined ? props.exportBtn.children : (<>
                <icons.IconOrbitSpinner $$scopeClassName="_pc_inst_e053e9a3_0" size="xs" {..._omit(props.spinIcon as Record<string, unknown> | undefined, ["as", "className"])} className={props.spinIcon?.className} />
                <_pctLabelTag {..._omit(props.pctLabel as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopTabStrip_span_deca2131_0", props.pctLabel?.className].filter(Boolean).join(" ")}>
                  {props.pctLabel?.children !== undefined ? props.pctLabel.children : (<>
                    {props.exportPctText ?? "0%"}
                  </>)}
                </_pctLabelTag>
              </>)}
            </_exportBtnTag>
          </>)}
        </_rightSlotTag>
      </>)}
    </_rootTag>
  );
});

export type DesktopTabStripProps = BaseDesktopTabStripProps;
export const DesktopTabStrip = React.memo(_DesktopTabStrip);

export type BaseDesktopDocTabItemProps = {
  title?: string;
  closeTitle?: string;
  closeAria?: string;
  active?: boolean;
  dirty?: boolean;
  hovered?: boolean;
  onSelected?: () => void;
  selectedDisabled?: boolean;
  onCloseClicked?: () => void;
  closeClickedDisabled?: boolean;
  closeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  closeIcon?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconClose>>;
  closeX?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  dirtyDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  label?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "children" | "className" | "closeAria" | "closeBtn" | "closeClickedDisabled" | "closeIcon" | "closeTitle" | "closeX" | "dirty" | "dirtyDot" | "hovered" | "label" | "onCloseClicked" | "onSelected" | "pcStyle" | "root" | "selectedDisabled" | "style" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopDocTabItem = React.forwardRef<HTMLElement, BaseDesktopDocTabItemProps>(function _DesktopDocTabItem(props, ref) {
  const _closeBtnTag = (props.closeBtn?.as ?? "button") as React.ElementType;
  const _closeXTag = (props.closeX?.as ?? "span") as React.ElementType;
  const _dirtyDotTag = (props.dirtyDot?.as ?? "span") as React.ElementType;
  const _labelTag = (props.label?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopDocTabItem_div_85d073a5_0", props.active ? "v-active" : "", props.dirty ? "v-dirty" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} role="tab" onClick={() => { if (!props.selectedDisabled) props.onSelected?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "closeAria", "closeBtn", "closeClickedDisabled", "closeIcon", "closeTitle", "closeX", "dirty", "dirtyDot", "hovered", "label", "onCloseClicked", "onSelected", "pcStyle", "root", "selectedDisabled", "style", "title"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_labelTag {..._omit(props.label as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopDocTabItem_span_e9235cc3_0", props.label?.className].filter(Boolean).join(" ")}>
          {props.label?.children !== undefined ? props.label.children : (<>
            {props.title ?? "Untitled"}
          </>)}
        </_labelTag>
        <_closeBtnTag aria-label={props.closeAria ?? "Close tab"} title={props.closeTitle ?? "Close Tab (⌘W)"} type="button" onClick={() => { if (!props.closeClickedDisabled) props.onCloseClicked?.(); }} disabled={Boolean(props.closeClickedDisabled)} {..._omit(props.closeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopDocTabItem_button_02af26c3_0", props.closeBtn?.className].filter(Boolean).join(" ")}>
          {props.closeBtn?.children !== undefined ? props.closeBtn.children : (<>
            <_dirtyDotTag {..._omit(props.dirtyDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopDocTabItem_span_b4e21873_0", props.dirtyDot?.className].filter(Boolean).join(" ")} />
            <_closeXTag {..._omit(props.closeX as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopDocTabItem_span_dfbe8780_0", props.closeX?.className].filter(Boolean).join(" ")}>
              {props.closeX?.children !== undefined ? props.closeX.children : (<>
                <icons.IconClose $$scopeClassName="_pc_inst_33e56baa_0" size="xs" {..._omit(props.closeIcon as Record<string, unknown> | undefined, ["as", "className"])} className={props.closeIcon?.className} />
              </>)}
            </_closeXTag>
          </>)}
        </_closeBtnTag>
      </>)}
    </_rootTag>
  );
});

export type DesktopDocTabItemProps = BaseDesktopDocTabItemProps;
export const DesktopDocTabItem = React.memo(_DesktopDocTabItem);

export type BaseDesktopTabPaneProps = {
  visible?: boolean;
  overlaySlot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  studioHost?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "overlaySlot" | "pcStyle" | "root" | "studioHost" | "style" | "visible"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopTabPane = React.forwardRef<HTMLElement, BaseDesktopTabPaneProps>(function _DesktopTabPane(props, ref) {
  const _overlaySlotTag = (props.overlaySlot?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _studioHostTag = (props.studioHost?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopTabPane_div_e9e3a8de_0", props.visible ? "v-visible" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "overlaySlot", "pcStyle", "root", "studioHost", "style", "visible"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_studioHostTag {..._omit(props.studioHost as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopTabPane_div_75329fc4_0", props.studioHost?.className].filter(Boolean).join(" ")} />
        <_overlaySlotTag {..._omit(props.overlaySlot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopTabPane_div_8c0b1660_0", props.overlaySlot?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type DesktopTabPaneProps = BaseDesktopTabPaneProps;
export const DesktopTabPane = React.memo(_DesktopTabPane);

export type BaseDesktopBlankCanvasProps = {
  loaderTitle?: string;
  dragging?: boolean;
  ingesting?: boolean;
  onPickClicked?: () => void;
  pickClickedDisabled?: boolean;
  iconBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  imgIcon?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconImage>>;
  lSub?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  loaderIcon?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconOrbitSpinner>>;
  loaderStage?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pickBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  pickIcon?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconPlus>>;
  pickLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  splash?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  splashTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "dragging" | "iconBox" | "imgIcon" | "ingesting" | "lSub" | "lTitle" | "loaderIcon" | "loaderStage" | "loaderTitle" | "onPickClicked" | "pcStyle" | "pickBtn" | "pickClickedDisabled" | "pickIcon" | "pickLbl" | "root" | "splash" | "splashTitle" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopBlankCanvas = React.forwardRef<HTMLElement, BaseDesktopBlankCanvasProps>(function _DesktopBlankCanvas(props, ref) {
  const _iconBoxTag = (props.iconBox?.as ?? "div") as React.ElementType;
  const _lSubTag = (props.lSub?.as ?? "div") as React.ElementType;
  const _lTitleTag = (props.lTitle?.as ?? "div") as React.ElementType;
  const _loaderStageTag = (props.loaderStage?.as ?? "div") as React.ElementType;
  const _pickBtnTag = (props.pickBtn?.as ?? "button") as React.ElementType;
  const _pickLblTag = (props.pickLbl?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _splashTag = (props.splash?.as ?? "div") as React.ElementType;
  const _splashTitleTag = (props.splashTitle?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopBlankCanvas_div_116afd01_0", props.dragging ? "v-dragging" : "", props.ingesting ? "v-ingesting" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "dragging", "iconBox", "imgIcon", "ingesting", "lSub", "lTitle", "loaderIcon", "loaderStage", "loaderTitle", "onPickClicked", "pcStyle", "pickBtn", "pickClickedDisabled", "pickIcon", "pickLbl", "root", "splash", "splashTitle", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_loaderStageTag aria-live="polite" role="status" {..._omit(props.loaderStage as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopBlankCanvas_div_d71058ce_0", props.loaderStage?.className].filter(Boolean).join(" ")}>
          {props.loaderStage?.children !== undefined ? props.loaderStage.children : (<>
            <icons.IconOrbitSpinner $$scopeClassName="_pc_inst_a971fbf1_0" size="md" {..._omit(props.loaderIcon as Record<string, unknown> | undefined, ["as", "className"])} className={props.loaderIcon?.className} />
            <_lTitleTag {..._omit(props.lTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopBlankCanvas_div_b04b7fc0_0", props.lTitle?.className].filter(Boolean).join(" ")}>
              {props.lTitle?.children !== undefined ? props.lTitle.children : (<>
                {props.loaderTitle ?? "Reading media…"}
              </>)}
            </_lTitleTag>
            <_lSubTag {..._omit(props.lSub as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopBlankCanvas_div_3122da34_0", props.lSub?.className].filter(Boolean).join(" ")}>
              {props.lSub?.children !== undefined ? props.lSub.children : (<>
                Preparing style previews
              </>)}
            </_lSubTag>
          </>)}
        </_loaderStageTag>
        <_splashTag {..._omit(props.splash as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopBlankCanvas_div_8c0ca854_0", props.splash?.className].filter(Boolean).join(" ")}>
          {props.splash?.children !== undefined ? props.splash.children : (<>
            <_iconBoxTag {..._omit(props.iconBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopBlankCanvas_div_f360a0b7_0", props.iconBox?.className].filter(Boolean).join(" ")}>
              {props.iconBox?.children !== undefined ? props.iconBox.children : (<>
                <icons.IconImage $$scopeClassName="_pc_inst_99a625ff_0" size="md" {..._omit(props.imgIcon as Record<string, unknown> | undefined, ["as", "className"])} className={props.imgIcon?.className} />
              </>)}
            </_iconBoxTag>
            <_splashTitleTag {..._omit(props.splashTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopBlankCanvas_div_c77264fa_0", props.splashTitle?.className].filter(Boolean).join(" ")}>
              {props.splashTitle?.children !== undefined ? props.splashTitle.children : (<>
                Drop media onto the canvas
              </>)}
            </_splashTitleTag>
            <_pickBtnTag type="button" onClick={() => { if (!props.pickClickedDisabled) props.onPickClicked?.(); }} disabled={Boolean(props.pickClickedDisabled)} {..._omit(props.pickBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopBlankCanvas_button_23e6d25f_0", props.pickBtn?.className].filter(Boolean).join(" ")}>
              {props.pickBtn?.children !== undefined ? props.pickBtn.children : (<>
                <icons.IconPlus $$scopeClassName="_pc_inst_1a1bd150_0" size="xs" {..._omit(props.pickIcon as Record<string, unknown> | undefined, ["as", "className"])} className={props.pickIcon?.className} />
                <_pickLblTag {..._omit(props.pickLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopBlankCanvas_span_d553ba90_0", props.pickLbl?.className].filter(Boolean).join(" ")}>
                  {props.pickLbl?.children !== undefined ? props.pickLbl.children : (<>
                    Choose media
                  </>)}
                </_pickLblTag>
              </>)}
            </_pickBtnTag>
          </>)}
        </_splashTag>
      </>)}
    </_rootTag>
  );
});

export type DesktopBlankCanvasProps = BaseDesktopBlankCanvasProps;
export const DesktopBlankCanvas = React.memo(_DesktopBlankCanvas);

export type BaseDesktopDropActionBarProps = {
  headingText?: string;
  onDismissClicked?: () => void;
  dismissClickedDisabled?: boolean;
  actionsRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  dismissBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  headLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actionsRow" | "children" | "className" | "dismissBtn" | "dismissClickedDisabled" | "head" | "headLbl" | "headingText" | "onDismissClicked" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopDropActionBar = React.forwardRef<HTMLElement, BaseDesktopDropActionBarProps>(function _DesktopDropActionBar(props, ref) {
  const _actionsRowTag = (props.actionsRow?.as ?? "div") as React.ElementType;
  const _dismissBtnTag = (props.dismissBtn?.as ?? "button") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _headLblTag = (props.headLbl?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopDropActionBar_div_92dc63eb_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-label="Choose drop action" role="dialog" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actionsRow", "children", "className", "dismissBtn", "dismissClickedDisabled", "head", "headLbl", "headingText", "onDismissClicked", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopDropActionBar_div_9fb010d3_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_headLblTag {..._omit(props.headLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopDropActionBar_span_80ce8fef_0", props.headLbl?.className].filter(Boolean).join(" ")}>
              {props.headLbl?.children !== undefined ? props.headLbl.children : (<>
                {props.headingText ?? "Dropped file"}
              </>)}
            </_headLblTag>
            <_dismissBtnTag type="button" onClick={() => { if (!props.dismissClickedDisabled) props.onDismissClicked?.(); }} disabled={Boolean(props.dismissClickedDisabled)} {..._omit(props.dismissBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopDropActionBar_button_5131b271_0", props.dismissBtn?.className].filter(Boolean).join(" ")}>
              {props.dismissBtn?.children !== undefined ? props.dismissBtn.children : (<>
                Dismiss
              </>)}
            </_dismissBtnTag>
          </>)}
        </_headTag>
        <_actionsRowTag {..._omit(props.actionsRow as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopDropActionBar_div_bbcba0f0_0", props.actionsRow?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type DesktopDropActionBarProps = BaseDesktopDropActionBarProps;
export const DesktopDropActionBar = React.memo(_DesktopDropActionBar);

export type BaseDesktopDropActionItemProps = {
  label?: string;
  description?: string;
  primary?: boolean;
  hasDesc?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  desc?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "clickedDisabled" | "desc" | "description" | "hasDesc" | "label" | "lbl" | "onClicked" | "pcStyle" | "primary" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopDropActionItem = React.forwardRef<HTMLButtonElement, BaseDesktopDropActionItemProps>(function _DesktopDropActionItem(props, ref) {
  const _descTag = (props.desc?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_DesktopDropActionItem_button_324bf450_0", props.primary ? "v-primary" : "", props.hasDesc ? "v-hasDesc" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clickedDisabled", "desc", "description", "hasDesc", "label", "lbl", "onClicked", "pcStyle", "primary", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopDropActionItem_span_9c056e3e_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.label ?? "Action"}
          </>)}
        </_lblTag>
        <_descTag {..._omit(props.desc as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopDropActionItem_span_11b8594d_0", props.desc?.className].filter(Boolean).join(" ")}>
          {props.desc?.children !== undefined ? props.desc.children : (<>
            {props.description ?? ""}
          </>)}
        </_descTag>
      </>)}
    </_rootTag>
  );
});

export type DesktopDropActionItemProps = BaseDesktopDropActionItemProps;
export const DesktopDropActionItem = React.memo(_DesktopDropActionItem);

export type BaseDesktopPipelineBarProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopPipelineBar = React.forwardRef<HTMLElement, BaseDesktopPipelineBarProps>(function _DesktopPipelineBar(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopPipelineBar_div_d8cab550_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-live="polite" role="status" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }} />
  );
});

export type DesktopPipelineBarProps = BaseDesktopPipelineBarProps;
export const DesktopPipelineBar = React.memo(_DesktopPipelineBar);

export type BaseDesktopPipelineStepChipProps = {
  label?: string;
  done?: boolean;
  active?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "children" | "className" | "done" | "label" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopPipelineStepChip = React.forwardRef<HTMLElement, BaseDesktopPipelineStepChipProps>(function _DesktopPipelineStepChip(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_DesktopPipelineStepChip_span_c60773f6_0", props.done ? "v-done" : "", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "done", "label", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type DesktopPipelineStepChipProps = BaseDesktopPipelineStepChipProps;
export const DesktopPipelineStepChip = React.memo(_DesktopPipelineStepChip);

export type BaseDesktopGalleryShellProps = {
  heading?: string;
  allCount?: string;
  recentsCount?: string;
  localCount?: string;
  archiveCount?: string;
  engineMeta?: string;
  engineTitle?: string;
  emptyText?: string;
  dragging?: boolean;
  filterAll?: boolean;
  filterRecents?: boolean;
  filterLocal?: boolean;
  filterArchive?: boolean;
  hasEngineInfo?: boolean;
  showEmptyArchive?: boolean;
  isEmpty?: boolean;
  onFilterAllClicked?: () => void;
  filterAllClickedDisabled?: boolean;
  onFilterRecentsClicked?: () => void;
  filterRecentsClickedDisabled?: boolean;
  onFilterLocalClicked?: () => void;
  filterLocalClickedDisabled?: boolean;
  onFilterArchiveClicked?: () => void;
  filterArchiveClickedDisabled?: boolean;
  onFromMediaClicked?: () => void;
  fromMediaClickedDisabled?: boolean;
  onOpenClicked?: () => void;
  openClickedDisabled?: boolean;
  onImportClicked?: () => void;
  importClickedDisabled?: boolean;
  onEmptyArchiveClicked?: () => void;
  emptyArchiveClickedDisabled?: boolean;
  onNewProjectClicked?: () => void;
  newProjectClickedDisabled?: boolean;
  actFromMedia?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  actImport?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  actOpen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  brand?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  brandIcon?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconOrbitSpinner>>;
  brandName?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  cAll?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  cArchive?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  cLocal?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  cRecents?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  cardsGrid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  controls?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  emptyArchiveBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  emptyMsg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  engLabel?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  engMeta?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  engineFoot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  galleryMain?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kImport?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kMedia?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  kOpen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lAll?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lArchive?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lImport?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lLocal?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lMedia?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lOpen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lRecents?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  liveDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  navActions?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  navAll?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  navArchive?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  navDivider?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  navFilters?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  navLocal?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  navRecents?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  newIcon?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconPlus>>;
  newLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  newProjectBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  searchIcon?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconSearch>>;
  searchInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  searchWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sidebar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  startersHost?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleHeading?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  topBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "actFromMedia" | "actImport" | "actOpen" | "allCount" | "archiveCount" | "brand" | "brandIcon" | "brandName" | "cAll" | "cArchive" | "cLocal" | "cRecents" | "cardsGrid" | "children" | "className" | "controls" | "dragging" | "emptyArchiveBtn" | "emptyArchiveClickedDisabled" | "emptyMsg" | "emptyText" | "engLabel" | "engMeta" | "engineFoot" | "engineMeta" | "engineTitle" | "filterAll" | "filterAllClickedDisabled" | "filterArchive" | "filterArchiveClickedDisabled" | "filterLocal" | "filterLocalClickedDisabled" | "filterRecents" | "filterRecentsClickedDisabled" | "fromMediaClickedDisabled" | "galleryMain" | "hasEngineInfo" | "heading" | "importClickedDisabled" | "isEmpty" | "kImport" | "kMedia" | "kOpen" | "lAll" | "lArchive" | "lImport" | "lLocal" | "lMedia" | "lOpen" | "lRecents" | "liveDot" | "localCount" | "navActions" | "navAll" | "navArchive" | "navDivider" | "navFilters" | "navLocal" | "navRecents" | "newIcon" | "newLbl" | "newProjectBtn" | "newProjectClickedDisabled" | "onEmptyArchiveClicked" | "onFilterAllClicked" | "onFilterArchiveClicked" | "onFilterLocalClicked" | "onFilterRecentsClicked" | "onFromMediaClicked" | "onImportClicked" | "onNewProjectClicked" | "onOpenClicked" | "openClickedDisabled" | "pcStyle" | "recentsCount" | "root" | "searchIcon" | "searchInput" | "searchWrap" | "showEmptyArchive" | "sidebar" | "startersHost" | "style" | "titleHeading" | "topBar"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopGalleryShell = React.forwardRef<HTMLElement, BaseDesktopGalleryShellProps>(function _DesktopGalleryShell(props, ref) {
  const _actFromMediaTag = (props.actFromMedia?.as ?? "button") as React.ElementType;
  const _actImportTag = (props.actImport?.as ?? "button") as React.ElementType;
  const _actOpenTag = (props.actOpen?.as ?? "button") as React.ElementType;
  const _brandTag = (props.brand?.as ?? "div") as React.ElementType;
  const _brandNameTag = (props.brandName?.as ?? "span") as React.ElementType;
  const _cAllTag = (props.cAll?.as ?? "span") as React.ElementType;
  const _cArchiveTag = (props.cArchive?.as ?? "span") as React.ElementType;
  const _cLocalTag = (props.cLocal?.as ?? "span") as React.ElementType;
  const _cRecentsTag = (props.cRecents?.as ?? "span") as React.ElementType;
  const _cardsGridTag = (props.cardsGrid?.as ?? "div") as React.ElementType;
  const _controlsTag = (props.controls?.as ?? "div") as React.ElementType;
  const _emptyArchiveBtnTag = (props.emptyArchiveBtn?.as ?? "button") as React.ElementType;
  const _emptyMsgTag = (props.emptyMsg?.as ?? "div") as React.ElementType;
  const _engLabelTag = (props.engLabel?.as ?? "span") as React.ElementType;
  const _engMetaTag = (props.engMeta?.as ?? "span") as React.ElementType;
  const _engineFootTag = (props.engineFoot?.as ?? "div") as React.ElementType;
  const _galleryMainTag = (props.galleryMain?.as ?? "main") as React.ElementType;
  const _kImportTag = (props.kImport?.as ?? "span") as React.ElementType;
  const _kMediaTag = (props.kMedia?.as ?? "span") as React.ElementType;
  const _kOpenTag = (props.kOpen?.as ?? "span") as React.ElementType;
  const _lAllTag = (props.lAll?.as ?? "span") as React.ElementType;
  const _lArchiveTag = (props.lArchive?.as ?? "span") as React.ElementType;
  const _lImportTag = (props.lImport?.as ?? "span") as React.ElementType;
  const _lLocalTag = (props.lLocal?.as ?? "span") as React.ElementType;
  const _lMediaTag = (props.lMedia?.as ?? "span") as React.ElementType;
  const _lOpenTag = (props.lOpen?.as ?? "span") as React.ElementType;
  const _lRecentsTag = (props.lRecents?.as ?? "span") as React.ElementType;
  const _liveDotTag = (props.liveDot?.as ?? "span") as React.ElementType;
  const _navActionsTag = (props.navActions?.as ?? "div") as React.ElementType;
  const _navAllTag = (props.navAll?.as ?? "button") as React.ElementType;
  const _navArchiveTag = (props.navArchive?.as ?? "button") as React.ElementType;
  const _navDividerTag = (props.navDivider?.as ?? "div") as React.ElementType;
  const _navFiltersTag = (props.navFilters?.as ?? "div") as React.ElementType;
  const _navLocalTag = (props.navLocal?.as ?? "button") as React.ElementType;
  const _navRecentsTag = (props.navRecents?.as ?? "button") as React.ElementType;
  const _newLblTag = (props.newLbl?.as ?? "span") as React.ElementType;
  const _newProjectBtnTag = (props.newProjectBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _searchInputTag = (props.searchInput?.as ?? "input") as React.ElementType;
  const _searchWrapTag = (props.searchWrap?.as ?? "div") as React.ElementType;
  const _sidebarTag = (props.sidebar?.as ?? "aside") as React.ElementType;
  const _startersHostTag = (props.startersHost?.as ?? "div") as React.ElementType;
  const _titleHeadingTag = (props.titleHeading?.as ?? "h1") as React.ElementType;
  const _topBarTag = (props.topBar?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopGalleryShell_div_c5e580eb_0", props.dragging ? "v-dragging" : "", props.filterAll ? "v-filterAll" : "", props.filterRecents ? "v-filterRecents" : "", props.filterLocal ? "v-filterLocal" : "", props.filterArchive ? "v-filterArchive" : "", props.hasEngineInfo ? "v-hasEngineInfo" : "", props.showEmptyArchive ? "v-showEmptyArchive" : "", props.isEmpty ? "v-isEmpty" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "actFromMedia", "actImport", "actOpen", "allCount", "archiveCount", "brand", "brandIcon", "brandName", "cAll", "cArchive", "cLocal", "cRecents", "cardsGrid", "children", "className", "controls", "dragging", "emptyArchiveBtn", "emptyArchiveClickedDisabled", "emptyMsg", "emptyText", "engLabel", "engMeta", "engineFoot", "engineMeta", "engineTitle", "filterAll", "filterAllClickedDisabled", "filterArchive", "filterArchiveClickedDisabled", "filterLocal", "filterLocalClickedDisabled", "filterRecents", "filterRecentsClickedDisabled", "fromMediaClickedDisabled", "galleryMain", "hasEngineInfo", "heading", "importClickedDisabled", "isEmpty", "kImport", "kMedia", "kOpen", "lAll", "lArchive", "lImport", "lLocal", "lMedia", "lOpen", "lRecents", "liveDot", "localCount", "navActions", "navAll", "navArchive", "navDivider", "navFilters", "navLocal", "navRecents", "newIcon", "newLbl", "newProjectBtn", "newProjectClickedDisabled", "onEmptyArchiveClicked", "onFilterAllClicked", "onFilterArchiveClicked", "onFilterLocalClicked", "onFilterRecentsClicked", "onFromMediaClicked", "onImportClicked", "onNewProjectClicked", "onOpenClicked", "openClickedDisabled", "pcStyle", "recentsCount", "root", "searchIcon", "searchInput", "searchWrap", "showEmptyArchive", "sidebar", "startersHost", "style", "titleHeading", "topBar"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_sidebarTag {..._omit(props.sidebar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_aside_2c771e2d_0", props.sidebar?.className].filter(Boolean).join(" ")}>
          {props.sidebar?.children !== undefined ? props.sidebar.children : (<>
            <_brandTag {..._omit(props.brand as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_div_a7f4a45e_0", props.brand?.className].filter(Boolean).join(" ")}>
              {props.brand?.children !== undefined ? props.brand.children : (<>
                <icons.IconOrbitSpinner $$scopeClassName="_pc_inst_4194afd7_0" size="sm" {..._omit(props.brandIcon as Record<string, unknown> | undefined, ["as", "className"])} className={props.brandIcon?.className} />
                <_brandNameTag {..._omit(props.brandName as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_6c1eb219_0", props.brandName?.className].filter(Boolean).join(" ")}>
                  {props.brandName?.children !== undefined ? props.brandName.children : (<>
                    Dotwork
                  </>)}
                </_brandNameTag>
              </>)}
            </_brandTag>
            <_navFiltersTag {..._omit(props.navFilters as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_div_8a05ff05_0", props.navFilters?.className].filter(Boolean).join(" ")}>
              {props.navFilters?.children !== undefined ? props.navFilters.children : (<>
                <_navAllTag type="button" onClick={() => { if (!props.filterAllClickedDisabled) props.onFilterAllClicked?.(); }} disabled={Boolean(props.filterAllClickedDisabled)} {..._omit(props.navAll as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_button_0889d40b_0", props.navAll?.className].filter(Boolean).join(" ")}>
                  {props.navAll?.children !== undefined ? props.navAll.children : (<>
                    <_lAllTag {..._omit(props.lAll as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_540cee69_0", props.lAll?.className].filter(Boolean).join(" ")}>
                      {props.lAll?.children !== undefined ? props.lAll.children : (<>
                        All Projects
                      </>)}
                    </_lAllTag>
                    <_cAllTag {..._omit(props.cAll as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_3356e56e_0", props.cAll?.className].filter(Boolean).join(" ")}>
                      {props.cAll?.children !== undefined ? props.cAll.children : (<>
                        {props.allCount ?? "0"}
                      </>)}
                    </_cAllTag>
                  </>)}
                </_navAllTag>
                <_navRecentsTag type="button" onClick={() => { if (!props.filterRecentsClickedDisabled) props.onFilterRecentsClicked?.(); }} disabled={Boolean(props.filterRecentsClickedDisabled)} {..._omit(props.navRecents as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_button_7e23f8f0_0", props.navRecents?.className].filter(Boolean).join(" ")}>
                  {props.navRecents?.children !== undefined ? props.navRecents.children : (<>
                    <_lRecentsTag {..._omit(props.lRecents as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_4156dfec_0", props.lRecents?.className].filter(Boolean).join(" ")}>
                      {props.lRecents?.children !== undefined ? props.lRecents.children : (<>
                        Recents
                      </>)}
                    </_lRecentsTag>
                    <_cRecentsTag {..._omit(props.cRecents as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_d270512b_0", props.cRecents?.className].filter(Boolean).join(" ")}>
                      {props.cRecents?.children !== undefined ? props.cRecents.children : (<>
                        {props.recentsCount ?? "0"}
                      </>)}
                    </_cRecentsTag>
                  </>)}
                </_navRecentsTag>
                <_navLocalTag type="button" onClick={() => { if (!props.filterLocalClickedDisabled) props.onFilterLocalClicked?.(); }} disabled={Boolean(props.filterLocalClickedDisabled)} {..._omit(props.navLocal as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_button_ae0fdd03_0", props.navLocal?.className].filter(Boolean).join(" ")}>
                  {props.navLocal?.children !== undefined ? props.navLocal.children : (<>
                    <_lLocalTag {..._omit(props.lLocal as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_0256047d_0", props.lLocal?.className].filter(Boolean).join(" ")}>
                      {props.lLocal?.children !== undefined ? props.lLocal.children : (<>
                        Local Folder
                      </>)}
                    </_lLocalTag>
                    <_cLocalTag {..._omit(props.cLocal as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_9fdf2666_0", props.cLocal?.className].filter(Boolean).join(" ")}>
                      {props.cLocal?.children !== undefined ? props.cLocal.children : (<>
                        {props.localCount ?? "0"}
                      </>)}
                    </_cLocalTag>
                  </>)}
                </_navLocalTag>
                <_navArchiveTag type="button" onClick={() => { if (!props.filterArchiveClickedDisabled) props.onFilterArchiveClicked?.(); }} disabled={Boolean(props.filterArchiveClickedDisabled)} {..._omit(props.navArchive as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_button_02d9ecc6_0", props.navArchive?.className].filter(Boolean).join(" ")}>
                  {props.navArchive?.children !== undefined ? props.navArchive.children : (<>
                    <_lArchiveTag {..._omit(props.lArchive as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_4378fecb_0", props.lArchive?.className].filter(Boolean).join(" ")}>
                      {props.lArchive?.children !== undefined ? props.lArchive.children : (<>
                        Archive
                      </>)}
                    </_lArchiveTag>
                    <_cArchiveTag {..._omit(props.cArchive as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_2978a8f0_0", props.cArchive?.className].filter(Boolean).join(" ")}>
                      {props.cArchive?.children !== undefined ? props.cArchive.children : (<>
                        {props.archiveCount ?? "0"}
                      </>)}
                    </_cArchiveTag>
                  </>)}
                </_navArchiveTag>
              </>)}
            </_navFiltersTag>
            <_navDividerTag {..._omit(props.navDivider as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopGalleryShell_div_8b33872f_0", props.navDivider?.className].filter(Boolean).join(" ")} />
            <_navActionsTag {..._omit(props.navActions as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_div_7b945a11_0", props.navActions?.className].filter(Boolean).join(" ")}>
              {props.navActions?.children !== undefined ? props.navActions.children : (<>
                <_actFromMediaTag type="button" onClick={() => { if (!props.fromMediaClickedDisabled) props.onFromMediaClicked?.(); }} disabled={Boolean(props.fromMediaClickedDisabled)} {..._omit(props.actFromMedia as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_button_9c36c6fe_0", props.actFromMedia?.className].filter(Boolean).join(" ")}>
                  {props.actFromMedia?.children !== undefined ? props.actFromMedia.children : (<>
                    <_lMediaTag {..._omit(props.lMedia as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_f9d9c931_0", props.lMedia?.className].filter(Boolean).join(" ")}>
                      {props.lMedia?.children !== undefined ? props.lMedia.children : (<>
                        From Media…
                      </>)}
                    </_lMediaTag>
                    <_kMediaTag {..._omit(props.kMedia as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_4b9ba566_0", props.kMedia?.className].filter(Boolean).join(" ")}>
                      {props.kMedia?.children !== undefined ? props.kMedia.children : (<>
                        ⇧⌘N
                      </>)}
                    </_kMediaTag>
                  </>)}
                </_actFromMediaTag>
                <_actOpenTag type="button" onClick={() => { if (!props.openClickedDisabled) props.onOpenClicked?.(); }} disabled={Boolean(props.openClickedDisabled)} {..._omit(props.actOpen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_button_5678b6a2_0", props.actOpen?.className].filter(Boolean).join(" ")}>
                  {props.actOpen?.children !== undefined ? props.actOpen.children : (<>
                    <_lOpenTag {..._omit(props.lOpen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_6afe57b1_0", props.lOpen?.className].filter(Boolean).join(" ")}>
                      {props.lOpen?.children !== undefined ? props.lOpen.children : (<>
                        Open…
                      </>)}
                    </_lOpenTag>
                    <_kOpenTag {..._omit(props.kOpen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_067cf370_0", props.kOpen?.className].filter(Boolean).join(" ")}>
                      {props.kOpen?.children !== undefined ? props.kOpen.children : (<>
                        ⌘O
                      </>)}
                    </_kOpenTag>
                  </>)}
                </_actOpenTag>
                <_actImportTag type="button" onClick={() => { if (!props.importClickedDisabled) props.onImportClicked?.(); }} disabled={Boolean(props.importClickedDisabled)} {..._omit(props.actImport as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_button_0af587a7_0", props.actImport?.className].filter(Boolean).join(" ")}>
                  {props.actImport?.children !== undefined ? props.actImport.children : (<>
                    <_lImportTag {..._omit(props.lImport as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_4ba64890_0", props.lImport?.className].filter(Boolean).join(" ")}>
                      {props.lImport?.children !== undefined ? props.lImport.children : (<>
                        Import .dotwork…
                      </>)}
                    </_lImportTag>
                    <_kImportTag {..._omit(props.kImport as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_1314a531_0", props.kImport?.className].filter(Boolean).join(" ")}>
                      {props.kImport?.children !== undefined ? props.kImport.children : (<>
                        ⌘I
                      </>)}
                    </_kImportTag>
                  </>)}
                </_actImportTag>
              </>)}
            </_navActionsTag>
            <_engineFootTag title={props.engineTitle ?? ""} {..._omit(props.engineFoot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_div_025f100b_0", props.engineFoot?.className].filter(Boolean).join(" ")}>
              {props.engineFoot?.children !== undefined ? props.engineFoot.children : (<>
                <_liveDotTag {..._omit(props.liveDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopGalleryShell_span_19c67d15_0", props.liveDot?.className].filter(Boolean).join(" ")} />
                <_engLabelTag {..._omit(props.engLabel as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_04e8e58e_0", props.engLabel?.className].filter(Boolean).join(" ")}>
                  {props.engLabel?.children !== undefined ? props.engLabel.children : (<>
                    Local Engine
                  </>)}
                </_engLabelTag>
                <_engMetaTag {..._omit(props.engMeta as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_14810f15_0", props.engMeta?.className].filter(Boolean).join(" ")}>
                  {props.engMeta?.children !== undefined ? props.engMeta.children : (<>
                    {props.engineMeta ?? "Ready"}
                  </>)}
                </_engMetaTag>
              </>)}
            </_engineFootTag>
          </>)}
        </_sidebarTag>
        <_galleryMainTag {..._omit(props.galleryMain as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_main_a3dcb1af_0", props.galleryMain?.className].filter(Boolean).join(" ")}>
          {props.galleryMain?.children !== undefined ? props.galleryMain.children : (<>
            <_topBarTag {..._omit(props.topBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_div_dd5ba5f7_0", props.topBar?.className].filter(Boolean).join(" ")}>
              {props.topBar?.children !== undefined ? props.topBar.children : (<>
                <_titleHeadingTag {..._omit(props.titleHeading as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_h1_d36fdc8f_0", props.titleHeading?.className].filter(Boolean).join(" ")}>
                  {props.titleHeading?.children !== undefined ? props.titleHeading.children : (<>
                    {props.heading ?? "Projects"}
                  </>)}
                </_titleHeadingTag>
                <_controlsTag {..._omit(props.controls as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_div_eb483723_0", props.controls?.className].filter(Boolean).join(" ")}>
                  {props.controls?.children !== undefined ? props.controls.children : (<>
                    <_searchWrapTag {..._omit(props.searchWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_div_a7557743_0", props.searchWrap?.className].filter(Boolean).join(" ")}>
                      {props.searchWrap?.children !== undefined ? props.searchWrap.children : (<>
                        <icons.IconSearch $$scopeClassName="_pc_inst_6932a301_0" size="xs" {..._omit(props.searchIcon as Record<string, unknown> | undefined, ["as", "className"])} className={props.searchIcon?.className} />
                        <_searchInputTag placeholder="Search" type="search" {..._omit(props.searchInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopGalleryShell_input_8c4c56f1_0", props.searchInput?.className].filter(Boolean).join(" ")} />
                      </>)}
                    </_searchWrapTag>
                    <_startersHostTag {..._omit(props.startersHost as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopGalleryShell_div_93f6f66d_0", props.startersHost?.className].filter(Boolean).join(" ")} />
                    <_emptyArchiveBtnTag type="button" onClick={() => { if (!props.emptyArchiveClickedDisabled) props.onEmptyArchiveClicked?.(); }} disabled={Boolean(props.emptyArchiveClickedDisabled)} {..._omit(props.emptyArchiveBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_button_66146237_0", props.emptyArchiveBtn?.className].filter(Boolean).join(" ")}>
                      {props.emptyArchiveBtn?.children !== undefined ? props.emptyArchiveBtn.children : (<>
                        Empty Archive
                      </>)}
                    </_emptyArchiveBtnTag>
                    <_newProjectBtnTag type="button" onClick={() => { if (!props.newProjectClickedDisabled) props.onNewProjectClicked?.(); }} disabled={Boolean(props.newProjectClickedDisabled)} {..._omit(props.newProjectBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_button_42d93771_0", props.newProjectBtn?.className].filter(Boolean).join(" ")}>
                      {props.newProjectBtn?.children !== undefined ? props.newProjectBtn.children : (<>
                        <icons.IconPlus $$scopeClassName="_pc_inst_bc779981_0" size="xs" {..._omit(props.newIcon as Record<string, unknown> | undefined, ["as", "className"])} className={props.newIcon?.className} />
                        <_newLblTag {..._omit(props.newLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_span_57acb68d_0", props.newLbl?.className].filter(Boolean).join(" ")}>
                          {props.newLbl?.children !== undefined ? props.newLbl.children : (<>
                            New Project
                          </>)}
                        </_newLblTag>
                      </>)}
                    </_newProjectBtnTag>
                  </>)}
                </_controlsTag>
              </>)}
            </_topBarTag>
            <_emptyMsgTag {..._omit(props.emptyMsg as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopGalleryShell_div_3c9f8685_0", props.emptyMsg?.className].filter(Boolean).join(" ")}>
              {props.emptyMsg?.children !== undefined ? props.emptyMsg.children : (<>
                {props.emptyText ?? "No matching projects."}
              </>)}
            </_emptyMsgTag>
            <_cardsGridTag {..._omit(props.cardsGrid as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopGalleryShell_div_e14096d6_0", props.cardsGrid?.className].filter(Boolean).join(" ")} />
          </>)}
        </_galleryMainTag>
      </>)}
    </_rootTag>
  );
});

export type DesktopGalleryShellProps = BaseDesktopGalleryShellProps;
export const DesktopGalleryShell = React.memo(_DesktopGalleryShell);

export type BaseDesktopStarterBtnProps = {
  label?: string;
  titleText?: string;
  testId?: string;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "clickedDisabled" | "label" | "onClicked" | "pcStyle" | "root" | "style" | "testId" | "titleText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopStarterBtn = React.forwardRef<HTMLButtonElement, BaseDesktopStarterBtnProps>(function _DesktopStarterBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_DesktopStarterBtn_button_6f6304cf_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} title={props.titleText ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clickedDisabled", "label", "onClicked", "pcStyle", "root", "style", "testId", "titleText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type DesktopStarterBtnProps = BaseDesktopStarterBtnProps;
export const DesktopStarterBtn = React.memo(_DesktopStarterBtn);

export type BaseDesktopProjectCardProps = {
  title?: string;
  displayDir?: string;
  previewUrl?: string;
  hasPreview?: boolean;
  isOpen?: boolean;
  archived?: boolean;
  hovered?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  cardSub?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  cardTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  media?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  openDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  placeholder?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  previewImg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  titleRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "archived" | "body" | "cardSub" | "cardTitle" | "children" | "className" | "clickedDisabled" | "displayDir" | "hasPreview" | "hovered" | "isOpen" | "media" | "onClicked" | "openDot" | "pcStyle" | "placeholder" | "previewImg" | "previewUrl" | "root" | "style" | "title" | "titleRow"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopProjectCard = React.forwardRef<HTMLButtonElement, BaseDesktopProjectCardProps>(function _DesktopProjectCard(props, ref) {
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _cardSubTag = (props.cardSub?.as ?? "div") as React.ElementType;
  const _cardTitleTag = (props.cardTitle?.as ?? "span") as React.ElementType;
  const _mediaTag = (props.media?.as ?? "div") as React.ElementType;
  const _openDotTag = (props.openDot?.as ?? "span") as React.ElementType;
  const _placeholderTag = (props.placeholder?.as ?? "div") as React.ElementType;
  const _previewImgTag = (props.previewImg?.as ?? "img") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const _titleRowTag = (props.titleRow?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopProjectCard_button_59aeda6d_0", props.hasPreview ? "v-hasPreview" : "", props.isOpen ? "v-isOpen" : "", props.archived ? "v-archived" : "", props.hovered ? "v-hovered" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "archived", "body", "cardSub", "cardTitle", "children", "className", "clickedDisabled", "displayDir", "hasPreview", "hovered", "isOpen", "media", "onClicked", "openDot", "pcStyle", "placeholder", "previewImg", "previewUrl", "root", "style", "title", "titleRow"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_mediaTag {..._omit(props.media as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectCard_div_e5afe275_0", props.media?.className].filter(Boolean).join(" ")}>
          {props.media?.children !== undefined ? props.media.children : (<>
            <_previewImgTag alt={props.title ?? "Untitled"} src={props.previewUrl ?? ""} {..._omit(props.previewImg as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopProjectCard_img_f2a5db4e_0", props.previewImg?.className].filter(Boolean).join(" ")} />
            <_placeholderTag {..._omit(props.placeholder as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopProjectCard_div_bd226046_0", props.placeholder?.className].filter(Boolean).join(" ")} />
          </>)}
        </_mediaTag>
        <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectCard_div_2d4d31eb_0", props.body?.className].filter(Boolean).join(" ")}>
          {props.body?.children !== undefined ? props.body.children : (<>
            <_titleRowTag {..._omit(props.titleRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectCard_div_d42d2128_0", props.titleRow?.className].filter(Boolean).join(" ")}>
              {props.titleRow?.children !== undefined ? props.titleRow.children : (<>
                <_cardTitleTag {..._omit(props.cardTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectCard_span_de9b42be_0", props.cardTitle?.className].filter(Boolean).join(" ")}>
                  {props.cardTitle?.children !== undefined ? props.cardTitle.children : (<>
                    {props.title ?? "Untitled"}
                  </>)}
                </_cardTitleTag>
                <_openDotTag title="Open in tab" {..._omit(props.openDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopProjectCard_span_b7788d11_0", props.openDot?.className].filter(Boolean).join(" ")} />
              </>)}
            </_titleRowTag>
            <_cardSubTag {..._omit(props.cardSub as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectCard_div_de870d52_0", props.cardSub?.className].filter(Boolean).join(" ")}>
              {props.cardSub?.children !== undefined ? props.cardSub.children : (<>
                {props.displayDir ?? ""}
              </>)}
            </_cardSubTag>
          </>)}
        </_bodyTag>
      </>)}
    </_rootTag>
  );
});

export type DesktopProjectCardProps = BaseDesktopProjectCardProps;
export const DesktopProjectCard = React.memo(_DesktopProjectCard);

export type BaseDesktopExportPopoverProps = {
  tabTitle?: string;
  hintText?: string;
  runLabel?: string;
  showMotionOpts?: boolean;
  loopEnabled?: boolean;
  showHtmlOpts?: boolean;
  includeControls?: boolean;
  showGlyphOpts?: boolean;
  running?: boolean;
  onBackdropClicked?: () => void;
  backdropClickedDisabled?: boolean;
  onLoopToggled?: () => void;
  loopToggledDisabled?: boolean;
  onControlsToggled?: () => void;
  controlsToggledDisabled?: boolean;
  onRunClicked?: () => void;
  runClickedDisabled?: boolean;
  backdrop?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  card?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctrlLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctrlThumb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ctrlToggle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  durLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  durPills?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  durRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fpsLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fpsPills?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fpsRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  glyphLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  glyphOpts?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  glyphSlider?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  goBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  groupsHost?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  hint?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  htmlOpts?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  loopKindPills?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  loopLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  loopRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  loopStyleRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  loopThumb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  loopToggle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  lsLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  motionOpts?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sub?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  title?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "backdrop" | "backdropClickedDisabled" | "card" | "children" | "className" | "controlsToggledDisabled" | "ctrlLbl" | "ctrlThumb" | "ctrlToggle" | "durLbl" | "durPills" | "durRow" | "fpsLbl" | "fpsPills" | "fpsRow" | "glyphLbl" | "glyphOpts" | "glyphSlider" | "goBtn" | "groupsHost" | "head" | "hint" | "hintText" | "htmlOpts" | "includeControls" | "loopEnabled" | "loopKindPills" | "loopLbl" | "loopRow" | "loopStyleRow" | "loopThumb" | "loopToggle" | "loopToggledDisabled" | "lsLbl" | "motionOpts" | "onBackdropClicked" | "onControlsToggled" | "onLoopToggled" | "onRunClicked" | "pcStyle" | "runClickedDisabled" | "runLabel" | "running" | "showGlyphOpts" | "showHtmlOpts" | "showMotionOpts" | "style" | "sub" | "tabTitle" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopExportPopover = React.forwardRef<HTMLElement, BaseDesktopExportPopoverProps>(function _DesktopExportPopover(props, ref) {
  const _backdropTag = (props.backdrop?.as ?? "div") as React.ElementType;
  const _cardTag = (props.card?.as ?? "div") as React.ElementType;
  const _ctrlLblTag = (props.ctrlLbl?.as ?? "span") as React.ElementType;
  const _ctrlThumbTag = (props.ctrlThumb?.as ?? "span") as React.ElementType;
  const _ctrlToggleTag = (props.ctrlToggle?.as ?? "button") as React.ElementType;
  const _durLblTag = (props.durLbl?.as ?? "span") as React.ElementType;
  const _durPillsTag = (props.durPills?.as ?? "div") as React.ElementType;
  const _durRowTag = (props.durRow?.as ?? "div") as React.ElementType;
  const _fpsLblTag = (props.fpsLbl?.as ?? "span") as React.ElementType;
  const _fpsPillsTag = (props.fpsPills?.as ?? "div") as React.ElementType;
  const _fpsRowTag = (props.fpsRow?.as ?? "div") as React.ElementType;
  const _glyphLblTag = (props.glyphLbl?.as ?? "span") as React.ElementType;
  const _glyphOptsTag = (props.glyphOpts?.as ?? "div") as React.ElementType;
  const _glyphSliderTag = (props.glyphSlider?.as ?? "input") as React.ElementType;
  const _goBtnTag = (props.goBtn?.as ?? "button") as React.ElementType;
  const _groupsHostTag = (props.groupsHost?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _hintTag = (props.hint?.as ?? "div") as React.ElementType;
  const _htmlOptsTag = (props.htmlOpts?.as ?? "div") as React.ElementType;
  const _loopKindPillsTag = (props.loopKindPills?.as ?? "div") as React.ElementType;
  const _loopLblTag = (props.loopLbl?.as ?? "span") as React.ElementType;
  const _loopRowTag = (props.loopRow?.as ?? "div") as React.ElementType;
  const _loopStyleRowTag = (props.loopStyleRow?.as ?? "div") as React.ElementType;
  const _loopThumbTag = (props.loopThumb?.as ?? "span") as React.ElementType;
  const _loopToggleTag = (props.loopToggle?.as ?? "button") as React.ElementType;
  const _lsLblTag = (props.lsLbl?.as ?? "span") as React.ElementType;
  const _motionOptsTag = (props.motionOpts?.as ?? "div") as React.ElementType;
  const _subTag = (props.sub?.as ?? "span") as React.ElementType;
  const _titleTag = (props.title?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_DesktopExportPopover_div_2c97ba4a_0", props.showMotionOpts ? "v-showMotionOpts" : "", props.loopEnabled ? "v-loopEnabled" : "", props.showHtmlOpts ? "v-showHtmlOpts" : "", props.includeControls ? "v-includeControls" : "", props.showGlyphOpts ? "v-showGlyphOpts" : "", props.running ? "v-running" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.backdrop?.className, props.className].filter(Boolean).join(" ");
  return (
    <_backdropTag ref={ref as React.Ref<never>} onClick={() => { if (!props.backdropClickedDisabled) props.onBackdropClicked?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "backdrop", "backdropClickedDisabled", "card", "children", "className", "controlsToggledDisabled", "ctrlLbl", "ctrlThumb", "ctrlToggle", "durLbl", "durPills", "durRow", "fpsLbl", "fpsPills", "fpsRow", "glyphLbl", "glyphOpts", "glyphSlider", "goBtn", "groupsHost", "head", "hint", "hintText", "htmlOpts", "includeControls", "loopEnabled", "loopKindPills", "loopLbl", "loopRow", "loopStyleRow", "loopThumb", "loopToggle", "loopToggledDisabled", "lsLbl", "motionOpts", "onBackdropClicked", "onControlsToggled", "onLoopToggled", "onRunClicked", "pcStyle", "runClickedDisabled", "runLabel", "running", "showGlyphOpts", "showHtmlOpts", "showMotionOpts", "style", "sub", "tabTitle", "title"])} {..._omit(props.backdrop as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.backdrop?.style, ...props.style }}>
      {props.backdrop?.children !== undefined ? props.backdrop.children : (<>
        <_cardTag aria-label="Export" role="dialog" {..._omit(props.card as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_div_04b713dd_0", props.card?.className].filter(Boolean).join(" ")}>
          {props.card?.children !== undefined ? props.card.children : (<>
            <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_div_46b267f2_0", props.head?.className].filter(Boolean).join(" ")}>
              {props.head?.children !== undefined ? props.head.children : (<>
                <_titleTag {..._omit(props.title as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_span_398cc44a_0", props.title?.className].filter(Boolean).join(" ")}>
                  {props.title?.children !== undefined ? props.title.children : (<>
                    Export
                  </>)}
                </_titleTag>
                <_subTag {..._omit(props.sub as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_span_8c9db5de_0", props.sub?.className].filter(Boolean).join(" ")}>
                  {props.sub?.children !== undefined ? props.sub.children : (<>
                    {props.tabTitle ?? ""}
                  </>)}
                </_subTag>
              </>)}
            </_headTag>
            <_groupsHostTag {..._omit(props.groupsHost as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopExportPopover_div_5d44c912_0", props.groupsHost?.className].filter(Boolean).join(" ")} />
            <_hintTag {..._omit(props.hint as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_div_3d5fe389_0", props.hint?.className].filter(Boolean).join(" ")}>
              {props.hint?.children !== undefined ? props.hint.children : (<>
                {props.hintText ?? ""}
              </>)}
            </_hintTag>
            <_motionOptsTag {..._omit(props.motionOpts as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_div_3886f1e0_0", props.motionOpts?.className].filter(Boolean).join(" ")}>
              {props.motionOpts?.children !== undefined ? props.motionOpts.children : (<>
                <_durRowTag {..._omit(props.durRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_div_fadd9ef6_0", props.durRow?.className].filter(Boolean).join(" ")}>
                  {props.durRow?.children !== undefined ? props.durRow.children : (<>
                    <_durLblTag {..._omit(props.durLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_span_1701b6c2_0", props.durLbl?.className].filter(Boolean).join(" ")}>
                      {props.durLbl?.children !== undefined ? props.durLbl.children : (<>
                        Duration
                      </>)}
                    </_durLblTag>
                    <_durPillsTag {..._omit(props.durPills as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopExportPopover_div_219e5245_0", props.durPills?.className].filter(Boolean).join(" ")} />
                  </>)}
                </_durRowTag>
                <_fpsRowTag {..._omit(props.fpsRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_div_0fa35f1a_0", props.fpsRow?.className].filter(Boolean).join(" ")}>
                  {props.fpsRow?.children !== undefined ? props.fpsRow.children : (<>
                    <_fpsLblTag {..._omit(props.fpsLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_span_8903d572_0", props.fpsLbl?.className].filter(Boolean).join(" ")}>
                      {props.fpsLbl?.children !== undefined ? props.fpsLbl.children : (<>
                        FPS
                      </>)}
                    </_fpsLblTag>
                    <_fpsPillsTag {..._omit(props.fpsPills as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopExportPopover_div_41ebc1e1_0", props.fpsPills?.className].filter(Boolean).join(" ")} />
                  </>)}
                </_fpsRowTag>
                <_loopRowTag {..._omit(props.loopRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_div_d63994eb_0", props.loopRow?.className].filter(Boolean).join(" ")}>
                  {props.loopRow?.children !== undefined ? props.loopRow.children : (<>
                    <_loopLblTag {..._omit(props.loopLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_span_ffae982c_0", props.loopLbl?.className].filter(Boolean).join(" ")}>
                      {props.loopLbl?.children !== undefined ? props.loopLbl.children : (<>
                        Loop
                      </>)}
                    </_loopLblTag>
                    <_loopToggleTag aria-label="Loop" role="switch" type="button" onClick={() => { if (!props.loopToggledDisabled) props.onLoopToggled?.(); }} disabled={Boolean(props.loopToggledDisabled)} {..._omit(props.loopToggle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_button_0480302e_0", props.loopToggle?.className].filter(Boolean).join(" ")}>
                      {props.loopToggle?.children !== undefined ? props.loopToggle.children : (<>
                        <_loopThumbTag {..._omit(props.loopThumb as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopExportPopover_span_79b5eee4_0", props.loopThumb?.className].filter(Boolean).join(" ")} />
                      </>)}
                    </_loopToggleTag>
                  </>)}
                </_loopRowTag>
                <_loopStyleRowTag {..._omit(props.loopStyleRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_div_906546da_0", props.loopStyleRow?.className].filter(Boolean).join(" ")}>
                  {props.loopStyleRow?.children !== undefined ? props.loopStyleRow.children : (<>
                    <_lsLblTag {..._omit(props.lsLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_span_76f30c14_0", props.lsLbl?.className].filter(Boolean).join(" ")}>
                      {props.lsLbl?.children !== undefined ? props.lsLbl.children : (<>
                        Loop Style
                      </>)}
                    </_lsLblTag>
                    <_loopKindPillsTag {..._omit(props.loopKindPills as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopExportPopover_div_64c11daa_0", props.loopKindPills?.className].filter(Boolean).join(" ")} />
                  </>)}
                </_loopStyleRowTag>
              </>)}
            </_motionOptsTag>
            <_htmlOptsTag {..._omit(props.htmlOpts as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_div_5a28139b_0", props.htmlOpts?.className].filter(Boolean).join(" ")}>
              {props.htmlOpts?.children !== undefined ? props.htmlOpts.children : (<>
                <_ctrlLblTag {..._omit(props.ctrlLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_span_d5f4b823_0", props.ctrlLbl?.className].filter(Boolean).join(" ")}>
                  {props.ctrlLbl?.children !== undefined ? props.ctrlLbl.children : (<>
                    Playback controls
                  </>)}
                </_ctrlLblTag>
                <_ctrlToggleTag aria-label="Playback controls" role="switch" type="button" onClick={() => { if (!props.controlsToggledDisabled) props.onControlsToggled?.(); }} disabled={Boolean(props.controlsToggledDisabled)} {..._omit(props.ctrlToggle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_button_f14d8d37_0", props.ctrlToggle?.className].filter(Boolean).join(" ")}>
                  {props.ctrlToggle?.children !== undefined ? props.ctrlToggle.children : (<>
                    <_ctrlThumbTag {..._omit(props.ctrlThumb as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopExportPopover_span_bc9a0746_0", props.ctrlThumb?.className].filter(Boolean).join(" ")} />
                  </>)}
                </_ctrlToggleTag>
              </>)}
            </_htmlOptsTag>
            <_glyphOptsTag {..._omit(props.glyphOpts as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_div_0115283c_0", props.glyphOpts?.className].filter(Boolean).join(" ")}>
              {props.glyphOpts?.children !== undefined ? props.glyphOpts.children : (<>
                <_glyphLblTag {..._omit(props.glyphLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_span_aa946900_0", props.glyphLbl?.className].filter(Boolean).join(" ")}>
                  {props.glyphLbl?.children !== undefined ? props.glyphLbl.children : (<>
                    Threshold
                  </>)}
                </_glyphLblTag>
                <_glyphSliderTag aria-label="Glyph threshold" max="0.85" min="0.15" step="0.05" type="range" {..._omit(props.glyphSlider as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopExportPopover_input_5fc38bcd_0", props.glyphSlider?.className].filter(Boolean).join(" ")} />
              </>)}
            </_glyphOptsTag>
            <_goBtnTag type="button" onClick={() => { if (!props.runClickedDisabled) props.onRunClicked?.(); }} disabled={Boolean(props.runClickedDisabled)} {..._omit(props.goBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportPopover_button_77b5ea51_0", props.goBtn?.className].filter(Boolean).join(" ")}>
              {props.goBtn?.children !== undefined ? props.goBtn.children : (<>
                {props.runLabel ?? "Export"}
              </>)}
            </_goBtnTag>
          </>)}
        </_cardTag>
      </>)}
    </_backdropTag>
  );
});

export type DesktopExportPopoverProps = BaseDesktopExportPopoverProps;
export const DesktopExportPopover = React.memo(_DesktopExportPopover);

export type BaseDesktopExportGroupProps = {
  label?: string;
  grid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  grpLabel?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "grid" | "grpLabel" | "label" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopExportGroup = React.forwardRef<HTMLElement, BaseDesktopExportGroupProps>(function _DesktopExportGroup(props, ref) {
  const _gridTag = (props.grid?.as ?? "div") as React.ElementType;
  const _grpLabelTag = (props.grpLabel?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopExportGroup_div_a52e0dce_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "grid", "grpLabel", "label", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_grpLabelTag {..._omit(props.grpLabel as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportGroup_div_b6f580e4_0", props.grpLabel?.className].filter(Boolean).join(" ")}>
          {props.grpLabel?.children !== undefined ? props.grpLabel.children : (<>
            {props.label ?? ""}
          </>)}
        </_grpLabelTag>
        <_gridTag {..._omit(props.grid as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopExportGroup_div_4154cf67_0", props.grid?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type DesktopExportGroupProps = BaseDesktopExportGroupProps;
export const DesktopExportGroup = React.memo(_DesktopExportGroup);

export type BaseDesktopFormatChipProps = {
  label?: string;
  titleText?: string;
  active?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "clickedDisabled" | "label" | "onClicked" | "pcStyle" | "root" | "style" | "titleText"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopFormatChip = React.forwardRef<HTMLButtonElement, BaseDesktopFormatChipProps>(function _DesktopFormatChip(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_DesktopFormatChip_button_7370b407_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} title={props.titleText ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "clickedDisabled", "label", "onClicked", "pcStyle", "root", "style", "titleText"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type DesktopFormatChipProps = BaseDesktopFormatChipProps;
export const DesktopFormatChip = React.memo(_DesktopFormatChip);

export type BaseDesktopMiniPillProps = {
  label?: string;
  tag?: string;
  active?: boolean;
  hasTag?: boolean;
  disabled?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  tagEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "clickedDisabled" | "disabled" | "hasTag" | "label" | "lbl" | "onClicked" | "pcStyle" | "root" | "style" | "tag" | "tagEl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopMiniPill = React.forwardRef<HTMLButtonElement, BaseDesktopMiniPillProps>(function _DesktopMiniPill(props, ref) {
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const _tagElTag = (props.tagEl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_DesktopMiniPill_button_359a1fbc_0", props.active ? "v-active" : "", props.hasTag ? "v-hasTag" : "", props.disabled ? "v-disabled" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "clickedDisabled", "disabled", "hasTag", "label", "lbl", "onClicked", "pcStyle", "root", "style", "tag", "tagEl"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopMiniPill_span_d7bb2798_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.label ?? ""}
          </>)}
        </_lblTag>
        <_tagElTag {..._omit(props.tagEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopMiniPill_span_9ebbb20f_0", props.tagEl?.className].filter(Boolean).join(" ")}>
          {props.tagEl?.children !== undefined ? props.tagEl.children : (<>
            {props.tag ?? ""}
          </>)}
        </_tagElTag>
      </>)}
    </_rootTag>
  );
});

export type DesktopMiniPillProps = BaseDesktopMiniPillProps;
export const DesktopMiniPill = React.memo(_DesktopMiniPill);

export type BaseDesktopContextMenuProps = {
  leftPx?: number;
  topPx?: number;
  onScrimClicked?: () => void;
  scrimClickedDisabled?: boolean;
  menu?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  scrim?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  wrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "leftPx" | "menu" | "onScrimClicked" | "pcStyle" | "scrim" | "scrimClickedDisabled" | "style" | "topPx" | "wrap"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopContextMenu = React.forwardRef<HTMLElement, BaseDesktopContextMenuProps>(function _DesktopContextMenu(props, ref) {
  const _menuTag = (props.menu?.as ?? "div") as React.ElementType;
  const _scrimTag = (props.scrim?.as ?? "div") as React.ElementType;
  const _wrapTag = (props.wrap?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopContextMenu_div_8df27a13_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.wrap?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.leftPx !== undefined ? { "--pc-leftPx": props.leftPx } : {}),
    ...(props.topPx !== undefined ? { "--pc-topPx": props.topPx } : {}),
    ...props.wrap?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_wrapTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "leftPx", "menu", "onScrimClicked", "pcStyle", "scrim", "scrimClickedDisabled", "style", "topPx", "wrap"])} {..._omit(props.wrap as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.wrap?.children !== undefined ? props.wrap.children : (<>
        <_scrimTag aria-hidden="true" onClick={() => { if (!props.scrimClickedDisabled) props.onScrimClicked?.(); }} {..._omit(props.scrim as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopContextMenu_div_86d2056f_0", props.scrim?.className].filter(Boolean).join(" ")} />
        <_menuTag role="menu" tabindex="-1" {..._omit(props.menu as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopContextMenu_div_89684ab4_0", props.menu?.className].filter(Boolean).join(" ")} />
      </>)}
    </_wrapTag>
  );
});

export type DesktopContextMenuProps = BaseDesktopContextMenuProps;
export const DesktopContextMenu = React.memo(_DesktopContextMenu);

export type BaseDesktopContextMenuRowProps = {
  label?: string;
  danger?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "clickedDisabled" | "danger" | "label" | "onClicked" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopContextMenuRow = React.forwardRef<HTMLButtonElement, BaseDesktopContextMenuRowProps>(function _DesktopContextMenuRow(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_DesktopContextMenuRow_button_a1106f68_0", props.danger ? "v-danger" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} role="menuitem" type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clickedDisabled", "danger", "label", "onClicked", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type DesktopContextMenuRowProps = BaseDesktopContextMenuRowProps;
export const DesktopContextMenuRow = React.memo(_DesktopContextMenuRow);

export type BaseDesktopContextMenuDividerProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopContextMenuDivider = React.forwardRef<HTMLElement, BaseDesktopContextMenuDividerProps>(function _DesktopContextMenuDivider(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopContextMenuDivider_div_c2c79e2a_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} role="separator" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }} />
  );
});

export type DesktopContextMenuDividerProps = BaseDesktopContextMenuDividerProps;
export const DesktopContextMenuDivider = React.memo(_DesktopContextMenuDivider);

export type BaseDesktopExportProgressToastProps = {
  filename?: string;
  pctText?: string;
  message?: string;
  isDone?: boolean;
  isError?: boolean;
  showReveal?: boolean;
  onRevealClicked?: () => void;
  revealClickedDisabled?: boolean;
  onDismissClicked?: () => void;
  dismissClickedDisabled?: boolean;
  closeIcon?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconClose>>;
  dismissBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  doneIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  errDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  msg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  okIcon?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconCheck>>;
  pctLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  revealBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  rightWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  spin?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconOrbitSpinner>>;
  spinWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  track?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "closeIcon" | "dismissBtn" | "dismissClickedDisabled" | "doneIcon" | "errDot" | "filename" | "fill" | "head" | "isDone" | "isError" | "message" | "msg" | "nameLbl" | "okIcon" | "onDismissClicked" | "onRevealClicked" | "pcStyle" | "pctLbl" | "pctText" | "revealBtn" | "revealClickedDisabled" | "rightWrap" | "root" | "showReveal" | "spin" | "spinWrap" | "style" | "titleWrap" | "track"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopExportProgressToast = React.forwardRef<HTMLElement, BaseDesktopExportProgressToastProps>(function _DesktopExportProgressToast(props, ref) {
  const _dismissBtnTag = (props.dismissBtn?.as ?? "button") as React.ElementType;
  const _doneIconTag = (props.doneIcon?.as ?? "span") as React.ElementType;
  const _errDotTag = (props.errDot?.as ?? "span") as React.ElementType;
  const _fillTag = (props.fill?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _msgTag = (props.msg?.as ?? "div") as React.ElementType;
  const _nameLblTag = (props.nameLbl?.as ?? "span") as React.ElementType;
  const _pctLblTag = (props.pctLbl?.as ?? "span") as React.ElementType;
  const _revealBtnTag = (props.revealBtn?.as ?? "button") as React.ElementType;
  const _rightWrapTag = (props.rightWrap?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _spinWrapTag = (props.spinWrap?.as ?? "span") as React.ElementType;
  const _titleWrapTag = (props.titleWrap?.as ?? "div") as React.ElementType;
  const _trackTag = (props.track?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopExportProgressToast_div_45131baf_0", props.isDone ? "v-isDone" : "", props.isError ? "v-isError" : "", props.showReveal ? "v-showReveal" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-live="polite" role="status" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "closeIcon", "dismissBtn", "dismissClickedDisabled", "doneIcon", "errDot", "filename", "fill", "head", "isDone", "isError", "message", "msg", "nameLbl", "okIcon", "onDismissClicked", "onRevealClicked", "pcStyle", "pctLbl", "pctText", "revealBtn", "revealClickedDisabled", "rightWrap", "root", "showReveal", "spin", "spinWrap", "style", "titleWrap", "track"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportProgressToast_div_99cca91a_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_titleWrapTag {..._omit(props.titleWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportProgressToast_div_d52c19ac_0", props.titleWrap?.className].filter(Boolean).join(" ")}>
              {props.titleWrap?.children !== undefined ? props.titleWrap.children : (<>
                <_doneIconTag {..._omit(props.doneIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportProgressToast_span_9b46fe96_0", props.doneIcon?.className].filter(Boolean).join(" ")}>
                  {props.doneIcon?.children !== undefined ? props.doneIcon.children : (<>
                    <icons.IconCheck $$scopeClassName="_pc_inst_78af04e0_0" size="xs" {..._omit(props.okIcon as Record<string, unknown> | undefined, ["as", "className"])} className={props.okIcon?.className} />
                  </>)}
                </_doneIconTag>
                <_errDotTag {..._omit(props.errDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopExportProgressToast_span_47c07455_0", props.errDot?.className].filter(Boolean).join(" ")} />
                <_spinWrapTag {..._omit(props.spinWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportProgressToast_span_55ed670f_0", props.spinWrap?.className].filter(Boolean).join(" ")}>
                  {props.spinWrap?.children !== undefined ? props.spinWrap.children : (<>
                    <icons.IconOrbitSpinner $$scopeClassName="_pc_inst_404a306b_0" size="xs" {..._omit(props.spin as Record<string, unknown> | undefined, ["as", "className"])} className={props.spin?.className} />
                  </>)}
                </_spinWrapTag>
                <_nameLblTag {..._omit(props.nameLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportProgressToast_span_aac606ca_0", props.nameLbl?.className].filter(Boolean).join(" ")}>
                  {props.nameLbl?.children !== undefined ? props.nameLbl.children : (<>
                    {props.filename ?? "Export"}
                  </>)}
                </_nameLblTag>
              </>)}
            </_titleWrapTag>
            <_rightWrapTag {..._omit(props.rightWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportProgressToast_div_39e841c0_0", props.rightWrap?.className].filter(Boolean).join(" ")}>
              {props.rightWrap?.children !== undefined ? props.rightWrap.children : (<>
                <_pctLblTag {..._omit(props.pctLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportProgressToast_span_65be2f11_0", props.pctLbl?.className].filter(Boolean).join(" ")}>
                  {props.pctLbl?.children !== undefined ? props.pctLbl.children : (<>
                    {props.pctText ?? "0%"}
                  </>)}
                </_pctLblTag>
                <_revealBtnTag type="button" onClick={() => { if (!props.revealClickedDisabled) props.onRevealClicked?.(); }} disabled={Boolean(props.revealClickedDisabled)} {..._omit(props.revealBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportProgressToast_button_561706c5_0", props.revealBtn?.className].filter(Boolean).join(" ")}>
                  {props.revealBtn?.children !== undefined ? props.revealBtn.children : (<>
                    Reveal
                  </>)}
                </_revealBtnTag>
                <_dismissBtnTag aria-label="Dismiss export status" type="button" onClick={() => { if (!props.dismissClickedDisabled) props.onDismissClicked?.(); }} disabled={Boolean(props.dismissClickedDisabled)} {..._omit(props.dismissBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportProgressToast_button_38d4f7aa_0", props.dismissBtn?.className].filter(Boolean).join(" ")}>
                  {props.dismissBtn?.children !== undefined ? props.dismissBtn.children : (<>
                    <icons.IconClose $$scopeClassName="_pc_inst_4f3ad408_0" size="xs" {..._omit(props.closeIcon as Record<string, unknown> | undefined, ["as", "className"])} className={props.closeIcon?.className} />
                  </>)}
                </_dismissBtnTag>
              </>)}
            </_rightWrapTag>
          </>)}
        </_headTag>
        <_trackTag {..._omit(props.track as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportProgressToast_div_67e8788f_0", props.track?.className].filter(Boolean).join(" ")}>
          {props.track?.children !== undefined ? props.track.children : (<>
            <_fillTag {..._omit(props.fill as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopExportProgressToast_div_75d01e88_0", props.fill?.className].filter(Boolean).join(" ")} />
          </>)}
        </_trackTag>
        <_msgTag {..._omit(props.msg as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopExportProgressToast_div_d2b4eeb9_0", props.msg?.className].filter(Boolean).join(" ")}>
          {props.msg?.children !== undefined ? props.msg.children : (<>
            {props.message ?? ""}
          </>)}
        </_msgTag>
      </>)}
    </_rootTag>
  );
});

export type DesktopExportProgressToastProps = BaseDesktopExportProgressToastProps;
export const DesktopExportProgressToast = React.memo(_DesktopExportProgressToast);

export type BaseDesktopIngestModalProps = {
  title?: string;
  backdrop?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  card?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  spinner?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconOrbitSpinner>>;
  sub?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ttl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "backdrop" | "card" | "children" | "className" | "pcStyle" | "spinner" | "style" | "sub" | "title" | "ttl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopIngestModal = React.forwardRef<HTMLElement, BaseDesktopIngestModalProps>(function _DesktopIngestModal(props, ref) {
  const _backdropTag = (props.backdrop?.as ?? "div") as React.ElementType;
  const _cardTag = (props.card?.as ?? "div") as React.ElementType;
  const _subTag = (props.sub?.as ?? "div") as React.ElementType;
  const _ttlTag = (props.ttl?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopIngestModal_div_d19384b8_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.backdrop?.className, props.className].filter(Boolean).join(" ");
  return (
    <_backdropTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "backdrop", "card", "children", "className", "pcStyle", "spinner", "style", "sub", "title", "ttl"])} {..._omit(props.backdrop as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.backdrop?.style, ...props.style }}>
      {props.backdrop?.children !== undefined ? props.backdrop.children : (<>
        <_cardTag aria-live="polite" role="status" {..._omit(props.card as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopIngestModal_div_08298e7b_0", props.card?.className].filter(Boolean).join(" ")}>
          {props.card?.children !== undefined ? props.card.children : (<>
            <icons.IconOrbitSpinner $$scopeClassName="_pc_inst_69ebdd38_0" size="md" {..._omit(props.spinner as Record<string, unknown> | undefined, ["as", "className"])} className={props.spinner?.className} />
            <_ttlTag {..._omit(props.ttl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopIngestModal_div_aed7457e_0", props.ttl?.className].filter(Boolean).join(" ")}>
              {props.ttl?.children !== undefined ? props.ttl.children : (<>
                {props.title ?? "Reading media…"}
              </>)}
            </_ttlTag>
            <_subTag {..._omit(props.sub as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopIngestModal_div_01155d24_0", props.sub?.className].filter(Boolean).join(" ")}>
              {props.sub?.children !== undefined ? props.sub.children : (<>
                Preparing style previews
              </>)}
            </_subTag>
          </>)}
        </_cardTag>
      </>)}
    </_backdropTag>
  );
});

export type DesktopIngestModalProps = BaseDesktopIngestModalProps;
export const DesktopIngestModal = React.memo(_DesktopIngestModal);

export type BaseDesktopEmbedStatusProps = {
  title?: string;
  errorText?: string;
  subtitle?: string;
  isError?: boolean;
  onRetryClicked?: () => void;
  retryClickedDisabled?: boolean;
  errBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  retryBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  spin?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconOrbitSpinner>>;
  spinWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sub?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ttl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "errBox" | "errorText" | "isError" | "onRetryClicked" | "pcStyle" | "retryBtn" | "retryClickedDisabled" | "root" | "spin" | "spinWrap" | "style" | "sub" | "subtitle" | "title" | "ttl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopEmbedStatus = React.forwardRef<HTMLElement, BaseDesktopEmbedStatusProps>(function _DesktopEmbedStatus(props, ref) {
  const _errBoxTag = (props.errBox?.as ?? "div") as React.ElementType;
  const _retryBtnTag = (props.retryBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _spinWrapTag = (props.spinWrap?.as ?? "span") as React.ElementType;
  const _subTag = (props.sub?.as ?? "div") as React.ElementType;
  const _ttlTag = (props.ttl?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopEmbedStatus_div_4f34f258_0", props.isError ? "v-isError" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-live="polite" role="status" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "errBox", "errorText", "isError", "onRetryClicked", "pcStyle", "retryBtn", "retryClickedDisabled", "root", "spin", "spinWrap", "style", "sub", "subtitle", "title", "ttl"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_spinWrapTag {..._omit(props.spinWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopEmbedStatus_span_b75e6a0b_0", props.spinWrap?.className].filter(Boolean).join(" ")}>
          {props.spinWrap?.children !== undefined ? props.spinWrap.children : (<>
            <icons.IconOrbitSpinner $$scopeClassName="_pc_inst_96c261db_0" size="md" {..._omit(props.spin as Record<string, unknown> | undefined, ["as", "className"])} className={props.spin?.className} />
          </>)}
        </_spinWrapTag>
        <_ttlTag {..._omit(props.ttl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopEmbedStatus_div_12b43ece_0", props.ttl?.className].filter(Boolean).join(" ")}>
          {props.ttl?.children !== undefined ? props.ttl.children : (<>
            {props.title ?? "Connecting to Dotwork session…"}
          </>)}
        </_ttlTag>
        <_errBoxTag {..._omit(props.errBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopEmbedStatus_div_2d6eda46_0", props.errBox?.className].filter(Boolean).join(" ")}>
          {props.errBox?.children !== undefined ? props.errBox.children : (<>
            {props.errorText ?? ""}
          </>)}
        </_errBoxTag>
        <_subTag {..._omit(props.sub as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopEmbedStatus_div_64f25674_0", props.sub?.className].filter(Boolean).join(" ")}>
          {props.sub?.children !== undefined ? props.sub.children : (<>
            {props.subtitle ?? ""}
          </>)}
        </_subTag>
        <_retryBtnTag type="button" onClick={() => { if (!props.retryClickedDisabled) props.onRetryClicked?.(); }} disabled={Boolean(props.retryClickedDisabled)} {..._omit(props.retryBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopEmbedStatus_button_a0b65be5_0", props.retryBtn?.className].filter(Boolean).join(" ")}>
          {props.retryBtn?.children !== undefined ? props.retryBtn.children : (<>
            Retry
          </>)}
        </_retryBtnTag>
      </>)}
    </_rootTag>
  );
});

export type DesktopEmbedStatusProps = BaseDesktopEmbedStatusProps;
export const DesktopEmbedStatus = React.memo(_DesktopEmbedStatus);

export type BaseDesktopEmbedLauncherProps = {
  serverLabel?: string;
  hasSessions?: boolean;
  onSubmitClicked?: () => void;
  submitClickedDisabled?: boolean;
  card?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  desc?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  heading?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  openBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  openForm?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.FormHTMLAttributes<HTMLFormElement> & React.RefAttributes<HTMLFormElement>;
  pathInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sessTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sessionsList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sessionsSection?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "card" | "children" | "className" | "desc" | "hasSessions" | "heading" | "onSubmitClicked" | "openBtn" | "openForm" | "pathInput" | "pcStyle" | "root" | "serverLabel" | "sessTitle" | "sessionsList" | "sessionsSection" | "style" | "submitClickedDisabled"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopEmbedLauncher = React.forwardRef<HTMLElement, BaseDesktopEmbedLauncherProps>(function _DesktopEmbedLauncher(props, ref) {
  const _cardTag = (props.card?.as ?? "div") as React.ElementType;
  const _descTag = (props.desc?.as ?? "div") as React.ElementType;
  const _headingTag = (props.heading?.as ?? "h1") as React.ElementType;
  const _openBtnTag = (props.openBtn?.as ?? "button") as React.ElementType;
  const _openFormTag = (props.openForm?.as ?? "form") as React.ElementType;
  const _pathInputTag = (props.pathInput?.as ?? "input") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _sessTitleTag = (props.sessTitle?.as ?? "div") as React.ElementType;
  const _sessionsListTag = (props.sessionsList?.as ?? "div") as React.ElementType;
  const _sessionsSectionTag = (props.sessionsSection?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopEmbedLauncher_div_9cb24b6e_0", props.hasSessions ? "v-hasSessions" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "card", "children", "className", "desc", "hasSessions", "heading", "onSubmitClicked", "openBtn", "openForm", "pathInput", "pcStyle", "root", "serverLabel", "sessTitle", "sessionsList", "sessionsSection", "style", "submitClickedDisabled"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_cardTag {..._omit(props.card as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopEmbedLauncher_div_1108aec1_0", props.card?.className].filter(Boolean).join(" ")}>
          {props.card?.children !== undefined ? props.card.children : (<>
            <_headingTag {..._omit(props.heading as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopEmbedLauncher_h1_0d83ae25_0", props.heading?.className].filter(Boolean).join(" ")}>
              {props.heading?.children !== undefined ? props.heading.children : (<>
                Dotwork Studio
              </>)}
            </_headingTag>
            <_descTag {..._omit(props.desc as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopEmbedLauncher_div_5a4189ee_0", props.desc?.className].filter(Boolean).join(" ")}>
              {props.desc?.children !== undefined ? props.desc.children : (<>
                {props.serverLabel ?? ""}
              </>)}
            </_descTag>
            <_openFormTag {..._omit(props.openForm as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopEmbedLauncher_form_6a78ae54_0", props.openForm?.className].filter(Boolean).join(" ")}>
              {props.openForm?.children !== undefined ? props.openForm.children : (<>
                <_pathInputTag placeholder="/path/to/project.dotproj or .pc" type="text" {..._omit(props.pathInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopEmbedLauncher_input_b8e15d10_0", props.pathInput?.className].filter(Boolean).join(" ")} />
                <_openBtnTag type="submit" onClick={() => { if (!props.submitClickedDisabled) props.onSubmitClicked?.(); }} disabled={Boolean(props.submitClickedDisabled)} {..._omit(props.openBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopEmbedLauncher_button_e4e994a1_0", props.openBtn?.className].filter(Boolean).join(" ")}>
                  {props.openBtn?.children !== undefined ? props.openBtn.children : (<>
                    Open
                  </>)}
                </_openBtnTag>
              </>)}
            </_openFormTag>
            <_sessionsSectionTag {..._omit(props.sessionsSection as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopEmbedLauncher_div_b32c4485_0", props.sessionsSection?.className].filter(Boolean).join(" ")}>
              {props.sessionsSection?.children !== undefined ? props.sessionsSection.children : (<>
                <_sessTitleTag {..._omit(props.sessTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopEmbedLauncher_div_317aa2e0_0", props.sessTitle?.className].filter(Boolean).join(" ")}>
                  {props.sessTitle?.children !== undefined ? props.sessTitle.children : (<>
                    Active Sessions
                  </>)}
                </_sessTitleTag>
                <_sessionsListTag {..._omit(props.sessionsList as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopEmbedLauncher_div_35aef75d_0", props.sessionsList?.className].filter(Boolean).join(" ")} />
              </>)}
            </_sessionsSectionTag>
          </>)}
        </_cardTag>
      </>)}
    </_rootTag>
  );
});

export type DesktopEmbedLauncherProps = BaseDesktopEmbedLauncherProps;
export const DesktopEmbedLauncher = React.memo(_DesktopEmbedLauncher);

export type BaseDesktopEmbedSessionRowProps = {
  title?: string;
  meta?: string;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  mt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  ttl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "clickedDisabled" | "meta" | "mt" | "onClicked" | "pcStyle" | "root" | "style" | "title" | "ttl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopEmbedSessionRow = React.forwardRef<HTMLButtonElement, BaseDesktopEmbedSessionRowProps>(function _DesktopEmbedSessionRow(props, ref) {
  const _mtTag = (props.mt?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const _ttlTag = (props.ttl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_DesktopEmbedSessionRow_button_0cdd29f3_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clickedDisabled", "meta", "mt", "onClicked", "pcStyle", "root", "style", "title", "ttl"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_ttlTag {..._omit(props.ttl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopEmbedSessionRow_span_efaeb144_0", props.ttl?.className].filter(Boolean).join(" ")}>
          {props.ttl?.children !== undefined ? props.ttl.children : (<>
            {props.title ?? ""}
          </>)}
        </_ttlTag>
        <_mtTag {..._omit(props.mt as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopEmbedSessionRow_span_b5119b51_0", props.mt?.className].filter(Boolean).join(" ")}>
          {props.mt?.children !== undefined ? props.mt.children : (<>
            {props.meta ?? ""}
          </>)}
        </_mtTag>
      </>)}
    </_rootTag>
  );
});

export type DesktopEmbedSessionRowProps = BaseDesktopEmbedSessionRowProps;
export const DesktopEmbedSessionRow = React.memo(_DesktopEmbedSessionRow);

export type BaseDesktopEmbedStageRootProps = {
  viewportName?: string;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style" | "viewportName"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopEmbedStageRoot = React.forwardRef<HTMLElement, BaseDesktopEmbedStageRootProps>(function _DesktopEmbedStageRoot(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopEmbedStageRoot_div_2c9ec18a_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-dw-viewport={props.viewportName ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style", "viewportName"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }} />
  );
});

export type DesktopEmbedStageRootProps = BaseDesktopEmbedStageRootProps;
export const DesktopEmbedStageRoot = React.memo(_DesktopEmbedStageRoot);

