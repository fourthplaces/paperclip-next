import React from "react";
import "./tokens.pc.css";
import "./kit-chat.pc.css";
import * as i from "./kit-icons.pc.tsx";
import * as a from "./kit-atoms.pc.tsx";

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

export const chatSurfaceBase: PcStyle = { "background": "pc-s-2bdb99ef", "border": "pc-s-8a866c54", "border-bottom-left-radius": "pc-s-bd4bd779", "border-bottom-right-radius": "pc-s-e7c4db50", "border-top-left-radius": "pc-s-0e9735e3", "border-top-right-radius": "pc-s-3ecf4ec2", "column-gap": "pc-s-fcdd2dc9", "display": "pc-s-686bfc4d", "flex-direction": "pc-s-2bc76413", "padding-bottom": "pc-s-64c646aa", "padding-left": "pc-s-5257cda8", "padding-right": "pc-s-4f51a0e5", "padding-top": "pc-s-3bd3f0c2", "row-gap": "pc-s-bcf9c783" };

function _omit<T extends Record<string, unknown>>(obj: T | undefined, keys: readonly string[]): Record<string, unknown> {
if (!obj) return {};
const next: Record<string, unknown> = {};
for (const key of Object.keys(obj)) {
if (!keys.includes(key)) next[key] = obj[key];
}
return next;
}

export type BaseKitChatStreamProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitChatStream = React.forwardRef<HTMLElement, BaseKitChatStreamProps>(function _KitChatStream(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitChatStream_div_fa5c59d3_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitChatStreamProps = BaseKitChatStreamProps;
export const KitChatStream = React.memo(_KitChatStream);

export type BaseKitUserMessageProps = {
  attachment?: React.ReactNode;
  bubble?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "attachment" | "bubble" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitUserMessage = React.forwardRef<HTMLElement, BaseKitUserMessageProps>(function _KitUserMessage(props, ref) {
  const _bubbleTag = (props.bubble?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitUserMessage_div_af473df3_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "attachment", "bubble", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.attachment}
        <_bubbleTag {..._omit(props.bubble as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitUserMessage_div_aabb6853_0", props.bubble?.className].filter(Boolean).join(" ")}>
          {props.bubble?.children !== undefined ? props.bubble.children : (<>
            {props.children}
          </>)}
        </_bubbleTag>
      </>)}
    </_rootTag>
  );
});

export type KitUserMessageProps = BaseKitUserMessageProps;
export const KitUserMessage = React.memo(_KitUserMessage);

export type BaseKitSketchAttachProps = {
  graphic?: React.ReactNode;
  label?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "graphic" | "label" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitSketchAttach = React.forwardRef<HTMLElement, BaseKitSketchAttachProps>(function _KitSketchAttach(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitSketchAttach_div_286f8fb8_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "graphic", "label", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.graphic}
        {props.label}
      </>)}
    </_rootTag>
  );
});

export type KitSketchAttachProps = BaseKitSketchAttachProps;
export const KitSketchAttach = React.memo(_KitSketchAttach);

export type BaseKitAgentMessageProps = {
  sender?: React.ReactNode;
  widget?: React.ReactNode;
  prose?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "prose" | "root" | "sender" | "style" | "widget"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitAgentMessage = React.forwardRef<HTMLElement, BaseKitAgentMessageProps>(function _KitAgentMessage(props, ref) {
  const _proseTag = (props.prose?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitAgentMessage_div_bffd4211_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "prose", "root", "sender", "style", "widget"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.sender}
        <_proseTag {..._omit(props.prose as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitAgentMessage_span_1abb4fb7_0", props.prose?.className].filter(Boolean).join(" ")}>
          {props.prose?.children !== undefined ? props.prose.children : (<>
            {props.children}
          </>)}
        </_proseTag>
        {props.widget}
      </>)}
    </_rootTag>
  );
});

export type KitAgentMessageProps = BaseKitAgentMessageProps;
export const KitAgentMessage = React.memo(_KitAgentMessage);

export type BaseKitChatCardProps = {
  tone?: "default" | "warn";
  footer?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "footer" | "pcStyle" | "root" | "style" | "tone"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitChatCard = React.forwardRef<HTMLElement, BaseKitChatCardProps>(function _KitChatCard(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitChatCard_div_e99c34d5_0", `v-${props.tone ?? "default"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "footer", "pcStyle", "root", "style", "tone"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
        {props.footer}
      </>)}
    </_rootTag>
  );
});

export type KitChatCardProps = BaseKitChatCardProps;
export const KitChatCard = React.memo(_KitChatCard);

export type BaseKitChatCardFooterProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitChatCardFooter = React.forwardRef<HTMLElement, BaseKitChatCardFooterProps>(function _KitChatCardFooter(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitChatCardFooter_div_17c1685e_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitChatCardFooterProps = BaseKitChatCardFooterProps;
export const KitChatCardFooter = React.memo(_KitChatCardFooter);

export type BaseKitChatComposerProps = {
  placeholder?: React.ReactNode;
  tools?: React.ReactNode;
  bar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  send?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "bar" | "children" | "className" | "left" | "pcStyle" | "placeholder" | "root" | "send" | "style" | "tools"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitChatComposer = React.forwardRef<HTMLElement, BaseKitChatComposerProps>(function _KitChatComposer(props, ref) {
  const _barTag = (props.bar?.as ?? "div") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _sendTag = (props.send?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_KitChatComposer_div_02e56271_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "bar", "children", "className", "left", "pcStyle", "placeholder", "root", "send", "style", "tools"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.placeholder}
        <_barTag {..._omit(props.bar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitChatComposer_div_894f675e_0", props.bar?.className].filter(Boolean).join(" ")}>
          {props.bar?.children !== undefined ? props.bar.children : (<>
            <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitChatComposer_div_5dfef8a0_0", props.left?.className].filter(Boolean).join(" ")}>
              {props.left?.children !== undefined ? props.left.children : (<>
                {props.tools}
              </>)}
            </_leftTag>
            <_sendTag aria-label="Send" type="button" {..._omit(props.send as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitChatComposer_button_26239928_0", props.send?.className].filter(Boolean).join(" ")}>
              {props.send?.children !== undefined ? props.send.children : (<>
                <i.IconSend $$scopeClassName="_pc_inst_160bb1ea_0" size="xs" />
              </>)}
            </_sendTag>
          </>)}
        </_barTag>
      </>)}
    </_rootTag>
  );
});

export type KitChatComposerProps = BaseKitChatComposerProps;
export const KitChatComposer = React.memo(_KitChatComposer);

export type BaseKitChoiceTileProps = {
  state?: "idle" | "active" | "dashed";
  badge?: React.ReactNode;
  label?: React.ReactNode;
  preview?: React.ReactNode;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "badge" | "children" | "className" | "label" | "pcStyle" | "preview" | "root" | "state" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitChoiceTile = React.forwardRef<HTMLElement, BaseKitChoiceTileProps>(function _KitChoiceTile(props, ref) {
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitChoiceTile_div_d9fa33d6_0", `v-${props.state ?? "idle"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "badge", "children", "className", "label", "pcStyle", "preview", "root", "state", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.preview}
        {props.badge}
        {props.label}
      </>)}
    </_rootTag>
  );
});

export type KitChoiceTileProps = BaseKitChoiceTileProps;
export const KitChoiceTile = React.memo(_KitChoiceTile);

export type BaseKitCheckDotProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitCheckDot = React.forwardRef<HTMLElement, BaseKitCheckDotProps>(function _KitCheckDot(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_KitCheckDot_span_0cd0b1f3_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <i.IconCheck $$scopeClassName="_pc_inst_cf255623_0" size="xs" />
      </>)}
    </_rootTag>
  );
});

export type KitCheckDotProps = BaseKitCheckDotProps;
export const KitCheckDot = React.memo(_KitCheckDot);

