import React from "react";
import "./tokens.pc.css";
import "./thread-view.pc.css";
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

export type BaseThreadStepRowProps = {
  summary?: string;
  detail?: string;
  running?: boolean;
  isError?: boolean;
  hasDetail?: boolean;
  detailEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  errIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  okIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  runDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  summaryEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "detail" | "detailEl" | "errIcon" | "hasDetail" | "isError" | "left" | "okIcon" | "pcStyle" | "root" | "runDot" | "running" | "style" | "summary" | "summaryEl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ThreadStepRow = React.forwardRef<HTMLElement, BaseThreadStepRowProps>(function _ThreadStepRow(props, ref) {
  const _detailElTag = (props.detailEl?.as ?? "span") as React.ElementType;
  const _errIconTag = (props.errIcon?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "span") as React.ElementType;
  const _okIconTag = (props.okIcon?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _runDotTag = (props.runDot?.as ?? "span") as React.ElementType;
  const _summaryElTag = (props.summaryEl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_ThreadStepRow_div_749fd4ec_0", props.running ? "v-running" : "", props.isError ? "v-isError" : "", props.hasDetail ? "v-hasDetail" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "detail", "detailEl", "errIcon", "hasDetail", "isError", "left", "okIcon", "pcStyle", "root", "runDot", "running", "style", "summary", "summaryEl"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadStepRow_span_aea4d4b6_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            <_runDotTag {..._omit(props.runDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ThreadStepRow_span_e79947f8_0", props.runDot?.className].filter(Boolean).join(" ")} />
            <_errIconTag {..._omit(props.errIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadStepRow_span_912a36d6_0", props.errIcon?.className].filter(Boolean).join(" ")}>
              {props.errIcon?.children !== undefined ? props.errIcon.children : (<>
                <icons.IconClose $$scopeClassName="_pc_inst_2c5e2426_0" size="xs" />
              </>)}
            </_errIconTag>
            <_okIconTag {..._omit(props.okIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadStepRow_span_5024a587_0", props.okIcon?.className].filter(Boolean).join(" ")}>
              {props.okIcon?.children !== undefined ? props.okIcon.children : (<>
                <icons.IconCheck $$scopeClassName="_pc_inst_1fb92d02_0" size="xs" />
              </>)}
            </_okIconTag>
            <_summaryElTag {..._omit(props.summaryEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadStepRow_span_41f74f29_0", props.summaryEl?.className].filter(Boolean).join(" ")}>
              {props.summaryEl?.children !== undefined ? props.summaryEl.children : (<>
                {props.summary ?? ""}
              </>)}
            </_summaryElTag>
          </>)}
        </_leftTag>
        <_detailElTag {..._omit(props.detailEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadStepRow_span_5ba0d9b7_0", props.detailEl?.className].filter(Boolean).join(" ")}>
          {props.detailEl?.children !== undefined ? props.detailEl.children : (<>
            {props.detail ?? ""}
          </>)}
        </_detailElTag>
      </>)}
    </_rootTag>
  );
});

export type ThreadStepRowProps = BaseThreadStepRowProps;
export const ThreadStepRow = React.memo(_ThreadStepRow);

export type BaseThreadQuickReplyBtnProps = {
  label?: string;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "clickedDisabled" | "label" | "onClicked" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ThreadQuickReplyBtn = React.forwardRef<HTMLButtonElement, BaseThreadQuickReplyBtnProps>(function _ThreadQuickReplyBtn(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_ThreadQuickReplyBtn_button_4293feea_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clickedDisabled", "label", "onClicked", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.label ?? "Reply"}
      </>)}
    </_rootTag>
  );
});

export type ThreadQuickReplyBtnProps = BaseThreadQuickReplyBtnProps;
export const ThreadQuickReplyBtn = React.memo(_ThreadQuickReplyBtn);

export type BaseThreadRevisionRowProps = {
  textVal?: string;
  canUndo?: boolean;
  onUndoClicked?: () => void;
  undoClickedDisabled?: boolean;
  revText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  undoBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  undoLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "canUndo" | "children" | "className" | "onUndoClicked" | "pcStyle" | "revText" | "root" | "style" | "textVal" | "undoBtn" | "undoClickedDisabled" | "undoLbl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ThreadRevisionRow = React.forwardRef<HTMLElement, BaseThreadRevisionRowProps>(function _ThreadRevisionRow(props, ref) {
  const _revTextTag = (props.revText?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _undoBtnTag = (props.undoBtn?.as ?? "button") as React.ElementType;
  const _undoLblTag = (props.undoLbl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_ThreadRevisionRow_div_22f21af1_0", props.canUndo ? "v-canUndo" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid="thread-revision-chip" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "canUndo", "children", "className", "onUndoClicked", "pcStyle", "revText", "root", "style", "textVal", "undoBtn", "undoClickedDisabled", "undoLbl"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_revTextTag {..._omit(props.revText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadRevisionRow_span_b0f0ac27_0", props.revText?.className].filter(Boolean).join(" ")}>
          {props.revText?.children !== undefined ? props.revText.children : (<>
            {props.textVal ?? ""}
          </>)}
        </_revTextTag>
        <_undoBtnTag type="button" onClick={() => { if (!props.undoClickedDisabled) props.onUndoClicked?.(); }} disabled={Boolean(props.undoClickedDisabled)} {..._omit(props.undoBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadRevisionRow_button_1642bb3b_0", props.undoBtn?.className].filter(Boolean).join(" ")}>
          {props.undoBtn?.children !== undefined ? props.undoBtn.children : (<>
            <icons.IconUndo $$scopeClassName="_pc_inst_01b528db_0" size="xs" />
            <_undoLblTag {..._omit(props.undoLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadRevisionRow_span_3a5339cb_0", props.undoLbl?.className].filter(Boolean).join(" ")}>
              {props.undoLbl?.children !== undefined ? props.undoLbl.children : (<>
                Undo
              </>)}
            </_undoLblTag>
          </>)}
        </_undoBtnTag>
      </>)}
    </_rootTag>
  );
});

export type ThreadRevisionRowProps = BaseThreadRevisionRowProps;
export const ThreadRevisionRow = React.memo(_ThreadRevisionRow);

export type BaseThreadDesignerRowProps = {
  avatar?: string;
  author?: string;
  status?: string;
  bodyText?: string;
  hasQuickReplies?: boolean;
  quickRepliesSlot?: React.ReactNode;
  richBodySlot?: React.ReactNode;
  av?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  quickRepliesWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  statusEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "author" | "av" | "avatar" | "body" | "bodyText" | "children" | "className" | "hasQuickReplies" | "head" | "nameEl" | "pcStyle" | "quickRepliesSlot" | "quickRepliesWrap" | "richBodySlot" | "root" | "status" | "statusEl" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ThreadDesignerRow = React.forwardRef<HTMLElement, BaseThreadDesignerRowProps>(function _ThreadDesignerRow(props, ref) {
  const _avTag = (props.av?.as ?? "span") as React.ElementType;
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _nameElTag = (props.nameEl?.as ?? "span") as React.ElementType;
  const _quickRepliesWrapTag = (props.quickRepliesWrap?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _statusElTag = (props.statusEl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_ThreadDesignerRow_div_6d989bc9_0", props.hasQuickReplies ? "v-hasQuickReplies" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "author", "av", "avatar", "body", "bodyText", "children", "className", "hasQuickReplies", "head", "nameEl", "pcStyle", "quickRepliesSlot", "quickRepliesWrap", "richBodySlot", "root", "status", "statusEl", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadDesignerRow_div_30c07ccf_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_avTag {..._omit(props.av as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadDesignerRow_span_fc33bc74_0", props.av?.className].filter(Boolean).join(" ")}>
              {props.av?.children !== undefined ? props.av.children : (<>
                {props.avatar ?? "D"}
              </>)}
            </_avTag>
            <_nameElTag {..._omit(props.nameEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadDesignerRow_span_70d1e4e5_0", props.nameEl?.className].filter(Boolean).join(" ")}>
              {props.nameEl?.children !== undefined ? props.nameEl.children : (<>
                {props.author ?? "Designer"}
              </>)}
            </_nameElTag>
            <_statusElTag {..._omit(props.statusEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadDesignerRow_span_a328a908_0", props.statusEl?.className].filter(Boolean).join(" ")}>
              {props.statusEl?.children !== undefined ? props.statusEl.children : (<>
                {props.status ?? "Replied"}
              </>)}
            </_statusElTag>
          </>)}
        </_headTag>
        <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadDesignerRow_div_3cb6c8d1_0", props.body?.className].filter(Boolean).join(" ")}>
          {props.body?.children !== undefined ? props.body.children : (<>
            {props.bodyText ?? ""}
          </>)}
        </_bodyTag>
        {props.richBodySlot}
        <_quickRepliesWrapTag {..._omit(props.quickRepliesWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadDesignerRow_div_11cef93c_0", props.quickRepliesWrap?.className].filter(Boolean).join(" ")}>
          {props.quickRepliesWrap?.children !== undefined ? props.quickRepliesWrap.children : (<>
            {props.quickRepliesSlot}
          </>)}
        </_quickRepliesWrapTag>
      </>)}
    </_rootTag>
  );
});

export type ThreadDesignerRowProps = BaseThreadDesignerRowProps;
export const ThreadDesignerRow = React.memo(_ThreadDesignerRow);

export type BaseThreadUserRowProps = {
  authorName?: string;
  bodyText?: string;
  hasAuthor?: boolean;
  richBodySlot?: React.ReactNode;
  authorEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "authorEl" | "authorName" | "body" | "bodyText" | "children" | "className" | "hasAuthor" | "pcStyle" | "richBodySlot" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ThreadUserRow = React.forwardRef<HTMLElement, BaseThreadUserRowProps>(function _ThreadUserRow(props, ref) {
  const _authorElTag = (props.authorEl?.as ?? "span") as React.ElementType;
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_ThreadUserRow_div_559e06cb_0", props.hasAuthor ? "v-hasAuthor" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "authorEl", "authorName", "body", "bodyText", "children", "className", "hasAuthor", "pcStyle", "richBodySlot", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_authorElTag {..._omit(props.authorEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadUserRow_span_85c78537_0", props.authorEl?.className].filter(Boolean).join(" ")}>
          {props.authorEl?.children !== undefined ? props.authorEl.children : (<>
            {props.authorName ?? ""}
          </>)}
        </_authorElTag>
        <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadUserRow_div_62e6c128_0", props.body?.className].filter(Boolean).join(" ")}>
          {props.body?.children !== undefined ? props.body.children : (<>
            {props.bodyText ?? ""}
          </>)}
        </_bodyTag>
        {props.richBodySlot}
      </>)}
    </_rootTag>
  );
});

export type ThreadUserRowProps = BaseThreadUserRowProps;
export const ThreadUserRow = React.memo(_ThreadUserRow);

