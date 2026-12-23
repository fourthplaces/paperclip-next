import React from "react";
import "./tokens.pc.css";
import "./desktop-media-panels.pc.css";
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

export type BaseDesktopSynthesisModalProps = {
  title?: string;
  subtitle?: string;
  thumbUrl?: string;
  thumbAlt?: string;
  hasThumb?: boolean;
  backdrop?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  barFill?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  barTrack?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  card?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  fallback?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  spin?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconOrbitSpinner>>;
  stepsHost?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sub?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  thumb?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  ttl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  visual?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "backdrop" | "barFill" | "barTrack" | "card" | "children" | "className" | "fallback" | "hasThumb" | "pcStyle" | "spin" | "stepsHost" | "style" | "sub" | "subtitle" | "thumb" | "thumbAlt" | "thumbUrl" | "title" | "ttl" | "visual"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopSynthesisModal = React.forwardRef<HTMLElement, BaseDesktopSynthesisModalProps>(function _DesktopSynthesisModal(props, ref) {
  const _backdropTag = (props.backdrop?.as ?? "div") as React.ElementType;
  const _barFillTag = (props.barFill?.as ?? "div") as React.ElementType;
  const _barTrackTag = (props.barTrack?.as ?? "div") as React.ElementType;
  const _cardTag = (props.card?.as ?? "div") as React.ElementType;
  const _fallbackTag = (props.fallback?.as ?? "div") as React.ElementType;
  const _stepsHostTag = (props.stepsHost?.as ?? "div") as React.ElementType;
  const _subTag = (props.sub?.as ?? "div") as React.ElementType;
  const _thumbTag = (props.thumb?.as ?? "img") as React.ElementType;
  const _ttlTag = (props.ttl?.as ?? "div") as React.ElementType;
  const _visualTag = (props.visual?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopSynthesisModal_div_6907e9ce_0", props.hasThumb ? "v-hasThumb" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.backdrop?.className, props.className].filter(Boolean).join(" ");
  return (
    <_backdropTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "backdrop", "barFill", "barTrack", "card", "children", "className", "fallback", "hasThumb", "pcStyle", "spin", "stepsHost", "style", "sub", "subtitle", "thumb", "thumbAlt", "thumbUrl", "title", "ttl", "visual"])} {..._omit(props.backdrop as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.backdrop?.style, ...props.style }}>
      {props.backdrop?.children !== undefined ? props.backdrop.children : (<>
        <_cardTag aria-label="Synthesizing project" aria-live="polite" role="status" {..._omit(props.card as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSynthesisModal_div_36964d46_0", props.card?.className].filter(Boolean).join(" ")}>
          {props.card?.children !== undefined ? props.card.children : (<>
            <_visualTag {..._omit(props.visual as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSynthesisModal_div_d64121a2_0", props.visual?.className].filter(Boolean).join(" ")}>
              {props.visual?.children !== undefined ? props.visual.children : (<>
                <_thumbTag alt={props.thumbAlt ?? ""} src={props.thumbUrl ?? ""} {..._omit(props.thumb as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopSynthesisModal_img_57b55fcd_0", props.thumb?.className].filter(Boolean).join(" ")} />
                <_fallbackTag {..._omit(props.fallback as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSynthesisModal_div_c45815b1_0", props.fallback?.className].filter(Boolean).join(" ")}>
                  {props.fallback?.children !== undefined ? props.fallback.children : (<>
                    <icons.IconOrbitSpinner $$scopeClassName="_pc_inst_c9fe7397_0" size="md" {..._omit(props.spin as Record<string, unknown> | undefined, ["as", "className"])} className={props.spin?.className} />
                  </>)}
                </_fallbackTag>
              </>)}
            </_visualTag>
            <_ttlTag {..._omit(props.ttl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSynthesisModal_div_bf216576_0", props.ttl?.className].filter(Boolean).join(" ")}>
              {props.ttl?.children !== undefined ? props.ttl.children : (<>
                {props.title ?? "Synthesizing…"}
              </>)}
            </_ttlTag>
            <_subTag {..._omit(props.sub as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSynthesisModal_div_e10f7fac_0", props.sub?.className].filter(Boolean).join(" ")}>
              {props.sub?.children !== undefined ? props.sub.children : (<>
                {props.subtitle ?? ""}
              </>)}
            </_subTag>
            <_barTrackTag {..._omit(props.barTrack as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSynthesisModal_div_8527f716_0", props.barTrack?.className].filter(Boolean).join(" ")}>
              {props.barTrack?.children !== undefined ? props.barTrack.children : (<>
                <_barFillTag {..._omit(props.barFill as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopSynthesisModal_div_a7a9861c_0", props.barFill?.className].filter(Boolean).join(" ")} />
              </>)}
            </_barTrackTag>
            <_stepsHostTag {..._omit(props.stepsHost as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopSynthesisModal_div_a123aa77_0", props.stepsHost?.className].filter(Boolean).join(" ")} />
          </>)}
        </_cardTag>
      </>)}
    </_backdropTag>
  );
});

export type DesktopSynthesisModalProps = BaseDesktopSynthesisModalProps;
export const DesktopSynthesisModal = React.memo(_DesktopSynthesisModal);

export type BaseDesktopSynthStepRowProps = {
  label?: string;
  done?: boolean;
  active?: boolean;
  activeIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  doneIcon?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ok?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconCheck>>;
  pendingDot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  spin?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconOrbitSpinner>>;
  textLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "activeIcon" | "children" | "className" | "done" | "doneIcon" | "label" | "ok" | "pcStyle" | "pendingDot" | "root" | "spin" | "style" | "textLbl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopSynthStepRow = React.forwardRef<HTMLElement, BaseDesktopSynthStepRowProps>(function _DesktopSynthStepRow(props, ref) {
  const _activeIconTag = (props.activeIcon?.as ?? "span") as React.ElementType;
  const _doneIconTag = (props.doneIcon?.as ?? "span") as React.ElementType;
  const _pendingDotTag = (props.pendingDot?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _textLblTag = (props.textLbl?.as ?? "span") as React.ElementType;
  const rootClasses = ["_pc_DesktopSynthStepRow_div_8bdc5c43_0", props.done ? "v-done" : "", props.active ? "v-active" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "activeIcon", "children", "className", "done", "doneIcon", "label", "ok", "pcStyle", "pendingDot", "root", "spin", "style", "textLbl"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_doneIconTag {..._omit(props.doneIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSynthStepRow_span_0595d2d3_0", props.doneIcon?.className].filter(Boolean).join(" ")}>
          {props.doneIcon?.children !== undefined ? props.doneIcon.children : (<>
            <icons.IconCheck $$scopeClassName="_pc_inst_39084cd1_0" size="xs" {..._omit(props.ok as Record<string, unknown> | undefined, ["as", "className"])} className={props.ok?.className} />
          </>)}
        </_doneIconTag>
        <_activeIconTag {..._omit(props.activeIcon as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSynthStepRow_span_edf01ca9_0", props.activeIcon?.className].filter(Boolean).join(" ")}>
          {props.activeIcon?.children !== undefined ? props.activeIcon.children : (<>
            <icons.IconOrbitSpinner $$scopeClassName="_pc_inst_07c89ea9_0" size="xs" {..._omit(props.spin as Record<string, unknown> | undefined, ["as", "className"])} className={props.spin?.className} />
          </>)}
        </_activeIconTag>
        <_pendingDotTag {..._omit(props.pendingDot as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopSynthStepRow_span_3fd1002c_0", props.pendingDot?.className].filter(Boolean).join(" ")} />
        <_textLblTag {..._omit(props.textLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSynthStepRow_span_bc59c6cd_0", props.textLbl?.className].filter(Boolean).join(" ")}>
          {props.textLbl?.children !== undefined ? props.textLbl.children : (<>
            {props.label ?? ""}
          </>)}
        </_textLblTag>
      </>)}
    </_rootTag>
  );
});

export type DesktopSynthStepRowProps = BaseDesktopSynthStepRowProps;
export const DesktopSynthStepRow = React.memo(_DesktopSynthStepRow);

export type BaseDesktopStylePickerModalProps = {
  onBackdropClicked?: () => void;
  backdropClickedDisabled?: boolean;
  onCloseClicked?: () => void;
  closeClickedDisabled?: boolean;
  onBackClicked?: () => void;
  backClickedDisabled?: boolean;
  onApplyClicked?: () => void;
  applyClickedDisabled?: boolean;
  applyBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  applyLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  backBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  backIcon?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconChevronLeft>>;
  backLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  backdrop?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  card?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  closeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  closeIcon?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconClose>>;
  foot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  grid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sparkIcon?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconSparkles>>;
  title?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "applyBtn" | "applyClickedDisabled" | "applyLbl" | "backBtn" | "backClickedDisabled" | "backIcon" | "backLbl" | "backdrop" | "backdropClickedDisabled" | "card" | "children" | "className" | "closeBtn" | "closeClickedDisabled" | "closeIcon" | "foot" | "grid" | "head" | "onApplyClicked" | "onBackClicked" | "onBackdropClicked" | "onCloseClicked" | "pcStyle" | "sparkIcon" | "style" | "title"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopStylePickerModal = React.forwardRef<HTMLElement, BaseDesktopStylePickerModalProps>(function _DesktopStylePickerModal(props, ref) {
  const _applyBtnTag = (props.applyBtn?.as ?? "button") as React.ElementType;
  const _applyLblTag = (props.applyLbl?.as ?? "span") as React.ElementType;
  const _backBtnTag = (props.backBtn?.as ?? "button") as React.ElementType;
  const _backLblTag = (props.backLbl?.as ?? "span") as React.ElementType;
  const _backdropTag = (props.backdrop?.as ?? "div") as React.ElementType;
  const _cardTag = (props.card?.as ?? "div") as React.ElementType;
  const _closeBtnTag = (props.closeBtn?.as ?? "button") as React.ElementType;
  const _footTag = (props.foot?.as ?? "div") as React.ElementType;
  const _gridTag = (props.grid?.as ?? "div") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _titleTag = (props.title?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopStylePickerModal_div_bae598fd_0", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.backdrop?.className, props.className].filter(Boolean).join(" ");
  return (
    <_backdropTag ref={ref as React.Ref<never>} onClick={() => { if (!props.backdropClickedDisabled) props.onBackdropClicked?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "applyBtn", "applyClickedDisabled", "applyLbl", "backBtn", "backClickedDisabled", "backIcon", "backLbl", "backdrop", "backdropClickedDisabled", "card", "children", "className", "closeBtn", "closeClickedDisabled", "closeIcon", "foot", "grid", "head", "onApplyClicked", "onBackClicked", "onBackdropClicked", "onCloseClicked", "pcStyle", "sparkIcon", "style", "title"])} {..._omit(props.backdrop as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.backdrop?.style, ...props.style }}>
      {props.backdrop?.children !== undefined ? props.backdrop.children : (<>
        <_cardTag aria-label="Choose your style" role="dialog" {..._omit(props.card as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopStylePickerModal_div_22cc84a5_0", props.card?.className].filter(Boolean).join(" ")}>
          {props.card?.children !== undefined ? props.card.children : (<>
            <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopStylePickerModal_div_29064461_0", props.head?.className].filter(Boolean).join(" ")}>
              {props.head?.children !== undefined ? props.head.children : (<>
                <_titleTag {..._omit(props.title as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopStylePickerModal_div_01e7bcad_0", props.title?.className].filter(Boolean).join(" ")}>
                  {props.title?.children !== undefined ? props.title.children : (<>
                    Choose your style
                  </>)}
                </_titleTag>
                <_closeBtnTag aria-label="Close" type="button" onClick={() => { if (!props.closeClickedDisabled) props.onCloseClicked?.(); }} disabled={Boolean(props.closeClickedDisabled)} {..._omit(props.closeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopStylePickerModal_button_884422d6_0", props.closeBtn?.className].filter(Boolean).join(" ")}>
                  {props.closeBtn?.children !== undefined ? props.closeBtn.children : (<>
                    <icons.IconClose $$scopeClassName="_pc_inst_b11bf1fc_0" size="sm" {..._omit(props.closeIcon as Record<string, unknown> | undefined, ["as", "className"])} className={props.closeIcon?.className} />
                  </>)}
                </_closeBtnTag>
              </>)}
            </_headTag>
            <_gridTag {..._omit(props.grid as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopStylePickerModal_div_f4391f9f_0", props.grid?.className].filter(Boolean).join(" ")} />
            <_footTag {..._omit(props.foot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopStylePickerModal_div_e4e74fb3_0", props.foot?.className].filter(Boolean).join(" ")}>
              {props.foot?.children !== undefined ? props.foot.children : (<>
                <_backBtnTag type="button" onClick={() => { if (!props.backClickedDisabled) props.onBackClicked?.(); }} disabled={Boolean(props.backClickedDisabled)} {..._omit(props.backBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopStylePickerModal_button_1738b939_0", props.backBtn?.className].filter(Boolean).join(" ")}>
                  {props.backBtn?.children !== undefined ? props.backBtn.children : (<>
                    <icons.IconChevronLeft $$scopeClassName="_pc_inst_c73dac59_0" size="xs" {..._omit(props.backIcon as Record<string, unknown> | undefined, ["as", "className"])} className={props.backIcon?.className} />
                    <_backLblTag {..._omit(props.backLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopStylePickerModal_span_099e0d89_0", props.backLbl?.className].filter(Boolean).join(" ")}>
                      {props.backLbl?.children !== undefined ? props.backLbl.children : (<>
                        Back
                      </>)}
                    </_backLblTag>
                  </>)}
                </_backBtnTag>
                <_applyBtnTag type="button" onClick={() => { if (!props.applyClickedDisabled) props.onApplyClicked?.(); }} disabled={Boolean(props.applyClickedDisabled)} {..._omit(props.applyBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopStylePickerModal_button_85760a14_0", props.applyBtn?.className].filter(Boolean).join(" ")}>
                  {props.applyBtn?.children !== undefined ? props.applyBtn.children : (<>
                    <icons.IconSparkles $$scopeClassName="_pc_inst_10f4d17e_0" size="xs" {..._omit(props.sparkIcon as Record<string, unknown> | undefined, ["as", "className"])} className={props.sparkIcon?.className} />
                    <_applyLblTag {..._omit(props.applyLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopStylePickerModal_span_1df69336_0", props.applyLbl?.className].filter(Boolean).join(" ")}>
                      {props.applyLbl?.children !== undefined ? props.applyLbl.children : (<>
                        Bring to life
                      </>)}
                    </_applyLblTag>
                  </>)}
                </_applyBtnTag>
              </>)}
            </_footTag>
          </>)}
        </_cardTag>
      </>)}
    </_backdropTag>
  );
});

export type DesktopStylePickerModalProps = BaseDesktopStylePickerModalProps;
export const DesktopStylePickerModal = React.memo(_DesktopStylePickerModal);

export type BaseDesktopStyleCardProps = {
  label?: string;
  description?: string;
  heroUrl?: string;
  selected?: boolean;
  recommended?: boolean;
  hasHero?: boolean;
  onClicked?: () => void;
  clickedDisabled?: boolean;
  auraBg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  badge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  body?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  checkBadge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  chk?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconCheck>>;
  desc?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  heroImg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  previewWrap?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  topRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "$$scopeClassName" | "auraBg" | "badge" | "body" | "checkBadge" | "children" | "chk" | "className" | "clickedDisabled" | "desc" | "description" | "hasHero" | "heroImg" | "heroUrl" | "label" | "lbl" | "onClicked" | "pcStyle" | "previewWrap" | "recommended" | "root" | "selected" | "style" | "topRow"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopStyleCard = React.forwardRef<HTMLButtonElement, BaseDesktopStyleCardProps>(function _DesktopStyleCard(props, ref) {
  const _auraBgTag = (props.auraBg?.as ?? "div") as React.ElementType;
  const _badgeTag = (props.badge?.as ?? "span") as React.ElementType;
  const _bodyTag = (props.body?.as ?? "div") as React.ElementType;
  const _checkBadgeTag = (props.checkBadge?.as ?? "span") as React.ElementType;
  const _descTag = (props.desc?.as ?? "div") as React.ElementType;
  const _heroImgTag = (props.heroImg?.as ?? "img") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _previewWrapTag = (props.previewWrap?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "button") as React.ElementType;
  const _topRowTag = (props.topRow?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopStyleCard_button_753a3e7d_0", props.selected ? "v-selected" : "", props.recommended ? "v-recommended" : "", props.hasHero ? "v-hasHero" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} type="button" onClick={() => { if (!props.clickedDisabled) props.onClicked?.(); }} disabled={Boolean(props.clickedDisabled)} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "auraBg", "badge", "body", "checkBadge", "children", "chk", "className", "clickedDisabled", "desc", "description", "hasHero", "heroImg", "heroUrl", "label", "lbl", "onClicked", "pcStyle", "previewWrap", "recommended", "root", "selected", "style", "topRow"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_previewWrapTag {..._omit(props.previewWrap as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopStyleCard_div_3deea19b_0", props.previewWrap?.className].filter(Boolean).join(" ")}>
          {props.previewWrap?.children !== undefined ? props.previewWrap.children : (<>
            <_auraBgTag {..._omit(props.auraBg as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopStyleCard_div_8519498d_0", props.auraBg?.className].filter(Boolean).join(" ")} />
            <_heroImgTag alt={props.label ?? ""} src={props.heroUrl ?? ""} {..._omit(props.heroImg as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopStyleCard_img_984f2608_0", props.heroImg?.className].filter(Boolean).join(" ")} />
            <_checkBadgeTag {..._omit(props.checkBadge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopStyleCard_span_86d39a35_0", props.checkBadge?.className].filter(Boolean).join(" ")}>
              {props.checkBadge?.children !== undefined ? props.checkBadge.children : (<>
                <icons.IconCheck $$scopeClassName="_pc_inst_9fd00e48_0" size="xs" {..._omit(props.chk as Record<string, unknown> | undefined, ["as", "className"])} className={props.chk?.className} />
              </>)}
            </_checkBadgeTag>
          </>)}
        </_previewWrapTag>
        <_bodyTag {..._omit(props.body as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopStyleCard_div_99b312e1_0", props.body?.className].filter(Boolean).join(" ")}>
          {props.body?.children !== undefined ? props.body.children : (<>
            <_topRowTag {..._omit(props.topRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopStyleCard_div_284f44b0_0", props.topRow?.className].filter(Boolean).join(" ")}>
              {props.topRow?.children !== undefined ? props.topRow.children : (<>
                <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopStyleCard_span_c29946d2_0", props.lbl?.className].filter(Boolean).join(" ")}>
                  {props.lbl?.children !== undefined ? props.lbl.children : (<>
                    {props.label ?? ""}
                  </>)}
                </_lblTag>
                <_badgeTag {..._omit(props.badge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopStyleCard_span_42b67653_0", props.badge?.className].filter(Boolean).join(" ")}>
                  {props.badge?.children !== undefined ? props.badge.children : (<>
                    Recommended
                  </>)}
                </_badgeTag>
              </>)}
            </_topRowTag>
            <_descTag {..._omit(props.desc as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopStyleCard_div_fc853058_0", props.desc?.className].filter(Boolean).join(" ")}>
              {props.desc?.children !== undefined ? props.desc.children : (<>
                {props.description ?? ""}
              </>)}
            </_descTag>
          </>)}
        </_bodyTag>
      </>)}
    </_rootTag>
  );
});

export type DesktopStyleCardProps = BaseDesktopStyleCardProps;
export const DesktopStyleCard = React.memo(_DesktopStyleCard);

export type BaseDesktopProjectDrawerProps = {
  title?: string;
  subtitle?: string;
  sourcesTabLabel?: string;
  pcTabLabel?: string;
  logTabLabel?: string;
  pcIndexLabel?: string;
  htmlStageLabel?: string;
  activePcTargetLabel?: string;
  savePcLabel?: string;
  historyHeading?: string;
  tabSources?: boolean;
  tabPc?: boolean;
  tabLog?: boolean;
  sourcesEmpty?: boolean;
  hasSuggestions?: boolean;
  pcEmpty?: boolean;
  showHtmlStage?: boolean;
  hasPcDiags?: boolean;
  savePcDisabled?: boolean;
  hasHistory?: boolean;
  canUndo?: boolean;
  canRedo?: boolean;
  logEmpty?: boolean;
  onBackdropClicked?: () => void;
  backdropClickedDisabled?: boolean;
  onCloseClicked?: () => void;
  closeClickedDisabled?: boolean;
  onSourcesTabClicked?: () => void;
  sourcesTabClickedDisabled?: boolean;
  onPcTabClicked?: () => void;
  pcTabClickedDisabled?: boolean;
  onLogTabClicked?: () => void;
  logTabClickedDisabled?: boolean;
  onAddMediaClicked?: () => void;
  addMediaClickedDisabled?: boolean;
  onSavePcClicked?: () => void;
  savePcClickedDisabled?: boolean;
  onUndoClicked?: () => void;
  undoClickedDisabled?: boolean;
  onRedoClicked?: () => void;
  redoClickedDisabled?: boolean;
  onSubmitNoteClicked?: () => void;
  submitNoteClickedDisabled?: boolean;
  addMediaBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  backdrop?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  closeBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  cls?: { as?: React.ElementType; className?: string } & Partial<React.ComponentProps<typeof icons.IconClose>>;
  createTargetsHost?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  drawer?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  head?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  headCopy?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  histBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  histBtns?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  histLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  historyList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  htmlBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  htmlLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  htmlStage?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  htmlSurfaceHost?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  htmlVariantsHost?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  logBody?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  logEmptyBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  logHead?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  logList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  logSubmitBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  logTabBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  noteForm?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.FormHTMLAttributes<HTMLFormElement> & React.RefAttributes<HTMLFormElement>;
  noteInput?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>;
  pcBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pcBody?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pcContent?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pcDiagsHost?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pcEditor?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.TextareaHTMLAttributes<HTMLTextAreaElement> & React.RefAttributes<HTMLTextAreaElement>;
  pcEmptyBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pcFilesHost?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pcFoot?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pcLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  pcTabBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  redoBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  savePcBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  sourcesBody?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sourcesList?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sourcesTabBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  srcBar?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  srcEmpty?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  srcLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sub?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  synthGrid?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  synthLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  synthSection?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  tabsRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  targetLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  ttl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  undoBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "activePcTargetLabel" | "addMediaBtn" | "addMediaClickedDisabled" | "backdrop" | "backdropClickedDisabled" | "canRedo" | "canUndo" | "children" | "className" | "closeBtn" | "closeClickedDisabled" | "cls" | "createTargetsHost" | "drawer" | "hasHistory" | "hasPcDiags" | "hasSuggestions" | "head" | "headCopy" | "histBar" | "histBtns" | "histLbl" | "historyHeading" | "historyList" | "htmlBar" | "htmlLbl" | "htmlStage" | "htmlStageLabel" | "htmlSurfaceHost" | "htmlVariantsHost" | "logBody" | "logEmpty" | "logEmptyBox" | "logHead" | "logList" | "logSubmitBtn" | "logTabBtn" | "logTabClickedDisabled" | "logTabLabel" | "noteForm" | "noteInput" | "onAddMediaClicked" | "onBackdropClicked" | "onCloseClicked" | "onLogTabClicked" | "onPcTabClicked" | "onRedoClicked" | "onSavePcClicked" | "onSourcesTabClicked" | "onSubmitNoteClicked" | "onUndoClicked" | "pcBar" | "pcBody" | "pcContent" | "pcDiagsHost" | "pcEditor" | "pcEmpty" | "pcEmptyBox" | "pcFilesHost" | "pcFoot" | "pcIndexLabel" | "pcLbl" | "pcStyle" | "pcTabBtn" | "pcTabClickedDisabled" | "pcTabLabel" | "redoBtn" | "redoClickedDisabled" | "savePcBtn" | "savePcClickedDisabled" | "savePcDisabled" | "savePcLabel" | "showHtmlStage" | "sourcesBody" | "sourcesEmpty" | "sourcesList" | "sourcesTabBtn" | "sourcesTabClickedDisabled" | "sourcesTabLabel" | "srcBar" | "srcEmpty" | "srcLbl" | "style" | "sub" | "submitNoteClickedDisabled" | "subtitle" | "synthGrid" | "synthLbl" | "synthSection" | "tabLog" | "tabPc" | "tabSources" | "tabsRow" | "targetLbl" | "title" | "ttl" | "undoBtn" | "undoClickedDisabled"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopProjectDrawer = React.forwardRef<HTMLElement, BaseDesktopProjectDrawerProps>(function _DesktopProjectDrawer(props, ref) {
  const _addMediaBtnTag = (props.addMediaBtn?.as ?? "button") as React.ElementType;
  const _backdropTag = (props.backdrop?.as ?? "div") as React.ElementType;
  const _closeBtnTag = (props.closeBtn?.as ?? "button") as React.ElementType;
  const _createTargetsHostTag = (props.createTargetsHost?.as ?? "div") as React.ElementType;
  const _drawerTag = (props.drawer?.as ?? "aside") as React.ElementType;
  const _headTag = (props.head?.as ?? "div") as React.ElementType;
  const _headCopyTag = (props.headCopy?.as ?? "div") as React.ElementType;
  const _histBarTag = (props.histBar?.as ?? "div") as React.ElementType;
  const _histBtnsTag = (props.histBtns?.as ?? "div") as React.ElementType;
  const _histLblTag = (props.histLbl?.as ?? "span") as React.ElementType;
  const _historyListTag = (props.historyList?.as ?? "div") as React.ElementType;
  const _htmlBarTag = (props.htmlBar?.as ?? "div") as React.ElementType;
  const _htmlLblTag = (props.htmlLbl?.as ?? "span") as React.ElementType;
  const _htmlStageTag = (props.htmlStage?.as ?? "div") as React.ElementType;
  const _htmlSurfaceHostTag = (props.htmlSurfaceHost?.as ?? "div") as React.ElementType;
  const _htmlVariantsHostTag = (props.htmlVariantsHost?.as ?? "div") as React.ElementType;
  const _logBodyTag = (props.logBody?.as ?? "div") as React.ElementType;
  const _logEmptyBoxTag = (props.logEmptyBox?.as ?? "div") as React.ElementType;
  const _logHeadTag = (props.logHead?.as ?? "div") as React.ElementType;
  const _logListTag = (props.logList?.as ?? "div") as React.ElementType;
  const _logSubmitBtnTag = (props.logSubmitBtn?.as ?? "button") as React.ElementType;
  const _logTabBtnTag = (props.logTabBtn?.as ?? "button") as React.ElementType;
  const _noteFormTag = (props.noteForm?.as ?? "form") as React.ElementType;
  const _noteInputTag = (props.noteInput?.as ?? "input") as React.ElementType;
  const _pcBarTag = (props.pcBar?.as ?? "div") as React.ElementType;
  const _pcBodyTag = (props.pcBody?.as ?? "div") as React.ElementType;
  const _pcContentTag = (props.pcContent?.as ?? "div") as React.ElementType;
  const _pcDiagsHostTag = (props.pcDiagsHost?.as ?? "div") as React.ElementType;
  const _pcEditorTag = (props.pcEditor?.as ?? "textarea") as React.ElementType;
  const _pcEmptyBoxTag = (props.pcEmptyBox?.as ?? "div") as React.ElementType;
  const _pcFilesHostTag = (props.pcFilesHost?.as ?? "div") as React.ElementType;
  const _pcFootTag = (props.pcFoot?.as ?? "div") as React.ElementType;
  const _pcLblTag = (props.pcLbl?.as ?? "span") as React.ElementType;
  const _pcTabBtnTag = (props.pcTabBtn?.as ?? "button") as React.ElementType;
  const _redoBtnTag = (props.redoBtn?.as ?? "button") as React.ElementType;
  const _savePcBtnTag = (props.savePcBtn?.as ?? "button") as React.ElementType;
  const _sourcesBodyTag = (props.sourcesBody?.as ?? "div") as React.ElementType;
  const _sourcesListTag = (props.sourcesList?.as ?? "div") as React.ElementType;
  const _sourcesTabBtnTag = (props.sourcesTabBtn?.as ?? "button") as React.ElementType;
  const _srcBarTag = (props.srcBar?.as ?? "div") as React.ElementType;
  const _srcEmptyTag = (props.srcEmpty?.as ?? "div") as React.ElementType;
  const _srcLblTag = (props.srcLbl?.as ?? "span") as React.ElementType;
  const _subTag = (props.sub?.as ?? "div") as React.ElementType;
  const _synthGridTag = (props.synthGrid?.as ?? "div") as React.ElementType;
  const _synthLblTag = (props.synthLbl?.as ?? "div") as React.ElementType;
  const _synthSectionTag = (props.synthSection?.as ?? "div") as React.ElementType;
  const _tabsRowTag = (props.tabsRow?.as ?? "div") as React.ElementType;
  const _targetLblTag = (props.targetLbl?.as ?? "span") as React.ElementType;
  const _ttlTag = (props.ttl?.as ?? "div") as React.ElementType;
  const _undoBtnTag = (props.undoBtn?.as ?? "button") as React.ElementType;
  const rootClasses = ["_pc_DesktopProjectDrawer_div_f4cc808d_0", props.tabSources ? "v-tabSources" : "", props.tabPc ? "v-tabPc" : "", props.tabLog ? "v-tabLog" : "", props.sourcesEmpty ? "v-sourcesEmpty" : "", props.hasSuggestions ? "v-hasSuggestions" : "", props.pcEmpty ? "v-pcEmpty" : "", props.showHtmlStage ? "v-showHtmlStage" : "", props.hasPcDiags ? "v-hasPcDiags" : "", props.savePcDisabled ? "v-savePcDisabled" : "", props.hasHistory ? "v-hasHistory" : "", props.canUndo ? "v-canUndo" : "", props.canRedo ? "v-canRedo" : "", props.logEmpty ? "v-logEmpty" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.backdrop?.className, props.className].filter(Boolean).join(" ");
  return (
    <_backdropTag ref={ref as React.Ref<never>} onClick={() => { if (!props.backdropClickedDisabled) props.onBackdropClicked?.(); }} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "activePcTargetLabel", "addMediaBtn", "addMediaClickedDisabled", "backdrop", "backdropClickedDisabled", "canRedo", "canUndo", "children", "className", "closeBtn", "closeClickedDisabled", "cls", "createTargetsHost", "drawer", "hasHistory", "hasPcDiags", "hasSuggestions", "head", "headCopy", "histBar", "histBtns", "histLbl", "historyHeading", "historyList", "htmlBar", "htmlLbl", "htmlStage", "htmlStageLabel", "htmlSurfaceHost", "htmlVariantsHost", "logBody", "logEmpty", "logEmptyBox", "logHead", "logList", "logSubmitBtn", "logTabBtn", "logTabClickedDisabled", "logTabLabel", "noteForm", "noteInput", "onAddMediaClicked", "onBackdropClicked", "onCloseClicked", "onLogTabClicked", "onPcTabClicked", "onRedoClicked", "onSavePcClicked", "onSourcesTabClicked", "onSubmitNoteClicked", "onUndoClicked", "pcBar", "pcBody", "pcContent", "pcDiagsHost", "pcEditor", "pcEmpty", "pcEmptyBox", "pcFilesHost", "pcFoot", "pcIndexLabel", "pcLbl", "pcStyle", "pcTabBtn", "pcTabClickedDisabled", "pcTabLabel", "redoBtn", "redoClickedDisabled", "savePcBtn", "savePcClickedDisabled", "savePcDisabled", "savePcLabel", "showHtmlStage", "sourcesBody", "sourcesEmpty", "sourcesList", "sourcesTabBtn", "sourcesTabClickedDisabled", "sourcesTabLabel", "srcBar", "srcEmpty", "srcLbl", "style", "sub", "submitNoteClickedDisabled", "subtitle", "synthGrid", "synthLbl", "synthSection", "tabLog", "tabPc", "tabSources", "tabsRow", "targetLbl", "title", "ttl", "undoBtn", "undoClickedDisabled"])} {..._omit(props.backdrop as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.backdrop?.style, ...props.style }}>
      {props.backdrop?.children !== undefined ? props.backdrop.children : (<>
        <_drawerTag aria-label="Project Sources, Paperclip &amp; Log" role="dialog" {..._omit(props.drawer as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_aside_7821e04f_0", props.drawer?.className].filter(Boolean).join(" ")}>
          {props.drawer?.children !== undefined ? props.drawer.children : (<>
            <_headTag {..._omit(props.head as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_3a9239a4_0", props.head?.className].filter(Boolean).join(" ")}>
              {props.head?.children !== undefined ? props.head.children : (<>
                <_headCopyTag {..._omit(props.headCopy as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_9b8d2031_0", props.headCopy?.className].filter(Boolean).join(" ")}>
                  {props.headCopy?.children !== undefined ? props.headCopy.children : (<>
                    <_ttlTag {..._omit(props.ttl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_b8b339ff_0", props.ttl?.className].filter(Boolean).join(" ")}>
                      {props.ttl?.children !== undefined ? props.ttl.children : (<>
                        {props.title ?? ""}
                      </>)}
                    </_ttlTag>
                    <_subTag {..._omit(props.sub as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_66c34139_0", props.sub?.className].filter(Boolean).join(" ")}>
                      {props.sub?.children !== undefined ? props.sub.children : (<>
                        {props.subtitle ?? ""}
                      </>)}
                    </_subTag>
                  </>)}
                </_headCopyTag>
                <_closeBtnTag aria-label="Close" type="button" onClick={() => { if (!props.closeClickedDisabled) props.onCloseClicked?.(); }} disabled={Boolean(props.closeClickedDisabled)} {..._omit(props.closeBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_button_8fe9244b_0", props.closeBtn?.className].filter(Boolean).join(" ")}>
                  {props.closeBtn?.children !== undefined ? props.closeBtn.children : (<>
                    <icons.IconClose $$scopeClassName="_pc_inst_8712bcfc_0" size="xs" {..._omit(props.cls as Record<string, unknown> | undefined, ["as", "className"])} className={props.cls?.className} />
                  </>)}
                </_closeBtnTag>
              </>)}
            </_headTag>
            <_tabsRowTag {..._omit(props.tabsRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_34fcfaf2_0", props.tabsRow?.className].filter(Boolean).join(" ")}>
              {props.tabsRow?.children !== undefined ? props.tabsRow.children : (<>
                <_sourcesTabBtnTag type="button" onClick={() => { if (!props.sourcesTabClickedDisabled) props.onSourcesTabClicked?.(); }} disabled={Boolean(props.sourcesTabClickedDisabled)} {..._omit(props.sourcesTabBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_button_81a16d45_0", props.sourcesTabBtn?.className].filter(Boolean).join(" ")}>
                  {props.sourcesTabBtn?.children !== undefined ? props.sourcesTabBtn.children : (<>
                    {props.sourcesTabLabel ?? "Sources (0)"}
                  </>)}
                </_sourcesTabBtnTag>
                <_pcTabBtnTag type="button" onClick={() => { if (!props.pcTabClickedDisabled) props.onPcTabClicked?.(); }} disabled={Boolean(props.pcTabClickedDisabled)} {..._omit(props.pcTabBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_button_67aa39e6_0", props.pcTabBtn?.className].filter(Boolean).join(" ")}>
                  {props.pcTabBtn?.children !== undefined ? props.pcTabBtn.children : (<>
                    {props.pcTabLabel ?? "Paperclip (0)"}
                  </>)}
                </_pcTabBtnTag>
                <_logTabBtnTag type="button" onClick={() => { if (!props.logTabClickedDisabled) props.onLogTabClicked?.(); }} disabled={Boolean(props.logTabClickedDisabled)} {..._omit(props.logTabBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_button_cad13071_0", props.logTabBtn?.className].filter(Boolean).join(" ")}>
                  {props.logTabBtn?.children !== undefined ? props.logTabBtn.children : (<>
                    {props.logTabLabel ?? "History & Log (0)"}
                  </>)}
                </_logTabBtnTag>
              </>)}
            </_tabsRowTag>
            <_sourcesBodyTag {..._omit(props.sourcesBody as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_2e26d3a8_0", props.sourcesBody?.className].filter(Boolean).join(" ")}>
              {props.sourcesBody?.children !== undefined ? props.sourcesBody.children : (<>
                <_srcBarTag {..._omit(props.srcBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_8e89e53e_0", props.srcBar?.className].filter(Boolean).join(" ")}>
                  {props.srcBar?.children !== undefined ? props.srcBar.children : (<>
                    <_srcLblTag {..._omit(props.srcLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_span_3ddb60c8_0", props.srcLbl?.className].filter(Boolean).join(" ")}>
                      {props.srcLbl?.children !== undefined ? props.srcLbl.children : (<>
                        Attached Inspiration
                      </>)}
                    </_srcLblTag>
                    <_addMediaBtnTag type="button" onClick={() => { if (!props.addMediaClickedDisabled) props.onAddMediaClicked?.(); }} disabled={Boolean(props.addMediaClickedDisabled)} {..._omit(props.addMediaBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_button_6492c553_0", props.addMediaBtn?.className].filter(Boolean).join(" ")}>
                      {props.addMediaBtn?.children !== undefined ? props.addMediaBtn.children : (<>
                        + Add Media…
                      </>)}
                    </_addMediaBtnTag>
                  </>)}
                </_srcBarTag>
                <_srcEmptyTag {..._omit(props.srcEmpty as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_931a763a_0", props.srcEmpty?.className].filter(Boolean).join(" ")}>
                  {props.srcEmpty?.children !== undefined ? props.srcEmpty.children : (<>
                    Drop any image, sketch, video, SVG, audio, or note onto the canvas — or click + Add Media… to attach inspiration into sources/.
                  </>)}
                </_srcEmptyTag>
                <_sourcesListTag {..._omit(props.sourcesList as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopProjectDrawer_div_46d75a75_0", props.sourcesList?.className].filter(Boolean).join(" ")} />
                <_synthSectionTag {..._omit(props.synthSection as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_d1c38c50_0", props.synthSection?.className].filter(Boolean).join(" ")}>
                  {props.synthSection?.children !== undefined ? props.synthSection.children : (<>
                    <_synthLblTag {..._omit(props.synthLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_ebfa9520_0", props.synthLbl?.className].filter(Boolean).join(" ")}>
                      {props.synthLbl?.children !== undefined ? props.synthLbl.children : (<>
                        Synthesize Output Target
                      </>)}
                    </_synthLblTag>
                    <_synthGridTag {..._omit(props.synthGrid as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopProjectDrawer_div_c9208156_0", props.synthGrid?.className].filter(Boolean).join(" ")} />
                  </>)}
                </_synthSectionTag>
              </>)}
            </_sourcesBodyTag>
            <_pcBodyTag {..._omit(props.pcBody as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_dca6f8af_0", props.pcBody?.className].filter(Boolean).join(" ")}>
              {props.pcBody?.children !== undefined ? props.pcBody.children : (<>
                <_pcBarTag {..._omit(props.pcBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_1ae1629f_0", props.pcBar?.className].filter(Boolean).join(" ")}>
                  {props.pcBar?.children !== undefined ? props.pcBar.children : (<>
                    <_pcLblTag {..._omit(props.pcLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_span_afbf6dee_0", props.pcLbl?.className].filter(Boolean).join(" ")}>
                      {props.pcLbl?.children !== undefined ? props.pcLbl.children : (<>
                        {props.pcIndexLabel ?? "Paperclip Files"}
                      </>)}
                    </_pcLblTag>
                    <_createTargetsHostTag {..._omit(props.createTargetsHost as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopProjectDrawer_div_9b1a4710_0", props.createTargetsHost?.className].filter(Boolean).join(" ")} />
                  </>)}
                </_pcBarTag>
                <_pcEmptyBoxTag {..._omit(props.pcEmptyBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_c89588dc_0", props.pcEmptyBox?.className].filter(Boolean).join(" ")}>
                  {props.pcEmptyBox?.children !== undefined ? props.pcEmptyBox.children : (<>
                    No Paperclip .pc files yet. Drop media onto the canvas or click a + target button above.
                  </>)}
                </_pcEmptyBoxTag>
                <_pcContentTag {..._omit(props.pcContent as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_6be47f27_0", props.pcContent?.className].filter(Boolean).join(" ")}>
                  {props.pcContent?.children !== undefined ? props.pcContent.children : (<>
                    <_pcFilesHostTag {..._omit(props.pcFilesHost as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopProjectDrawer_div_06ab4b42_0", props.pcFilesHost?.className].filter(Boolean).join(" ")} />
                    <_htmlStageTag {..._omit(props.htmlStage as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_a7a8ad01_0", props.htmlStage?.className].filter(Boolean).join(" ")}>
                      {props.htmlStage?.children !== undefined ? props.htmlStage.children : (<>
                        <_htmlBarTag {..._omit(props.htmlBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_90ef0c49_0", props.htmlBar?.className].filter(Boolean).join(" ")}>
                          {props.htmlBar?.children !== undefined ? props.htmlBar.children : (<>
                            <_htmlLblTag {..._omit(props.htmlLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_span_6b087957_0", props.htmlLbl?.className].filter(Boolean).join(" ")}>
                              {props.htmlLbl?.children !== undefined ? props.htmlLbl.children : (<>
                                {props.htmlStageLabel ?? "Live Shadow DOM"}
                              </>)}
                            </_htmlLblTag>
                            <_htmlVariantsHostTag {..._omit(props.htmlVariantsHost as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopProjectDrawer_div_62df9238_0", props.htmlVariantsHost?.className].filter(Boolean).join(" ")} />
                          </>)}
                        </_htmlBarTag>
                        <_htmlSurfaceHostTag {..._omit(props.htmlSurfaceHost as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopProjectDrawer_div_03ba1811_0", props.htmlSurfaceHost?.className].filter(Boolean).join(" ")} />
                      </>)}
                    </_htmlStageTag>
                    <_pcEditorTag spellcheck="false" {..._omit(props.pcEditor as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopProjectDrawer_textarea_892b9e03_0", props.pcEditor?.className].filter(Boolean).join(" ")} />
                    <_pcDiagsHostTag {..._omit(props.pcDiagsHost as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopProjectDrawer_div_6fb602d1_0", props.pcDiagsHost?.className].filter(Boolean).join(" ")} />
                    <_pcFootTag {..._omit(props.pcFoot as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_9b83dbf9_0", props.pcFoot?.className].filter(Boolean).join(" ")}>
                      {props.pcFoot?.children !== undefined ? props.pcFoot.children : (<>
                        <_targetLblTag {..._omit(props.targetLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_span_3f157ff1_0", props.targetLbl?.className].filter(Boolean).join(" ")}>
                          {props.targetLbl?.children !== undefined ? props.targetLbl.children : (<>
                            {props.activePcTargetLabel ?? "any"}
                          </>)}
                        </_targetLblTag>
                        <_savePcBtnTag type="button" onClick={() => { if (!props.savePcClickedDisabled) props.onSavePcClicked?.(); }} disabled={Boolean(props.savePcClickedDisabled)} {..._omit(props.savePcBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_button_90a4dca0_0", props.savePcBtn?.className].filter(Boolean).join(" ")}>
                          {props.savePcBtn?.children !== undefined ? props.savePcBtn.children : (<>
                            {props.savePcLabel ?? "Save"}
                          </>)}
                        </_savePcBtnTag>
                      </>)}
                    </_pcFootTag>
                  </>)}
                </_pcContentTag>
              </>)}
            </_pcBodyTag>
            <_logBodyTag {..._omit(props.logBody as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_2c46b98c_0", props.logBody?.className].filter(Boolean).join(" ")}>
              {props.logBody?.children !== undefined ? props.logBody.children : (<>
                <_histBarTag {..._omit(props.histBar as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_869bdca2_0", props.histBar?.className].filter(Boolean).join(" ")}>
                  {props.histBar?.children !== undefined ? props.histBar.children : (<>
                    <_histLblTag {..._omit(props.histLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_span_8682f70f_0", props.histLbl?.className].filter(Boolean).join(" ")}>
                      {props.histLbl?.children !== undefined ? props.histLbl.children : (<>
                        {props.historyHeading ?? "Project History"}
                      </>)}
                    </_histLblTag>
                    <_histBtnsTag {..._omit(props.histBtns as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_b186e0e7_0", props.histBtns?.className].filter(Boolean).join(" ")}>
                      {props.histBtns?.children !== undefined ? props.histBtns.children : (<>
                        <_undoBtnTag type="button" onClick={() => { if (!props.undoClickedDisabled) props.onUndoClicked?.(); }} disabled={Boolean(props.undoClickedDisabled)} {..._omit(props.undoBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_button_922554f3_0", props.undoBtn?.className].filter(Boolean).join(" ")}>
                          {props.undoBtn?.children !== undefined ? props.undoBtn.children : (<>
                            Undo
                          </>)}
                        </_undoBtnTag>
                        <_redoBtnTag type="button" onClick={() => { if (!props.redoClickedDisabled) props.onRedoClicked?.(); }} disabled={Boolean(props.redoClickedDisabled)} {..._omit(props.redoBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_button_b4535639_0", props.redoBtn?.className].filter(Boolean).join(" ")}>
                          {props.redoBtn?.children !== undefined ? props.redoBtn.children : (<>
                            Redo
                          </>)}
                        </_redoBtnTag>
                      </>)}
                    </_histBtnsTag>
                  </>)}
                </_histBarTag>
                <_historyListTag {..._omit(props.historyList as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopProjectDrawer_div_89eadb77_0", props.historyList?.className].filter(Boolean).join(" ")} />
                <_logHeadTag {..._omit(props.logHead as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_31226dcf_0", props.logHead?.className].filter(Boolean).join(" ")}>
                  {props.logHead?.children !== undefined ? props.logHead.children : (<>
                    Conversation Log
                  </>)}
                </_logHeadTag>
                <_logEmptyBoxTag {..._omit(props.logEmptyBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_div_34bcb8d7_0", props.logEmptyBox?.className].filter(Boolean).join(" ")}>
                  {props.logEmptyBox?.children !== undefined ? props.logEmptyBox.children : (<>
                    Project conversation history (conversations/main.jsonl) will be saved here automatically across Studio &amp; MCP sessions.
                  </>)}
                </_logEmptyBoxTag>
                <_logListTag {..._omit(props.logList as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopProjectDrawer_div_5e85e04d_0", props.logList?.className].filter(Boolean).join(" ")} />
                <_noteFormTag {..._omit(props.noteForm as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_form_cf26213a_0", props.noteForm?.className].filter(Boolean).join(" ")}>
                  {props.noteForm?.children !== undefined ? props.noteForm.children : (<>
                    <_noteInputTag placeholder="Add note to project log…" type="text" {..._omit(props.noteInput as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopProjectDrawer_input_b4ba6fcc_0", props.noteInput?.className].filter(Boolean).join(" ")} />
                    <_logSubmitBtnTag type="submit" onClick={() => { if (!props.submitNoteClickedDisabled) props.onSubmitNoteClicked?.(); }} disabled={Boolean(props.submitNoteClickedDisabled)} {..._omit(props.logSubmitBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopProjectDrawer_button_6b811ab8_0", props.logSubmitBtn?.className].filter(Boolean).join(" ")}>
                      {props.logSubmitBtn?.children !== undefined ? props.logSubmitBtn.children : (<>
                        Log
                      </>)}
                    </_logSubmitBtnTag>
                  </>)}
                </_noteFormTag>
              </>)}
            </_logBodyTag>
          </>)}
        </_drawerTag>
      </>)}
    </_backdropTag>
  );
});

export type DesktopProjectDrawerProps = BaseDesktopProjectDrawerProps;
export const DesktopProjectDrawer = React.memo(_DesktopProjectDrawer);

export type BaseDesktopSourceRowProps = {
  filename?: string;
  infoText?: string;
  extLabel?: string;
  thumbUrl?: string;
  hasThumb?: boolean;
  extEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  infoRow?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  meta?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  name?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rAudio?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rMotion?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rNote?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rPalette?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rStyle?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  rSubject?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  roleSelect?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SelectHTMLAttributes<HTMLSelectElement> & React.RefAttributes<HTMLSelectElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  sizeLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  thumbBox?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  thumbImg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ImgHTMLAttributes<HTMLImageElement> & React.RefAttributes<HTMLImageElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "extEl" | "extLabel" | "filename" | "hasThumb" | "infoRow" | "infoText" | "meta" | "name" | "pcStyle" | "rAudio" | "rMotion" | "rNote" | "rPalette" | "rStyle" | "rSubject" | "roleSelect" | "root" | "sizeLbl" | "style" | "thumbBox" | "thumbImg" | "thumbUrl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopSourceRow = React.forwardRef<HTMLElement, BaseDesktopSourceRowProps>(function _DesktopSourceRow(props, ref) {
  const _extElTag = (props.extEl?.as ?? "span") as React.ElementType;
  const _infoRowTag = (props.infoRow?.as ?? "div") as React.ElementType;
  const _metaTag = (props.meta?.as ?? "div") as React.ElementType;
  const _nameTag = (props.name?.as ?? "div") as React.ElementType;
  const _rAudioTag = (props.rAudio?.as ?? "option") as React.ElementType;
  const _rMotionTag = (props.rMotion?.as ?? "option") as React.ElementType;
  const _rNoteTag = (props.rNote?.as ?? "option") as React.ElementType;
  const _rPaletteTag = (props.rPalette?.as ?? "option") as React.ElementType;
  const _rStyleTag = (props.rStyle?.as ?? "option") as React.ElementType;
  const _rSubjectTag = (props.rSubject?.as ?? "option") as React.ElementType;
  const _roleSelectTag = (props.roleSelect?.as ?? "select") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _sizeLblTag = (props.sizeLbl?.as ?? "span") as React.ElementType;
  const _thumbBoxTag = (props.thumbBox?.as ?? "div") as React.ElementType;
  const _thumbImgTag = (props.thumbImg?.as ?? "img") as React.ElementType;
  const rootClasses = ["_pc_DesktopSourceRow_div_aa235bb4_0", props.hasThumb ? "v-hasThumb" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "extEl", "extLabel", "filename", "hasThumb", "infoRow", "infoText", "meta", "name", "pcStyle", "rAudio", "rMotion", "rNote", "rPalette", "rStyle", "rSubject", "roleSelect", "root", "sizeLbl", "style", "thumbBox", "thumbImg", "thumbUrl"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_thumbBoxTag {..._omit(props.thumbBox as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSourceRow_div_b817c9d7_0", props.thumbBox?.className].filter(Boolean).join(" ")}>
          {props.thumbBox?.children !== undefined ? props.thumbBox.children : (<>
            <_thumbImgTag alt={props.filename ?? ""} src={props.thumbUrl ?? ""} {..._omit(props.thumbImg as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_DesktopSourceRow_img_f7a20858_0", props.thumbImg?.className].filter(Boolean).join(" ")} />
            <_extElTag {..._omit(props.extEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSourceRow_span_9227e56e_0", props.extEl?.className].filter(Boolean).join(" ")}>
              {props.extEl?.children !== undefined ? props.extEl.children : (<>
                {props.extLabel ?? "FILE"}
              </>)}
            </_extElTag>
          </>)}
        </_thumbBoxTag>
        <_metaTag {..._omit(props.meta as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSourceRow_div_e046b7d7_0", props.meta?.className].filter(Boolean).join(" ")}>
          {props.meta?.children !== undefined ? props.meta.children : (<>
            <_nameTag title={props.filename ?? ""} {..._omit(props.name as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSourceRow_div_e71db416_0", props.name?.className].filter(Boolean).join(" ")}>
              {props.name?.children !== undefined ? props.name.children : (<>
                {props.filename ?? ""}
              </>)}
            </_nameTag>
            <_infoRowTag {..._omit(props.infoRow as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSourceRow_div_befecfeb_0", props.infoRow?.className].filter(Boolean).join(" ")}>
              {props.infoRow?.children !== undefined ? props.infoRow.children : (<>
                <_sizeLblTag {..._omit(props.sizeLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSourceRow_span_c86481c5_0", props.sizeLbl?.className].filter(Boolean).join(" ")}>
                  {props.sizeLbl?.children !== undefined ? props.sizeLbl.children : (<>
                    {props.infoText ?? ""}
                  </>)}
                </_sizeLblTag>
                <_roleSelectTag aria-label="Source role" {..._omit(props.roleSelect as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSourceRow_select_b9ce7968_0", props.roleSelect?.className].filter(Boolean).join(" ")}>
                  {props.roleSelect?.children !== undefined ? props.roleSelect.children : (<>
                    <_rSubjectTag value="subject" {..._omit(props.rSubject as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSourceRow_option_9b7669e4_0", props.rSubject?.className].filter(Boolean).join(" ")}>
                      {props.rSubject?.children !== undefined ? props.rSubject.children : (<>
                        Subject
                      </>)}
                    </_rSubjectTag>
                    <_rStyleTag value="style-ref" {..._omit(props.rStyle as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSourceRow_option_33362191_0", props.rStyle?.className].filter(Boolean).join(" ")}>
                      {props.rStyle?.children !== undefined ? props.rStyle.children : (<>
                        Style Ref
                      </>)}
                    </_rStyleTag>
                    <_rMotionTag value="motion-ref" {..._omit(props.rMotion as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSourceRow_option_56f5d056_0", props.rMotion?.className].filter(Boolean).join(" ")}>
                      {props.rMotion?.children !== undefined ? props.rMotion.children : (<>
                        Motion Ref
                      </>)}
                    </_rMotionTag>
                    <_rPaletteTag value="palette-ref" {..._omit(props.rPalette as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSourceRow_option_dde90aab_0", props.rPalette?.className].filter(Boolean).join(" ")}>
                      {props.rPalette?.children !== undefined ? props.rPalette.children : (<>
                        Palette Ref
                      </>)}
                    </_rPaletteTag>
                    <_rAudioTag value="audio" {..._omit(props.rAudio as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSourceRow_option_eee69c86_0", props.rAudio?.className].filter(Boolean).join(" ")}>
                      {props.rAudio?.children !== undefined ? props.rAudio.children : (<>
                        Audio
                      </>)}
                    </_rAudioTag>
                    <_rNoteTag value="note" {..._omit(props.rNote as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopSourceRow_option_65611ba8_0", props.rNote?.className].filter(Boolean).join(" ")}>
                      {props.rNote?.children !== undefined ? props.rNote.children : (<>
                        Note
                      </>)}
                    </_rNoteTag>
                  </>)}
                </_roleSelectTag>
              </>)}
            </_infoRowTag>
          </>)}
        </_metaTag>
      </>)}
    </_rootTag>
  );
});

export type DesktopSourceRowProps = BaseDesktopSourceRowProps;
export const DesktopSourceRow = React.memo(_DesktopSourceRow);

export type BaseDesktopPcDiagRowProps = {
  locText?: string;
  message?: string;
  hintText?: string;
  isError?: boolean;
  hasHint?: boolean;
  hintLine?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  loc?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  mainLine?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  msg?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "children" | "className" | "hasHint" | "hintLine" | "hintText" | "isError" | "loc" | "locText" | "mainLine" | "message" | "msg" | "pcStyle" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopPcDiagRow = React.forwardRef<HTMLElement, BaseDesktopPcDiagRowProps>(function _DesktopPcDiagRow(props, ref) {
  const _hintLineTag = (props.hintLine?.as ?? "div") as React.ElementType;
  const _locTag = (props.loc?.as ?? "span") as React.ElementType;
  const _mainLineTag = (props.mainLine?.as ?? "div") as React.ElementType;
  const _msgTag = (props.msg?.as ?? "span") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopPcDiagRow_div_2f1e91cd_0", props.isError ? "v-isError" : "", props.hasHint ? "v-hasHint" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "hasHint", "hintLine", "hintText", "isError", "loc", "locText", "mainLine", "message", "msg", "pcStyle", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_mainLineTag {..._omit(props.mainLine as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopPcDiagRow_div_3045b695_0", props.mainLine?.className].filter(Boolean).join(" ")}>
          {props.mainLine?.children !== undefined ? props.mainLine.children : (<>
            <_locTag {..._omit(props.loc as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopPcDiagRow_span_ba9af767_0", props.loc?.className].filter(Boolean).join(" ")}>
              {props.loc?.children !== undefined ? props.loc.children : (<>
                {props.locText ?? ""}
              </>)}
            </_locTag>
            <_msgTag {..._omit(props.msg as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopPcDiagRow_span_3a1b92fc_0", props.msg?.className].filter(Boolean).join(" ")}>
              {props.msg?.children !== undefined ? props.msg.children : (<>
                {props.message ?? ""}
              </>)}
            </_msgTag>
          </>)}
        </_mainLineTag>
        <_hintLineTag {..._omit(props.hintLine as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopPcDiagRow_div_448a8b01_0", props.hintLine?.className].filter(Boolean).join(" ")}>
          {props.hintLine?.children !== undefined ? props.hintLine.children : (<>
            {props.hintText ?? ""}
          </>)}
        </_hintLineTag>
      </>)}
    </_rootTag>
  );
});

export type DesktopPcDiagRowProps = BaseDesktopPcDiagRowProps;
export const DesktopPcDiagRow = React.memo(_DesktopPcDiagRow);

export type BaseDesktopHistoryRowProps = {
  idxText?: string;
  label?: string;
  active?: boolean;
  future?: boolean;
  isAi?: boolean;
  disabled?: boolean;
  onRestoreClicked?: () => void;
  restoreClickedDisabled?: boolean;
  aiBadge?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  currentLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  idx?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  lbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  meta?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  restoreBtn?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "active" | "aiBadge" | "children" | "className" | "currentLbl" | "disabled" | "future" | "idx" | "idxText" | "isAi" | "label" | "lbl" | "meta" | "onRestoreClicked" | "pcStyle" | "restoreBtn" | "restoreClickedDisabled" | "root" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopHistoryRow = React.forwardRef<HTMLElement, BaseDesktopHistoryRowProps>(function _DesktopHistoryRow(props, ref) {
  const _aiBadgeTag = (props.aiBadge?.as ?? "span") as React.ElementType;
  const _currentLblTag = (props.currentLbl?.as ?? "span") as React.ElementType;
  const _idxTag = (props.idx?.as ?? "span") as React.ElementType;
  const _lblTag = (props.lbl?.as ?? "span") as React.ElementType;
  const _metaTag = (props.meta?.as ?? "div") as React.ElementType;
  const _restoreBtnTag = (props.restoreBtn?.as ?? "button") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopHistoryRow_div_3b5b1447_0", props.active ? "v-active" : "", props.future ? "v-future" : "", props.isAi ? "v-isAi" : "", props.disabled ? "v-disabled" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "active", "aiBadge", "children", "className", "currentLbl", "disabled", "future", "idx", "idxText", "isAi", "label", "lbl", "meta", "onRestoreClicked", "pcStyle", "restoreBtn", "restoreClickedDisabled", "root", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_metaTag {..._omit(props.meta as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopHistoryRow_div_324b5a60_0", props.meta?.className].filter(Boolean).join(" ")}>
          {props.meta?.children !== undefined ? props.meta.children : (<>
            <_idxTag {..._omit(props.idx as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopHistoryRow_span_3d42efde_0", props.idx?.className].filter(Boolean).join(" ")}>
              {props.idx?.children !== undefined ? props.idx.children : (<>
                {props.idxText ?? "0"}
              </>)}
            </_idxTag>
            <_lblTag {..._omit(props.lbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopHistoryRow_span_074c6767_0", props.lbl?.className].filter(Boolean).join(" ")}>
              {props.lbl?.children !== undefined ? props.lbl.children : (<>
                {props.label ?? ""}
              </>)}
            </_lblTag>
            <_aiBadgeTag {..._omit(props.aiBadge as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopHistoryRow_span_7918164c_0", props.aiBadge?.className].filter(Boolean).join(" ")}>
              {props.aiBadge?.children !== undefined ? props.aiBadge.children : (<>
                AI
              </>)}
            </_aiBadgeTag>
          </>)}
        </_metaTag>
        <_restoreBtnTag type="button" onClick={() => { if (!props.restoreClickedDisabled) props.onRestoreClicked?.(); }} disabled={Boolean(props.restoreClickedDisabled)} {..._omit(props.restoreBtn as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopHistoryRow_button_223527a0_0", props.restoreBtn?.className].filter(Boolean).join(" ")}>
          {props.restoreBtn?.children !== undefined ? props.restoreBtn.children : (<>
            Restore
          </>)}
        </_restoreBtnTag>
        <_currentLblTag {..._omit(props.currentLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopHistoryRow_span_483b70d3_0", props.currentLbl?.className].filter(Boolean).join(" ")}>
          {props.currentLbl?.children !== undefined ? props.currentLbl.children : (<>
            Current
          </>)}
        </_currentLblTag>
      </>)}
    </_rootTag>
  );
});

export type DesktopHistoryRowProps = BaseDesktopHistoryRowProps;
export const DesktopHistoryRow = React.memo(_DesktopHistoryRow);

export type BaseDesktopLogEntryRowProps = {
  author?: string;
  styleTag?: string;
  filesText?: string;
  bodyText?: string;
  hasStyle?: boolean;
  hasFiles?: boolean;
  authLbl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  filesEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  meta?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  styleEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  textEl?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "$$scopeClassName" | "authLbl" | "author" | "bodyText" | "children" | "className" | "filesEl" | "filesText" | "hasFiles" | "hasStyle" | "meta" | "pcStyle" | "root" | "style" | "styleEl" | "styleTag" | "textEl"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _DesktopLogEntryRow = React.forwardRef<HTMLElement, BaseDesktopLogEntryRowProps>(function _DesktopLogEntryRow(props, ref) {
  const _authLblTag = (props.authLbl?.as ?? "span") as React.ElementType;
  const _filesElTag = (props.filesEl?.as ?? "span") as React.ElementType;
  const _metaTag = (props.meta?.as ?? "div") as React.ElementType;
  const _rootTag = (props.root?.as ?? "div") as React.ElementType;
  const _styleElTag = (props.styleEl?.as ?? "span") as React.ElementType;
  const _textElTag = (props.textEl?.as ?? "div") as React.ElementType;
  const rootClasses = ["_pc_DesktopLogEntryRow_div_8f4cab65_0", props.hasStyle ? "v-hasStyle" : "", props.hasFiles ? "v-hasFiles" : "", props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "authLbl", "author", "bodyText", "children", "className", "filesEl", "filesText", "hasFiles", "hasStyle", "meta", "pcStyle", "root", "style", "styleEl", "styleTag", "textEl"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_metaTag {..._omit(props.meta as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopLogEntryRow_div_8c109cd9_0", props.meta?.className].filter(Boolean).join(" ")}>
          {props.meta?.children !== undefined ? props.meta.children : (<>
            <_authLblTag {..._omit(props.authLbl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopLogEntryRow_span_840f6dca_0", props.authLbl?.className].filter(Boolean).join(" ")}>
              {props.authLbl?.children !== undefined ? props.authLbl.children : (<>
                {props.author ?? ""}
              </>)}
            </_authLblTag>
            <_styleElTag {..._omit(props.styleEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopLogEntryRow_span_fdafecf6_0", props.styleEl?.className].filter(Boolean).join(" ")}>
              {props.styleEl?.children !== undefined ? props.styleEl.children : (<>
                {props.styleTag ?? ""}
              </>)}
            </_styleElTag>
            <_filesElTag {..._omit(props.filesEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopLogEntryRow_span_7333d9ac_0", props.filesEl?.className].filter(Boolean).join(" ")}>
              {props.filesEl?.children !== undefined ? props.filesEl.children : (<>
                {props.filesText ?? ""}
              </>)}
            </_filesElTag>
          </>)}
        </_metaTag>
        <_textElTag {..._omit(props.textEl as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_DesktopLogEntryRow_div_a681d6b2_0", props.textEl?.className].filter(Boolean).join(" ")}>
          {props.textEl?.children !== undefined ? props.textEl.children : (<>
            {props.bodyText ?? ""}
          </>)}
        </_textElTag>
      </>)}
    </_rootTag>
  );
});

export type DesktopLogEntryRowProps = BaseDesktopLogEntryRowProps;
export const DesktopLogEntryRow = React.memo(_DesktopLogEntryRow);