export type BaseKitDraftStepProps = {
  active?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitDraftStep = React.forwardRef<HTMLButtonElement, BaseKitDraftStepProps>(function _KitDraftStep(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_KitDraftStep_button_0b490f2d_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitDraftStepProps = BaseKitDraftStepProps;
export const KitDraftStep = React.memo(_KitDraftStep);

export type BaseKitEngineBadgeProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitEngineBadge = React.forwardRef<HTMLElement, BaseKitEngineBadgeProps>(function _KitEngineBadge(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_KitEngineBadge_span_9758d1a1_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitEngineBadgeProps = BaseKitEngineBadgeProps;
export const KitEngineBadge = React.memo(_KitEngineBadge);

export type BaseKitPinMarkerProps = {
  state?: "idle" | "active" | "working" | "resolved" | "detached";
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "state" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitPinMarker = React.forwardRef<HTMLButtonElement, BaseKitPinMarkerProps>(function _KitPinMarker(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_KitPinMarker_button_7a7fcc7d_0", `v-${props.state ?? "idle"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "state", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitPinMarkerProps = BaseKitPinMarkerProps;
export const KitPinMarker = React.memo(_KitPinMarker);

export type BaseKitPinActivityPillProps = {
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitPinActivityPill = React.forwardRef<HTMLElement, BaseKitPinActivityPillProps>(function _KitPinActivityPill(props, ref) {
  const _rootTag = (props.root?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_KitPinActivityPill_span_c655e461_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <a.KitDot $$scopeClassName="_pc_inst_11861625_0" tone="prop" />
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitPinActivityPillProps = BaseKitPinActivityPillProps;
export const KitPinActivityPill = React.memo(_KitPinActivityPill);

export type BaseKitPinBreadcrumbProps = {
  active?: boolean;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "active" | "children" | "className" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitPinBreadcrumb = React.forwardRef<HTMLButtonElement, BaseKitPinBreadcrumbProps>(function _KitPinBreadcrumb(props, ref) {
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_KitPinBreadcrumb_button_9d5d5a44_0", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "children", "className", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        {props.children}
      </>)}
    </_rootTag>
  );
});

export type KitPinBreadcrumbProps = BaseKitPinBreadcrumbProps;
export const KitPinBreadcrumb = React.memo(_KitPinBreadcrumb);

export type BaseKitPinCardProps = {
  size?: "composer" | "thread";
  context?: React.ReactNode;
  footerLeft?: React.ReactNode;
  footerRight?: React.ReactNode;
  headerLeft?: React.ReactNode;
  headerRight?: React.ReactNode;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fLeft?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fRight?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  foot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  right?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "body" | "children" | "className" | "context" | "fLeft" | "fRight" | "foot" | "footerLeft" | "footerRight" | "head" | "headerLeft" | "headerRight" | "left" | "pcStyle" | "right" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitPinCard = React.forwardRef<HTMLElement, BaseKitPinCardProps>(function _KitPinCard(props, ref) {
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _fLeftTag = (props.fLeft?.as ?? "div") as React.ElementType;
  const _fRightTag = (props.fRight?.as ?? "div") as React.ElementType;
  const _footTag = (props.foot?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _rightTag = (props.right?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitPinCard_div_18f6ead8_0", `v-${props.size ?? "composer"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "body", "children", "className", "context", "fLeft", "fRight", "foot", "footerLeft", "footerRight", "head", "headerLeft", "headerRight", "left", "pcStyle", "right", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitPinCard_div_78f3fe8b_0", props.head?.className].filter(Boolean).join(" ")}>
          {props.head?.children !== undefined ? props.head.children : (<>
            <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitPinCard_div_453ad4f7_0", props.left?.className].filter(Boolean).join(" ")}>
              {props.left?.children !== undefined ? props.left.children : (<>
                {props.headerLeft}
              </>)}
            </_leftTag>
            <_rightTag {..._omit(props.right as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitPinCard_div_3a8421e8_0", props.right?.className].filter(Boolean).join(" ")}>
              {props.right?.children !== undefined ? props.right.children : (<>
                {props.headerRight}
              </>)}
            </_rightTag>
          </>)}
        </_headTag>
        {props.context}
        <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitPinCard_div_ce1d354d_0", props.body?.className].filter(Boolean).join(" ")}>
          {props.body?.children !== undefined ? props.body.children : (<>
            {props.children}
          </>)}
        </_bodyTag>
        <_footTag {..._omit(props.foot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitPinCard_div_92c61b91_0", props.foot?.className].filter(Boolean).join(" ")}>
          {props.foot?.children !== undefined ? props.foot.children : (<>
            <_fLeftTag {..._omit(props.fLeft as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitPinCard_div_5c7da2a5_0", props.fLeft?.className].filter(Boolean).join(" ")}>
              {props.fLeft?.children !== undefined ? props.fLeft.children : (<>
                {props.footerLeft}
              </>)}
            </_fLeftTag>
            <_fRightTag {..._omit(props.fRight as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitPinCard_div_fb275c7e_0", props.fRight?.className].filter(Boolean).join(" ")}>
              {props.fRight?.children !== undefined ? props.fRight.children : (<>
                {props.footerRight}
              </>)}
            </_fRightTag>
          </>)}
        </_footTag>
      </>)}
    </_rootTag>
  );
});

export type KitPinCardProps = BaseKitPinCardProps;
export const KitPinCard = React.memo(_KitPinCard);

export type BaseKitPinReplyBarProps = {
  leading?: React.ReactNode;
  placeholder?: React.ReactNode;
  send?: React.ReactNode;
  left?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "leading" | "left" | "pcStyle" | "placeholder" | "root" | "send" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _KitPinReplyBar = React.forwardRef<HTMLElement, BaseKitPinReplyBarProps>(function _KitPinReplyBar(props, ref) {
  const _leftTag = (props.left?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_KitPinReplyBar_div_710702fb_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "leading", "left", "pcStyle", "placeholder", "root", "send", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_leftTag {..._omit(props.left as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_KitPinReplyBar_div_e3cf0d65_0", props.left?.className].filter(Boolean).join(" ")}>
          {props.left?.children !== undefined ? props.left.children : (<>
            {props.leading}
            {props.placeholder}
          </>)}
        </_leftTag>
        {props.send}
      </>)}
    </_rootTag>
  );
});

export type KitPinReplyBarProps = BaseKitPinReplyBarProps;
export const KitPinReplyBar = React.memo(_KitPinReplyBar);

