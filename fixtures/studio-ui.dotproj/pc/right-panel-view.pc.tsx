import React from "react";
import "./tokens.pc.css";
import "./right-panel-view.pc.css";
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

export type BaseRpDiagRowProps = {
  message?: string;
  code?: string;
  fileLabel?: string;
  isError?: boolean;
  hasCode?: boolean;
  hasFile?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  codeEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fileEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  meta?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  msgEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  sevDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  subRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "clickedDisabled" | "code" | "codeEl" | "fileEl" | "fileLabel" | "hasCode" | "hasFile" | "isError" | "message" | "meta" | "msgEl" | "onClicked" | "pcStyle" | "root" | "sevDot" | "style" | "subRow"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RpDiagRow = React.forwardRef<HTMLButtonElement, BaseRpDiagRowProps>(function _RpDiagRow(props, ref) {
  const _codeElTag = (props.codeEl?.as ?? "span") as React.ElementType;
  const _fileElTag = (props.fileEl?.as ?? "span") as React.ElementType;
  const _metaTag = (props.meta?.as ?? "div") as React.ElementType;
  const _msgElTag = (props.msgEl?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const _sevDotTag = (props.sevDot?.as ?? "span") as React.ElementType;
  const _subRowTag = (props.subRow?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_RpDiagRow_button_37e90f13_0", props.isError ? "v-isError" : "", props.hasCode ? "v-hasCode" : "", props.hasFile ? "v-hasFile" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clickedDisabled", "code", "codeEl", "fileEl", "fileLabel", "hasCode", "hasFile", "isError", "message", "meta", "msgEl", "onClicked", "pcStyle", "root", "sevDot", "style", "subRow"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_sevDotTag {..._omit(props.sevDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RpDiagRow_span_624e7c92_0", props.sevDot?.className].filter(Boolean).join(" ")} />
        <_metaTag {..._omit(props.meta as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpDiagRow_div_8f7a290b_0", props.meta?.className].filter(Boolean).join(" ")}>
          {props.meta?.children !== undefined ? props.meta.children : (<>
            <_msgElTag {..._omit(props.msgEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpDiagRow_span_078a8fc2_0", props.msgEl?.className].filter(Boolean).join(" ")}>
              {props.msgEl?.children !== undefined ? props.msgEl.children : (<>
                {props.message ?? ""}
              </>)}
            </_msgElTag>
            <_subRowTag {..._omit(props.subRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpDiagRow_div_2356fcd7_0", props.subRow?.className].filter(Boolean).join(" ")}>
              {props.subRow?.children !== undefined ? props.subRow.children : (<>
                <_codeElTag {..._omit(props.codeEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpDiagRow_span_1f2a3804_0", props.codeEl?.className].filter(Boolean).join(" ")}>
                  {props.codeEl?.children !== undefined ? props.codeEl.children : (<>
                    {props.code ?? ""}
                  </>)}
                </_codeElTag>
                <_fileElTag {..._omit(props.fileEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpDiagRow_span_a8c9b20f_0", props.fileEl?.className].filter(Boolean).join(" ")}>
                  {props.fileEl?.children !== undefined ? props.fileEl.children : (<>
                    {props.fileLabel ?? ""}
                  </>)}
                </_fileElTag>
              </>)}
            </_subRowTag>
          </>)}
        </_metaTag>
      </>)}
    </_rootTag>
  );
});

export type RpDiagRowProps = BaseRpDiagRowProps;
export const RpDiagRow = React.memo(_RpDiagRow);

export type BaseRpStarterBtnProps = {
  label?: string;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  arrow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "arrow" | "children" | "className" | "clickedDisabled" | "label" | "lbl" | "onClicked" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RpStarterBtn = React.forwardRef<HTMLButtonElement, BaseRpStarterBtnProps>(function _RpStarterBtn(props, ref) {
  const _arrowTag = (props.arrow?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_RpStarterBtn_button_11becb6f_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "arrow", "children", "className", "clickedDisabled", "label", "lbl", "onClicked", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpStarterBtn_span_36eeff77_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.label ?? ""}
          </>)}
        </_lblTag>
        <_arrowTag {..._omit(props.arrow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpStarterBtn_span_f742c30c_0", props.arrow?.className].filter(Boolean).join(" ")}>
          {props.arrow?.children !== undefined ? props.arrow.children : (<>
            <icons.IconArrowRight $$scopeClassName="_pc_inst_944c3c76_0" size="xs" />
          </>)}
        </_arrowTag>
      </>)}
    </_rootTag>
  );
});

export type RpStarterBtnProps = BaseRpStarterBtnProps;
export const RpStarterBtn = React.memo(_RpStarterBtn);

export type BaseRpQueuedRowProps = {
  textVal?: string;
  badgeText?: string;
  rowTestId?: string;
  sendNowTestId?: string;
  hasBadge?: boolean;
  onEditClicked?: () => void;
  editClickedDisabled?: boolean;
  onSendNowClicked?: () => void;
  sendNowClickedDisabled?: boolean;
  onRemoveClicked?: () => void;
  removeClickedDisabled?: boolean;
  bdg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  editBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  remBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sendBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  txt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "badgeText" | "bdg" | "children" | "className" | "editBtn" | "editClickedDisabled" | "hasBadge" | "onEditClicked" | "onRemoveClicked" | "onSendNowClicked" | "pcStyle" | "remBtn" | "removeClickedDisabled" | "root" | "rowTestId" | "sendBtn" | "sendNowClickedDisabled" | "sendNowTestId" | "style" | "textVal" | "txt"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RpQueuedRow = React.forwardRef<HTMLElement, BaseRpQueuedRowProps>(function _RpQueuedRow(props, ref) {
  const _bdgTag = (props.bdg?.as ?? "span") as React.ElementType;
  const _editBtnTag = (props.editBtn?.as ?? "button") as React.ElementType;
  const _remBtnTag = (props.remBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _sendBtnTag = (props.sendBtn?.as ?? "button") as React.ElementType;
  const _txtTag = (props.txt?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_RpQueuedRow_div_c34df1e0_0", props.hasBadge ? "v-hasBadge" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "badgeText", "bdg", "children", "className", "editBtn", "editClickedDisabled", "hasBadge", "onEditClicked", "onRemoveClicked", "onSendNowClicked", "pcStyle", "remBtn", "removeClickedDisabled", "root", "rowTestId", "sendBtn", "sendNowClickedDisabled", "sendNowTestId", "style", "textVal", "txt"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_txtTag {..._omit(props.txt as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpQueuedRow_span_fe426cf7_0", props.txt?.className].filter(Boolean).join(" ")}>
          {props.txt?.children !== undefined ? props.txt.children : (<>
            {props.textVal ?? ""}
          </>)}
        </_txtTag>
        <_bdgTag {..._omit(props.bdg as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpQueuedRow_span_cd3440f4_0", props.bdg?.className].filter(Boolean).join(" ")}>
          {props.bdg?.children !== undefined ? props.bdg.children : (<>
            {props.badgeText ?? ""}
          </>)}
        </_bdgTag>
        <_editBtnTag title="Edit in composer" type="button" onClick={() => { if (!props.editClickedDisabled) props.onEditClicked?.(); }} disabled={Boolean(props.editClickedDisabled)} {..._omit(props.editBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpQueuedRow_button_dbf6658f_0", props.editBtn?.className].filter(Boolean).join(" ")}>
          {props.editBtn?.children !== undefined ? props.editBtn.children : (<>
            Edit
          </>)}
        </_editBtnTag>
        <_sendBtnTag data-testid={props.sendNowTestId ?? ""} type="button" onClick={() => { if (!props.sendNowClickedDisabled) props.onSendNowClicked?.(); }} disabled={Boolean(props.sendNowClickedDisabled)} {..._omit(props.sendBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpQueuedRow_button_fdbe39a9_0", props.sendBtn?.className].filter(Boolean).join(" ")}>
          {props.sendBtn?.children !== undefined ? props.sendBtn.children : (<>
            Send now
          </>)}
        </_sendBtnTag>
        <_remBtnTag aria-label="Remove queued message" title="Remove" type="button" onClick={() => { if (!props.removeClickedDisabled) props.onRemoveClicked?.(); }} disabled={Boolean(props.removeClickedDisabled)} {..._omit(props.remBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpQueuedRow_button_d2841a71_0", props.remBtn?.className].filter(Boolean).join(" ")}>
          {props.remBtn?.children !== undefined ? props.remBtn.children : (<>
            <icons.IconClose $$scopeClassName="_pc_inst_ec17e031_0" size="xs" />
          </>)}
        </_remBtnTag>
      </>)}
    </_rootTag>
  );
});

export type RpQueuedRowProps = BaseRpQueuedRowProps;
export const RpQueuedRow = React.memo(_RpQueuedRow);

export type BaseRpSwarmWorkerRowProps = {
  label?: string;
  statusText?: string;
  rowTestId?: string;
  stopTestId?: string;
  running?: boolean;
  onStopClicked?: () => void;
  stopClickedDisabled?: boolean;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  right?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  st?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stopBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "label" | "lbl" | "onStopClicked" | "pcStyle" | "right" | "root" | "rowTestId" | "running" | "st" | "statusText" | "stopBtn" | "stopClickedDisabled" | "stopTestId" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RpSwarmWorkerRow = React.forwardRef<HTMLElement, BaseRpSwarmWorkerRowProps>(function _RpSwarmWorkerRow(props, ref) {
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _rightTag = (props.right?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _stTag = (props.st?.as ?? "span") as React.ElementType;
  const _stopBtnTag = (props.stopBtn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_RpSwarmWorkerRow_div_2f95910d_0", props.running ? "v-running" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.rowTestId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "label", "lbl", "onStopClicked", "pcStyle", "right", "root", "rowTestId", "running", "st", "statusText", "stopBtn", "stopClickedDisabled", "stopTestId", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpSwarmWorkerRow_span_a0002cb4_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.label ?? ""}
          </>)}
        </_lblTag>
        <_rightTag {..._omit(props.right as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpSwarmWorkerRow_div_c05bedd5_0", props.right?.className].filter(Boolean).join(" ")}>
          {props.right?.children !== undefined ? props.right.children : (<>
            <_stTag {..._omit(props.st as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpSwarmWorkerRow_span_9dbb6807_0", props.st?.className].filter(Boolean).join(" ")}>
              {props.st?.children !== undefined ? props.st.children : (<>
                {props.statusText ?? ""}
              </>)}
            </_stTag>
            <_stopBtnTag data-testid={props.stopTestId ?? ""} type="button" onClick={() => { if (!props.stopClickedDisabled) props.onStopClicked?.(); }} disabled={Boolean(props.stopClickedDisabled)} {..._omit(props.stopBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpSwarmWorkerRow_button_addd9864_0", props.stopBtn?.className].filter(Boolean).join(" ")}>
              {props.stopBtn?.children !== undefined ? props.stopBtn.children : (<>
                Stop
              </>)}
            </_stopBtnTag>
          </>)}
        </_rightTag>
      </>)}
    </_rootTag>
  );
});

export type RpSwarmWorkerRowProps = BaseRpSwarmWorkerRowProps;
export const RpSwarmWorkerRow = React.memo(_RpSwarmWorkerRow);

export type BaseRpLiveStepRowProps = {
  label?: string;
  ok?: boolean;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  okIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  runDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "label" | "lbl" | "ok" | "okIcon" | "pcStyle" | "root" | "runDot" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RpLiveStepRow = React.forwardRef<HTMLElement, BaseRpLiveStepRowProps>(function _RpLiveStepRow(props, ref) {
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _okIconTag = (props.okIcon?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _runDotTag = (props.runDot?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_RpLiveStepRow_div_2f3589af_0", props.ok ? "v-ok" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "label", "lbl", "ok", "okIcon", "pcStyle", "root", "runDot", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_okIconTag {..._omit(props.okIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpLiveStepRow_span_21ba5453_0", props.okIcon?.className].filter(Boolean).join(" ")}>
          {props.okIcon?.children !== undefined ? props.okIcon.children : (<>
            <icons.IconCheck $$scopeClassName="_pc_inst_9943d055_0" size="xs" />
          </>)}
        </_okIconTag>
        <_runDotTag {..._omit(props.runDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RpLiveStepRow_span_3810de04_0", props.runDot?.className].filter(Boolean).join(" ")} />
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpLiveStepRow_span_94546e6e_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.label ?? ""}
          </>)}
        </_lblTag>
      </>)}
    </_rootTag>
  );
});

export type RpLiveStepRowProps = BaseRpLiveStepRowProps;
export const RpLiveStepRow = React.memo(_RpLiveStepRow);

export type BaseRpAttachmentChipProps = {
  name?: string;
  thumbUrl?: string;
  hasThumb?: boolean;
  onRemoveClicked?: () => void;
  removeClickedDisabled?: boolean;
  fileIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  remBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  thumb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "fileIcon" | "hasThumb" | "lbl" | "name" | "onRemoveClicked" | "pcStyle" | "remBtn" | "removeClickedDisabled" | "root" | "style" | "thumb" | "thumbUrl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RpAttachmentChip = React.forwardRef<HTMLElement, BaseRpAttachmentChipProps>(function _RpAttachmentChip(props, ref) {
  const _fileIconTag = (props.fileIcon?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _remBtnTag = (props.remBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _thumbTag = (props.thumb?.as ?? "img") as React.ElementType;
  const rootClasses = ["_pc_RpAttachmentChip_div_4bfa50b8_0", props.hasThumb ? "v-hasThumb" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "fileIcon", "hasThumb", "lbl", "name", "onRemoveClicked", "pcStyle", "remBtn", "removeClickedDisabled", "root", "style", "thumb", "thumbUrl"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_thumbTag alt={props.name ?? ""} src={props.thumbUrl ?? ""} {..._omit(props.thumb as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RpAttachmentChip_img_ce5fb2e2_0", props.thumb?.className].filter(Boolean).join(" ")} />
        <_fileIconTag {..._omit(props.fileIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpAttachmentChip_span_b9631834_0", props.fileIcon?.className].filter(Boolean).join(" ")}>
          {props.fileIcon?.children !== undefined ? props.fileIcon.children : (<>
            <icons.IconFile $$scopeClassName="_pc_inst_92bb6473_0" size="xs" />
          </>)}
        </_fileIconTag>
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpAttachmentChip_span_5578049f_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.name ?? ""}
          </>)}
        </_lblTag>
        <_remBtnTag aria-label="Remove attachment" title="Remove" type="button" onClick={() => { if (!props.removeClickedDisabled) props.onRemoveClicked?.(); }} disabled={Boolean(props.removeClickedDisabled)} {..._omit(props.remBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpAttachmentChip_button_d5c4e2fb_0", props.remBtn?.className].filter(Boolean).join(" ")}>
          {props.remBtn?.children !== undefined ? props.remBtn.children : (<>
            <icons.IconClose $$scopeClassName="_pc_inst_2b3101f2_0" size="xs" />
          </>)}
        </_remBtnTag>
      </>)}
    </_rootTag>
  );
});

export type RpAttachmentChipProps = BaseRpAttachmentChipProps;
export const RpAttachmentChip = React.memo(_RpAttachmentChip);

export type BaseRpResponderBtnProps = {
  label?: string;
  testId?: string;
  active?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "clickedDisabled" | "label" | "onClicked" | "pcStyle" | "root" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RpResponderBtn = React.forwardRef<HTMLButtonElement, BaseRpResponderBtnProps>(function _RpResponderBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_RpResponderBtn_button_dae556b2_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "clickedDisabled", "label", "onClicked", "pcStyle", "root", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type RpResponderBtnProps = BaseRpResponderBtnProps;
export const RpResponderBtn = React.memo(_RpResponderBtn);

export type BaseRpSegBtnProps = {
  label?: string;
  testId?: string;
  active?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "clickedDisabled" | "label" | "onClicked" | "pcStyle" | "root" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RpSegBtn = React.forwardRef<HTMLButtonElement, BaseRpSegBtnProps>(function _RpSegBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_RpSegBtn_button_decff671_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "clickedDisabled", "label", "onClicked", "pcStyle", "root", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type RpSegBtnProps = BaseRpSegBtnProps;
export const RpSegBtn = React.memo(_RpSegBtn);

export type BaseRpModelOptionProps = {
  value?: string;
  label?: string;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "label" | "pcStyle" | "root" | "style" | "value"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RpModelOption = React.forwardRef<HTMLElement, BaseRpModelOptionProps>(function _RpModelOption(props, ref) {
  const _rootTag = (props.root?.as ?? "option") as React.ElementType;
  const rootClasses = ["_pc_RpModelOption_option_babf6ea7_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} value={props.value ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "label", "pcStyle", "root", "style", "value"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? ""}
      </>)}
    </_rootTag>
  );
});

export type RpModelOptionProps = BaseRpModelOptionProps;
export const RpModelOption = React.memo(_RpModelOption);

export type BaseRpModelSelectRowProps = {
  label?: string;
  testId?: string;
  selectedModelId?: string;
  optionsSlot?: React.ReactNode;
  onChanged?: (value: string) => void;
  changedDisabled?: boolean;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.LabelHTMLAttributes<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>;
  sel?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SelectHTMLAttributes<HTMLSelectElement> & React.RefAttributes<HTMLSelectElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.LabelHTMLAttributes<HTMLLabelElement>, "$$scopeClassName" | "changedDisabled" | "children" | "className" | "label" | "lbl" | "onChanged" | "optionsSlot" | "pcStyle" | "root" | "sel" | "selectedModelId" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RpModelSelectRow = React.forwardRef<HTMLLabelElement, BaseRpModelSelectRowProps>(function _RpModelSelectRow(props, ref) {
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "label") as React.ElementType;
  const _selTag = (props.sel?.as ?? "select") as React.ElementType;
  const rootClasses = ["_pc_RpModelSelectRow_label_8962a23f_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "changedDisabled", "children", "className", "label", "lbl", "onChanged", "optionsSlot", "pcStyle", "root", "sel", "selectedModelId", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpModelSelectRow_span_3e0cdf6a_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.label ?? ""}
          </>)}
        </_lblTag>
        <_selTag data-testid={props.testId ?? ""} value={props.selectedModelId ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.changedDisabled) props.onChanged?.(e.currentTarget.value); }} disabled={Boolean(props.changedDisabled)} {..._omit(props.sel as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RpModelSelectRow_select_5ee3d6ec_0", props.sel?.className].filter(Boolean).join(" ")}>
          {props.sel?.children !== undefined ? props.sel.children : (<>
            {props.optionsSlot}
          </>)}
        </_selTag>
      </>)}
    </_rootTag>
  );
});

export type RpModelSelectRowProps = BaseRpModelSelectRowProps;
export const RpModelSelectRow = React.memo(_RpModelSelectRow);

export type BaseRightPanelViewProps = {
  panelWidth?: string | number;
  popoverRight?: string | number;
  scopeTitle?: string;
  diagSummary?: string;
  designEmptyTitle?: string;
  designEmptyHint?: string;
  chatEmptySub?: string;
  workingTitle?: string;
  typingText?: string;
  seenByText?: string;
  selectedLayerLabel?: string;
  responderStatusLabel?: string;
  doodleLabel?: string;
  doodleDimLabel?: string;
  composerDraft?: string;
  composerPlaceholder?: string;
  runSettingsLabel?: string;
  runCountLabel?: string;
  sendBtnTitle?: string;
  sendDisabled?: boolean;
  feedbackNotice?: string;
  lightboxUrl?: string;
  lightboxLabel?: string;
  lightboxPickLabel?: string;
  tabDesign?: boolean;
  tabProperties?: boolean;
  tabChat?: boolean;
  showChatTab?: boolean;
  canStepBack?: boolean;
  showDiagnostics?: boolean;
  diagHasErrors?: boolean;
  diagOpen?: boolean;
  hasStatesSection?: boolean;
  hasDesignInspector?: boolean;
  showDesignEmpty?: boolean;
  designEmptyHasProps?: boolean;
  hasMultiSelect?: boolean;
  hasDesignPopover?: boolean;
  hasTransitionSection?: boolean;
  hasPropsInspector?: boolean;
  hasTriggersSection?: boolean;
  showPropsEmpty?: boolean;
  showChatEmpty?: boolean;
  hasPinnedThread?: boolean;
  showChatStream?: boolean;
  showChatComposer?: boolean;
  showLiveWorking?: boolean;
  hasSwarmWorkers?: boolean;
  hasTyping?: boolean;
  hasSeenBy?: boolean;
  feedbackMode?: boolean;
  hasSelectedLayerChip?: boolean;
  showResponderBar?: boolean;
  hasDoodleContext?: boolean;
  hasQueuedMessages?: boolean;
  hasAttachments?: boolean;
  runSettingsOpen?: boolean;
  runSettingsActive?: boolean;
  showRunCount?: boolean;
  showRunAxis?: boolean;
  showRunModels?: boolean;
  hasCustomModels?: boolean;
  experimentBold?: boolean;
  canSendFeedback?: boolean;
  showRunSettingsBtn?: boolean;
  canSendNow?: boolean;
  lightboxOpen?: boolean;
  hasLightboxChoice?: boolean;
  lightboxPicked?: boolean;
  agentModelsSlot?: React.ReactNode;
  attachmentsSlot?: React.ReactNode;
  belowPanelSlot?: React.ReactNode;
  chatStreamSlot?: React.ReactNode;
  designPopoverSlot?: React.ReactNode;
  diagnosticsSlot?: React.ReactNode;
  fileAttachSlot?: React.ReactNode;
  inspectorSlot?: React.ReactNode;
  liveStepsSlot?: React.ReactNode;
  multiSelectSlot?: React.ReactNode;
  pcDesignSlot?: React.ReactNode;
  pcPropertiesSlot?: React.ReactNode;
  pinnedThreadSlot?: React.ReactNode;
  propertiesInspectorSlot?: React.ReactNode;
  queuedSlot?: React.ReactNode;
  resizeGripSlot?: React.ReactNode;
  responderModesSlot?: React.ReactNode;
  runAxesSlot?: React.ReactNode;
  runCountsSlot?: React.ReactNode;
  runModesSlot?: React.ReactNode;
  startersSlot?: React.ReactNode;
  statesSlot?: React.ReactNode;
  swarmWorkersSlot?: React.ReactNode;
  transitionSlot?: React.ReactNode;
  triggersSlot?: React.ReactNode;
  onSelectDesignTab?: () => void;
  selectDesignTabDisabled?: boolean;
  onSelectPropertiesTab?: () => void;
  selectPropertiesTabDisabled?: boolean;
  onSelectChatTab?: () => void;
  selectChatTabDisabled?: boolean;
  onCollapseClicked?: () => void;
  collapseClickedDisabled?: boolean;
  onStepBackClicked?: () => void;
  stepBackClickedDisabled?: boolean;
  onDiagToggleClicked?: () => void;
  diagToggleClickedDisabled?: boolean;
  onOpenPropsFromEmpty?: () => void;
  openPropsFromEmptyDisabled?: boolean;
  onStopTurnClicked?: () => void;
  stopTurnClickedDisabled?: boolean;
  onClearSelectedLayerClicked?: () => void;
  clearSelectedLayerClickedDisabled?: boolean;
  onToggleDoodlesDimmedClicked?: () => void;
  toggleDoodlesDimmedClickedDisabled?: boolean;
  onClearDoodlesClicked?: () => void;
  clearDoodlesClickedDisabled?: boolean;
  onToggleRunSettingsClicked?: () => void;
  toggleRunSettingsClickedDisabled?: boolean;
  onCloseRunSettingsClicked?: () => void;
  closeRunSettingsClickedDisabled?: boolean;
  onResetWorkerModelsClicked?: () => void;
  resetWorkerModelsClickedDisabled?: boolean;
  onToggleExperimentBoldClicked?: () => void;
  toggleExperimentBoldClickedDisabled?: boolean;
  onToggleFeedbackModeClicked?: () => void;
  toggleFeedbackModeClickedDisabled?: boolean;
  onComposerDraftChanged?: (value: string) => void;
  composerDraftChangedDisabled?: boolean;
  onComposerSubmitted?: () => void;
  composerSubmittedDisabled?: boolean;
  onSendBtnClicked?: () => void;
  sendBtnClickedDisabled?: boolean;
  onCloseLightboxClicked?: () => void;
  closeLightboxClickedDisabled?: boolean;
  onPickLightboxChoiceClicked?: () => void;
  pickLightboxChoiceClickedDisabled?: boolean;
  agentModelsList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  attRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  attachWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  axisLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  axisRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  axisSeg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  backBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  belowWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  boldBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  boldChk?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  boldChkIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  boldLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chatBody?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chatEmpty?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chatTabBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  clearSelBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  clrBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  compFoot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  compInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.TextareaHTMLAttributes<HTMLTextAreaElement> & React.RefAttributes<HTMLTextAreaElement>;
  composerDock?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  countLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  countRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  countSeg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  dActs?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  dLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  designBody?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  designEmpty?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  designInspWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  designScroll?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  designTabBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  diagCard?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  diagChevClosed?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  diagChevOpen?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  diagDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  diagHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  diagLeft?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  diagList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  diagTxt?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  diagWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  dimBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  doodleBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  eHint?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  eIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  eTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  emptyMark?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  emptySub?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  emptyTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fbBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fbCancelBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  fbLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fbMsg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fbRight?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fbToggle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbCap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbCard?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbCloseBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  lbFoot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbImg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  lbPickBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  leftTools?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lightbox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  liveWork?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lwDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lwHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lwTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lwTitleRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modeSeg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modelsHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modelsLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  modelsSection?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  multiSelectWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  openPropsBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  panel?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pcDesignWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pcPropsWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  peHint?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  peIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  peTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pinnedWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  popoverAnchor?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  propsBody?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  propsEmpty?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  propsInspWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  propsScroll?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  propsTabBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  queuedHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  queuedTray?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  resetModelsBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  resizeSlotWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  respBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  respBtns?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  respStatus?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  runCloseBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  runHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  runTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  runToggle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  runToggleLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  runTray?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  scopeBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  scopeTitleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  seenByEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  selChip?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  selLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sendBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  shell?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  startersList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  statesWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stepsList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stopBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  streamWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tabs?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  threadScroll?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  toggleBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  transWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  trigWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  typingEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  workersList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "agentModelsList" | "agentModelsSlot" | "attRow" | "attachWrap" | "attachmentsSlot" | "axisLbl" | "axisRow" | "axisSeg" | "backBtn" | "belowPanelSlot" | "belowWrap" | "boldBtn" | "boldChk" | "boldChkIcon" | "boldLbl" | "canSendFeedback" | "canSendNow" | "canStepBack" | "chatBody" | "chatEmpty" | "chatEmptySub" | "chatStreamSlot" | "chatTabBtn" | "children" | "className" | "clearDoodlesClickedDisabled" | "clearSelBtn" | "clearSelectedLayerClickedDisabled" | "closeLightboxClickedDisabled" | "closeRunSettingsClickedDisabled" | "clrBtn" | "collapseClickedDisabled" | "compFoot" | "compInput" | "composerDock" | "composerDraft" | "composerDraftChangedDisabled" | "composerPlaceholder" | "composerSubmittedDisabled" | "countLbl" | "countRow" | "countSeg" | "dActs" | "dLbl" | "designBody" | "designEmpty" | "designEmptyHasProps" | "designEmptyHint" | "designEmptyTitle" | "designInspWrap" | "designPopoverSlot" | "designScroll" | "designTabBtn" | "diagCard" | "diagChevClosed" | "diagChevOpen" | "diagDot" | "diagHasErrors" | "diagHead" | "diagLeft" | "diagList" | "diagOpen" | "diagSummary" | "diagToggleClickedDisabled" | "diagTxt" | "diagWrap" | "diagnosticsSlot" | "dimBtn" | "doodleBar" | "doodleDimLabel" | "doodleLabel" | "eHint" | "eIcon" | "eTitle" | "emptyMark" | "emptySub" | "emptyTitle" | "experimentBold" | "fbBar" | "fbCancelBtn" | "fbLbl" | "fbMsg" | "fbRight" | "fbToggle" | "feedbackMode" | "feedbackNotice" | "fileAttachSlot" | "hasAttachments" | "hasCustomModels" | "hasDesignInspector" | "hasDesignPopover" | "hasDoodleContext" | "hasLightboxChoice" | "hasMultiSelect" | "hasPinnedThread" | "hasPropsInspector" | "hasQueuedMessages" | "hasSeenBy" | "hasSelectedLayerChip" | "hasStatesSection" | "hasSwarmWorkers" | "hasTransitionSection" | "hasTriggersSection" | "hasTyping" | "head" | "inspectorSlot" | "lbCap" | "lbCard" | "lbCloseBtn" | "lbFoot" | "lbHead" | "lbImg" | "lbPickBtn" | "leftTools" | "lightbox" | "lightboxLabel" | "lightboxOpen" | "lightboxPickLabel" | "lightboxPicked" | "lightboxUrl" | "liveStepsSlot" | "liveWork" | "lwDot" | "lwHead" | "lwTitle" | "lwTitleRow" | "modeSeg" | "modelsHead" | "modelsLbl" | "modelsSection" | "multiSelectSlot" | "multiSelectWrap" | "onClearDoodlesClicked" | "onClearSelectedLayerClicked" | "onCloseLightboxClicked" | "onCloseRunSettingsClicked" | "onCollapseClicked" | "onComposerDraftChanged" | "onComposerSubmitted" | "onDiagToggleClicked" | "onOpenPropsFromEmpty" | "onPickLightboxChoiceClicked" | "onResetWorkerModelsClicked" | "onSelectChatTab" | "onSelectDesignTab" | "onSelectPropertiesTab" | "onSendBtnClicked" | "onStepBackClicked" | "onStopTurnClicked" | "onToggleDoodlesDimmedClicked" | "onToggleExperimentBoldClicked" | "onToggleFeedbackModeClicked" | "onToggleRunSettingsClicked" | "openPropsBtn" | "openPropsFromEmptyDisabled" | "panel" | "panelWidth" | "pcDesignSlot" | "pcDesignWrap" | "pcPropertiesSlot" | "pcPropsWrap" | "pcStyle" | "peHint" | "peIcon" | "peTitle" | "pickLightboxChoiceClickedDisabled" | "pinnedThreadSlot" | "pinnedWrap" | "popoverAnchor" | "popoverRight" | "propertiesInspectorSlot" | "propsBody" | "propsEmpty" | "propsInspWrap" | "propsScroll" | "propsTabBtn" | "queuedHead" | "queuedSlot" | "queuedTray" | "resetModelsBtn" | "resetWorkerModelsClickedDisabled" | "resizeGripSlot" | "resizeSlotWrap" | "respBar" | "respBtns" | "respStatus" | "responderModesSlot" | "responderStatusLabel" | "runAxesSlot" | "runCloseBtn" | "runCountLabel" | "runCountsSlot" | "runHead" | "runModesSlot" | "runSettingsActive" | "runSettingsLabel" | "runSettingsOpen" | "runTitle" | "runToggle" | "runToggleLbl" | "runTray" | "scopeBar" | "scopeTitle" | "scopeTitleEl" | "seenByEl" | "seenByText" | "selChip" | "selLbl" | "selectChatTabDisabled" | "selectDesignTabDisabled" | "selectPropertiesTabDisabled" | "selectedLayerLabel" | "sendBtn" | "sendBtnClickedDisabled" | "sendBtnTitle" | "sendDisabled" | "shell" | "showChatComposer" | "showChatEmpty" | "showChatStream" | "showChatTab" | "showDesignEmpty" | "showDiagnostics" | "showLiveWorking" | "showPropsEmpty" | "showResponderBar" | "showRunAxis" | "showRunCount" | "showRunModels" | "showRunSettingsBtn" | "startersList" | "startersSlot" | "statesSlot" | "statesWrap" | "stepBackClickedDisabled" | "stepsList" | "stopBtn" | "stopTurnClickedDisabled" | "streamWrap" | "style" | "swarmWorkersSlot" | "tabChat" | "tabDesign" | "tabProperties" | "tabs" | "threadScroll" | "toggleBtn" | "toggleDoodlesDimmedClickedDisabled" | "toggleExperimentBoldClickedDisabled" | "toggleFeedbackModeClickedDisabled" | "toggleRunSettingsClickedDisabled" | "transWrap" | "transitionSlot" | "trigWrap" | "triggersSlot" | "typingEl" | "typingText" | "workersList" | "workingTitle"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RightPanelView = React.forwardRef<HTMLElement, BaseRightPanelViewProps>(function _RightPanelView(props, ref) {
  const _agentModelsListTag = (props.agentModelsList?.as ?? "div") as React.ElementType;
  const _attRowTag = (props.attRow?.as ?? "div") as React.ElementType;
  const _attachWrapTag = (props.attachWrap?.as ?? "div") as React.ElementType;
  const _axisLblTag = (props.axisLbl?.as ?? "span") as React.ElementType;
  const _axisRowTag = (props.axisRow?.as ?? "div") as React.ElementType;
  const _axisSegTag = (props.axisSeg?.as ?? "div") as React.ElementType;
  const _backBtnTag = (props.backBtn?.as ?? "button") as React.ElementType;
  const _belowWrapTag = (props.belowWrap?.as ?? "div") as React.ElementType;
  const _boldBtnTag = (props.boldBtn?.as ?? "button") as React.ElementType;
  const _boldChkTag = (props.boldChk?.as ?? "span") as React.ElementType;
  const _boldChkIconTag = (props.boldChkIcon?.as ?? "span") as React.ElementType;
  const _boldLblTag = (props.boldLbl?.as ?? "span") as React.ElementType;
  const _chatBodyTag = (props.chatBody?.as ?? "div") as React.ElementType;
  const _chatEmptyTag = (props.chatEmpty?.as ?? "div") as React.ElementType;
  const _chatTabBtnTag = (props.chatTabBtn?.as ?? "button") as React.ElementType;
  const _clearSelBtnTag = (props.clearSelBtn?.as ?? "button") as React.ElementType;
  const _clrBtnTag = (props.clrBtn?.as ?? "button") as React.ElementType;
  const _compFootTag = (props.compFoot?.as ?? "div") as React.ElementType;
  const _compInputTag = (props.compInput?.as ?? "textarea") as React.ElementType;
  const _composerDockTag = (props.composerDock?.as ?? "div") as React.ElementType;
  const _countLblTag = (props.countLbl?.as ?? "span") as React.ElementType;
  const _countRowTag = (props.countRow?.as ?? "div") as React.ElementType;
  const _countSegTag = (props.countSeg?.as ?? "div") as React.ElementType;
  const _dActsTag = (props.dActs?.as ?? "div") as React.ElementType;
  const _dLblTag = (props.dLbl?.as ?? "span") as React.ElementType;
  const _designBodyTag = (props.designBody?.as ?? "div") as React.ElementType;
  const _designEmptyTag = (props.designEmpty?.as ?? "div") as React.ElementType;
  const _designInspWrapTag = (props.designInspWrap?.as ?? "div") as React.ElementType;
  const _designScrollTag = (props.designScroll?.as ?? "div") as React.ElementType;
  const _designTabBtnTag = (props.designTabBtn?.as ?? "button") as React.ElementType;
  const _diagCardTag = (props.diagCard?.as ?? "div") as React.ElementType;
  const _diagChevClosedTag = (props.diagChevClosed?.as ?? "span") as React.ElementType;
  const _diagChevOpenTag = (props.diagChevOpen?.as ?? "span") as React.ElementType;
  const _diagDotTag = (props.diagDot?.as ?? "span") as React.ElementType;
  const _diagHeadTag = (props.diagHead?.as ?? "button") as React.ElementType;
  const _diagLeftTag = (props.diagLeft?.as ?? "div") as React.ElementType;
  const _diagListTag = (props.diagList?.as ?? "div") as React.ElementType;
  const _diagTxtTag = (props.diagTxt?.as ?? "span") as React.ElementType;
  const _diagWrapTag = (props.diagWrap?.as ?? "div") as React.ElementType;
  const _dimBtnTag = (props.dimBtn?.as ?? "button") as React.ElementType;
  const _doodleBarTag = (props.doodleBar?.as ?? "div") as React.ElementType;
  const _eHintTag = (props.eHint?.as ?? "span") as React.ElementType;
  const _eIconTag = (props.eIcon?.as ?? "span") as React.ElementType;
  const _eTitleTag = (props.eTitle?.as ?? "span") as React.ElementType;
  const _emptyMarkTag = (props.emptyMark?.as ?? "div") as React.ElementType;
  const _emptySubTag = (props.emptySub?.as ?? "span") as React.ElementType;
  const _emptyTitleTag = (props.emptyTitle?.as ?? "span") as React.ElementType;
  const _fbBarTag = (props.fbBar?.as ?? "div") as React.ElementType;
  const _fbCancelBtnTag = (props.fbCancelBtn?.as ?? "button") as React.ElementType;
  const _fbLblTag = (props.fbLbl?.as ?? "span") as React.ElementType;
  const _fbMsgTag = (props.fbMsg?.as ?? "span") as React.ElementType;
  const _fbRightTag = (props.fbRight?.as ?? "div") as React.ElementType;
  const _fbToggleTag = (props.fbToggle?.as ?? "button") as React.ElementType;
  const _headTag = (props.head?.as ?? "header") as React.ElementType;
  const _lbCapTag = (props.lbCap?.as ?? "span") as React.ElementType;
  const _lbCardTag = (props.lbCard?.as ?? "div") as React.ElementType;
  const _lbCloseBtnTag = (props.lbCloseBtn?.as ?? "button") as React.ElementType;
  const _lbFootTag = (props.lbFoot?.as ?? "div") as React.ElementType;
  const _lbHeadTag = (props.lbHead?.as ?? "div") as React.ElementType;
  const _lbImgTag = (props.lbImg?.as ?? "img") as React.ElementType;
  const _lbPickBtnTag = (props.lbPickBtn?.as ?? "button") as React.ElementType;
  const _leftToolsTag = (props.leftTools?.as ?? "div") as React.ElementType;
  const _lightboxTag = (props.lightbox?.as ?? "div") as React.ElementType;
  const _liveWorkTag = (props.liveWork?.as ?? "div") as React.ElementType;
  const _lwDotTag = (props.lwDot?.as ?? "span") as React.ElementType;
  const _lwHeadTag = (props.lwHead?.as ?? "div") as React.ElementType;
  const _lwTitleTag = (props.lwTitle?.as ?? "span") as React.ElementType;
  const _lwTitleRowTag = (props.lwTitleRow?.as ?? "div") as React.ElementType;
  const _modeSegTag = (props.modeSeg?.as ?? "div") as React.ElementType;
  const _modelsHeadTag = (props.modelsHead?.as ?? "div") as React.ElementType;
  const _modelsLblTag = (props.modelsLbl?.as ?? "span") as React.ElementType;
  const _modelsSectionTag = (props.modelsSection?.as ?? "div") as React.ElementType;
  const _multiSelectWrapTag = (props.multiSelectWrap?.as ?? "div") as React.ElementType;
  const _openPropsBtnTag = (props.openPropsBtn?.as ?? "button") as React.ElementType;
  const _panelTag = (props.panel?.as ?? "aside") as React.ElementType;
  const _pcDesignWrapTag = (props.pcDesignWrap?.as ?? "div") as React.ElementType;
  const _pcPropsWrapTag = (props.pcPropsWrap?.as ?? "div") as React.ElementType;
  const _peHintTag = (props.peHint?.as ?? "span") as React.ElementType;
  const _peIconTag = (props.peIcon?.as ?? "span") as React.ElementType;
  const _peTitleTag = (props.peTitle?.as ?? "span") as React.ElementType;
  const _pinnedWrapTag = (props.pinnedWrap?.as ?? "div") as React.ElementType;
  const _popoverAnchorTag = (props.popoverAnchor?.as ?? "div") as React.ElementType;
  const _propsBodyTag = (props.propsBody?.as ?? "div") as React.ElementType;
  const _propsEmptyTag = (props.propsEmpty?.as ?? "div") as React.ElementType;
  const _propsInspWrapTag = (props.propsInspWrap?.as ?? "div") as React.ElementType;
  const _propsScrollTag = (props.propsScroll?.as ?? "div") as React.ElementType;
  const _propsTabBtnTag = (props.propsTabBtn?.as ?? "button") as React.ElementType;
  const _queuedHeadTag = (props.queuedHead?.as ?? "span") as React.ElementType;
  const _queuedTrayTag = (props.queuedTray?.as ?? "div") as React.ElementType;
  const _resetModelsBtnTag = (props.resetModelsBtn?.as ?? "button") as React.ElementType;
  const _resizeSlotWrapTag = (props.resizeSlotWrap?.as ?? "div") as React.ElementType;
  const _respBarTag = (props.respBar?.as ?? "div") as React.ElementType;
  const _respBtnsTag = (props.respBtns?.as ?? "div") as React.ElementType;
  const _respStatusTag = (props.respStatus?.as ?? "span") as React.ElementType;
  const _runCloseBtnTag = (props.runCloseBtn?.as ?? "button") as React.ElementType;
  const _runHeadTag = (props.runHead?.as ?? "div") as React.ElementType;
  const _runTitleTag = (props.runTitle?.as ?? "span") as React.ElementType;
  const _runToggleTag = (props.runToggle?.as ?? "button") as React.ElementType;
  const _runToggleLblTag = (props.runToggleLbl?.as ?? "span") as React.ElementType;
  const _runTrayTag = (props.runTray?.as ?? "div") as React.ElementType;
  const _scopeBarTag = (props.scopeBar?.as ?? "div") as React.ElementType;
  const _scopeTitleElTag = (props.scopeTitleEl?.as ?? "span") as React.ElementType;
  const _seenByElTag = (props.seenByEl?.as ?? "div") as React.ElementType;
  const _selChipTag = (props.selChip?.as ?? "div") as React.ElementType;
  const _selLblTag = (props.selLbl?.as ?? "span") as React.ElementType;
  const _sendBtnTag = (props.sendBtn?.as ?? "button") as React.ElementType;
  const _shellTag = (props.shell?.as ?? "div") as React.ElementType;
  const _startersListTag = (props.startersList?.as ?? "div") as React.ElementType;
  const _statesWrapTag = (props.statesWrap?.as ?? "div") as React.ElementType;
  const _stepsListTag = (props.stepsList?.as ?? "div") as React.ElementType;
  const _stopBtnTag = (props.stopBtn?.as ?? "button") as React.ElementType;
  const _streamWrapTag = (props.streamWrap?.as ?? "div") as React.ElementType;
  const _tabsTag = (props.tabs?.as ?? "div") as React.ElementType;
  const _threadScrollTag = (props.threadScroll?.as ?? "div") as React.ElementType;
  const _toggleBtnTag = (props.toggleBtn?.as ?? "button") as React.ElementType;
  const _transWrapTag = (props.transWrap?.as ?? "div") as React.ElementType;
  const _trigWrapTag = (props.trigWrap?.as ?? "div") as React.ElementType;
  const _typingElTag = (props.typingEl?.as ?? "div") as React.ElementType;
  const _workersListTag = (props.workersList?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_RightPanelView_div_e418da1a_0", props.tabDesign ? "v-tabDesign" : "", props.tabProperties ? "v-tabProperties" : "", props.tabChat ? "v-tabChat" : "", props.showChatTab ? "v-showChatTab" : "", props.canStepBack ? "v-canStepBack" : "", props.showDiagnostics ? "v-showDiagnostics" : "", props.diagHasErrors ? "v-diagHasErrors" : "", props.diagOpen ? "v-diagOpen" : "", props.hasStatesSection ? "v-hasStatesSection" : "", props.hasDesignInspector ? "v-hasDesignInspector" : "", props.showDesignEmpty ? "v-showDesignEmpty" : "", props.designEmptyHasProps ? "v-designEmptyHasProps" : "", props.hasMultiSelect ? "v-hasMultiSelect" : "", props.hasDesignPopover ? "v-hasDesignPopover" : "", props.hasTransitionSection ? "v-hasTransitionSection" : "", props.hasPropsInspector ? "v-hasPropsInspector" : "", props.hasTriggersSection ? "v-hasTriggersSection" : "", props.showPropsEmpty ? "v-showPropsEmpty" : "", props.showChatEmpty ? "v-showChatEmpty" : "", props.hasPinnedThread ? "v-hasPinnedThread" : "", props.showChatStream ? "v-showChatStream" : "", props.showChatComposer ? "v-showChatComposer" : "", props.showLiveWorking ? "v-showLiveWorking" : "", props.hasSwarmWorkers ? "v-hasSwarmWorkers" : "", props.hasTyping ? "v-hasTyping" : "", props.hasSeenBy ? "v-hasSeenBy" : "", props.feedbackMode ? "v-feedbackMode" : "", props.hasSelectedLayerChip ? "v-hasSelectedLayerChip" : "", props.showResponderBar ? "v-showResponderBar" : "", props.hasDoodleContext ? "v-hasDoodleContext" : "", props.hasQueuedMessages ? "v-hasQueuedMessages" : "", props.hasAttachments ? "v-hasAttachments" : "", props.runSettingsOpen ? "v-runSettingsOpen" : "", props.runSettingsActive ? "v-runSettingsActive" : "", props.showRunCount ? "v-showRunCount" : "", props.showRunAxis ? "v-showRunAxis" : "", props.showRunModels ? "v-showRunModels" : "", props.hasCustomModels ? "v-hasCustomModels" : "", props.experimentBold ? "v-experimentBold" : "", props.canSendFeedback ? "v-canSendFeedback" : "", props.showRunSettingsBtn ? "v-showRunSettingsBtn" : "", props.canSendNow ? "v-canSendNow" : "", props.lightboxOpen ? "v-lightboxOpen" : "", props.hasLightboxChoice ? "v-hasLightboxChoice" : "", props.lightboxPicked ? "v-lightboxPicked" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.shell?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.panelWidth !== undefined ? { "--pc-panelWidth": props.panelWidth } : {}),
    ...(props.popoverRight !== undefined ? { "--pc-popoverRight": props.popoverRight } : {}),
    ...props.shell?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_shellTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "agentModelsList", "agentModelsSlot", "attRow", "attachWrap", "attachmentsSlot", "axisLbl", "axisRow", "axisSeg", "backBtn", "belowPanelSlot", "belowWrap", "boldBtn", "boldChk", "boldChkIcon", "boldLbl", "canSendFeedback", "canSendNow", "canStepBack", "chatBody", "chatEmpty", "chatEmptySub", "chatStreamSlot", "chatTabBtn", "children", "className", "clearDoodlesClickedDisabled", "clearSelBtn", "clearSelectedLayerClickedDisabled", "closeLightboxClickedDisabled", "closeRunSettingsClickedDisabled", "clrBtn", "collapseClickedDisabled", "compFoot", "compInput", "composerDock", "composerDraft", "composerDraftChangedDisabled", "composerPlaceholder", "composerSubmittedDisabled", "countLbl", "countRow", "countSeg", "dActs", "dLbl", "designBody", "designEmpty", "designEmptyHasProps", "designEmptyHint", "designEmptyTitle", "designInspWrap", "designPopoverSlot", "designScroll", "designTabBtn", "diagCard", "diagChevClosed", "diagChevOpen", "diagDot", "diagHasErrors", "diagHead", "diagLeft", "diagList", "diagOpen", "diagSummary", "diagToggleClickedDisabled", "diagTxt", "diagWrap", "diagnosticsSlot", "dimBtn", "doodleBar", "doodleDimLabel", "doodleLabel", "eHint", "eIcon", "eTitle", "emptyMark", "emptySub", "emptyTitle", "experimentBold", "fbBar", "fbCancelBtn", "fbLbl", "fbMsg", "fbRight", "fbToggle", "feedbackMode", "feedbackNotice", "fileAttachSlot", "hasAttachments", "hasCustomModels", "hasDesignInspector", "hasDesignPopover", "hasDoodleContext", "hasLightboxChoice", "hasMultiSelect", "hasPinnedThread", "hasPropsInspector", "hasQueuedMessages", "hasSeenBy", "hasSelectedLayerChip", "hasStatesSection", "hasSwarmWorkers", "hasTransitionSection", "hasTriggersSection", "hasTyping", "head", "inspectorSlot", "lbCap", "lbCard", "lbCloseBtn", "lbFoot", "lbHead", "lbImg", "lbPickBtn", "leftTools", "lightbox", "lightboxLabel", "lightboxOpen", "lightboxPickLabel", "lightboxPicked", "lightboxUrl", "liveStepsSlot", "liveWork", "lwDot", "lwHead", "lwTitle", "lwTitleRow", "modeSeg", "modelsHead", "modelsLbl", "modelsSection", "multiSelectSlot", "multiSelectWrap", "onClearDoodlesClicked", "onClearSelectedLayerClicked", "onCloseLightboxClicked", "onCloseRunSettingsClicked", "onCollapseClicked", "onComposerDraftChanged", "onComposerSubmitted", "onDiagToggleClicked", "onOpenPropsFromEmpty", "onPickLightboxChoiceClicked", "onResetWorkerModelsClicked", "onSelectChatTab", "onSelectDesignTab", "onSelectPropertiesTab", "onSendBtnClicked", "onStepBackClicked", "onStopTurnClicked", "onToggleDoodlesDimmedClicked", "onToggleExperimentBoldClicked", "onToggleFeedbackModeClicked", "onToggleRunSettingsClicked", "openPropsBtn", "openPropsFromEmptyDisabled", "panel", "panelWidth", "pcDesignSlot", "pcDesignWrap", "pcPropertiesSlot", "pcPropsWrap", "pcStyle", "peHint", "peIcon", "peTitle", "pickLightboxChoiceClickedDisabled", "pinnedThreadSlot", "pinnedWrap", "popoverAnchor", "popoverRight", "propertiesInspectorSlot", "propsBody", "propsEmpty", "propsInspWrap", "propsScroll", "propsTabBtn", "queuedHead", "queuedSlot", "queuedTray", "resetModelsBtn", "resetWorkerModelsClickedDisabled", "resizeGripSlot", "resizeSlotWrap", "respBar", "respBtns", "respStatus", "responderModesSlot", "responderStatusLabel", "runAxesSlot", "runCloseBtn", "runCountLabel", "runCountsSlot", "runHead", "runModesSlot", "runSettingsActive", "runSettingsLabel", "runSettingsOpen", "runTitle", "runToggle", "runToggleLbl", "runTray", "scopeBar", "scopeTitle", "scopeTitleEl", "seenByEl", "seenByText", "selChip", "selLbl", "selectChatTabDisabled", "selectDesignTabDisabled", "selectPropertiesTabDisabled", "selectedLayerLabel", "sendBtn", "sendBtnClickedDisabled", "sendBtnTitle", "sendDisabled", "shell", "showChatComposer", "showChatEmpty", "showChatStream", "showChatTab", "showDesignEmpty", "showDiagnostics", "showLiveWorking", "showPropsEmpty", "showResponderBar", "showRunAxis", "showRunCount", "showRunModels", "showRunSettingsBtn", "startersList", "startersSlot", "statesSlot", "statesWrap", "stepBackClickedDisabled", "stepsList", "stopBtn", "stopTurnClickedDisabled", "streamWrap", "style", "swarmWorkersSlot", "tabChat", "tabDesign", "tabProperties", "tabs", "threadScroll", "toggleBtn", "toggleDoodlesDimmedClickedDisabled", "toggleExperimentBoldClickedDisabled", "toggleFeedbackModeClickedDisabled", "toggleRunSettingsClickedDisabled", "transWrap", "transitionSlot", "trigWrap", "triggersSlot", "typingEl", "typingText", "workersList", "workingTitle"])} {..._omit(props.shell as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.shell?.children !== undefined ? props.shell.children : (<>
        <_panelTag data-floating-panel="right" {..._omit(props.panel as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_aside_de37beac_0", props.panel?.className].filter(Boolean).join(" ")}>
          {props.panel?.children !== undefined ? props.panel.children : (<>
            <_resizeSlotWrapTag {..._omit(props.resizeSlotWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_723d8027_0", props.resizeSlotWrap?.className].filter(Boolean).join(" ")}>
              {props.resizeSlotWrap?.children !== undefined ? props.resizeSlotWrap.children : (<>
                {props.resizeGripSlot}
              </>)}
            </_resizeSlotWrapTag>
            <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_header_020113e5_0", props.head?.className].filter(Boolean).join(" ")}>
              {props.head?.children !== undefined ? props.head.children : (<>
                <_tabsTag aria-label="Inspector tabs" role="tablist" {..._omit(props.tabs as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_76089d58_0", props.tabs?.className].filter(Boolean).join(" ")}>
                  {props.tabs?.children !== undefined ? props.tabs.children : (<>
                    <_designTabBtnTag aria-label="Design" data-testid="tab-design" role="tab" title="Design" type="button" onClick={() => { if (!props.selectDesignTabDisabled) props.onSelectDesignTab?.(); }} disabled={Boolean(props.selectDesignTabDisabled)} {..._omit(props.designTabBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_f0052927_0", props.designTabBtn?.className].filter(Boolean).join(" ")}>
                      {props.designTabBtn?.children !== undefined ? props.designTabBtn.children : (<>
                        <icons.IconPalette $$scopeClassName="_pc_inst_b5399ecc_0" size="sm" />
                      </>)}
                    </_designTabBtnTag>
                    <_propsTabBtnTag aria-label="Properties" data-testid="tab-properties" role="tab" title="Properties" type="button" onClick={() => { if (!props.selectPropertiesTabDisabled) props.onSelectPropertiesTab?.(); }} disabled={Boolean(props.selectPropertiesTabDisabled)} {..._omit(props.propsTabBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_4db76e27_0", props.propsTabBtn?.className].filter(Boolean).join(" ")}>
                      {props.propsTabBtn?.children !== undefined ? props.propsTabBtn.children : (<>
                        <icons.IconSliders $$scopeClassName="_pc_inst_43779c17_0" size="sm" />
                      </>)}
                    </_propsTabBtnTag>
                    <_chatTabBtnTag aria-label="Chat" data-testid="tab-chat" role="tab" title="Chat" type="button" onClick={() => { if (!props.selectChatTabDisabled) props.onSelectChatTab?.(); }} disabled={Boolean(props.selectChatTabDisabled)} {..._omit(props.chatTabBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_31dd29e7_0", props.chatTabBtn?.className].filter(Boolean).join(" ")}>
                      {props.chatTabBtn?.children !== undefined ? props.chatTabBtn.children : (<>
                        <icons.IconSparkles $$scopeClassName="_pc_inst_57e7a91c_0" size="sm" />
                      </>)}
                    </_chatTabBtnTag>
                  </>)}
                </_tabsTag>
                <_toggleBtnTag aria-label="Hide right panel" data-testid="toggle-right-panel" title="Hide panel (⌘])" type="button" onClick={() => { if (!props.collapseClickedDisabled) props.onCollapseClicked?.(); }} disabled={Boolean(props.collapseClickedDisabled)} {..._omit(props.toggleBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_f1670c03_0", props.toggleBtn?.className].filter(Boolean).join(" ")}>
                  {props.toggleBtn?.children !== undefined ? props.toggleBtn.children : (<>
                    <icons.IconPanelRight $$scopeClassName="_pc_inst_34a05489_0" size="sm" />
                  </>)}
                </_toggleBtnTag>
              </>)}
            </_headTag>
            <_scopeBarTag {..._omit(props.scopeBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_33d6331e_0", props.scopeBar?.className].filter(Boolean).join(" ")}>
              {props.scopeBar?.children !== undefined ? props.scopeBar.children : (<>
                <_backBtnTag aria-label="Step back" title="Step back (Esc)" type="button" onClick={() => { if (!props.stepBackClickedDisabled) props.onStepBackClicked?.(); }} disabled={Boolean(props.stepBackClickedDisabled)} {..._omit(props.backBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_e1fc25f5_0", props.backBtn?.className].filter(Boolean).join(" ")}>
                  {props.backBtn?.children !== undefined ? props.backBtn.children : (<>
                    <icons.IconArrowLeft $$scopeClassName="_pc_inst_f942416d_0" size="xs" />
                  </>)}
                </_backBtnTag>
                <_scopeTitleElTag {..._omit(props.scopeTitleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_171cd673_0", props.scopeTitleEl?.className].filter(Boolean).join(" ")}>
                  {props.scopeTitleEl?.children !== undefined ? props.scopeTitleEl.children : (<>
                    {props.scopeTitle ?? ""}
                  </>)}
                </_scopeTitleElTag>
              </>)}
            </_scopeBarTag>
            <_diagWrapTag {..._omit(props.diagWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_22089f44_0", props.diagWrap?.className].filter(Boolean).join(" ")}>
              {props.diagWrap?.children !== undefined ? props.diagWrap.children : (<>
                <_diagCardTag data-testid="inspector-diagnostics-bar" {..._omit(props.diagCard as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_1b114cb1_0", props.diagCard?.className].filter(Boolean).join(" ")}>
                  {props.diagCard?.children !== undefined ? props.diagCard.children : (<>
                    <_diagHeadTag type="button" onClick={() => { if (!props.diagToggleClickedDisabled) props.onDiagToggleClicked?.(); }} disabled={Boolean(props.diagToggleClickedDisabled)} {..._omit(props.diagHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_b50259b5_0", props.diagHead?.className].filter(Boolean).join(" ")}>
                      {props.diagHead?.children !== undefined ? props.diagHead.children : (<>
                        <_diagLeftTag {..._omit(props.diagLeft as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_3fd961f1_0", props.diagLeft?.className].filter(Boolean).join(" ")}>
                          {props.diagLeft?.children !== undefined ? props.diagLeft.children : (<>
                            <_diagDotTag {..._omit(props.diagDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RightPanelView_span_d016de20_0", props.diagDot?.className].filter(Boolean).join(" ")} />
                            <_diagTxtTag {..._omit(props.diagTxt as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_a1e3e8ef_0", props.diagTxt?.className].filter(Boolean).join(" ")}>
                              {props.diagTxt?.children !== undefined ? props.diagTxt.children : (<>
                                {props.diagSummary ?? ""}
                              </>)}
                            </_diagTxtTag>
                          </>)}
                        </_diagLeftTag>
                        <_diagChevClosedTag {..._omit(props.diagChevClosed as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_fb2be343_0", props.diagChevClosed?.className].filter(Boolean).join(" ")}>
                          {props.diagChevClosed?.children !== undefined ? props.diagChevClosed.children : (<>
                            <icons.IconChevronRight $$scopeClassName="_pc_inst_defd4f14_0" size="xs" />
                          </>)}
                        </_diagChevClosedTag>
                        <_diagChevOpenTag {..._omit(props.diagChevOpen as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_86a71ef3_0", props.diagChevOpen?.className].filter(Boolean).join(" ")}>
                          {props.diagChevOpen?.children !== undefined ? props.diagChevOpen.children : (<>
                            <icons.IconChevronDown $$scopeClassName="_pc_inst_29c3ea9c_0" size="xs" />
                          </>)}
                        </_diagChevOpenTag>
                      </>)}
                    </_diagHeadTag>
                    <_diagListTag {..._omit(props.diagList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_515aa14c_0", props.diagList?.className].filter(Boolean).join(" ")}>
                      {props.diagList?.children !== undefined ? props.diagList.children : (<>
                        {props.diagnosticsSlot}
                      </>)}
                    </_diagListTag>
                  </>)}
                </_diagCardTag>
              </>)}
            </_diagWrapTag>
            <_designBodyTag {..._omit(props.designBody as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_4852de39_0", props.designBody?.className].filter(Boolean).join(" ")}>
              {props.designBody?.children !== undefined ? props.designBody.children : (<>
                <_statesWrapTag {..._omit(props.statesWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_7ca9b969_0", props.statesWrap?.className].filter(Boolean).join(" ")}>
                  {props.statesWrap?.children !== undefined ? props.statesWrap.children : (<>
                    {props.statesSlot}
                  </>)}
                </_statesWrapTag>
                <_designScrollTag {..._omit(props.designScroll as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_2e28099c_0", props.designScroll?.className].filter(Boolean).join(" ")}>
                  {props.designScroll?.children !== undefined ? props.designScroll.children : (<>
                    <_designInspWrapTag {..._omit(props.designInspWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_e1dc8c45_0", props.designInspWrap?.className].filter(Boolean).join(" ")}>
                      {props.designInspWrap?.children !== undefined ? props.designInspWrap.children : (<>
                        {props.inspectorSlot}
                      </>)}
                    </_designInspWrapTag>
                    <_designEmptyTag data-testid="design-tab-empty" {..._omit(props.designEmpty as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_1e15dd8e_0", props.designEmpty?.className].filter(Boolean).join(" ")}>
                      {props.designEmpty?.children !== undefined ? props.designEmpty.children : (<>
                        <_eIconTag {..._omit(props.eIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_4ba69165_0", props.eIcon?.className].filter(Boolean).join(" ")}>
                          {props.eIcon?.children !== undefined ? props.eIcon.children : (<>
                            <icons.IconPalette $$scopeClassName="_pc_inst_b4ddfa3c_0" size="md" />
                          </>)}
                        </_eIconTag>
                        <_eTitleTag {..._omit(props.eTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_da2223f2_0", props.eTitle?.className].filter(Boolean).join(" ")}>
                          {props.eTitle?.children !== undefined ? props.eTitle.children : (<>
                            {props.designEmptyTitle ?? "No visual styles"}
                          </>)}
                        </_eTitleTag>
                        <_eHintTag {..._omit(props.eHint as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_c666515d_0", props.eHint?.className].filter(Boolean).join(" ")}>
                          {props.eHint?.children !== undefined ? props.eHint.children : (<>
                            {props.designEmptyHint ?? "Select a layer on the canvas or in Layers to edit its visual styles."}
                          </>)}
                        </_eHintTag>
                        <_openPropsBtnTag data-testid="design-empty-open-properties" type="button" onClick={() => { if (!props.openPropsFromEmptyDisabled) props.onOpenPropsFromEmpty?.(); }} disabled={Boolean(props.openPropsFromEmptyDisabled)} {..._omit(props.openPropsBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_96f9b9f7_0", props.openPropsBtn?.className].filter(Boolean).join(" ")}>
                          {props.openPropsBtn?.children !== undefined ? props.openPropsBtn.children : (<>
                            Open Properties
                          </>)}
                        </_openPropsBtnTag>
                      </>)}
                    </_designEmptyTag>
                    <_multiSelectWrapTag {..._omit(props.multiSelectWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_f1cdb84c_0", props.multiSelectWrap?.className].filter(Boolean).join(" ")}>
                      {props.multiSelectWrap?.children !== undefined ? props.multiSelectWrap.children : (<>
                        {props.multiSelectSlot}
                      </>)}
                    </_multiSelectWrapTag>
                    <_pcDesignWrapTag {..._omit(props.pcDesignWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_82778ab0_0", props.pcDesignWrap?.className].filter(Boolean).join(" ")}>
                      {props.pcDesignWrap?.children !== undefined ? props.pcDesignWrap.children : (<>
                        {props.pcDesignSlot}
                      </>)}
                    </_pcDesignWrapTag>
                  </>)}
                </_designScrollTag>
              </>)}
            </_designBodyTag>
            <_propsBodyTag data-testid="properties-tab-body" {..._omit(props.propsBody as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_c70a1f57_0", props.propsBody?.className].filter(Boolean).join(" ")}>
              {props.propsBody?.children !== undefined ? props.propsBody.children : (<>
                <_propsScrollTag {..._omit(props.propsScroll as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_d3b241c0_0", props.propsScroll?.className].filter(Boolean).join(" ")}>
                  {props.propsScroll?.children !== undefined ? props.propsScroll.children : (<>
                    <_transWrapTag {..._omit(props.transWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_d8f85372_0", props.transWrap?.className].filter(Boolean).join(" ")}>
                      {props.transWrap?.children !== undefined ? props.transWrap.children : (<>
                        {props.transitionSlot}
                      </>)}
                    </_transWrapTag>
                    <_propsInspWrapTag {..._omit(props.propsInspWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_86a74c72_0", props.propsInspWrap?.className].filter(Boolean).join(" ")}>
                      {props.propsInspWrap?.children !== undefined ? props.propsInspWrap.children : (<>
                        {props.propertiesInspectorSlot}
                      </>)}
                    </_propsInspWrapTag>
                    <_pcPropsWrapTag {..._omit(props.pcPropsWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_a8f97a91_0", props.pcPropsWrap?.className].filter(Boolean).join(" ")}>
                      {props.pcPropsWrap?.children !== undefined ? props.pcPropsWrap.children : (<>
                        {props.pcPropertiesSlot}
                      </>)}
                    </_pcPropsWrapTag>
                    <_trigWrapTag {..._omit(props.trigWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_731bdd5a_0", props.trigWrap?.className].filter(Boolean).join(" ")}>
                      {props.trigWrap?.children !== undefined ? props.trigWrap.children : (<>
                        {props.triggersSlot}
                      </>)}
                    </_trigWrapTag>
                    <_propsEmptyTag data-testid="properties-tab-empty" {..._omit(props.propsEmpty as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_8681006f_0", props.propsEmpty?.className].filter(Boolean).join(" ")}>
                      {props.propsEmpty?.children !== undefined ? props.propsEmpty.children : (<>
                        <_peIconTag {..._omit(props.peIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_d210b9de_0", props.peIcon?.className].filter(Boolean).join(" ")}>
                          {props.peIcon?.children !== undefined ? props.peIcon.children : (<>
                            <icons.IconSliders $$scopeClassName="_pc_inst_fa1aa45b_0" size="md" />
                          </>)}
                        </_peIconTag>
                        <_peTitleTag {..._omit(props.peTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_118c5dc7_0", props.peTitle?.className].filter(Boolean).join(" ")}>
                          {props.peTitle?.children !== undefined ? props.peTitle.children : (<>
                            No properties
                          </>)}
                        </_peTitleTag>
                        <_peHintTag {..._omit(props.peHint as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_d280f3de_0", props.peHint?.className].filter(Boolean).join(" ")}>
                          {props.peHint?.children !== undefined ? props.peHint.children : (<>
                            No component properties, inputs, or attributes on this selection.
                          </>)}
                        </_peHintTag>
                      </>)}
                    </_propsEmptyTag>
                  </>)}
                </_propsScrollTag>
              </>)}
            </_propsBodyTag>
            <_chatBodyTag {..._omit(props.chatBody as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_4a2a60d5_0", props.chatBody?.className].filter(Boolean).join(" ")}>
              {props.chatBody?.children !== undefined ? props.chatBody.children : (<>
                <_threadScrollTag data-testid="chat-thread" {..._omit(props.threadScroll as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_b87d5611_0", props.threadScroll?.className].filter(Boolean).join(" ")}>
                  {props.threadScroll?.children !== undefined ? props.threadScroll.children : (<>
                    <_chatEmptyTag data-testid="chat-empty-state" {..._omit(props.chatEmpty as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_d1d9b06d_0", props.chatEmpty?.className].filter(Boolean).join(" ")}>
                      {props.chatEmpty?.children !== undefined ? props.chatEmpty.children : (<>
                        <_emptyMarkTag {..._omit(props.emptyMark as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_bafca8a4_0", props.emptyMark?.className].filter(Boolean).join(" ")}>
                          {props.emptyMark?.children !== undefined ? props.emptyMark.children : (<>
                            <icons.IconSparkles $$scopeClassName="_pc_inst_78283e16_0" size="md" />
                          </>)}
                        </_emptyMarkTag>
                        <_emptyTitleTag {..._omit(props.emptyTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_b904100c_0", props.emptyTitle?.className].filter(Boolean).join(" ")}>
                          {props.emptyTitle?.children !== undefined ? props.emptyTitle.children : (<>
                            Ask Dotwork
                          </>)}
                        </_emptyTitleTag>
                        <_emptySubTag {..._omit(props.emptySub as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_4a04b388_0", props.emptySub?.className].filter(Boolean).join(" ")}>
                          {props.emptySub?.children !== undefined ? props.emptySub.children : (<>
                            {props.chatEmptySub ?? ""}
                          </>)}
                        </_emptySubTag>
                        <_startersListTag {..._omit(props.startersList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_735280f0_0", props.startersList?.className].filter(Boolean).join(" ")}>
                          {props.startersList?.children !== undefined ? props.startersList.children : (<>
                            {props.startersSlot}
                          </>)}
                        </_startersListTag>
                      </>)}
                    </_chatEmptyTag>
                    <_pinnedWrapTag data-testid="sidebar-pinned-thread-view" {..._omit(props.pinnedWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_59de6188_0", props.pinnedWrap?.className].filter(Boolean).join(" ")}>
                      {props.pinnedWrap?.children !== undefined ? props.pinnedWrap.children : (<>
                        {props.pinnedThreadSlot}
                      </>)}
                    </_pinnedWrapTag>
                    <_streamWrapTag {..._omit(props.streamWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_6fa3cd5e_0", props.streamWrap?.className].filter(Boolean).join(" ")}>
                      {props.streamWrap?.children !== undefined ? props.streamWrap.children : (<>
                        {props.chatStreamSlot}
                      </>)}
                    </_streamWrapTag>
                    <_liveWorkTag data-testid="live-agent-steps" {..._omit(props.liveWork as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_f2b533b5_0", props.liveWork?.className].filter(Boolean).join(" ")}>
                      {props.liveWork?.children !== undefined ? props.liveWork.children : (<>
                        <_lwHeadTag {..._omit(props.lwHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_011496b1_0", props.lwHead?.className].filter(Boolean).join(" ")}>
                          {props.lwHead?.children !== undefined ? props.lwHead.children : (<>
                            <_lwTitleRowTag {..._omit(props.lwTitleRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_75ba07df_0", props.lwTitleRow?.className].filter(Boolean).join(" ")}>
                              {props.lwTitleRow?.children !== undefined ? props.lwTitleRow.children : (<>
                                <_lwDotTag {..._omit(props.lwDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RightPanelView_span_3c55c0df_0", props.lwDot?.className].filter(Boolean).join(" ")} />
                                <_lwTitleTag {..._omit(props.lwTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_203a5b4e_0", props.lwTitle?.className].filter(Boolean).join(" ")}>
                                  {props.lwTitle?.children !== undefined ? props.lwTitle.children : (<>
                                    {props.workingTitle ?? "Working…"}
                                  </>)}
                                </_lwTitleTag>
                              </>)}
                            </_lwTitleRowTag>
                            <_stopBtnTag data-testid="chat-stop-turn" type="button" onClick={() => { if (!props.stopTurnClickedDisabled) props.onStopTurnClicked?.(); }} disabled={Boolean(props.stopTurnClickedDisabled)} {..._omit(props.stopBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_109eb3db_0", props.stopBtn?.className].filter(Boolean).join(" ")}>
                              {props.stopBtn?.children !== undefined ? props.stopBtn.children : (<>
                                Stop
                              </>)}
                            </_stopBtnTag>
                          </>)}
                        </_lwHeadTag>
                        <_stepsListTag {..._omit(props.stepsList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_2222e7a1_0", props.stepsList?.className].filter(Boolean).join(" ")}>
                          {props.stepsList?.children !== undefined ? props.stepsList.children : (<>
                            {props.liveStepsSlot}
                          </>)}
                        </_stepsListTag>
                        <_workersListTag data-testid="live-swarm-workers" {..._omit(props.workersList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_6f630a2d_0", props.workersList?.className].filter(Boolean).join(" ")}>
                          {props.workersList?.children !== undefined ? props.workersList.children : (<>
                            {props.swarmWorkersSlot}
                          </>)}
                        </_workersListTag>
                      </>)}
                    </_liveWorkTag>
                    <_typingElTag data-testid="chat-typing-indicator" role="status" {..._omit(props.typingEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_282ed494_0", props.typingEl?.className].filter(Boolean).join(" ")}>
                      {props.typingEl?.children !== undefined ? props.typingEl.children : (<>
                        {props.typingText ?? ""}
                      </>)}
                    </_typingElTag>
                    <_seenByElTag data-testid="chat-seen-by" {..._omit(props.seenByEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_b2e28049_0", props.seenByEl?.className].filter(Boolean).join(" ")}>
                      {props.seenByEl?.children !== undefined ? props.seenByEl.children : (<>
                        {props.seenByText ?? ""}
                      </>)}
                    </_seenByElTag>
                  </>)}
                </_threadScrollTag>
                <_composerDockTag {..._omit(props.composerDock as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_ff352f0d_0", props.composerDock?.className].filter(Boolean).join(" ")}>
                  {props.composerDock?.children !== undefined ? props.composerDock.children : (<>
                    <_fbBarTag data-testid="chat-feedback-mode" {..._omit(props.fbBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_cac547fb_0", props.fbBar?.className].filter(Boolean).join(" ")}>
                      {props.fbBar?.children !== undefined ? props.fbBar.children : (<>
                        <_fbLblTag {..._omit(props.fbLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_708b8e88_0", props.fbLbl?.className].filter(Boolean).join(" ")}>
                          {props.fbLbl?.children !== undefined ? props.fbLbl.children : (<>
                            Sending product feedback
                          </>)}
                        </_fbLblTag>
                        <_fbRightTag {..._omit(props.fbRight as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_53c20a15_0", props.fbRight?.className].filter(Boolean).join(" ")}>
                          {props.fbRight?.children !== undefined ? props.fbRight.children : (<>
                            <_fbMsgTag {..._omit(props.fbMsg as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_10fbfa8f_0", props.fbMsg?.className].filter(Boolean).join(" ")}>
                              {props.fbMsg?.children !== undefined ? props.fbMsg.children : (<>
                                {props.feedbackNotice ?? ""}
                              </>)}
                            </_fbMsgTag>
                            <_fbCancelBtnTag aria-label="Exit feedback mode" title="Exit feedback mode" type="button" onClick={() => { if (!props.toggleFeedbackModeClickedDisabled) props.onToggleFeedbackModeClicked?.(); }} disabled={Boolean(props.toggleFeedbackModeClickedDisabled)} {..._omit(props.fbCancelBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_f5866e20_0", props.fbCancelBtn?.className].filter(Boolean).join(" ")}>
                              {props.fbCancelBtn?.children !== undefined ? props.fbCancelBtn.children : (<>
                                <icons.IconClose $$scopeClassName="_pc_inst_58f14ca0_0" size="xs" />
                              </>)}
                            </_fbCancelBtnTag>
                          </>)}
                        </_fbRightTag>
                      </>)}
                    </_fbBarTag>
                    <_selChipTag data-testid="chat-selected-layer-chip" {..._omit(props.selChip as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_e38ac200_0", props.selChip?.className].filter(Boolean).join(" ")}>
                      {props.selChip?.children !== undefined ? props.selChip.children : (<>
                        <_selLblTag {..._omit(props.selLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_005cba25_0", props.selLbl?.className].filter(Boolean).join(" ")}>
                          {props.selLbl?.children !== undefined ? props.selLbl.children : (<>
                            {props.selectedLayerLabel ?? ""}
                          </>)}
                        </_selLblTag>
                        <_clearSelBtnTag aria-label="Clear layer target" data-testid="chat-clear-layer-btn" type="button" onClick={() => { if (!props.clearSelectedLayerClickedDisabled) props.onClearSelectedLayerClicked?.(); }} disabled={Boolean(props.clearSelectedLayerClickedDisabled)} {..._omit(props.clearSelBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_c29785c0_0", props.clearSelBtn?.className].filter(Boolean).join(" ")}>
                          {props.clearSelBtn?.children !== undefined ? props.clearSelBtn.children : (<>
                            <icons.IconClose $$scopeClassName="_pc_inst_f2f55778_0" size="xs" />
                          </>)}
                        </_clearSelBtnTag>
                      </>)}
                    </_selChipTag>
                    <_doodleBarTag data-testid="chat-doodle-context" {..._omit(props.doodleBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_233397f8_0", props.doodleBar?.className].filter(Boolean).join(" ")}>
                      {props.doodleBar?.children !== undefined ? props.doodleBar.children : (<>
                        <_dLblTag {..._omit(props.dLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_6d8e595e_0", props.dLbl?.className].filter(Boolean).join(" ")}>
                          {props.dLbl?.children !== undefined ? props.dLbl.children : (<>
                            {props.doodleLabel ?? ""}
                          </>)}
                        </_dLblTag>
                        <_dActsTag {..._omit(props.dActs as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_3aac0c08_0", props.dActs?.className].filter(Boolean).join(" ")}>
                          {props.dActs?.children !== undefined ? props.dActs.children : (<>
                            <_dimBtnTag data-testid="chat-doodle-dim-btn" type="button" onClick={() => { if (!props.toggleDoodlesDimmedClickedDisabled) props.onToggleDoodlesDimmedClicked?.(); }} disabled={Boolean(props.toggleDoodlesDimmedClickedDisabled)} {..._omit(props.dimBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_219d3f51_0", props.dimBtn?.className].filter(Boolean).join(" ")}>
                              {props.dimBtn?.children !== undefined ? props.dimBtn.children : (<>
                                {props.doodleDimLabel ?? "Dim"}
                              </>)}
                            </_dimBtnTag>
                            <_clrBtnTag data-testid="chat-doodle-clear-btn" type="button" onClick={() => { if (!props.clearDoodlesClickedDisabled) props.onClearDoodlesClicked?.(); }} disabled={Boolean(props.clearDoodlesClickedDisabled)} {..._omit(props.clrBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_f9e7de5e_0", props.clrBtn?.className].filter(Boolean).join(" ")}>
                              {props.clrBtn?.children !== undefined ? props.clrBtn.children : (<>
                                Clear
                              </>)}
                            </_clrBtnTag>
                          </>)}
                        </_dActsTag>
                      </>)}
                    </_doodleBarTag>
                    <_respBarTag data-testid="chat-responder-bar" {..._omit(props.respBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_919d9009_0", props.respBar?.className].filter(Boolean).join(" ")}>
                      {props.respBar?.children !== undefined ? props.respBar.children : (<>
                        <_respStatusTag data-testid="chat-responder-status" {..._omit(props.respStatus as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_a04002b2_0", props.respStatus?.className].filter(Boolean).join(" ")}>
                          {props.respStatus?.children !== undefined ? props.respStatus.children : (<>
                            {props.responderStatusLabel ?? ""}
                          </>)}
                        </_respStatusTag>
                        <_respBtnsTag {..._omit(props.respBtns as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_97a6ce0a_0", props.respBtns?.className].filter(Boolean).join(" ")}>
                          {props.respBtns?.children !== undefined ? props.respBtns.children : (<>
                            {props.responderModesSlot}
                          </>)}
                        </_respBtnsTag>
                      </>)}
                    </_respBarTag>
                    <_queuedTrayTag data-testid="chat-queued-tray" {..._omit(props.queuedTray as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_4c34e50f_0", props.queuedTray?.className].filter(Boolean).join(" ")}>
                      {props.queuedTray?.children !== undefined ? props.queuedTray.children : (<>
                        <_queuedHeadTag {..._omit(props.queuedHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_07f03938_0", props.queuedHead?.className].filter(Boolean).join(" ")}>
                          {props.queuedHead?.children !== undefined ? props.queuedHead.children : (<>
                            Queued
                          </>)}
                        </_queuedHeadTag>
                        {props.queuedSlot}
                      </>)}
                    </_queuedTrayTag>
                    <_runTrayTag data-testid="chat-run-settings-popover" {..._omit(props.runTray as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_6e92049f_0", props.runTray?.className].filter(Boolean).join(" ")}>
                      {props.runTray?.children !== undefined ? props.runTray.children : (<>
                        <_runHeadTag {..._omit(props.runHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_c5c34700_0", props.runHead?.className].filter(Boolean).join(" ")}>
                          {props.runHead?.children !== undefined ? props.runHead.children : (<>
                            <_runTitleTag {..._omit(props.runTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_72a2e0a6_0", props.runTitle?.className].filter(Boolean).join(" ")}>
                              {props.runTitle?.children !== undefined ? props.runTitle.children : (<>
                                Run settings
                              </>)}
                            </_runTitleTag>
                            <_runCloseBtnTag aria-label="Close run settings" title="Close" type="button" onClick={() => { if (!props.closeRunSettingsClickedDisabled) props.onCloseRunSettingsClicked?.(); }} disabled={Boolean(props.closeRunSettingsClickedDisabled)} {..._omit(props.runCloseBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_ebed17cc_0", props.runCloseBtn?.className].filter(Boolean).join(" ")}>
                              {props.runCloseBtn?.children !== undefined ? props.runCloseBtn.children : (<>
                                <icons.IconClose $$scopeClassName="_pc_inst_a4f8bf87_0" size="xs" />
                              </>)}
                            </_runCloseBtnTag>
                          </>)}
                        </_runHeadTag>
                        <_modeSegTag aria-label="Swarm mode" role="group" {..._omit(props.modeSeg as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_5de5e07b_0", props.modeSeg?.className].filter(Boolean).join(" ")}>
                          {props.modeSeg?.children !== undefined ? props.modeSeg.children : (<>
                            {props.runModesSlot}
                          </>)}
                        </_modeSegTag>
                        <_countRowTag {..._omit(props.countRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_eb83ffd4_0", props.countRow?.className].filter(Boolean).join(" ")}>
                          {props.countRow?.children !== undefined ? props.countRow.children : (<>
                            <_countLblTag {..._omit(props.countLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_17c125cb_0", props.countLbl?.className].filter(Boolean).join(" ")}>
                              {props.countLbl?.children !== undefined ? props.countLbl.children : (<>
                                {props.runCountLabel ?? "Agents"}
                              </>)}
                            </_countLblTag>
                            <_countSegTag {..._omit(props.countSeg as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_0a319483_0", props.countSeg?.className].filter(Boolean).join(" ")}>
                              {props.countSeg?.children !== undefined ? props.countSeg.children : (<>
                                {props.runCountsSlot}
                              </>)}
                            </_countSegTag>
                          </>)}
                        </_countRowTag>
                        <_axisRowTag {..._omit(props.axisRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_6f54e16c_0", props.axisRow?.className].filter(Boolean).join(" ")}>
                          {props.axisRow?.children !== undefined ? props.axisRow.children : (<>
                            <_axisLblTag {..._omit(props.axisLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_30a0562f_0", props.axisLbl?.className].filter(Boolean).join(" ")}>
                              {props.axisLbl?.children !== undefined ? props.axisLbl.children : (<>
                                Axis
                              </>)}
                            </_axisLblTag>
                            <_axisSegTag aria-label="Variation axis" role="group" {..._omit(props.axisSeg as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_35db481d_0", props.axisSeg?.className].filter(Boolean).join(" ")}>
                              {props.axisSeg?.children !== undefined ? props.axisSeg.children : (<>
                                {props.runAxesSlot}
                              </>)}
                            </_axisSegTag>
                          </>)}
                        </_axisRowTag>
                        <_modelsSectionTag {..._omit(props.modelsSection as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_4b255b12_0", props.modelsSection?.className].filter(Boolean).join(" ")}>
                          {props.modelsSection?.children !== undefined ? props.modelsSection.children : (<>
                            <_modelsHeadTag {..._omit(props.modelsHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_17659176_0", props.modelsHead?.className].filter(Boolean).join(" ")}>
                              {props.modelsHead?.children !== undefined ? props.modelsHead.children : (<>
                                <_modelsLblTag {..._omit(props.modelsLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_8cae0665_0", props.modelsLbl?.className].filter(Boolean).join(" ")}>
                                  {props.modelsLbl?.children !== undefined ? props.modelsLbl.children : (<>
                                    Per-agent models
                                  </>)}
                                </_modelsLblTag>
                                <_resetModelsBtnTag type="button" onClick={() => { if (!props.resetWorkerModelsClickedDisabled) props.onResetWorkerModelsClicked?.(); }} disabled={Boolean(props.resetWorkerModelsClickedDisabled)} {..._omit(props.resetModelsBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_31880e50_0", props.resetModelsBtn?.className].filter(Boolean).join(" ")}>
                                  {props.resetModelsBtn?.children !== undefined ? props.resetModelsBtn.children : (<>
                                    Reset
                                  </>)}
                                </_resetModelsBtnTag>
                              </>)}
                            </_modelsHeadTag>
                            <_agentModelsListTag {..._omit(props.agentModelsList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_9ed1a761_0", props.agentModelsList?.className].filter(Boolean).join(" ")}>
                              {props.agentModelsList?.children !== undefined ? props.agentModelsList.children : (<>
                                {props.agentModelsSlot}
                              </>)}
                            </_agentModelsListTag>
                          </>)}
                        </_modelsSectionTag>
                        <_boldBtnTag data-testid="run-experiment-bold" type="button" onClick={() => { if (!props.toggleExperimentBoldClickedDisabled) props.onToggleExperimentBoldClicked?.(); }} disabled={Boolean(props.toggleExperimentBoldClickedDisabled)} {..._omit(props.boldBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_191f4df3_0", props.boldBtn?.className].filter(Boolean).join(" ")}>
                          {props.boldBtn?.children !== undefined ? props.boldBtn.children : (<>
                            <_boldChkTag {..._omit(props.boldChk as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_10d9822d_0", props.boldChk?.className].filter(Boolean).join(" ")}>
                              {props.boldChk?.children !== undefined ? props.boldChk.children : (<>
                                <_boldChkIconTag {..._omit(props.boldChkIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_4be4d0ea_0", props.boldChkIcon?.className].filter(Boolean).join(" ")}>
                                  {props.boldChkIcon?.children !== undefined ? props.boldChkIcon.children : (<>
                                    <icons.IconCheck $$scopeClassName="_pc_inst_76b8352f_0" size="xs" />
                                  </>)}
                                </_boldChkIconTag>
                              </>)}
                            </_boldChkTag>
                            <_boldLblTag {..._omit(props.boldLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_384c8d27_0", props.boldLbl?.className].filter(Boolean).join(" ")}>
                              {props.boldLbl?.children !== undefined ? props.boldLbl.children : (<>
                                Experiment &amp; surprise me
                              </>)}
                            </_boldLblTag>
                          </>)}
                        </_boldBtnTag>
                      </>)}
                    </_runTrayTag>
                    <_attRowTag {..._omit(props.attRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_f06a0d67_0", props.attRow?.className].filter(Boolean).join(" ")}>
                      {props.attRow?.children !== undefined ? props.attRow.children : (<>
                        {props.attachmentsSlot}
                      </>)}
                    </_attRowTag>
                    <_compInputTag placeholder={props.composerPlaceholder ?? "Ask Dotwork to edit, animate, or paint…"} rows="2" value={props.composerDraft ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.composerDraftChangedDisabled) props.onComposerDraftChanged?.(e.currentTarget.value); }} disabled={Boolean(props.composerDraftChangedDisabled && props.composerSubmittedDisabled)} {..._omit(props.compInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RightPanelView_textarea_6e754952_0", props.compInput?.className].filter(Boolean).join(" ")} />
                    <_compFootTag {..._omit(props.compFoot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_c7945d75_0", props.compFoot?.className].filter(Boolean).join(" ")}>
                      {props.compFoot?.children !== undefined ? props.compFoot.children : (<>
                        <_leftToolsTag {..._omit(props.leftTools as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_7f649c42_0", props.leftTools?.className].filter(Boolean).join(" ")}>
                          {props.leftTools?.children !== undefined ? props.leftTools.children : (<>
                            <_attachWrapTag {..._omit(props.attachWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_15cb42b0_0", props.attachWrap?.className].filter(Boolean).join(" ")}>
                              {props.attachWrap?.children !== undefined ? props.attachWrap.children : (<>
                                {props.fileAttachSlot}
                              </>)}
                            </_attachWrapTag>
                            <_runToggleTag data-testid="chat-run-settings-toggle" title="Parallel swarm &amp; variation run settings" type="button" onClick={() => { if (!props.toggleRunSettingsClickedDisabled) props.onToggleRunSettingsClicked?.(); }} disabled={Boolean(props.toggleRunSettingsClickedDisabled)} {..._omit(props.runToggle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_23e70d1f_0", props.runToggle?.className].filter(Boolean).join(" ")}>
                              {props.runToggle?.children !== undefined ? props.runToggle.children : (<>
                                <icons.IconSliders $$scopeClassName="_pc_inst_8957a7be_0" size="xs" />
                                <_runToggleLblTag {..._omit(props.runToggleLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_4eac5117_0", props.runToggleLbl?.className].filter(Boolean).join(" ")}>
                                  {props.runToggleLbl?.children !== undefined ? props.runToggleLbl.children : (<>
                                    {props.runSettingsLabel ?? "Swarm"}
                                  </>)}
                                </_runToggleLblTag>
                              </>)}
                            </_runToggleTag>
                            <_fbToggleTag data-testid="chat-feedback-toggle" title="Toggle feedback mode" type="button" onClick={() => { if (!props.toggleFeedbackModeClickedDisabled) props.onToggleFeedbackModeClicked?.(); }} disabled={Boolean(props.toggleFeedbackModeClickedDisabled)} {..._omit(props.fbToggle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_6b44c4da_0", props.fbToggle?.className].filter(Boolean).join(" ")}>
                              {props.fbToggle?.children !== undefined ? props.fbToggle.children : (<>
                                Feedback
                              </>)}
                            </_fbToggleTag>
                          </>)}
                        </_leftToolsTag>
                        <_sendBtnTag aria-label={props.sendBtnTitle ?? "Send"} data-testid="chat-send-btn" disabled={Boolean(props.sendDisabled ?? true) || Boolean(props.sendBtnClickedDisabled)} title={props.sendBtnTitle ?? "Send"} type="button" onClick={() => { if (!props.sendBtnClickedDisabled) props.onSendBtnClicked?.(); }} {..._omit(props.sendBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_4944da8b_0", props.sendBtn?.className].filter(Boolean).join(" ")}>
                          {props.sendBtn?.children !== undefined ? props.sendBtn.children : (<>
                            <icons.IconArrowUp $$scopeClassName="_pc_inst_358dd181_0" size="xs" />
                          </>)}
                        </_sendBtnTag>
                      </>)}
                    </_compFootTag>
                  </>)}
                </_composerDockTag>
              </>)}
            </_chatBodyTag>
          </>)}
        </_panelTag>
        <_popoverAnchorTag {..._omit(props.popoverAnchor as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_f48a5d55_0", props.popoverAnchor?.className].filter(Boolean).join(" ")}>
          {props.popoverAnchor?.children !== undefined ? props.popoverAnchor.children : (<>
            {props.designPopoverSlot}
          </>)}
        </_popoverAnchorTag>
        <_belowWrapTag {..._omit(props.belowWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_32347b64_0", props.belowWrap?.className].filter(Boolean).join(" ")}>
          {props.belowWrap?.children !== undefined ? props.belowWrap.children : (<>
            {props.belowPanelSlot}
          </>)}
        </_belowWrapTag>
        <_lightboxTag aria-modal="true" data-testid="image-lightbox" role="dialog" onClick={() => { if (!props.closeLightboxClickedDisabled) props.onCloseLightboxClicked?.(); }} {..._omit(props.lightbox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_a9a1f142_0", props.lightbox?.className].filter(Boolean).join(" ")}>
          {props.lightbox?.children !== undefined ? props.lightbox.children : (<>
            <_lbCardTag {..._omit(props.lbCard as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_ae1685e0_0", props.lbCard?.className].filter(Boolean).join(" ")}>
              {props.lbCard?.children !== undefined ? props.lbCard.children : (<>
                <_lbHeadTag {..._omit(props.lbHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_02bad209_0", props.lbHead?.className].filter(Boolean).join(" ")}>
                  {props.lbHead?.children !== undefined ? props.lbHead.children : (<>
                    <_lbCapTag {..._omit(props.lbCap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_span_b60420f6_0", props.lbCap?.className].filter(Boolean).join(" ")}>
                      {props.lbCap?.children !== undefined ? props.lbCap.children : (<>
                        {props.lightboxLabel ?? ""}
                      </>)}
                    </_lbCapTag>
                    <_lbCloseBtnTag aria-label="Close preview" title="Close (Esc)" type="button" onClick={() => { if (!props.closeLightboxClickedDisabled) props.onCloseLightboxClicked?.(); }} disabled={Boolean(props.closeLightboxClickedDisabled)} {..._omit(props.lbCloseBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_a091fa9a_0", props.lbCloseBtn?.className].filter(Boolean).join(" ")}>
                      {props.lbCloseBtn?.children !== undefined ? props.lbCloseBtn.children : (<>
                        <icons.IconClose $$scopeClassName="_pc_inst_07653e36_0" size="sm" />
                      </>)}
                    </_lbCloseBtnTag>
                  </>)}
                </_lbHeadTag>
                <_lbImgTag alt={props.lightboxLabel ?? ""} src={props.lightboxUrl ?? ""} {..._omit(props.lbImg as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RightPanelView_img_3c9b19ee_0", props.lbImg?.className].filter(Boolean).join(" ")} />
                <_lbFootTag {..._omit(props.lbFoot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_div_f85cf22b_0", props.lbFoot?.className].filter(Boolean).join(" ")}>
                  {props.lbFoot?.children !== undefined ? props.lbFoot.children : (<>
                    <_lbPickBtnTag type="button" onClick={() => { if (!props.pickLightboxChoiceClickedDisabled) props.onPickLightboxChoiceClicked?.(); }} disabled={Boolean(props.pickLightboxChoiceClickedDisabled)} {..._omit(props.lbPickBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RightPanelView_button_a805eee1_0", props.lbPickBtn?.className].filter(Boolean).join(" ")}>
                      {props.lbPickBtn?.children !== undefined ? props.lbPickBtn.children : (<>
                        {props.lightboxPickLabel ?? "Pick this direction"}
                      </>)}
                    </_lbPickBtnTag>
                  </>)}
                </_lbFootTag>
              </>)}
            </_lbCardTag>
          </>)}
        </_lightboxTag>
      </>)}
    </_shellTag>
  );
});

export type RightPanelViewProps = BaseRightPanelViewProps;
export const RightPanelView = React.memo(_RightPanelView);