export type BaseThreadViewRootProps = {
  testId?: string;
  rootAuthorName?: string;
  rootText?: string;
  stepSummary?: string;
  activeStatusLine?: string;
  draft?: string;
  seenByText?: string;
  resolveStateLabel?: string;
  resolveBtnLabel?: string;
  sendDisabled?: boolean;
  isPopover?: boolean;
  hasRootAuthor?: boolean;
  hasSteps?: boolean;
  stepsOpen?: boolean;
  stepsRunning?: boolean;
  stepsHasError?: boolean;
  canCancelSteps?: boolean;
  hasMessages?: boolean;
  hasActiveStatus?: boolean;
  canCancelActive?: boolean;
  canSend?: boolean;
  hasSeenBy?: boolean;
  canToggleResolve?: boolean;
  resolved?: boolean;
  fileAttachSlot?: React.ReactNode;
  messagesSlot?: React.ReactNode;
  stepsSlot?: React.ReactNode;
  onStepsToggled?: () => void;
  stepsToggledDisabled?: boolean;
  onCancelClicked?: () => void;
  cancelClickedDisabled?: boolean;
  onDraftChanged?: (value: string) => void;
  draftChangedDisabled?: boolean;
  onReplySubmitted?: (value: string) => void;
  replySubmittedDisabled?: boolean;
  onComposerBlurred?: () => void;
  composerBlurredDisabled?: boolean;
  onCloseRequested?: () => void;
  closeRequestedDisabled?: boolean;
  onSendClicked?: () => void;
  sendClickedDisabled?: boolean;
  onResolveToggled?: () => void;
  resolveToggledDisabled?: boolean;
  activeStopBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  chevronDown?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chevronRight?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  composerRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  liveActivity?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  messagesList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  replyInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  resolveBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  resolveBtnText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  resolveFooter?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  resolveState?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rootAuthor?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rootBody?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rootCard?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  seenByRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sendBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  statusDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  statusLeft?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  statusText?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stepCard?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stepDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stepHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stepStopBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  stepSummaryEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stepToggleBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  stepsBody?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "activeStatusLine" | "activeStopBtn" | "canCancelActive" | "canCancelSteps" | "canSend" | "canToggleResolve" | "cancelClickedDisabled" | "chevronDown" | "chevronRight" | "children" | "className" | "closeRequestedDisabled" | "composerBlurredDisabled" | "composerRow" | "draft" | "draftChangedDisabled" | "fileAttachSlot" | "hasActiveStatus" | "hasMessages" | "hasRootAuthor" | "hasSeenBy" | "hasSteps" | "isPopover" | "liveActivity" | "messagesList" | "messagesSlot" | "onCancelClicked" | "onCloseRequested" | "onComposerBlurred" | "onDraftChanged" | "onReplySubmitted" | "onResolveToggled" | "onSendClicked" | "onStepsToggled" | "pcStyle" | "replyInput" | "replySubmittedDisabled" | "resolveBtn" | "resolveBtnLabel" | "resolveBtnText" | "resolveFooter" | "resolveState" | "resolveStateLabel" | "resolveToggledDisabled" | "resolved" | "root" | "rootAuthor" | "rootAuthorName" | "rootBody" | "rootCard" | "rootText" | "seenByRow" | "seenByText" | "sendBtn" | "sendClickedDisabled" | "sendDisabled" | "statusDot" | "statusLeft" | "statusText" | "stepCard" | "stepDot" | "stepHead" | "stepStopBtn" | "stepSummary" | "stepSummaryEl" | "stepToggleBtn" | "stepsBody" | "stepsHasError" | "stepsOpen" | "stepsRunning" | "stepsSlot" | "stepsToggledDisabled" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ThreadViewRoot = React.forwardRef<HTMLElement, BaseThreadViewRootProps>(function _ThreadViewRoot(props, ref) {
  const _activeStopBtnTag = (props.activeStopBtn?.as ?? "button") as React.ElementType;
  const _chevronDownTag = (props.chevronDown?.as ?? "span") as React.ElementType;
  const _chevronRightTag = (props.chevronRight?.as ?? "span") as React.ElementType;
  const _composerRowTag = (props.composerRow?.as ?? "div") as React.ElementType;
  const _liveActivityTag = (props.liveActivity?.as ?? "div") as React.ElementType;
  const _messagesListTag = (props.messagesList?.as ?? "div") as React.ElementType;
  const _replyInputTag = (props.replyInput?.as ?? "input") as React.ElementType;
  const _resolveBtnTag = (props.resolveBtn?.as ?? "button") as React.ElementType;
  const _resolveBtnTextTag = (props.resolveBtnText?.as ?? "span") as React.ElementType;
  const _resolveFooterTag = (props.resolveFooter?.as ?? "div") as React.ElementType;
  const _resolveStateTag = (props.resolveState?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _rootAuthorTag = (props.rootAuthor?.as ?? "span") as React.ElementType;
  const _rootBodyTag = (props.rootBody?.as ?? "div") as React.ElementType;
  const _rootCardTag = (props.rootCard?.as ?? "div") as React.ElementType;
  const _seenByRowTag = (props.seenByRow?.as ?? "div") as React.ElementType;
  const _sendBtnTag = (props.sendBtn?.as ?? "button") as React.ElementType;
  const _statusDotTag = (props.statusDot?.as ?? "span") as React.ElementType;
  const _statusLeftTag = (props.statusLeft?.as ?? "span") as React.ElementType;
  const _statusTextTag = (props.statusText?.as ?? "span") as React.ElementType;
  const _stepCardTag = (props.stepCard?.as ?? "div") as React.ElementType;
  const _stepDotTag = (props.stepDot?.as ?? "span") as React.ElementType;
  const _stepHeadTag = (props.stepHead?.as ?? "div") as React.ElementType;
  const _stepStopBtnTag = (props.stepStopBtn?.as ?? "button") as React.ElementType;
  const _stepSummaryElTag = (props.stepSummaryEl?.as ?? "span") as React.ElementType;
  const _stepToggleBtnTag = (props.stepToggleBtn?.as ?? "button") as React.ElementType;
  const _stepsBodyTag = (props.stepsBody?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_ThreadViewRoot_div_41a69a3d_0", props.isPopover ? "v-isPopover" : "", props.hasRootAuthor ? "v-hasRootAuthor" : "", props.hasSteps ? "v-hasSteps" : "", props.stepsOpen ? "v-stepsOpen" : "", props.stepsRunning ? "v-stepsRunning" : "", props.stepsHasError ? "v-stepsHasError" : "", props.canCancelSteps ? "v-canCancelSteps" : "", props.hasMessages ? "v-hasMessages" : "", props.hasActiveStatus ? "v-hasActiveStatus" : "", props.canCancelActive ? "v-canCancelActive" : "", props.canSend ? "v-canSend" : "", props.hasSeenBy ? "v-hasSeenBy" : "", props.canToggleResolve ? "v-canToggleResolve" : "", props.resolved ? "v-resolved" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} data-testid={props.testId ?? "thread-view"} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "activeStatusLine", "activeStopBtn", "canCancelActive", "canCancelSteps", "canSend", "canToggleResolve", "cancelClickedDisabled", "chevronDown", "chevronRight", "children", "className", "closeRequestedDisabled", "composerBlurredDisabled", "composerRow", "draft", "draftChangedDisabled", "fileAttachSlot", "hasActiveStatus", "hasMessages", "hasRootAuthor", "hasSeenBy", "hasSteps", "isPopover", "liveActivity", "messagesList", "messagesSlot", "onCancelClicked", "onCloseRequested", "onComposerBlurred", "onDraftChanged", "onReplySubmitted", "onResolveToggled", "onSendClicked", "onStepsToggled", "pcStyle", "replyInput", "replySubmittedDisabled", "resolveBtn", "resolveBtnLabel", "resolveBtnText", "resolveFooter", "resolveState", "resolveStateLabel", "resolveToggledDisabled", "resolved", "root", "rootAuthor", "rootAuthorName", "rootBody", "rootCard", "rootText", "seenByRow", "seenByText", "sendBtn", "sendClickedDisabled", "sendDisabled", "statusDot", "statusLeft", "statusText", "stepCard", "stepDot", "stepHead", "stepStopBtn", "stepSummary", "stepSummaryEl", "stepToggleBtn", "stepsBody", "stepsHasError", "stepsOpen", "stepsRunning", "stepsSlot", "stepsToggledDisabled", "style", "testId"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_rootCardTag {..._omit(props.rootCard as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_div_f98ceac6_0", props.rootCard?.className].filter(Boolean).join(" ")}>
          {props.rootCard?.children !== undefined ? props.rootCard.children : (<>
            <_rootAuthorTag {..._omit(props.rootAuthor as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_span_621d2ff5_0", props.rootAuthor?.className].filter(Boolean).join(" ")}>
              {props.rootAuthor?.children !== undefined ? props.rootAuthor.children : (<>
                {props.rootAuthorName ?? ""}
              </>)}
            </_rootAuthorTag>
            <_rootBodyTag {..._omit(props.rootBody as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_div_1685cbf9_0", props.rootBody?.className].filter(Boolean).join(" ")}>
              {props.rootBody?.children !== undefined ? props.rootBody.children : (<>
                {props.rootText ?? ""}
              </>)}
            </_rootBodyTag>
          </>)}
        </_rootCardTag>
        <_stepCardTag data-testid="thread-step-group" {..._omit(props.stepCard as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_div_32ce4c48_0", props.stepCard?.className].filter(Boolean).join(" ")}>
          {props.stepCard?.children !== undefined ? props.stepCard.children : (<>
            <_stepHeadTag {..._omit(props.stepHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_div_7c697b76_0", props.stepHead?.className].filter(Boolean).join(" ")}>
              {props.stepHead?.children !== undefined ? props.stepHead.children : (<>
                <_stepToggleBtnTag type="button" onClick={() => { if (!props.stepsToggledDisabled) props.onStepsToggled?.(); }} disabled={Boolean(props.stepsToggledDisabled)} {..._omit(props.stepToggleBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_button_9ed0c4f2_0", props.stepToggleBtn?.className].filter(Boolean).join(" ")}>
                  {props.stepToggleBtn?.children !== undefined ? props.stepToggleBtn.children : (<>
                    <_stepDotTag {..._omit(props.stepDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ThreadViewRoot_span_59961614_0", props.stepDot?.className].filter(Boolean).join(" ")} />
                    <_stepSummaryElTag {..._omit(props.stepSummaryEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_span_9806e3de_0", props.stepSummaryEl?.className].filter(Boolean).join(" ")}>
                      {props.stepSummaryEl?.children !== undefined ? props.stepSummaryEl.children : (<>
                        {props.stepSummary ?? ""}
                      </>)}
                    </_stepSummaryElTag>
                    <_chevronDownTag {..._omit(props.chevronDown as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_span_b5fa89ce_0", props.chevronDown?.className].filter(Boolean).join(" ")}>
                      {props.chevronDown?.children !== undefined ? props.chevronDown.children : (<>
                        <icons.IconChevronDown $$scopeClassName="_pc_inst_341d1cd5_0" size="xs" />
                      </>)}
                    </_chevronDownTag>
                    <_chevronRightTag {..._omit(props.chevronRight as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_span_13803e8c_0", props.chevronRight?.className].filter(Boolean).join(" ")}>
                      {props.chevronRight?.children !== undefined ? props.chevronRight.children : (<>
                        <icons.IconChevronRight $$scopeClassName="_pc_inst_4fd0d58b_0" size="xs" />
                      </>)}
                    </_chevronRightTag>
                  </>)}
                </_stepToggleBtnTag>
                <_stepStopBtnTag type="button" onClick={() => { if (!props.cancelClickedDisabled) props.onCancelClicked?.(); }} disabled={Boolean(props.cancelClickedDisabled)} {..._omit(props.stepStopBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_button_a1245982_0", props.stepStopBtn?.className].filter(Boolean).join(" ")}>
                  {props.stepStopBtn?.children !== undefined ? props.stepStopBtn.children : (<>
                    Stop
                  </>)}
                </_stepStopBtnTag>
              </>)}
            </_stepHeadTag>
            <_stepsBodyTag {..._omit(props.stepsBody as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_div_f59ef865_0", props.stepsBody?.className].filter(Boolean).join(" ")}>
              {props.stepsBody?.children !== undefined ? props.stepsBody.children : (<>
                {props.stepsSlot}
              </>)}
            </_stepsBodyTag>
          </>)}
        </_stepCardTag>
        <_messagesListTag {..._omit(props.messagesList as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_div_a4aaf8e4_0", props.messagesList?.className].filter(Boolean).join(" ")}>
          {props.messagesList?.children !== undefined ? props.messagesList.children : (<>
            {props.messagesSlot}
          </>)}
        </_messagesListTag>
        <_liveActivityTag data-testid="thread-live-activity" {..._omit(props.liveActivity as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_div_71b441ef_0", props.liveActivity?.className].filter(Boolean).join(" ")}>
          {props.liveActivity?.children !== undefined ? props.liveActivity.children : (<>
            <_statusLeftTag {..._omit(props.statusLeft as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_span_dc184dbe_0", props.statusLeft?.className].filter(Boolean).join(" ")}>
              {props.statusLeft?.children !== undefined ? props.statusLeft.children : (<>
                <_statusDotTag {..._omit(props.statusDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ThreadViewRoot_span_33ee4c89_0", props.statusDot?.className].filter(Boolean).join(" ")} />
                <_statusTextTag {..._omit(props.statusText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_span_39567ce9_0", props.statusText?.className].filter(Boolean).join(" ")}>
                  {props.statusText?.children !== undefined ? props.statusText.children : (<>
                    {props.activeStatusLine ?? ""}
                  </>)}
                </_statusTextTag>
              </>)}
            </_statusLeftTag>
            <_activeStopBtnTag type="button" onClick={() => { if (!props.cancelClickedDisabled) props.onCancelClicked?.(); }} disabled={Boolean(props.cancelClickedDisabled)} {..._omit(props.activeStopBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_button_29b4ee61_0", props.activeStopBtn?.className].filter(Boolean).join(" ")}>
              {props.activeStopBtn?.children !== undefined ? props.activeStopBtn.children : (<>
                Stop
              </>)}
            </_activeStopBtnTag>
          </>)}
        </_liveActivityTag>
        <_composerRowTag {..._omit(props.composerRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_div_d4c60816_0", props.composerRow?.className].filter(Boolean).join(" ")}>
          {props.composerRow?.children !== undefined ? props.composerRow.children : (<>
            {props.fileAttachSlot}
            <_replyInputTag data-testid="thread-reply-input" placeholder="Reply…" type="text" value={props.draft ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.draftChangedDisabled) props.onDraftChanged?.(e.currentTarget.value); }} onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === "Escape") { if (!props.closeRequestedDisabled) props.onCloseRequested?.(); } }} disabled={Boolean(props.draftChangedDisabled && props.replySubmittedDisabled && props.composerBlurredDisabled && props.closeRequestedDisabled)} {..._omit(props.replyInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ThreadViewRoot_input_6329daf1_0", props.replyInput?.className].filter(Boolean).join(" ")} />
            <_sendBtnTag aria-label="Send reply" data-testid="thread-reply-send" disabled={Boolean(props.sendDisabled ?? true) || Boolean(props.sendClickedDisabled)} title="Send reply" type="button" onClick={() => { if (!props.sendClickedDisabled) props.onSendClicked?.(); }} {..._omit(props.sendBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_button_263b9a11_0", props.sendBtn?.className].filter(Boolean).join(" ")}>
              {props.sendBtn?.children !== undefined ? props.sendBtn.children : (<>
                <icons.IconSend $$scopeClassName="_pc_inst_ad1721e8_0" size="xs" />
              </>)}
            </_sendBtnTag>
          </>)}
        </_composerRowTag>
        <_seenByRowTag data-testid="thread-seen-by" {..._omit(props.seenByRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_div_82ad224e_0", props.seenByRow?.className].filter(Boolean).join(" ")}>
          {props.seenByRow?.children !== undefined ? props.seenByRow.children : (<>
            {props.seenByText ?? ""}
          </>)}
        </_seenByRowTag>
        <_resolveFooterTag {..._omit(props.resolveFooter as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_div_68c5b317_0", props.resolveFooter?.className].filter(Boolean).join(" ")}>
          {props.resolveFooter?.children !== undefined ? props.resolveFooter.children : (<>
            <_resolveStateTag {..._omit(props.resolveState as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_span_6d389df9_0", props.resolveState?.className].filter(Boolean).join(" ")}>
              {props.resolveState?.children !== undefined ? props.resolveState.children : (<>
                {props.resolveStateLabel ?? "Open thread"}
              </>)}
            </_resolveStateTag>
            <_resolveBtnTag data-testid="stage-pin-resolve-btn" type="button" onClick={() => { if (!props.resolveToggledDisabled) props.onResolveToggled?.(); }} disabled={Boolean(props.resolveToggledDisabled)} {..._omit(props.resolveBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_button_f490aaa8_0", props.resolveBtn?.className].filter(Boolean).join(" ")}>
              {props.resolveBtn?.children !== undefined ? props.resolveBtn.children : (<>
                <icons.IconCheck $$scopeClassName="_pc_inst_5d858e1a_0" size="xs" />
                <_resolveBtnTextTag {..._omit(props.resolveBtnText as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ThreadViewRoot_span_c602d643_0", props.resolveBtnText?.className].filter(Boolean).join(" ")}>
                  {props.resolveBtnText?.children !== undefined ? props.resolveBtnText.children : (<>
                    {props.resolveBtnLabel ?? "Resolve"}
                  </>)}
                </_resolveBtnTextTag>
              </>)}
            </_resolveBtnTag>
          </>)}
        </_resolveFooterTag>
      </>)}
    </_rootTag>
  );
});

export type ThreadViewRootProps = BaseThreadViewRootProps;
export const ThreadViewRoot = React.memo(_ThreadViewRoot);

export type BaseRichAttachmentChipProps = {
  testId?: string;
  name?: string;
  detailText?: string;
  imageUrl?: string;
  hasImage?: boolean;
  chip?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  detEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  iconEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  meta?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  thumb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "chip" | "className" | "detEl" | "detailText" | "hasImage" | "iconEl" | "imageUrl" | "meta" | "name" | "nameEl" | "pcStyle" | "style" | "testId" | "thumb"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RichAttachmentChip = React.forwardRef<HTMLElement, BaseRichAttachmentChipProps>(function _RichAttachmentChip(props, ref) {
  const _chipTag = (props.chip?.as ?? "div") as React.ElementType;
  const _detElTag = (props.detEl?.as ?? "span") as React.ElementType;
  const _iconElTag = (props.iconEl?.as ?? "span") as React.ElementType;
  const _metaTag = (props.meta?.as ?? "div") as React.ElementType;
  const _nameElTag = (props.nameEl?.as ?? "span") as React.ElementType;
  const _thumbTag = (props.thumb?.as ?? "img") as React.ElementType;
  const rootClasses = ["_pc_RichAttachmentChip_div_98e2cd47_0", props.hasImage ? "v-hasImage" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.chip?.className, props.className].filter(Boolean).join(" ");
  return (
    <_chipTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "chip", "className", "detEl", "detailText", "hasImage", "iconEl", "imageUrl", "meta", "name", "nameEl", "pcStyle", "style", "testId", "thumb"])} {..._omit(props.chip as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.chip?.style, ...props.style }}>
      {props.chip?.children !== undefined ? props.chip.children : (<>
        <_thumbTag alt={props.name ?? ""} src={props.imageUrl ?? ""} {..._omit(props.thumb as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RichAttachmentChip_img_a6a87ecb_0", props.thumb?.className].filter(Boolean).join(" ")} />
        <_iconElTag {..._omit(props.iconEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichAttachmentChip_span_187bfc62_0", props.iconEl?.className].filter(Boolean).join(" ")}>
          {props.iconEl?.children !== undefined ? props.iconEl.children : (<>
            <icons.IconFile $$scopeClassName="_pc_inst_4088fd2d_0" size="xs" />
          </>)}
        </_iconElTag>
        <_metaTag {..._omit(props.meta as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichAttachmentChip_div_258b8eb4_0", props.meta?.className].filter(Boolean).join(" ")}>
          {props.meta?.children !== undefined ? props.meta.children : (<>
            <_nameElTag {..._omit(props.nameEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichAttachmentChip_span_84b90a42_0", props.nameEl?.className].filter(Boolean).join(" ")}>
              {props.nameEl?.children !== undefined ? props.nameEl.children : (<>
                {props.name ?? ""}
              </>)}
            </_nameElTag>
            <_detElTag {..._omit(props.detEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichAttachmentChip_span_5f3be554_0", props.detEl?.className].filter(Boolean).join(" ")}>
              {props.detEl?.children !== undefined ? props.detEl.children : (<>
                {props.detailText ?? ""}
              </>)}
            </_detElTag>
          </>)}
        </_metaTag>
      </>)}
    </_chipTag>
  );
});

export type RichAttachmentChipProps = BaseRichAttachmentChipProps;
export const RichAttachmentChip = React.memo(_RichAttachmentChip);

export type BaseRichAttachmentsRowProps = {
  chipsSlot?: React.ReactNode;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "chipsSlot" | "className" | "pcStyle" | "row" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RichAttachmentsRow = React.forwardRef<HTMLElement, BaseRichAttachmentsRowProps>(function _RichAttachmentsRow(props, ref) {
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_RichAttachmentsRow_div_cf100078_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "chipsSlot", "className", "pcStyle", "row", "style"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        {props.chipsSlot}
      </>)}
    </_rowTag>
  );
});

export type RichAttachmentsRowProps = BaseRichAttachmentsRowProps;
export const RichAttachmentsRow = React.memo(_RichAttachmentsRow);

export type BaseRichPromptOptionRowProps = {
  testId?: string;
  label?: string;
  detail?: string;
  swatchColor?: string;
  swatchColor2?: string;
  swatchColor3?: string;
  swatchColor4?: string;
  swatchColor5?: string;
  imageUrl?: string;
  disabled?: boolean;
  isSelected?: boolean;
  isMulti?: boolean;
  hasSwatch?: boolean;
  hasSwatch2?: boolean;
  hasSwatch3?: boolean;
  hasSwatch4?: boolean;
  hasSwatch5?: boolean;
  hasImage?: boolean;
  hasDetail?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  btn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  chkEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chkIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  detEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  imgEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  lblEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  swatch1?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  swatch2?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  swatch3?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  swatch4?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  swatch5?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  swatches?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  txtWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "btn" | "children" | "chkEl" | "chkIcon" | "className" | "clickedDisabled" | "detEl" | "detail" | "disabled" | "hasDetail" | "hasImage" | "hasSwatch" | "hasSwatch2" | "hasSwatch3" | "hasSwatch4" | "hasSwatch5" | "imageUrl" | "imgEl" | "isMulti" | "isSelected" | "label" | "lblEl" | "left" | "onClicked" | "pcStyle" | "style" | "swatch1" | "swatch2" | "swatch3" | "swatch4" | "swatch5" | "swatchColor" | "swatchColor2" | "swatchColor3" | "swatchColor4" | "swatchColor5" | "swatches" | "testId" | "txtWrap"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RichPromptOptionRow = React.forwardRef<HTMLButtonElement, BaseRichPromptOptionRowProps>(function _RichPromptOptionRow(props, ref) {
  const _btnTag = (props.btn?.as ?? "button") as React.ElementType;
  const _chkElTag = (props.chkEl?.as ?? "span") as React.ElementType;
  const _chkIconTag = (props.chkIcon?.as ?? "span") as React.ElementType;
  const _detElTag = (props.detEl?.as ?? "span") as React.ElementType;
  const _imgElTag = (props.imgEl?.as ?? "img") as React.ElementType;
  const _lblElTag = (props.lblEl?.as ?? "span") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _swatch1Tag = (props.swatch1?.as ?? "span") as React.ElementType;
  const _swatch2Tag = (props.swatch2?.as ?? "span") as React.ElementType;
  const _swatch3Tag = (props.swatch3?.as ?? "span") as React.ElementType;
  const _swatch4Tag = (props.swatch4?.as ?? "span") as React.ElementType;
  const _swatch5Tag = (props.swatch5?.as ?? "span") as React.ElementType;
  const _swatchesTag = (props.swatches?.as ?? "div") as React.ElementType;
  const _txtWrapTag = (props.txtWrap?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_RichPromptOptionRow_button_906032fe_0", props.isSelected ? "v-isSelected" : "", props.isMulti ? "v-isMulti" : "", props.hasSwatch ? "v-hasSwatch" : "", props.hasSwatch2 ? "v-hasSwatch2" : "", props.hasSwatch3 ? "v-hasSwatch3" : "", props.hasSwatch4 ? "v-hasSwatch4" : "", props.hasSwatch5 ? "v-hasSwatch5" : "", props.hasImage ? "v-hasImage" : "", props.hasDetail ? "v-hasDetail" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.btn?.className, props.className].filter(Boolean).join(" ");
  const rootStyle = {
    ...(props.swatchColor !== undefined ? { "--pc-swatchColor": props.swatchColor } : {}),
    ...(props.swatchColor2 !== undefined ? { "--pc-swatchColor2": props.swatchColor2 } : {}),
    ...(props.swatchColor3 !== undefined ? { "--pc-swatchColor3": props.swatchColor3 } : {}),
    ...(props.swatchColor4 !== undefined ? { "--pc-swatchColor4": props.swatchColor4 } : {}),
    ...(props.swatchColor5 !== undefined ? { "--pc-swatchColor5": props.swatchColor5 } : {}),
    ...props.btn?.style,
    ...props.style,
  } as React.CSSProperties;
  return (
    <_btnTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} disabled={Boolean(props.disabled ?? false) || Boolean(props.clickedDisabled)} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "btn", "children", "chkEl", "chkIcon", "className", "clickedDisabled", "detEl", "detail", "disabled", "hasDetail", "hasImage", "hasSwatch", "hasSwatch2", "hasSwatch3", "hasSwatch4", "hasSwatch5", "imageUrl", "imgEl", "isMulti", "isSelected", "label", "lblEl", "left", "onClicked", "pcStyle", "style", "swatch1", "swatch2", "swatch3", "swatch4", "swatch5", "swatchColor", "swatchColor2", "swatchColor3", "swatchColor4", "swatchColor5", "swatches", "testId", "txtWrap"])} {..._omit(props.btn as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={rootStyle}>
      {props.btn?.children !== undefined ? props.btn.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptOptionRow_div_3b0d4f7f_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            <_swatchesTag {..._omit(props.swatches as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptOptionRow_div_120bc14e_0", props.swatches?.className].filter(Boolean).join(" ")}>
              {props.swatches?.children !== undefined ? props.swatches.children : (<>
                <_swatch1Tag {..._omit(props.swatch1 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RichPromptOptionRow_span_d2004eee_0", props.swatch1?.className].filter(Boolean).join(" ")} />
                <_swatch2Tag {..._omit(props.swatch2 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RichPromptOptionRow_span_d1004d5b_0", props.swatch2?.className].filter(Boolean).join(" ")} />
                <_swatch3Tag {..._omit(props.swatch3 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RichPromptOptionRow_span_d0004bc8_0", props.swatch3?.className].filter(Boolean).join(" ")} />
                <_swatch4Tag {..._omit(props.swatch4 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RichPromptOptionRow_span_d70056cd_0", props.swatch4?.className].filter(Boolean).join(" ")} />
                <_swatch5Tag {..._omit(props.swatch5 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RichPromptOptionRow_span_d600553a_0", props.swatch5?.className].filter(Boolean).join(" ")} />
              </>)}
            </_swatchesTag>
            <_imgElTag alt={props.label ?? ""} src={props.imageUrl ?? ""} {..._omit(props.imgEl as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RichPromptOptionRow_img_4a7789f8_0", props.imgEl?.className].filter(Boolean).join(" ")} />
            <_txtWrapTag {..._omit(props.txtWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptOptionRow_div_06e991ee_0", props.txtWrap?.className].filter(Boolean).join(" ")}>
              {props.txtWrap?.children !== undefined ? props.txtWrap.children : (<>
                <_lblElTag {..._omit(props.lblEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptOptionRow_span_6135f690_0", props.lblEl?.className].filter(Boolean).join(" ")}>
                  {props.lblEl?.children !== undefined ? props.lblEl.children : (<>
                    {props.label ?? ""}
                  </>)}
                </_lblElTag>
                <_detElTag {..._omit(props.detEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptOptionRow_span_270f3c8f_0", props.detEl?.className].filter(Boolean).join(" ")}>
                  {props.detEl?.children !== undefined ? props.detEl.children : (<>
                    {props.detail ?? ""}
                  </>)}
                </_detElTag>
              </>)}
            </_txtWrapTag>
          </>)}
        </_leftTag>
        <_chkElTag {..._omit(props.chkEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptOptionRow_span_7ad98838_0", props.chkEl?.className].filter(Boolean).join(" ")}>
          {props.chkEl?.children !== undefined ? props.chkEl.children : (<>
            <_chkIconTag {..._omit(props.chkIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptOptionRow_span_8f101cb2_0", props.chkIcon?.className].filter(Boolean).join(" ")}>
              {props.chkIcon?.children !== undefined ? props.chkIcon.children : (<>
                <icons.IconCheck $$scopeClassName="_pc_inst_5d53e8f8_0" size="xs" />
              </>)}
            </_chkIconTag>
          </>)}
        </_chkElTag>
      </>)}
    </_btnTag>
  );
});

export type RichPromptOptionRowProps = BaseRichPromptOptionRowProps;
export const RichPromptOptionRow = React.memo(_RichPromptOptionRow);

export type BaseRichPromptCardProps = {
  testId?: string;
  question?: string;
  subtitle?: string;
  answeredTestId?: string;
  answerText?: string;
  sliderMin?: string;
  sliderMax?: string;
  sliderStep?: string;
  sliderValueStr?: string;
  sliderReadout?: string;
  sliderMinLabel?: string;
  sliderMaxLabel?: string;
  applyLabel?: string;
  submitLabel?: string;
  customNote?: string;
  multiSubmitDisabled?: boolean;
  sendCustomDisabled?: boolean;
  isSuperseded?: boolean;
  hasSubtitle?: boolean;
  isAnswered?: boolean;
  showOptions?: boolean;
  showSlider?: boolean;
  hasSliderEnds?: boolean;
  canApplySlider?: boolean;
  showMultiSubmit?: boolean;
  canSubmitMulti?: boolean;
  showCustomInput?: boolean;
  canSendCustom?: boolean;
  showUseDefaults?: boolean;
  optionsSlot?: React.ReactNode;
  onSliderChanged?: (value: string) => void;
  sliderChangedDisabled?: boolean;
  onSliderApplied?: () => void;
  sliderAppliedDisabled?: boolean;
  onMultiSubmitted?: () => void;
  multiSubmittedDisabled?: boolean;
  onCustomInput?: (value: string) => void;
  customInputDisabled?: boolean;
  onCustomSubmitted?: () => void;
  customSubmittedDisabled?: boolean;
  onUseDefaultsClicked?: () => void;
  useDefaultsClickedDisabled?: boolean;
  ansBanner?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  applyBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  applyFoot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  card?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  customIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  customRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  defBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  defaultsFoot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  maxLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  minLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  multiFoot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  optsWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  qEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rangeIn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  readoutEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sendCustomBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  sliderEnds?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sliderRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sliderWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  subBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  subEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  supEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "ansBanner" | "answerText" | "answeredTestId" | "applyBtn" | "applyFoot" | "applyLabel" | "canApplySlider" | "canSendCustom" | "canSubmitMulti" | "card" | "children" | "className" | "customIn" | "customInputDisabled" | "customNote" | "customRow" | "customSubmittedDisabled" | "defBtn" | "defaultsFoot" | "hasSliderEnds" | "hasSubtitle" | "head" | "isAnswered" | "isSuperseded" | "maxLbl" | "minLbl" | "multiFoot" | "multiSubmitDisabled" | "multiSubmittedDisabled" | "onCustomInput" | "onCustomSubmitted" | "onMultiSubmitted" | "onSliderApplied" | "onSliderChanged" | "onUseDefaultsClicked" | "optionsSlot" | "optsWrap" | "pcStyle" | "qEl" | "question" | "rangeIn" | "readoutEl" | "sendCustomBtn" | "sendCustomDisabled" | "showCustomInput" | "showMultiSubmit" | "showOptions" | "showSlider" | "showUseDefaults" | "sliderAppliedDisabled" | "sliderChangedDisabled" | "sliderEnds" | "sliderMax" | "sliderMaxLabel" | "sliderMin" | "sliderMinLabel" | "sliderReadout" | "sliderRow" | "sliderStep" | "sliderValueStr" | "sliderWrap" | "style" | "subBtn" | "subEl" | "submitLabel" | "subtitle" | "supEl" | "testId" | "useDefaultsClickedDisabled"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RichPromptCard = React.forwardRef<HTMLElement, BaseRichPromptCardProps>(function _RichPromptCard(props, ref) {
  const _ansBannerTag = (props.ansBanner?.as ?? "div") as React.ElementType;
  const _applyBtnTag = (props.applyBtn?.as ?? "button") as React.ElementType;
  const _applyFootTag = (props.applyFoot?.as ?? "div") as React.ElementType;
  const _cardTag = (props.card?.as ?? "div") as React.ElementType;
  const _customInTag = (props.customIn?.as ?? "input") as React.ElementType;
  const _customRowTag = (props.customRow?.as ?? "div") as React.ElementType;
  const _defBtnTag = (props.defBtn?.as ?? "button") as React.ElementType;
  const _defaultsFootTag = (props.defaultsFoot?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _maxLblTag = (props.maxLbl?.as ?? "span") as React.ElementType;
  const _minLblTag = (props.minLbl?.as ?? "span") as React.ElementType;
  const _multiFootTag = (props.multiFoot?.as ?? "div") as React.ElementType;
  const _optsWrapTag = (props.optsWrap?.as ?? "div") as React.ElementType;
  const _qElTag = (props.qEl?.as ?? "div") as React.ElementType;
  const _rangeInTag = (props.rangeIn?.as ?? "input") as React.ElementType;
  const _readoutElTag = (props.readoutEl?.as ?? "span") as React.ElementType;
  const _sendCustomBtnTag = (props.sendCustomBtn?.as ?? "button") as React.ElementType;
  const _sliderEndsTag = (props.sliderEnds?.as ?? "div") as React.ElementType;
  const _sliderRowTag = (props.sliderRow?.as ?? "div") as React.ElementType;
  const _sliderWrapTag = (props.sliderWrap?.as ?? "div") as React.ElementType;
  const _subBtnTag = (props.subBtn?.as ?? "button") as React.ElementType;
  const _subElTag = (props.subEl?.as ?? "div") as React.ElementType;
  const _supElTag = (props.supEl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_RichPromptCard_div_9a32dc10_0", props.isSuperseded ? "v-isSuperseded" : "", props.hasSubtitle ? "v-hasSubtitle" : "", props.isAnswered ? "v-isAnswered" : "", props.showOptions ? "v-showOptions" : "", props.showSlider ? "v-showSlider" : "", props.hasSliderEnds ? "v-hasSliderEnds" : "", props.canApplySlider ? "v-canApplySlider" : "", props.showMultiSubmit ? "v-showMultiSubmit" : "", props.canSubmitMulti ? "v-canSubmitMulti" : "", props.showCustomInput ? "v-showCustomInput" : "", props.canSendCustom ? "v-canSendCustom" : "", props.showUseDefaults ? "v-showUseDefaults" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.card?.className, props.className].filter(Boolean).join(" ");
  return (
    <_cardTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "ansBanner", "answerText", "answeredTestId", "applyBtn", "applyFoot", "applyLabel", "canApplySlider", "canSendCustom", "canSubmitMulti", "card", "children", "className", "customIn", "customInputDisabled", "customNote", "customRow", "customSubmittedDisabled", "defBtn", "defaultsFoot", "hasSliderEnds", "hasSubtitle", "head", "isAnswered", "isSuperseded", "maxLbl", "minLbl", "multiFoot", "multiSubmitDisabled", "multiSubmittedDisabled", "onCustomInput", "onCustomSubmitted", "onMultiSubmitted", "onSliderApplied", "onSliderChanged", "onUseDefaultsClicked", "optionsSlot", "optsWrap", "pcStyle", "qEl", "question", "rangeIn", "readoutEl", "sendCustomBtn", "sendCustomDisabled", "showCustomInput", "showMultiSubmit", "showOptions", "showSlider", "showUseDefaults", "sliderAppliedDisabled", "sliderChangedDisabled", "sliderEnds", "sliderMax", "sliderMaxLabel", "sliderMin", "sliderMinLabel", "sliderReadout", "sliderRow", "sliderStep", "sliderValueStr", "sliderWrap", "style", "subBtn", "subEl", "submitLabel", "subtitle", "supEl", "testId", "useDefaultsClickedDisabled"])} {..._omit(props.card as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.card?.style, ...props.style }}>
      {props.card?.children !== undefined ? props.card.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_div_0943d41d_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_qElTag {..._omit(props.qEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_div_43ab3516_0", props.qEl?.className].filter(Boolean).join(" ")}>
              {props.qEl?.children !== undefined ? props.qEl.children : (<>
                {props.question ?? ""}
              </>)}
            </_qElTag>
            <_supElTag {..._omit(props.supEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_span_06b6be96_0", props.supEl?.className].filter(Boolean).join(" ")}>
              {props.supEl?.children !== undefined ? props.supEl.children : (<>
                Superseded
              </>)}
            </_supElTag>
          </>)}
        </_headTag>
        <_subElTag {..._omit(props.subEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_div_442c15b2_0", props.subEl?.className].filter(Boolean).join(" ")}>
          {props.subEl?.children !== undefined ? props.subEl.children : (<>
            {props.subtitle ?? ""}
          </>)}
        </_subElTag>
        <_ansBannerTag data-testid={props.answeredTestId ?? ""} {..._omit(props.ansBanner as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_div_c4ff338f_0", props.ansBanner?.className].filter(Boolean).join(" ")}>
          {props.ansBanner?.children !== undefined ? props.ansBanner.children : (<>
            {props.answerText ?? ""}
          </>)}
        </_ansBannerTag>
        <_optsWrapTag {..._omit(props.optsWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_div_b01198d5_0", props.optsWrap?.className].filter(Boolean).join(" ")}>
          {props.optsWrap?.children !== undefined ? props.optsWrap.children : (<>
            {props.optionsSlot}
          </>)}
        </_optsWrapTag>
        <_sliderWrapTag {..._omit(props.sliderWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_div_28082c9a_0", props.sliderWrap?.className].filter(Boolean).join(" ")}>
          {props.sliderWrap?.children !== undefined ? props.sliderWrap.children : (<>
            <_sliderRowTag {..._omit(props.sliderRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_div_244e7303_0", props.sliderRow?.className].filter(Boolean).join(" ")}>
              {props.sliderRow?.children !== undefined ? props.sliderRow.children : (<>
                <_rangeInTag max={props.sliderMax ?? "100"} min={props.sliderMin ?? "0"} step={props.sliderStep ?? "1"} type="range" value={props.sliderValueStr ?? "0"} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.sliderChangedDisabled) props.onSliderChanged?.(e.currentTarget.value); }} disabled={Boolean(props.sliderChangedDisabled)} {..._omit(props.rangeIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RichPromptCard_input_27a782f9_0", props.rangeIn?.className].filter(Boolean).join(" ")} />
                <_readoutElTag {..._omit(props.readoutEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_span_dc113306_0", props.readoutEl?.className].filter(Boolean).join(" ")}>
                  {props.readoutEl?.children !== undefined ? props.readoutEl.children : (<>
                    {props.sliderReadout ?? "0"}
                  </>)}
                </_readoutElTag>
              </>)}
            </_sliderRowTag>
            <_sliderEndsTag {..._omit(props.sliderEnds as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_div_23ac1713_0", props.sliderEnds?.className].filter(Boolean).join(" ")}>
              {props.sliderEnds?.children !== undefined ? props.sliderEnds.children : (<>
                <_minLblTag {..._omit(props.minLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_span_b2dde53c_0", props.minLbl?.className].filter(Boolean).join(" ")}>
                  {props.minLbl?.children !== undefined ? props.minLbl.children : (<>
                    {props.sliderMinLabel ?? ""}
                  </>)}
                </_minLblTag>
                <_maxLblTag {..._omit(props.maxLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_span_8b21c4d2_0", props.maxLbl?.className].filter(Boolean).join(" ")}>
                  {props.maxLbl?.children !== undefined ? props.maxLbl.children : (<>
                    {props.sliderMaxLabel ?? ""}
                  </>)}
                </_maxLblTag>
              </>)}
            </_sliderEndsTag>
            <_applyFootTag {..._omit(props.applyFoot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_div_6a766b90_0", props.applyFoot?.className].filter(Boolean).join(" ")}>
              {props.applyFoot?.children !== undefined ? props.applyFoot.children : (<>
                <_applyBtnTag type="button" onClick={() => { if (!props.sliderAppliedDisabled) props.onSliderApplied?.(); }} disabled={Boolean(props.sliderAppliedDisabled)} {..._omit(props.applyBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_button_8aac66a4_0", props.applyBtn?.className].filter(Boolean).join(" ")}>
                  {props.applyBtn?.children !== undefined ? props.applyBtn.children : (<>
                    {props.applyLabel ?? "Apply"}
                  </>)}
                </_applyBtnTag>
              </>)}
            </_applyFootTag>
          </>)}
        </_sliderWrapTag>
        <_multiFootTag {..._omit(props.multiFoot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_div_91e26c64_0", props.multiFoot?.className].filter(Boolean).join(" ")}>
          {props.multiFoot?.children !== undefined ? props.multiFoot.children : (<>
            <_subBtnTag disabled={Boolean(props.multiSubmitDisabled ?? true) || Boolean(props.multiSubmittedDisabled)} type="button" onClick={() => { if (!props.multiSubmittedDisabled) props.onMultiSubmitted?.(); }} {..._omit(props.subBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_button_0eee8086_0", props.subBtn?.className].filter(Boolean).join(" ")}>
              {props.subBtn?.children !== undefined ? props.subBtn.children : (<>
                {props.submitLabel ?? "Submit"}
              </>)}
            </_subBtnTag>
          </>)}
        </_multiFootTag>
        <_customRowTag {..._omit(props.customRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_div_5ba847b0_0", props.customRow?.className].filter(Boolean).join(" ")}>
          {props.customRow?.children !== undefined ? props.customRow.children : (<>
            <_customInTag placeholder="Or describe your own…" type="text" value={props.customNote ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!props.customInputDisabled) props.onCustomInput?.(e.currentTarget.value); }} disabled={Boolean(props.customInputDisabled && props.customSubmittedDisabled)} {..._omit(props.customIn as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RichPromptCard_input_4d54adc7_0", props.customIn?.className].filter(Boolean).join(" ")} />
            <_sendCustomBtnTag disabled={Boolean(props.sendCustomDisabled ?? true) || Boolean(props.customSubmittedDisabled)} type="button" onClick={() => { if (!props.customSubmittedDisabled) props.onCustomSubmitted?.(); }} {..._omit(props.sendCustomBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_button_35f07fc6_0", props.sendCustomBtn?.className].filter(Boolean).join(" ")}>
              {props.sendCustomBtn?.children !== undefined ? props.sendCustomBtn.children : (<>
                Send
              </>)}
            </_sendCustomBtnTag>
          </>)}
        </_customRowTag>
        <_defaultsFootTag {..._omit(props.defaultsFoot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_div_a2ddb2ad_0", props.defaultsFoot?.className].filter(Boolean).join(" ")}>
          {props.defaultsFoot?.children !== undefined ? props.defaultsFoot.children : (<>
            <_defBtnTag type="button" onClick={() => { if (!props.useDefaultsClickedDisabled) props.onUseDefaultsClicked?.(); }} disabled={Boolean(props.useDefaultsClickedDisabled)} {..._omit(props.defBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichPromptCard_button_c6b26253_0", props.defBtn?.className].filter(Boolean).join(" ")}>
              {props.defBtn?.children !== undefined ? props.defBtn.children : (<>
                Use defaults
              </>)}
            </_defBtnTag>
          </>)}
        </_defaultsFootTag>
      </>)}
    </_cardTag>
  );
});

export type RichPromptCardProps = BaseRichPromptCardProps;
export const RichPromptCard = React.memo(_RichPromptCard);

export type BaseRichGalleryItemCardProps = {
  testId?: string;
  label?: string;
  detail?: string;
  imageUrl?: string;
  disabled?: boolean;
  selected?: boolean;
  hasImage?: boolean;
  hasDetail?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  btn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  chkEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  detEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lblEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  thumb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "btn" | "children" | "chkEl" | "className" | "clickedDisabled" | "detEl" | "detail" | "disabled" | "hasDetail" | "hasImage" | "head" | "imageUrl" | "label" | "lblEl" | "onClicked" | "pcStyle" | "selected" | "style" | "testId" | "thumb"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RichGalleryItemCard = React.forwardRef<HTMLButtonElement, BaseRichGalleryItemCardProps>(function _RichGalleryItemCard(props, ref) {
  const _btnTag = (props.btn?.as ?? "button") as React.ElementType;
  const _chkElTag = (props.chkEl?.as ?? "span") as React.ElementType;
  const _detElTag = (props.detEl?.as ?? "span") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _lblElTag = (props.lblEl?.as ?? "span") as React.ElementType;
  const _thumbTag = (props.thumb?.as ?? "img") as React.ElementType;
  const rootClasses = ["_pc_RichGalleryItemCard_button_8d7e83c0_0", props.selected ? "v-selected" : "", props.hasImage ? "v-hasImage" : "", props.hasDetail ? "v-hasDetail" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.btn?.className, props.className].filter(Boolean).join(" ");
  return (
    <_btnTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} disabled={Boolean(props.disabled ?? false) || Boolean(props.clickedDisabled)} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "btn", "children", "chkEl", "className", "clickedDisabled", "detEl", "detail", "disabled", "hasDetail", "hasImage", "head", "imageUrl", "label", "lblEl", "onClicked", "pcStyle", "selected", "style", "testId", "thumb"])} {..._omit(props.btn as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.btn?.style, ...props.style }}>
      {props.btn?.children !== undefined ? props.btn.children : (<>
        <_thumbTag alt={props.label ?? ""} src={props.imageUrl ?? ""} {..._omit(props.thumb as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RichGalleryItemCard_img_a4e50643_0", props.thumb?.className].filter(Boolean).join(" ")} />
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichGalleryItemCard_div_895f33df_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_lblElTag {..._omit(props.lblEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichGalleryItemCard_span_73dbafa1_0", props.lblEl?.className].filter(Boolean).join(" ")}>
              {props.lblEl?.children !== undefined ? props.lblEl.children : (<>
                {props.label ?? ""}
              </>)}
            </_lblElTag>
            <_chkElTag {..._omit(props.chkEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichGalleryItemCard_span_431b18f3_0", props.chkEl?.className].filter(Boolean).join(" ")}>
              {props.chkEl?.children !== undefined ? props.chkEl.children : (<>
                <icons.IconCheck $$scopeClassName="_pc_inst_2887d2f0_0" size="xs" />
              </>)}
            </_chkElTag>
          </>)}
        </_headTag>
        <_detElTag {..._omit(props.detEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichGalleryItemCard_span_ce79578e_0", props.detEl?.className].filter(Boolean).join(" ")}>
          {props.detEl?.children !== undefined ? props.detEl.children : (<>
            {props.detail ?? ""}
          </>)}
        </_detElTag>
      </>)}
    </_btnTag>
  );
});

export type RichGalleryItemCardProps = BaseRichGalleryItemCardProps;
export const RichGalleryItemCard = React.memo(_RichGalleryItemCard);

export type BaseRichGalleryCardProps = {
  testId?: string;
  title?: string;
  hasTitle?: boolean;
  itemsSlot?: React.ReactNode;
  grid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  wrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "grid" | "hasTitle" | "itemsSlot" | "pcStyle" | "style" | "testId" | "title" | "titleEl" | "wrap"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RichGalleryCard = React.forwardRef<HTMLElement, BaseRichGalleryCardProps>(function _RichGalleryCard(props, ref) {
  const _gridTag = (props.grid?.as ?? "div") as React.ElementType;
  const _titleElTag = (props.titleEl?.as ?? "div") as React.ElementType;
  const _wrapTag = (props.wrap?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_RichGalleryCard_div_15d7b0a0_0", props.hasTitle ? "v-hasTitle" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.wrap?.className, props.className].filter(Boolean).join(" ");
  return (
    <_wrapTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "grid", "hasTitle", "itemsSlot", "pcStyle", "style", "testId", "title", "titleEl", "wrap"])} {..._omit(props.wrap as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.wrap?.style, ...props.style }}>
      {props.wrap?.children !== undefined ? props.wrap.children : (<>
        <_titleElTag {..._omit(props.titleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichGalleryCard_div_3d2ff9d9_0", props.titleEl?.className].filter(Boolean).join(" ")}>
          {props.titleEl?.children !== undefined ? props.titleEl.children : (<>
            {props.title ?? ""}
          </>)}
        </_titleElTag>
        <_gridTag {..._omit(props.grid as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichGalleryCard_div_c9ce49be_0", props.grid?.className].filter(Boolean).join(" ")}>
          {props.grid?.children !== undefined ? props.grid.children : (<>
            {props.itemsSlot}
          </>)}
        </_gridTag>
      </>)}
    </_wrapTag>
  );
});

export type RichGalleryCardProps = BaseRichGalleryCardProps;
export const RichGalleryCard = React.memo(_RichGalleryCard);

export type BaseRichFilmstripFrameItemProps = {
  name?: string;
  imageUrl?: string;
  detailText?: string;
  hasImage?: boolean;
  fallback?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  thumb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  wrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "detailText" | "fallback" | "hasImage" | "imageUrl" | "name" | "pcStyle" | "style" | "thumb" | "wrap"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RichFilmstripFrameItem = React.forwardRef<HTMLElement, BaseRichFilmstripFrameItemProps>(function _RichFilmstripFrameItem(props, ref) {
  const _fallbackTag = (props.fallback?.as ?? "div") as React.ElementType;
  const _thumbTag = (props.thumb?.as ?? "img") as React.ElementType;
  const _wrapTag = (props.wrap?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_RichFilmstripFrameItem_div_29412dd0_0", props.hasImage ? "v-hasImage" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.wrap?.className, props.className].filter(Boolean).join(" ");
  return (
    <_wrapTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "detailText", "fallback", "hasImage", "imageUrl", "name", "pcStyle", "style", "thumb", "wrap"])} {..._omit(props.wrap as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.wrap?.style, ...props.style }}>
      {props.wrap?.children !== undefined ? props.wrap.children : (<>
        <_thumbTag alt={props.name ?? ""} src={props.imageUrl ?? ""} {..._omit(props.thumb as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RichFilmstripFrameItem_img_7d1575d2_0", props.thumb?.className].filter(Boolean).join(" ")} />
        <_fallbackTag {..._omit(props.fallback as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichFilmstripFrameItem_div_96aed87c_0", props.fallback?.className].filter(Boolean).join(" ")}>
          {props.fallback?.children !== undefined ? props.fallback.children : (<>
            {props.name ?? ""}
          </>)}
        </_fallbackTag>
      </>)}
    </_wrapTag>
  );
});

export type RichFilmstripFrameItemProps = BaseRichFilmstripFrameItemProps;
export const RichFilmstripFrameItem = React.memo(_RichFilmstripFrameItem);

export type BaseRichFilmstripCardProps = {
  testId?: string;
  title?: string;
  hasTitle?: boolean;
  framesSlot?: React.ReactNode;
  strip?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  wrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "framesSlot" | "hasTitle" | "pcStyle" | "strip" | "style" | "testId" | "title" | "titleEl" | "wrap"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RichFilmstripCard = React.forwardRef<HTMLElement, BaseRichFilmstripCardProps>(function _RichFilmstripCard(props, ref) {
  const _stripTag = (props.strip?.as ?? "div") as React.ElementType;
  const _titleElTag = (props.titleEl?.as ?? "span") as React.ElementType;
  const _wrapTag = (props.wrap?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_RichFilmstripCard_div_e4c08a56_0", props.hasTitle ? "v-hasTitle" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.wrap?.className, props.className].filter(Boolean).join(" ");
  return (
    <_wrapTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "framesSlot", "hasTitle", "pcStyle", "strip", "style", "testId", "title", "titleEl", "wrap"])} {..._omit(props.wrap as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.wrap?.style, ...props.style }}>
      {props.wrap?.children !== undefined ? props.wrap.children : (<>
        <_titleElTag {..._omit(props.titleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichFilmstripCard_span_8195d7ba_0", props.titleEl?.className].filter(Boolean).join(" ")}>
          {props.titleEl?.children !== undefined ? props.titleEl.children : (<>
            {props.title ?? ""}
          </>)}
        </_titleElTag>
        <_stripTag {..._omit(props.strip as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichFilmstripCard_div_b4ca54fc_0", props.strip?.className].filter(Boolean).join(" ")}>
          {props.strip?.children !== undefined ? props.strip.children : (<>
            {props.framesSlot}
          </>)}
        </_stripTag>
      </>)}
    </_wrapTag>
  );
});

export type RichFilmstripCardProps = BaseRichFilmstripCardProps;
export const RichFilmstripCard = React.memo(_RichFilmstripCard);

export type BaseRichDoodleCardProps = {
  testId?: string;
  title?: string;
  metaText?: string;
  blobUrl?: string;
  hasMeta?: boolean;
  hasBlobUrl?: boolean;
  hasSvg?: boolean;
  svgSlot?: React.ReactNode;
  card?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  imgEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  metaEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  svgHost?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "blobUrl" | "card" | "children" | "className" | "hasBlobUrl" | "hasMeta" | "hasSvg" | "head" | "imgEl" | "metaEl" | "metaText" | "pcStyle" | "style" | "svgHost" | "svgSlot" | "testId" | "title" | "titleEl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RichDoodleCard = React.forwardRef<HTMLElement, BaseRichDoodleCardProps>(function _RichDoodleCard(props, ref) {
  const _cardTag = (props.card?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _imgElTag = (props.imgEl?.as ?? "img") as React.ElementType;
  const _metaElTag = (props.metaEl?.as ?? "span") as React.ElementType;
  const _svgHostTag = (props.svgHost?.as ?? "div") as React.ElementType;
  const _titleElTag = (props.titleEl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_RichDoodleCard_div_bb7f8e7f_0", props.hasMeta ? "v-hasMeta" : "", props.hasBlobUrl ? "v-hasBlobUrl" : "", props.hasSvg ? "v-hasSvg" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.card?.className, props.className].filter(Boolean).join(" ");
  return (
    <_cardTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "blobUrl", "card", "children", "className", "hasBlobUrl", "hasMeta", "hasSvg", "head", "imgEl", "metaEl", "metaText", "pcStyle", "style", "svgHost", "svgSlot", "testId", "title", "titleEl"])} {..._omit(props.card as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.card?.style, ...props.style }}>
      {props.card?.children !== undefined ? props.card.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichDoodleCard_div_4379d378_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_titleElTag {..._omit(props.titleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichDoodleCard_span_91699dfb_0", props.titleEl?.className].filter(Boolean).join(" ")}>
              {props.titleEl?.children !== undefined ? props.titleEl.children : (<>
                {props.title ?? "Canvas Doodle"}
              </>)}
            </_titleElTag>
            <_metaElTag {..._omit(props.metaEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichDoodleCard_span_377d4c20_0", props.metaEl?.className].filter(Boolean).join(" ")}>
              {props.metaEl?.children !== undefined ? props.metaEl.children : (<>
                {props.metaText ?? ""}
              </>)}
            </_metaElTag>
          </>)}
        </_headTag>
        <_imgElTag alt={props.title ?? "Canvas Doodle"} src={props.blobUrl ?? ""} {..._omit(props.imgEl as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_RichDoodleCard_img_f08a4510_0", props.imgEl?.className].filter(Boolean).join(" ")} />
        <_svgHostTag {..._omit(props.svgHost as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_RichDoodleCard_div_fca1288e_0", props.svgHost?.className].filter(Boolean).join(" ")}>
          {props.svgHost?.children !== undefined ? props.svgHost.children : (<>
            {props.svgSlot}
          </>)}
        </_svgHostTag>
      </>)}
    </_cardTag>
  );
});

export type RichDoodleCardProps = BaseRichDoodleCardProps;
export const RichDoodleCard = React.memo(_RichDoodleCard);

export type BaseRichReactionBtnProps = {
  label?: string;
  testId?: string;
  title?: string;
  disabled?: boolean;
  isQuick?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  btn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "btn" | "children" | "className" | "clickedDisabled" | "disabled" | "isQuick" | "label" | "onClicked" | "pcStyle" | "style" | "testId" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RichReactionBtn = React.forwardRef<HTMLButtonElement, BaseRichReactionBtnProps>(function _RichReactionBtn(props, ref) {
  const _btnTag = (props.btn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_RichReactionBtn_button_9fffd89a_0", props.isQuick ? "v-isQuick" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.btn?.className, props.className].filter(Boolean).join(" ");
  return (
    <_btnTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} disabled={Boolean(props.disabled ?? false) || Boolean(props.clickedDisabled)} title={props.title ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "btn", "children", "className", "clickedDisabled", "disabled", "isQuick", "label", "onClicked", "pcStyle", "style", "testId", "title"])} {..._omit(props.btn as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.btn?.style, ...props.style }}>
      {props.btn?.children !== undefined ? props.btn.children : (<>
        {props.label ?? ""}
      </>)}
    </_btnTag>
  );
});

export type RichReactionBtnProps = BaseRichReactionBtnProps;
export const RichReactionBtn = React.memo(_RichReactionBtn);

export type BaseRichReactionsBarProps = {
  testId?: string;
  pillsSlot?: React.ReactNode;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "pillsSlot" | "row" | "style" | "testId"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _RichReactionsBar = React.forwardRef<HTMLElement, BaseRichReactionsBarProps>(function _RichReactionsBar(props, ref) {
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_RichReactionsBar_div_32ab5185_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} data-testid={props.testId ?? ""} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "pillsSlot", "row", "style", "testId"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        {props.pillsSlot}
      </>)}
    </_rowTag>
  );
});

export type RichReactionsBarProps = BaseRichReactionsBarProps;
export const RichReactionsBar = React.memo(_RichReactionsBar);

export type BaseChatSourceChipProps = {
  filename?: string;
  thumbUrl?: string;
  hasThumb?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  chip?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  iconEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  nameEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  thumb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "chip" | "className" | "clickedDisabled" | "filename" | "hasThumb" | "iconEl" | "nameEl" | "onClicked" | "pcStyle" | "style" | "thumb" | "thumbUrl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ChatSourceChip = React.forwardRef<HTMLButtonElement, BaseChatSourceChipProps>(function _ChatSourceChip(props, ref) {
  const _chipTag = (props.chip?.as ?? "button") as React.ElementType;
  const _iconElTag = (props.iconEl?.as ?? "span") as React.ElementType;
  const _nameElTag = (props.nameEl?.as ?? "span") as React.ElementType;
  const _thumbTag = (props.thumb?.as ?? "img") as React.ElementType;
  const rootClasses = ["_pc_ChatSourceChip_button_86b43fe8_0", props.hasThumb ? "v-hasThumb" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.chip?.className, props.className].filter(Boolean).join(" ");
  return (
    <_chipTag ref={ref as React.Ref<never>} title={props.filename ?? ""} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "chip", "className", "clickedDisabled", "filename", "hasThumb", "iconEl", "nameEl", "onClicked", "pcStyle", "style", "thumb", "thumbUrl"])} {..._omit(props.chip as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.chip?.style, ...props.style }}>
      {props.chip?.children !== undefined ? props.chip.children : (<>
        <_thumbTag alt={props.filename ?? ""} src={props.thumbUrl ?? ""} {..._omit(props.thumb as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ChatSourceChip_img_a331a493_0", props.thumb?.className].filter(Boolean).join(" ")} />
        <_iconElTag {..._omit(props.iconEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatSourceChip_span_a8dd4fba_0", props.iconEl?.className].filter(Boolean).join(" ")}>
          {props.iconEl?.children !== undefined ? props.iconEl.children : (<>
            <icons.IconFile $$scopeClassName="_pc_inst_e7640ed0_0" size="xs" />
          </>)}
        </_iconElTag>
        <_nameElTag {..._omit(props.nameEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatSourceChip_span_65da12b4_0", props.nameEl?.className].filter(Boolean).join(" ")}>
          {props.nameEl?.children !== undefined ? props.nameEl.children : (<>
            {props.filename ?? ""}
          </>)}
        </_nameElTag>
      </>)}
    </_chipTag>
  );
});

export type ChatSourceChipProps = BaseChatSourceChipProps;
export const ChatSourceChip = React.memo(_ChatSourceChip);

export type BaseChatProposalRowProps = {
  badge?: string;
  label?: string;
  rationale?: string;
  diffSummary?: string;
  active?: boolean;
  hasBadge?: boolean;
  hasRationale?: boolean;
  hasDiff?: boolean;
  onPreviewClicked?: () => void;
  previewClickedDisabled?: boolean;
  onKeepClicked?: () => void;
  keepClickedDisabled?: boolean;
  badgeEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  diffEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  keepBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  lblEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  previewBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  ratEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  titleLine?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "badge" | "badgeEl" | "children" | "className" | "diffEl" | "diffSummary" | "hasBadge" | "hasDiff" | "hasRationale" | "keepBtn" | "keepClickedDisabled" | "label" | "lblEl" | "onKeepClicked" | "onPreviewClicked" | "pcStyle" | "previewBtn" | "previewClickedDisabled" | "ratEl" | "rationale" | "row" | "style" | "titleLine"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ChatProposalRow = React.forwardRef<HTMLElement, BaseChatProposalRowProps>(function _ChatProposalRow(props, ref) {
  const _badgeElTag = (props.badgeEl?.as ?? "span") as React.ElementType;
  const _diffElTag = (props.diffEl?.as ?? "span") as React.ElementType;
  const _keepBtnTag = (props.keepBtn?.as ?? "button") as React.ElementType;
  const _lblElTag = (props.lblEl?.as ?? "span") as React.ElementType;
  const _previewBtnTag = (props.previewBtn?.as ?? "button") as React.ElementType;
  const _ratElTag = (props.ratEl?.as ?? "span") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const _titleLineTag = (props.titleLine?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_ChatProposalRow_div_f71c8f96_0", props.active ? "v-active" : "", props.hasBadge ? "v-hasBadge" : "", props.hasRationale ? "v-hasRationale" : "", props.hasDiff ? "v-hasDiff" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "badge", "badgeEl", "children", "className", "diffEl", "diffSummary", "hasBadge", "hasDiff", "hasRationale", "keepBtn", "keepClickedDisabled", "label", "lblEl", "onKeepClicked", "onPreviewClicked", "pcStyle", "previewBtn", "previewClickedDisabled", "ratEl", "rationale", "row", "style", "titleLine"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <_previewBtnTag type="button" onClick={() => { if (!props.previewClickedDisabled) props.onPreviewClicked?.(); }} disabled={Boolean(props.previewClickedDisabled)} {..._omit(props.previewBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatProposalRow_button_2423255f_0", props.previewBtn?.className].filter(Boolean).join(" ")}>
          {props.previewBtn?.children !== undefined ? props.previewBtn.children : (<>
            <_titleLineTag {..._omit(props.titleLine as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatProposalRow_div_efb849e9_0", props.titleLine?.className].filter(Boolean).join(" ")}>
              {props.titleLine?.children !== undefined ? props.titleLine.children : (<>
                <_badgeElTag {..._omit(props.badgeEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatProposalRow_span_6cc5abca_0", props.badgeEl?.className].filter(Boolean).join(" ")}>
                  {props.badgeEl?.children !== undefined ? props.badgeEl.children : (<>
                    {props.badge ?? ""}
                  </>)}
                </_badgeElTag>
                <_lblElTag {..._omit(props.lblEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatProposalRow_span_7e86521b_0", props.lblEl?.className].filter(Boolean).join(" ")}>
                  {props.lblEl?.children !== undefined ? props.lblEl.children : (<>
                    {props.label ?? ""}
                  </>)}
                </_lblElTag>
              </>)}
            </_titleLineTag>
            <_ratElTag {..._omit(props.ratEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatProposalRow_span_2dd199da_0", props.ratEl?.className].filter(Boolean).join(" ")}>
              {props.ratEl?.children !== undefined ? props.ratEl.children : (<>
                {props.rationale ?? ""}
              </>)}
            </_ratElTag>
            <_diffElTag {..._omit(props.diffEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatProposalRow_span_6a04dd4e_0", props.diffEl?.className].filter(Boolean).join(" ")}>
              {props.diffEl?.children !== undefined ? props.diffEl.children : (<>
                {props.diffSummary ?? ""}
              </>)}
            </_diffElTag>
          </>)}
        </_previewBtnTag>
        <_keepBtnTag type="button" onClick={() => { if (!props.keepClickedDisabled) props.onKeepClicked?.(); }} disabled={Boolean(props.keepClickedDisabled)} {..._omit(props.keepBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatProposalRow_button_0423ec9e_0", props.keepBtn?.className].filter(Boolean).join(" ")}>
          {props.keepBtn?.children !== undefined ? props.keepBtn.children : (<>
            Keep
          </>)}
        </_keepBtnTag>
      </>)}
    </_rowTag>
  );
});

export type ChatProposalRowProps = BaseChatProposalRowProps;
export const ChatProposalRow = React.memo(_ChatProposalRow);

export type BaseChatAgentStepItemRowProps = {
  label?: string;
  ok?: boolean;
  errIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  okIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  row?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "errIcon" | "label" | "lbl" | "ok" | "okIcon" | "pcStyle" | "row" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ChatAgentStepItemRow = React.forwardRef<HTMLElement, BaseChatAgentStepItemRowProps>(function _ChatAgentStepItemRow(props, ref) {
  const _errIconTag = (props.errIcon?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _okIconTag = (props.okIcon?.as ?? "span") as React.ElementType;
  const _rowTag = (props.row?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_ChatAgentStepItemRow_div_3fb93642_0", props.ok ? "v-ok" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.row?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rowTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "errIcon", "label", "lbl", "ok", "okIcon", "pcStyle", "row", "style"])} {..._omit(props.row as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.row?.style, ...props.style }}>
      {props.row?.children !== undefined ? props.row.children : (<>
        <_okIconTag {..._omit(props.okIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatAgentStepItemRow_span_dda06e5b_0", props.okIcon?.className].filter(Boolean).join(" ")}>
          {props.okIcon?.children !== undefined ? props.okIcon.children : (<>
            <icons.IconCheck $$scopeClassName="_pc_inst_a1639173_0" size="xs" />
          </>)}
        </_okIconTag>
        <_errIconTag {..._omit(props.errIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatAgentStepItemRow_span_ed593882_0", props.errIcon?.className].filter(Boolean).join(" ")}>
          {props.errIcon?.children !== undefined ? props.errIcon.children : (<>
            <icons.IconClose $$scopeClassName="_pc_inst_2316e83c_0" size="xs" />
          </>)}
        </_errIconTag>
        <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatAgentStepItemRow_span_1f4910f6_0", props.lbl?.className].filter(Boolean).join(" ")}>
          {props.lbl?.children !== undefined ? props.lbl.children : (<>
            {props.label ?? ""}
          </>)}
        </_lblTag>
      </>)}
    </_rowTag>
  );
});

export type ChatAgentStepItemRowProps = BaseChatAgentStepItemRowProps;
export const ChatAgentStepItemRow = React.memo(_ChatAgentStepItemRow);

export type BaseChatChoiceCardProps = {
  label?: string;
  url?: string;
  pickTestId?: string;
  expandTestId?: string;
  selected?: boolean;
  hasUrl?: boolean;
  canExpand?: boolean;
  onPickClicked?: () => void;
  pickClickedDisabled?: boolean;
  onExpandClicked?: () => void;
  expandClickedDisabled?: boolean;
  expBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  footRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  imgEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  lblEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pickBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  selChk?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  wrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "canExpand" | "children" | "className" | "expBtn" | "expandClickedDisabled" | "expandTestId" | "footRow" | "hasUrl" | "imgEl" | "label" | "lblEl" | "onExpandClicked" | "onPickClicked" | "pcStyle" | "pickBtn" | "pickClickedDisabled" | "pickTestId" | "selChk" | "selected" | "style" | "url" | "wrap"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ChatChoiceCard = React.forwardRef<HTMLElement, BaseChatChoiceCardProps>(function _ChatChoiceCard(props, ref) {
  const _expBtnTag = (props.expBtn?.as ?? "button") as React.ElementType;
  const _footRowTag = (props.footRow?.as ?? "div") as React.ElementType;
  const _imgElTag = (props.imgEl?.as ?? "img") as React.ElementType;
  const _lblElTag = (props.lblEl?.as ?? "span") as React.ElementType;
  const _pickBtnTag = (props.pickBtn?.as ?? "button") as React.ElementType;
  const _selChkTag = (props.selChk?.as ?? "span") as React.ElementType;
  const _wrapTag = (props.wrap?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_ChatChoiceCard_div_e827e0ff_0", props.selected ? "v-selected" : "", props.hasUrl ? "v-hasUrl" : "", props.canExpand ? "v-canExpand" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.wrap?.className, props.className].filter(Boolean).join(" ");
  return (
    <_wrapTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "canExpand", "children", "className", "expBtn", "expandClickedDisabled", "expandTestId", "footRow", "hasUrl", "imgEl", "label", "lblEl", "onExpandClicked", "onPickClicked", "pcStyle", "pickBtn", "pickClickedDisabled", "pickTestId", "selChk", "selected", "style", "url", "wrap"])} {..._omit(props.wrap as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.wrap?.style, ...props.style }}>
      {props.wrap?.children !== undefined ? props.wrap.children : (<>
        <_pickBtnTag data-testid={props.pickTestId ?? ""} type="button" onClick={() => { if (!props.pickClickedDisabled) props.onPickClicked?.(); }} disabled={Boolean(props.pickClickedDisabled)} {..._omit(props.pickBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatChoiceCard_button_75c54080_0", props.pickBtn?.className].filter(Boolean).join(" ")}>
          {props.pickBtn?.children !== undefined ? props.pickBtn.children : (<>
            <_imgElTag alt={props.label ?? ""} src={props.url ?? ""} {..._omit(props.imgEl as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_ChatChoiceCard_img_c25b8770_0", props.imgEl?.className].filter(Boolean).join(" ")} />
            <_footRowTag {..._omit(props.footRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatChoiceCard_div_19f7f272_0", props.footRow?.className].filter(Boolean).join(" ")}>
              {props.footRow?.children !== undefined ? props.footRow.children : (<>
                <_lblElTag {..._omit(props.lblEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatChoiceCard_span_414a998c_0", props.lblEl?.className].filter(Boolean).join(" ")}>
                  {props.lblEl?.children !== undefined ? props.lblEl.children : (<>
                    {props.label ?? ""}
                  </>)}
                </_lblElTag>
                <_selChkTag {..._omit(props.selChk as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatChoiceCard_span_da074399_0", props.selChk?.className].filter(Boolean).join(" ")}>
                  {props.selChk?.children !== undefined ? props.selChk.children : (<>
                    <icons.IconCheck $$scopeClassName="_pc_inst_77b769e6_0" size="xs" />
                  </>)}
                </_selChkTag>
              </>)}
            </_footRowTag>
          </>)}
        </_pickBtnTag>
        <_expBtnTag aria-label="Expand preview" data-testid={props.expandTestId ?? ""} title="Expand preview" type="button" onClick={() => { if (!props.expandClickedDisabled) props.onExpandClicked?.(); }} disabled={Boolean(props.expandClickedDisabled)} {..._omit(props.expBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatChoiceCard_button_c9b008f0_0", props.expBtn?.className].filter(Boolean).join(" ")}>
          {props.expBtn?.children !== undefined ? props.expBtn.children : (<>
            <icons.IconExpand $$scopeClassName="_pc_inst_ebc2fe83_0" size="xs" />
          </>)}
        </_expBtnTag>
      </>)}
    </_wrapTag>
  );
});

export type ChatChoiceCardProps = BaseChatChoiceCardProps;
export const ChatChoiceCard = React.memo(_ChatChoiceCard);

export type BaseChatUserMessageRowProps = {
  bodyText?: string;
  richBodySlot?: React.ReactNode;
  bubble?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  wrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "bodyText" | "bubble" | "children" | "className" | "pcStyle" | "richBodySlot" | "style" | "wrap"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ChatUserMessageRow = React.forwardRef<HTMLElement, BaseChatUserMessageRowProps>(function _ChatUserMessageRow(props, ref) {
  const _bubbleTag = (props.bubble?.as ?? "div") as React.ElementType;
  const _wrapTag = (props.wrap?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_ChatUserMessageRow_div_4c7deef0_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.wrap?.className, props.className].filter(Boolean).join(" ");
  return (
    <_wrapTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "bodyText", "bubble", "children", "className", "pcStyle", "richBodySlot", "style", "wrap"])} {..._omit(props.wrap as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.wrap?.style, ...props.style }}>
      {props.wrap?.children !== undefined ? props.wrap.children : (<>
        <_bubbleTag {..._omit(props.bubble as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatUserMessageRow_div_741864da_0", props.bubble?.className].filter(Boolean).join(" ")}>
          {props.bubble?.children !== undefined ? props.bubble.children : (<>
            {props.bodyText ?? ""}
          </>)}
        </_bubbleTag>
        {props.richBodySlot}
      </>)}
    </_wrapTag>
  );
});

export type ChatUserMessageRowProps = BaseChatUserMessageRowProps;
export const ChatUserMessageRow = React.memo(_ChatUserMessageRow);

export type BaseChatReplyMessageRowProps = {
  bodyText?: string;
  stepsSummary?: string;
  isUser?: boolean;
  hasSteps?: boolean;
  hasBodyText?: boolean;
  hasChoices?: boolean;
  hasQuickReplies?: boolean;
  choicesSlot?: React.ReactNode;
  quickRepliesSlot?: React.ReactNode;
  richBodySlot?: React.ReactNode;
  stepsSlot?: React.ReactNode;
  bodyEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  card?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  choicesGrid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  qrRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  stepsDet?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sumEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "bodyEl" | "bodyText" | "card" | "children" | "choicesGrid" | "choicesSlot" | "className" | "hasBodyText" | "hasChoices" | "hasQuickReplies" | "hasSteps" | "isUser" | "pcStyle" | "qrRow" | "quickRepliesSlot" | "richBodySlot" | "stepsDet" | "stepsSlot" | "stepsSummary" | "style" | "sumEl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ChatReplyMessageRow = React.forwardRef<HTMLElement, BaseChatReplyMessageRowProps>(function _ChatReplyMessageRow(props, ref) {
  const _bodyElTag = (props.bodyEl?.as ?? "div") as React.ElementType;
  const _cardTag = (props.card?.as ?? "div") as React.ElementType;
  const _choicesGridTag = (props.choicesGrid?.as ?? "div") as React.ElementType;
  const _qrRowTag = (props.qrRow?.as ?? "div") as React.ElementType;
  const _stepsDetTag = (props.stepsDet?.as ?? "details") as React.ElementType;
  const _sumElTag = (props.sumEl?.as ?? "summary") as React.ElementType;
  const rootClasses = ["_pc_ChatReplyMessageRow_div_7eeab12f_0", props.isUser ? "v-isUser" : "", props.hasSteps ? "v-hasSteps" : "", props.hasBodyText ? "v-hasBodyText" : "", props.hasChoices ? "v-hasChoices" : "", props.hasQuickReplies ? "v-hasQuickReplies" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.card?.className, props.className].filter(Boolean).join(" ");
  return (
    <_cardTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "bodyEl", "bodyText", "card", "children", "choicesGrid", "choicesSlot", "className", "hasBodyText", "hasChoices", "hasQuickReplies", "hasSteps", "isUser", "pcStyle", "qrRow", "quickRepliesSlot", "richBodySlot", "stepsDet", "stepsSlot", "stepsSummary", "style", "sumEl"])} {..._omit(props.card as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.card?.style, ...props.style }}>
      {props.card?.children !== undefined ? props.card.children : (<>
        <_stepsDetTag data-testid="chat-agent-steps" {..._omit(props.stepsDet as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatReplyMessageRow_details_b50069b1_0", props.stepsDet?.className].filter(Boolean).join(" ")}>
          {props.stepsDet?.children !== undefined ? props.stepsDet.children : (<>
            <_sumElTag {..._omit(props.sumEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatReplyMessageRow_summary_7b38d536_0", props.sumEl?.className].filter(Boolean).join(" ")}>
              {props.sumEl?.children !== undefined ? props.sumEl.children : (<>
                {props.stepsSummary ?? ""}
              </>)}
            </_sumElTag>
            {props.stepsSlot}
          </>)}
        </_stepsDetTag>
        <_bodyElTag {..._omit(props.bodyEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatReplyMessageRow_div_a3745cab_0", props.bodyEl?.className].filter(Boolean).join(" ")}>
          {props.bodyEl?.children !== undefined ? props.bodyEl.children : (<>
            {props.bodyText ?? ""}
          </>)}
        </_bodyElTag>
        <_choicesGridTag {..._omit(props.choicesGrid as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatReplyMessageRow_div_a6ee5302_0", props.choicesGrid?.className].filter(Boolean).join(" ")}>
          {props.choicesGrid?.children !== undefined ? props.choicesGrid.children : (<>
            {props.choicesSlot}
          </>)}
        </_choicesGridTag>
        {props.richBodySlot}
        <_qrRowTag {..._omit(props.qrRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatReplyMessageRow_div_d4e75043_0", props.qrRow?.className].filter(Boolean).join(" ")}>
          {props.qrRow?.children !== undefined ? props.qrRow.children : (<>
            {props.quickRepliesSlot}
          </>)}
        </_qrRowTag>
      </>)}
    </_cardTag>
  );
});

export type ChatReplyMessageRowProps = BaseChatReplyMessageRowProps;
export const ChatReplyMessageRow = React.memo(_ChatReplyMessageRow);

export type BaseChatThreadStreamViewProps = {
  pinStatusText?: string;
  pinToggleLabel?: string;
  proposalsHeading?: string;
  hasPinResolve?: boolean;
  hasSources?: boolean;
  hasProposals?: boolean;
  showUtilityRow?: boolean;
  showClearSketch?: boolean;
  showUndoEdit?: boolean;
  proposalsSlot?: React.ReactNode;
  sourcesSlot?: React.ReactNode;
  streamRowsSlot?: React.ReactNode;
  onPinResolveToggled?: () => void;
  pinResolveToggledDisabled?: boolean;
  onProposalsDismissed?: () => void;
  proposalsDismissedDisabled?: boolean;
  onClearSketchClicked?: () => void;
  clearSketchClickedDisabled?: boolean;
  onUndoEditClicked?: () => void;
  undoEditClickedDisabled?: boolean;
  clearSketchBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  dismissBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  pinBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pinBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  pinLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  proposalsBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  proposalsHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  proposalsTitle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  srcBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  undoEditBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  utilRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "clearSketchBtn" | "clearSketchClickedDisabled" | "dismissBtn" | "hasPinResolve" | "hasProposals" | "hasSources" | "onClearSketchClicked" | "onPinResolveToggled" | "onProposalsDismissed" | "onUndoEditClicked" | "pcStyle" | "pinBar" | "pinBtn" | "pinLbl" | "pinResolveToggledDisabled" | "pinStatusText" | "pinToggleLabel" | "proposalsBox" | "proposalsDismissedDisabled" | "proposalsHead" | "proposalsHeading" | "proposalsSlot" | "proposalsTitle" | "root" | "showClearSketch" | "showUndoEdit" | "showUtilityRow" | "sourcesSlot" | "srcBox" | "streamRowsSlot" | "style" | "undoEditBtn" | "undoEditClickedDisabled" | "utilRow"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _ChatThreadStreamView = React.forwardRef<HTMLElement, BaseChatThreadStreamViewProps>(function _ChatThreadStreamView(props, ref) {
  const _clearSketchBtnTag = (props.clearSketchBtn?.as ?? "button") as React.ElementType;
  const _dismissBtnTag = (props.dismissBtn?.as ?? "button") as React.ElementType;
  const _pinBarTag = (props.pinBar?.as ?? "div") as React.ElementType;
  const _pinBtnTag = (props.pinBtn?.as ?? "button") as React.ElementType;
  const _pinLblTag = (props.pinLbl?.as ?? "span") as React.ElementType;
  const _proposalsBoxTag = (props.proposalsBox?.as ?? "div") as React.ElementType;
  const _proposalsHeadTag = (props.proposalsHead?.as ?? "div") as React.ElementType;
  const _proposalsTitleTag = (props.proposalsTitle?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _srcBoxTag = (props.srcBox?.as ?? "div") as React.ElementType;
  const _undoEditBtnTag = (props.undoEditBtn?.as ?? "button") as React.ElementType;
  const _utilRowTag = (props.utilRow?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_ChatThreadStreamView_div_d5aba42b_0", props.hasPinResolve ? "v-hasPinResolve" : "", props.hasSources ? "v-hasSources" : "", props.hasProposals ? "v-hasProposals" : "", props.showUtilityRow ? "v-showUtilityRow" : "", props.showClearSketch ? "v-showClearSketch" : "", props.showUndoEdit ? "v-showUndoEdit" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "clearSketchBtn", "clearSketchClickedDisabled", "dismissBtn", "hasPinResolve", "hasProposals", "hasSources", "onClearSketchClicked", "onPinResolveToggled", "onProposalsDismissed", "onUndoEditClicked", "pcStyle", "pinBar", "pinBtn", "pinLbl", "pinResolveToggledDisabled", "pinStatusText", "pinToggleLabel", "proposalsBox", "proposalsDismissedDisabled", "proposalsHead", "proposalsHeading", "proposalsSlot", "proposalsTitle", "root", "showClearSketch", "showUndoEdit", "showUtilityRow", "sourcesSlot", "srcBox", "streamRowsSlot", "style", "undoEditBtn", "undoEditClickedDisabled", "utilRow"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_pinBarTag {..._omit(props.pinBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatThreadStreamView_div_465ade12_0", props.pinBar?.className].filter(Boolean).join(" ")}>
          {props.pinBar?.children !== undefined ? props.pinBar.children : (<>
            <_pinLblTag {..._omit(props.pinLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatThreadStreamView_span_f400778a_0", props.pinLbl?.className].filter(Boolean).join(" ")}>
              {props.pinLbl?.children !== undefined ? props.pinLbl.children : (<>
                {props.pinStatusText ?? ""}
              </>)}
            </_pinLblTag>
            <_pinBtnTag data-testid="pin-resolve-toggle" type="button" onClick={() => { if (!props.pinResolveToggledDisabled) props.onPinResolveToggled?.(); }} disabled={Boolean(props.pinResolveToggledDisabled)} {..._omit(props.pinBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatThreadStreamView_button_bfc4cb9c_0", props.pinBtn?.className].filter(Boolean).join(" ")}>
              {props.pinBtn?.children !== undefined ? props.pinBtn.children : (<>
                {props.pinToggleLabel ?? "Resolve"}
              </>)}
            </_pinBtnTag>
          </>)}
        </_pinBarTag>
        <_srcBoxTag data-testid="chat-inline-sources" {..._omit(props.srcBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatThreadStreamView_div_be9865a5_0", props.srcBox?.className].filter(Boolean).join(" ")}>
          {props.srcBox?.children !== undefined ? props.srcBox.children : (<>
            {props.sourcesSlot}
          </>)}
        </_srcBoxTag>
        <_proposalsBoxTag {..._omit(props.proposalsBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatThreadStreamView_div_59de2012_0", props.proposalsBox?.className].filter(Boolean).join(" ")}>
          {props.proposalsBox?.children !== undefined ? props.proposalsBox.children : (<>
            <_proposalsHeadTag {..._omit(props.proposalsHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatThreadStreamView_div_262ebd11_0", props.proposalsHead?.className].filter(Boolean).join(" ")}>
              {props.proposalsHead?.children !== undefined ? props.proposalsHead.children : (<>
                <_proposalsTitleTag {..._omit(props.proposalsTitle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatThreadStreamView_span_9e2e2beb_0", props.proposalsTitle?.className].filter(Boolean).join(" ")}>
                  {props.proposalsTitle?.children !== undefined ? props.proposalsTitle.children : (<>
                    {props.proposalsHeading ?? ""}
                  </>)}
                </_proposalsTitleTag>
                <_dismissBtnTag type="button" onClick={() => { if (!props.proposalsDismissedDisabled) props.onProposalsDismissed?.(); }} disabled={Boolean(props.proposalsDismissedDisabled)} {..._omit(props.dismissBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatThreadStreamView_button_4c752a7c_0", props.dismissBtn?.className].filter(Boolean).join(" ")}>
                  {props.dismissBtn?.children !== undefined ? props.dismissBtn.children : (<>
                    Dismiss
                  </>)}
                </_dismissBtnTag>
              </>)}
            </_proposalsHeadTag>
            {props.proposalsSlot}
          </>)}
        </_proposalsBoxTag>
        {props.streamRowsSlot}
        <_utilRowTag {..._omit(props.utilRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatThreadStreamView_div_79a71efe_0", props.utilRow?.className].filter(Boolean).join(" ")}>
          {props.utilRow?.children !== undefined ? props.utilRow.children : (<>
            <_clearSketchBtnTag data-testid="chat-clear-sketch-chip" type="button" onClick={() => { if (!props.clearSketchClickedDisabled) props.onClearSketchClicked?.(); }} disabled={Boolean(props.clearSketchClickedDisabled)} {..._omit(props.clearSketchBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatThreadStreamView_button_28811753_0", props.clearSketchBtn?.className].filter(Boolean).join(" ")}>
              {props.clearSketchBtn?.children !== undefined ? props.clearSketchBtn.children : (<>
                Clear sketch
              </>)}
            </_clearSketchBtnTag>
            <_undoEditBtnTag data-testid="chat-undo-edit-chip" type="button" onClick={() => { if (!props.undoEditClickedDisabled) props.onUndoEditClicked?.(); }} disabled={Boolean(props.undoEditClickedDisabled)} {..._omit(props.undoEditBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_ChatThreadStreamView_button_725ab17e_0", props.undoEditBtn?.className].filter(Boolean).join(" ")}>
              {props.undoEditBtn?.children !== undefined ? props.undoEditBtn.children : (<>
                Undo edit
              </>)}
            </_undoEditBtnTag>
          </>)}
        </_utilRowTag>
      </>)}
    </_rootTag>
  );
});

export type ChatThreadStreamViewProps = BaseChatThreadStreamViewProps;
export const ChatThreadStreamView = React.memo(_ChatThreadStreamView);

