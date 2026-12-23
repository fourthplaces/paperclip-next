import React from "react";
import "./kit-icons.pc.css";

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

export type BaseIconPointerProps = {
  size?: "sm" | "xs" | "md";
  p1?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p1" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconPointer = React.forwardRef<SVGSVGElement, BaseIconPointerProps>(function _IconPointer(props, ref) {
  const _p1Tag = (props.p1?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconPointer_svg_052d7712_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p1", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p1Tag d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p1 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPointer_path_6bfe025c_0", props.p1?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconPointerProps = BaseIconPointerProps;
export const IconPointer = React.memo(_IconPointer);

export type BaseIconFrameProps = {
  size?: "sm" | "xs" | "md";
  p2?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p2" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconFrame = React.forwardRef<SVGSVGElement, BaseIconFrameProps>(function _IconFrame(props, ref) {
  const _p2Tag = (props.p2?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconFrame_svg_c5ae147e_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p2", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p2Tag d="M22 6H2m20 12H2M6 2v20M18 2v20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p2 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFrame_path_4c48bb4c_0", props.p2?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconFrameProps = BaseIconFrameProps;
export const IconFrame = React.memo(_IconFrame);

export type BaseIconLayersProps = {
  size?: "sm" | "xs" | "md";
  p3?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p4?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p5?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p6?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p3" | "p4" | "p5" | "p6" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconLayers = React.forwardRef<SVGSVGElement, BaseIconLayersProps>(function _IconLayers(props, ref) {
  const _p3Tag = (props.p3?.as ?? "g") as React.ElementType;
  const _p4Tag = (props.p4?.as ?? "path") as React.ElementType;
  const _p5Tag = (props.p5?.as ?? "path") as React.ElementType;
  const _p6Tag = (props.p6?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconLayers_svg_92adb853_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p3", "p4", "p5", "p6", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p3Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p3 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconLayers_g_1ae6cd21_0", props.p3?.className].filter(Boolean).join(" ")}>
          {props.p3?.children !== undefined ? props.p3.children : (<>
            <_p4Tag d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" {..._omit(props.p4 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconLayers_path_0c4c5819_0", props.p4?.className].filter(Boolean).join(" ")} />
            <_p5Tag d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" {..._omit(props.p5 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconLayers_path_0b4c5686_0", props.p5?.className].filter(Boolean).join(" ")} />
            <_p6Tag d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" {..._omit(props.p6 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconLayers_path_0a4c54f3_0", props.p6?.className].filter(Boolean).join(" ")} />
          </>)}
        </_p3Tag>
      </>)}
    </_rootTag>
  );
});

export type IconLayersProps = BaseIconLayersProps;
export const IconLayers = React.memo(_IconLayers);

export type BaseIconComponentProps = {
  size?: "sm" | "xs" | "md";
  p7?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p7" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconComponent = React.forwardRef<SVGSVGElement, BaseIconComponentProps>(function _IconComponent(props, ref) {
  const _p7Tag = (props.p7?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconComponent_svg_7fd4ed4c_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p7", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p7Tag d="M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0zm-13.239 0a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0zm6.619 6.619a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0zm0-13.238a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p7 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconComponent_path_cebf006f_0", props.p7?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconComponentProps = BaseIconComponentProps;
export const IconComponent = React.memo(_IconComponent);

export type BaseIconDiamondProps = {
  size?: "sm" | "xs" | "md";
  p8?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p8" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconDiamond = React.forwardRef<SVGSVGElement, BaseIconDiamondProps>(function _IconDiamond(props, ref) {
  const _p8Tag = (props.p8?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconDiamond_svg_afda8d9b_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p8", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p8Tag d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p8 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconDiamond_path_f51aa8d7_0", props.p8?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconDiamondProps = BaseIconDiamondProps;
export const IconDiamond = React.memo(_IconDiamond);

export type BaseIconSlotProps = {
  size?: "sm" | "xs" | "md";
  p10?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p11?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p9?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p10" | "p11" | "p9" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconSlot = React.forwardRef<SVGSVGElement, BaseIconSlotProps>(function _IconSlot(props, ref) {
  const _p10Tag = (props.p10?.as ?? "path") as React.ElementType;
  const _p11Tag = (props.p11?.as ?? "path") as React.ElementType;
  const _p9Tag = (props.p9?.as ?? "g") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconSlot_svg_62100061_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p10", "p11", "p9", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p9Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p9 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconSlot_g_46e69425_0", props.p9?.className].filter(Boolean).join(" ")}>
          {props.p9?.children !== undefined ? props.p9.children : (<>
            <_p10Tag d="m15 10l5 5l-5 5" {..._omit(props.p10 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconSlot_path_5b440cda_0", props.p10?.className].filter(Boolean).join(" ")} />
            <_p11Tag d="M4 4v7a4 4 0 0 0 4 4h12" {..._omit(props.p11 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconSlot_path_5c440e6d_0", props.p11?.className].filter(Boolean).join(" ")} />
          </>)}
        </_p9Tag>
      </>)}
    </_rootTag>
  );
});

export type IconSlotProps = BaseIconSlotProps;
export const IconSlot = React.memo(_IconSlot);

export type BaseIconBoxProps = {
  size?: "sm" | "xs" | "md";
  p12?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p12" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconBox = React.forwardRef<SVGSVGElement, BaseIconBoxProps>(function _IconBox(props, ref) {
  const _p12Tag = (props.p12?.as ?? "rect") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconBox_svg_e79ece22_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p12", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p12Tag fill="none" height="18" rx="2" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" width="18" x="3" y="3" {..._omit(props.p12 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconBox_rect_d79cdaf9_0", props.p12?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconBoxProps = BaseIconBoxProps;
export const IconBox = React.memo(_IconBox);

export type BaseIconTypeProps = {
  size?: "sm" | "xs" | "md";
  p13?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p13" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconType = React.forwardRef<SVGSVGElement, BaseIconTypeProps>(function _IconType(props, ref) {
  const _p13Tag = (props.p13?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconType_svg_78d153ad_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p13", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p13Tag d="M12 4v16M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2M9 20h6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p13 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconType_path_7eb09a1d_0", props.p13?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconTypeProps = BaseIconTypeProps;
export const IconType = React.memo(_IconType);

export type BaseIconFolderProps = {
  size?: "sm" | "xs" | "md";
  p14?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p14" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconFolder = React.forwardRef<SVGSVGElement, BaseIconFolderProps>(function _IconFolder(props, ref) {
  const _p14Tag = (props.p14?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconFolder_svg_3896bae5_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p14", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p14Tag d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p14 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFolder_path_c87b4cce_0", props.p14?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconFolderProps = BaseIconFolderProps;
export const IconFolder = React.memo(_IconFolder);

export type BaseIconFolderOpenProps = {
  size?: "sm" | "xs" | "md";
  p15?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p15" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconFolderOpen = React.forwardRef<SVGSVGElement, BaseIconFolderOpenProps>(function _IconFolderOpen(props, ref) {
  const _p15Tag = (props.p15?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconFolderOpen_svg_67ffe179_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p15", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p15Tag d="m6 14l1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p15 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFolderOpen_path_559dcb7f_0", props.p15?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconFolderOpenProps = BaseIconFolderOpenProps;
export const IconFolderOpen = React.memo(_IconFolderOpen);

export type BaseIconFileProps = {
  size?: "sm" | "xs" | "md";
  p16?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p17?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p18?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p16" | "p17" | "p18" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconFile = React.forwardRef<SVGSVGElement, BaseIconFileProps>(function _IconFile(props, ref) {
  const _p16Tag = (props.p16?.as ?? "g") as React.ElementType;
  const _p17Tag = (props.p17?.as ?? "path") as React.ElementType;
  const _p18Tag = (props.p18?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconFile_svg_e760e027_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p16", "p17", "p18", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p16Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p16 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconFile_g_d7b00def_0", props.p16?.className].filter(Boolean).join(" ")}>
          {props.p16?.children !== undefined ? props.p16.children : (<>
            <_p17Tag d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" {..._omit(props.p17 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFile_path_75af3778_0", props.p17?.className].filter(Boolean).join(" ")} />
            <_p18Tag d="M14 2v4a2 2 0 0 0 2 2h4M5 12l-3 3l3 3m4 0l3-3l-3-3" {..._omit(props.p18 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFile_path_74af35e5_0", props.p18?.className].filter(Boolean).join(" ")} />
          </>)}
        </_p16Tag>
      </>)}
    </_rootTag>
  );
});

export type IconFileProps = BaseIconFileProps;
export const IconFile = React.memo(_IconFile);

export type BaseIconSparklesProps = {
  size?: "sm" | "xs" | "md";
  p19?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p20?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p21?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p19" | "p20" | "p21" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconSparkles = React.forwardRef<SVGSVGElement, BaseIconSparklesProps>(function _IconSparkles(props, ref) {
  const _p19Tag = (props.p19?.as ?? "g") as React.ElementType;
  const _p20Tag = (props.p20?.as ?? "path") as React.ElementType;
  const _p21Tag = (props.p21?.as ?? "circle") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconSparkles_svg_d5921872_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p19", "p20", "p21", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p19Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p19 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconSparkles_g_5c103093_0", props.p19?.className].filter(Boolean).join(" ")}>
          {props.p19?.children !== undefined ? props.p19.children : (<>
            <_p20Tag d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4m2-2h-4" {..._omit(props.p20 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconSparkles_path_e4a40119_0", props.p20?.className].filter(Boolean).join(" ")} />
            <_p21Tag cx="4" cy="20" r="2" {..._omit(props.p21 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconSparkles_circle_d0339549_0", props.p21?.className].filter(Boolean).join(" ")} />
          </>)}
        </_p19Tag>
      </>)}
    </_rootTag>
  );
});

export type IconSparklesProps = BaseIconSparklesProps;
export const IconSparkles = React.memo(_IconSparkles);

export type BaseIconPencilProps = {
  size?: "sm" | "xs" | "md";
  p22?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p22" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconPencil = React.forwardRef<SVGSVGElement, BaseIconPencilProps>(function _IconPencil(props, ref) {
  const _p22Tag = (props.p22?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconPencil_svg_abb174b0_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p22", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p22Tag d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497zM15 5l4 4" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p22 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPencil_path_c125804c_0", props.p22?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconPencilProps = BaseIconPencilProps;
export const IconPencil = React.memo(_IconPencil);

export type BaseIconCommentProps = {
  size?: "sm" | "xs" | "md";
  p23?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p23" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconComment = React.forwardRef<SVGSVGElement, BaseIconCommentProps>(function _IconComment(props, ref) {
  const _p23Tag = (props.p23?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconComment_svg_681ea09e_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p23", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p23Tag d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p23 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconComment_path_ed7b1041_0", props.p23?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconCommentProps = BaseIconCommentProps;
export const IconComment = React.memo(_IconComment);

export type BaseIconPlayProps = {
  size?: "sm" | "xs" | "md";
  p24?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p24" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconPlay = React.forwardRef<SVGSVGElement, BaseIconPlayProps>(function _IconPlay(props, ref) {
  const _p24Tag = (props.p24?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconPlay_svg_bc804037_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p24", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p24Tag d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p24 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPlay_path_05be49c5_0", props.p24?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconPlayProps = BaseIconPlayProps;
export const IconPlay = React.memo(_IconPlay);

export type BaseIconHistoryProps = {
  size?: "sm" | "xs" | "md";
  p25?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p26?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p27?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p25" | "p26" | "p27" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconHistory = React.forwardRef<SVGSVGElement, BaseIconHistoryProps>(function _IconHistory(props, ref) {
  const _p25Tag = (props.p25?.as ?? "g") as React.ElementType;
  const _p26Tag = (props.p26?.as ?? "path") as React.ElementType;
  const _p27Tag = (props.p27?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconHistory_svg_adacb56b_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p25", "p26", "p27", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p25Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p25 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconHistory_g_4c9c6819_0", props.p25?.className].filter(Boolean).join(" ")}>
          {props.p25?.children !== undefined ? props.p25.children : (<>
            <_p26Tag d="M3 12a9 9 0 1 0 9-9a9.75 9.75 0 0 0-6.74 2.74L3 8" {..._omit(props.p26 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconHistory_path_a649ad91_0", props.p26?.className].filter(Boolean).join(" ")} />
            <_p27Tag d="M3 3v5h5" {..._omit(props.p27 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconHistory_path_a549abfe_0", props.p27?.className].filter(Boolean).join(" ")} />
          </>)}
        </_p25Tag>
      </>)}
    </_rootTag>
  );
});

export type IconHistoryProps = BaseIconHistoryProps;
export const IconHistory = React.memo(_IconHistory);

export type BaseIconCodeProps = {
  size?: "sm" | "xs" | "md";
  p28?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p28" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconCode = React.forwardRef<SVGSVGElement, BaseIconCodeProps>(function _IconCode(props, ref) {
  const _p28Tag = (props.p28?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconCode_svg_29fd7b30_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p28", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p28Tag d="m16 18l6-6l-6-6M8 6l-6 6l6 6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p28 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconCode_path_bd04ecf0_0", props.p28?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconCodeProps = BaseIconCodeProps;
export const IconCode = React.memo(_IconCode);

export type BaseIconSearchProps = {
  size?: "sm" | "xs" | "md";
  p29?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p30?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p31?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p29" | "p30" | "p31" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconSearch = React.forwardRef<SVGSVGElement, BaseIconSearchProps>(function _IconSearch(props, ref) {
  const _p29Tag = (props.p29?.as ?? "g") as React.ElementType;
  const _p30Tag = (props.p30?.as ?? "path") as React.ElementType;
  const _p31Tag = (props.p31?.as ?? "circle") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconSearch_svg_6857f8b9_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p29", "p30", "p31", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p29Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p29 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconSearch_g_75a21f78_0", props.p29?.className].filter(Boolean).join(" ")}>
          {props.p29?.children !== undefined ? props.p29.children : (<>
            <_p30Tag d="m21 21l-4.34-4.34" {..._omit(props.p30 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconSearch_path_d1ac6e11_0", props.p30?.className].filter(Boolean).join(" ")} />
            <_p31Tag cx="11" cy="11" r="8" {..._omit(props.p31 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconSearch_circle_ce8c964d_0", props.p31?.className].filter(Boolean).join(" ")} />
          </>)}
        </_p29Tag>
      </>)}
    </_rootTag>
  );
});

export type IconSearchProps = BaseIconSearchProps;
export const IconSearch = React.memo(_IconSearch);

export type BaseIconEyeProps = {
  size?: "sm" | "xs" | "md";
  p32?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p33?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p34?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p32" | "p33" | "p34" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconEye = React.forwardRef<SVGSVGElement, BaseIconEyeProps>(function _IconEye(props, ref) {
  const _p32Tag = (props.p32?.as ?? "g") as React.ElementType;
  const _p33Tag = (props.p33?.as ?? "path") as React.ElementType;
  const _p34Tag = (props.p34?.as ?? "circle") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconEye_svg_ed529882_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p32", "p33", "p34", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p32Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p32 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconEye_g_8f45e1cb_0", props.p32?.className].filter(Boolean).join(" ")}>
          {props.p32?.children !== undefined ? props.p32.children : (<>
            <_p33Tag d="M2.062 12.348a1 1 0 0 1 0-.696a10.75 10.75 0 0 1 19.876 0a1 1 0 0 1 0 .696a10.75 10.75 0 0 1-19.876 0" {..._omit(props.p33 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconEye_path_d63f62a2_0", props.p33?.className].filter(Boolean).join(" ")} />
            <_p34Tag cx="12" cy="12" r="3" {..._omit(props.p34 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconEye_circle_b754a0c0_0", props.p34?.className].filter(Boolean).join(" ")} />
          </>)}
        </_p32Tag>
      </>)}
    </_rootTag>
  );
});

export type IconEyeProps = BaseIconEyeProps;
export const IconEye = React.memo(_IconEye);

export type BaseIconLockProps = {
  size?: "sm" | "xs" | "md";
  p35?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p36?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p37?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p35" | "p36" | "p37" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconLock = React.forwardRef<SVGSVGElement, BaseIconLockProps>(function _IconLock(props, ref) {
  const _p35Tag = (props.p35?.as ?? "g") as React.ElementType;
  const _p36Tag = (props.p36?.as ?? "rect") as React.ElementType;
  const _p37Tag = (props.p37?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconLock_svg_048140e2_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p35", "p36", "p37", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p35Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p35 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconLock_g_aef6b161_0", props.p35?.className].filter(Boolean).join(" ")}>
          {props.p35?.children !== undefined ? props.p35.children : (<>
            <_p36Tag height="11" rx="2" ry="2" width="18" x="3" y="11" {..._omit(props.p36 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconLock_rect_5b59abcf_0", props.p36?.className].filter(Boolean).join(" ")} />
            <_p37Tag d="M7 11V7a5 5 0 0 1 10 0v4" {..._omit(props.p37 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconLock_path_4c145d85_0", props.p37?.className].filter(Boolean).join(" ")} />
          </>)}
        </_p35Tag>
      </>)}
    </_rootTag>
  );
});

export type IconLockProps = BaseIconLockProps;
export const IconLock = React.memo(_IconLock);

export type BaseIconPanelLeftProps = {
  size?: "sm" | "xs" | "md";
  p38?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p39?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p40?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p38" | "p39" | "p40" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconPanelLeft = React.forwardRef<SVGSVGElement, BaseIconPanelLeftProps>(function _IconPanelLeft(props, ref) {
  const _p38Tag = (props.p38?.as ?? "g") as React.ElementType;
  const _p39Tag = (props.p39?.as ?? "rect") as React.ElementType;
  const _p40Tag = (props.p40?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconPanelLeft_svg_a3ee914c_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p38", "p39", "p40", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p38Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p38 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconPanelLeft_g_9050afd7_0", props.p38?.className].filter(Boolean).join(" ")}>
          {props.p38?.children !== undefined ? props.p38.children : (<>
            <_p39Tag height="18" rx="2" width="18" x="3" y="3" {..._omit(props.p39 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPanelLeft_rect_e80228bf_0", props.p39?.className].filter(Boolean).join(" ")} />
            <_p40Tag d="M9 3v18" {..._omit(props.p40 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPanelLeft_path_8e60b052_0", props.p40?.className].filter(Boolean).join(" ")} />
          </>)}
        </_p38Tag>
      </>)}
    </_rootTag>
  );
});

export type IconPanelLeftProps = BaseIconPanelLeftProps;
export const IconPanelLeft = React.memo(_IconPanelLeft);

export type BaseIconPanelRightProps = {
  size?: "sm" | "xs" | "md";
  p41?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p42?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p43?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p41" | "p42" | "p43" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconPanelRight = React.forwardRef<SVGSVGElement, BaseIconPanelRightProps>(function _IconPanelRight(props, ref) {
  const _p41Tag = (props.p41?.as ?? "g") as React.ElementType;
  const _p42Tag = (props.p42?.as ?? "rect") as React.ElementType;
  const _p43Tag = (props.p43?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconPanelRight_svg_551e067d_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p41", "p42", "p43", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p41Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p41 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconPanelRight_g_a5b9143e_0", props.p41?.className].filter(Boolean).join(" ")}>
          {props.p41?.children !== undefined ? props.p41.children : (<>
            <_p42Tag height="18" rx="2" width="18" x="3" y="3" {..._omit(props.p42 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPanelRight_rect_12f1a0b0_0", props.p42?.className].filter(Boolean).join(" ")} />
            <_p43Tag d="M15 3v18" {..._omit(props.p43 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPanelRight_path_3664b5d2_0", props.p43?.className].filter(Boolean).join(" ")} />
          </>)}
        </_p41Tag>
      </>)}
    </_rootTag>
  );
});

export type IconPanelRightProps = BaseIconPanelRightProps;
export const IconPanelRight = React.memo(_IconPanelRight);

export type BaseIconPlusProps = {
  size?: "sm" | "xs" | "md";
  p44?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p44" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconPlus = React.forwardRef<SVGSVGElement, BaseIconPlusProps>(function _IconPlus(props, ref) {
  const _p44Tag = (props.p44?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconPlus_svg_103884c5_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p44", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p44Tag d="M5 12h14m-7-7v14" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p44 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPlus_path_dd2d3dd2_0", props.p44?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconPlusProps = BaseIconPlusProps;
export const IconPlus = React.memo(_IconPlus);

export type BaseIconMinusProps = {
  size?: "sm" | "xs" | "md";
  p45?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p45" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconMinus = React.forwardRef<SVGSVGElement, BaseIconMinusProps>(function _IconMinus(props, ref) {
  const _p45Tag = (props.p45?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconMinus_svg_aa7bc763_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p45", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p45Tag d="M5 12h14" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p45 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconMinus_path_2f8ec4cb_0", props.p45?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconMinusProps = BaseIconMinusProps;
export const IconMinus = React.memo(_IconMinus);

export type BaseIconCloseProps = {
  size?: "sm" | "xs" | "md";
  p46?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p46" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconClose = React.forwardRef<SVGSVGElement, BaseIconCloseProps>(function _IconClose(props, ref) {
  const _p46Tag = (props.p46?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconClose_svg_dff47d2f_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p46", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p46Tag d="M18 6L6 18M6 6l12 12" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p46 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconClose_path_fc3ff98f_0", props.p46?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconCloseProps = BaseIconCloseProps;
export const IconClose = React.memo(_IconClose);

export type BaseIconCheckProps = {
  size?: "sm" | "xs" | "md";
  p47?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p47" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconCheck = React.forwardRef<SVGSVGElement, BaseIconCheckProps>(function _IconCheck(props, ref) {
  const _p47Tag = (props.p47?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconCheck_svg_5a0a7a8b_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p47", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p47Tag d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p47 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconCheck_path_03196c4c_0", props.p47?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconCheckProps = BaseIconCheckProps;
export const IconCheck = React.memo(_IconCheck);

export type BaseIconChevronDownProps = {
  size?: "sm" | "xs" | "md";
  p48?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p48" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconChevronDown = React.forwardRef<SVGSVGElement, BaseIconChevronDownProps>(function _IconChevronDown(props, ref) {
  const _p48Tag = (props.p48?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconChevronDown_svg_19fecfb8_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p48", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p48Tag d="m6 9l6 6l6-6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p48 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconChevronDown_path_333f8c67_0", props.p48?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconChevronDownProps = BaseIconChevronDownProps;
export const IconChevronDown = React.memo(_IconChevronDown);

export type BaseIconChevronRightProps = {
  size?: "sm" | "xs" | "md";
  p49?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p49" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconChevronRight = React.forwardRef<SVGSVGElement, BaseIconChevronRightProps>(function _IconChevronRight(props, ref) {
  const _p49Tag = (props.p49?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconChevronRight_svg_41626732_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p49", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p49Tag d="m9 18l6-6l-6-6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p49 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconChevronRight_path_fdd49edb_0", props.p49?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconChevronRightProps = BaseIconChevronRightProps;
export const IconChevronRight = React.memo(_IconChevronRight);

export type BaseIconChevronLeftProps = {
  size?: "sm" | "xs" | "md";
  p50?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p50" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconChevronLeft = React.forwardRef<SVGSVGElement, BaseIconChevronLeftProps>(function _IconChevronLeft(props, ref) {
  const _p50Tag = (props.p50?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconChevronLeft_svg_38dfe471_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p50", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p50Tag d="m15 18l-6-6l6-6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p50 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconChevronLeft_path_609e9d69_0", props.p50?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconChevronLeftProps = BaseIconChevronLeftProps;
export const IconChevronLeft = React.memo(_IconChevronLeft);

export type BaseIconArrowLeftProps = {
  size?: "sm" | "xs" | "md";
  p51?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p51" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconArrowLeft = React.forwardRef<SVGSVGElement, BaseIconArrowLeftProps>(function _IconArrowLeft(props, ref) {
  const _p51Tag = (props.p51?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconArrowLeft_svg_a9829417_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p51", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p51Tag d="m12 19l-7-7l7-7m7 7H5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p51 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconArrowLeft_path_adf5ccf5_0", props.p51?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconArrowLeftProps = BaseIconArrowLeftProps;
export const IconArrowLeft = React.memo(_IconArrowLeft);

export type BaseIconExportProps = {
  size?: "sm" | "xs" | "md";
  g52?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p52?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p53?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p54?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g52" | "p52" | "p53" | "p54" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconExport = React.forwardRef<SVGSVGElement, BaseIconExportProps>(function _IconExport(props, ref) {
  const _g52Tag = (props.g52?.as ?? "g") as React.ElementType;
  const _p52Tag = (props.p52?.as ?? "path") as React.ElementType;
  const _p53Tag = (props.p53?.as ?? "path") as React.ElementType;
  const _p54Tag = (props.p54?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconExport_svg_ada21237_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g52", "p52", "p53", "p54", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g52Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g52 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconExport_g_2aef417f_0", props.g52?.className].filter(Boolean).join(" ")}>
          {props.g52?.children !== undefined ? props.g52.children : (<>
            <_p52Tag d="M12 3v12" {..._omit(props.p52 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconExport_path_429d915a_0", props.p52?.className].filter(Boolean).join(" ")} />
            <_p53Tag d="m17 8-5-5-5 5" {..._omit(props.p53 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconExport_path_439d92ed_0", props.p53?.className].filter(Boolean).join(" ")} />
            <_p54Tag d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" {..._omit(props.p54 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconExport_path_3c9d87e8_0", props.p54?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g52Tag>
      </>)}
    </_rootTag>
  );
});

export type IconExportProps = BaseIconExportProps;
export const IconExport = React.memo(_IconExport);

export type BaseIconShareProps = {
  size?: "sm" | "xs" | "md";
  c56?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  g55?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p55?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p57?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p58?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "c56" | "children" | "className" | "g55" | "p55" | "p57" | "p58" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconShare = React.forwardRef<SVGSVGElement, BaseIconShareProps>(function _IconShare(props, ref) {
  const _c56Tag = (props.c56?.as ?? "circle") as React.ElementType;
  const _g55Tag = (props.g55?.as ?? "g") as React.ElementType;
  const _p55Tag = (props.p55?.as ?? "path") as React.ElementType;
  const _p57Tag = (props.p57?.as ?? "path") as React.ElementType;
  const _p58Tag = (props.p58?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconShare_svg_f61755a4_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "c56", "children", "className", "g55", "p55", "p57", "p58", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g55Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g55 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconShare_g_42c94d6d_0", props.g55?.className].filter(Boolean).join(" ")}>
          {props.g55?.children !== undefined ? props.g55.children : (<>
            <_p55Tag d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" {..._omit(props.p55 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconShare_path_c64e9d6c_0", props.p55?.className].filter(Boolean).join(" ")} />
            <_c56Tag cx="9" cy="7" r="4" {..._omit(props.c56 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconShare_circle_25e8d737_0", props.c56?.className].filter(Boolean).join(" ")} />
            <_p57Tag d="M22 21v-2a4 4 0 0 0-3-3.87" {..._omit(props.p57 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconShare_path_c84ea092_0", props.p57?.className].filter(Boolean).join(" ")} />
            <_p58Tag d="M16 3.13a4 4 0 0 1 0 7.75" {..._omit(props.p58 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconShare_path_cb4ea54b_0", props.p58?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g55Tag>
      </>)}
    </_rootTag>
  );
});

export type IconShareProps = BaseIconShareProps;
export const IconShare = React.memo(_IconShare);

export type BaseIconSendProps = {
  size?: "sm" | "xs" | "md";
  g59?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p59?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p60?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g59" | "p59" | "p60" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconSend = React.forwardRef<SVGSVGElement, BaseIconSendProps>(function _IconSend(props, ref) {
  const _g59Tag = (props.g59?.as ?? "g") as React.ElementType;
  const _p59Tag = (props.p59?.as ?? "path") as React.ElementType;
  const _p60Tag = (props.p60?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconSend_svg_f39c2ffb_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g59", "p59", "p60", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g59Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g59 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconSend_g_14c6dc22_0", props.g59?.className].filter(Boolean).join(" ")}>
          {props.g59?.children !== undefined ? props.g59.children : (<>
            <_p59Tag d="m5 12 7-7 7 7" {..._omit(props.p59 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconSend_path_36f0ef4e_0", props.p59?.className].filter(Boolean).join(" ")} />
            <_p60Tag d="M12 19V5" {..._omit(props.p60 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconSend_path_35f32c52_0", props.p60?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g59Tag>
      </>)}
    </_rootTag>
  );
});

export type IconSendProps = BaseIconSendProps;
export const IconSend = React.memo(_IconSend);

export type BaseIconFolderPlusProps = {
  size?: "sm" | "xs" | "md";
  g61?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p61?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p62?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p63?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g61" | "p61" | "p62" | "p63" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconFolderPlus = React.forwardRef<SVGSVGElement, BaseIconFolderPlusProps>(function _IconFolderPlus(props, ref) {
  const _g61Tag = (props.g61?.as ?? "g") as React.ElementType;
  const _p61Tag = (props.p61?.as ?? "path") as React.ElementType;
  const _p62Tag = (props.p62?.as ?? "path") as React.ElementType;
  const _p63Tag = (props.p63?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconFolderPlus_svg_1e34ee65_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g61", "p61", "p62", "p63", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g61Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g61 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconFolderPlus_g_a1e44fa0_0", props.g61?.className].filter(Boolean).join(" ")}>
          {props.g61?.children !== undefined ? props.g61.children : (<>
            <_p61Tag d="M12 10v6" {..._omit(props.p61 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFolderPlus_path_5198fb49_0", props.p61?.className].filter(Boolean).join(" ")} />
            <_p62Tag d="M9 13h6" {..._omit(props.p62 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFolderPlus_path_4e98f690_0", props.p62?.className].filter(Boolean).join(" ")} />
            <_p63Tag d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" {..._omit(props.p63 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFolderPlus_path_4f98f823_0", props.p63?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g61Tag>
      </>)}
    </_rootTag>
  );
});

export type IconFolderPlusProps = BaseIconFolderPlusProps;
export const IconFolderPlus = React.memo(_IconFolderPlus);

export type BaseIconFilePlusProps = {
  size?: "sm" | "xs" | "md";
  g64?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p64?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p65?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p66?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p67?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g64" | "p64" | "p65" | "p66" | "p67" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconFilePlus = React.forwardRef<SVGSVGElement, BaseIconFilePlusProps>(function _IconFilePlus(props, ref) {
  const _g64Tag = (props.g64?.as ?? "g") as React.ElementType;
  const _p64Tag = (props.p64?.as ?? "path") as React.ElementType;
  const _p65Tag = (props.p65?.as ?? "path") as React.ElementType;
  const _p66Tag = (props.p66?.as ?? "path") as React.ElementType;
  const _p67Tag = (props.p67?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconFilePlus_svg_f895acf3_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g64", "p64", "p65", "p66", "p67", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g64Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g64 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconFilePlus_g_73ac083e_0", props.g64?.className].filter(Boolean).join(" ")}>
          {props.g64?.children !== undefined ? props.g64.children : (<>
            <_p64Tag d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" {..._omit(props.p64 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFilePlus_path_fa636735_0", props.p64?.className].filter(Boolean).join(" ")} />
            <_p65Tag d="M14 2v4a2 2 0 0 0 2 2h4" {..._omit(props.p65 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFilePlus_path_f96365a2_0", props.p65?.className].filter(Boolean).join(" ")} />
            <_p66Tag d="M9 15h6" {..._omit(props.p66 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFilePlus_path_f863640f_0", props.p66?.className].filter(Boolean).join(" ")} />
            <_p67Tag d="M12 18v-6" {..._omit(props.p67 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFilePlus_path_f763627c_0", props.p67?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g64Tag>
      </>)}
    </_rootTag>
  );
});

export type IconFilePlusProps = BaseIconFilePlusProps;
export const IconFilePlus = React.memo(_IconFilePlus);

export type BaseIconUndoProps = {
  size?: "sm" | "xs" | "md";
  g68?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p68?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p69?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g68" | "p68" | "p69" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconUndo = React.forwardRef<SVGSVGElement, BaseIconUndoProps>(function _IconUndo(props, ref) {
  const _g68Tag = (props.g68?.as ?? "g") as React.ElementType;
  const _p68Tag = (props.p68?.as ?? "path") as React.ElementType;
  const _p69Tag = (props.p69?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconUndo_svg_460b32e3_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g68", "p68", "p69", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g68Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g68 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconUndo_g_da7c2ee0_0", props.g68?.className].filter(Boolean).join(" ")}>
          {props.g68?.children !== undefined ? props.g68.children : (<>
            <_p68Tag d="M3 7v6h6" {..._omit(props.p68 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconUndo_path_94e09dcc_0", props.p68?.className].filter(Boolean).join(" ")} />
            <_p69Tag d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" {..._omit(props.p69 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconUndo_path_95e09f5f_0", props.p69?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g68Tag>
      </>)}
    </_rootTag>
  );
});

export type IconUndoProps = BaseIconUndoProps;
export const IconUndo = React.memo(_IconUndo);

export type BaseIconRedoProps = {
  size?: "sm" | "xs" | "md";
  g70?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p70?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p71?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g70" | "p70" | "p71" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconRedo = React.forwardRef<SVGSVGElement, BaseIconRedoProps>(function _IconRedo(props, ref) {
  const _g70Tag = (props.g70?.as ?? "g") as React.ElementType;
  const _p70Tag = (props.p70?.as ?? "path") as React.ElementType;
  const _p71Tag = (props.p71?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconRedo_svg_5f9b6df9_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g70", "p70", "p71", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g70Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g70 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconRedo_g_44421a49_0", props.g70?.className].filter(Boolean).join(" ")}>
          {props.g70?.children !== undefined ? props.g70.children : (<>
            <_p70Tag d="M21 7v6h-6" {..._omit(props.p70 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconRedo_path_c8349f0f_0", props.p70?.className].filter(Boolean).join(" ")} />
            <_p71Tag d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" {..._omit(props.p71 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconRedo_path_c7349d7c_0", props.p71?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g70Tag>
      </>)}
    </_rootTag>
  );
});

export type IconRedoProps = BaseIconRedoProps;
export const IconRedo = React.memo(_IconRedo);

export type BaseIconSunProps = {
  size?: "sm" | "xs" | "md";
  c72?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  g72?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p73?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "c72" | "children" | "className" | "g72" | "p73" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconSun = React.forwardRef<SVGSVGElement, BaseIconSunProps>(function _IconSun(props, ref) {
  const _c72Tag = (props.c72?.as ?? "circle") as React.ElementType;
  const _g72Tag = (props.g72?.as ?? "g") as React.ElementType;
  const _p73Tag = (props.p73?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconSun_svg_91dc94f1_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "c72", "children", "className", "g72", "p73", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g72Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g72 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconSun_g_08efda5f_0", props.g72?.className].filter(Boolean).join(" ")}>
          {props.g72?.children !== undefined ? props.g72.children : (<>
            <_c72Tag cx="12" cy="12" r="4" {..._omit(props.c72 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconSun_circle_d78bfb47_0", props.c72?.className].filter(Boolean).join(" ")} />
            <_p73Tag d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" {..._omit(props.p73 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconSun_path_968b134e_0", props.p73?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g72Tag>
      </>)}
    </_rootTag>
  );
});

export type IconSunProps = BaseIconSunProps;
export const IconSun = React.memo(_IconSun);

export type BaseIconMoonProps = {
  size?: "sm" | "xs" | "md";
  p74?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "p74" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconMoon = React.forwardRef<SVGSVGElement, BaseIconMoonProps>(function _IconMoon(props, ref) {
  const _p74Tag = (props.p74?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconMoon_svg_c4f7a48c_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "p74", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_p74Tag d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.p74 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconMoon_path_93da3d3c_0", props.p74?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconMoonProps = BaseIconMoonProps;
export const IconMoon = React.memo(_IconMoon);

export type BaseIconMoreProps = {
  size?: "sm" | "xs" | "md";
  c75?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c76?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c77?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  g75?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "c75" | "c76" | "c77" | "children" | "className" | "g75" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconMore = React.forwardRef<SVGSVGElement, BaseIconMoreProps>(function _IconMore(props, ref) {
  const _c75Tag = (props.c75?.as ?? "circle") as React.ElementType;
  const _c76Tag = (props.c76?.as ?? "circle") as React.ElementType;
  const _c77Tag = (props.c77?.as ?? "circle") as React.ElementType;
  const _g75Tag = (props.g75?.as ?? "g") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconMore_svg_9306d4b4_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "c75", "c76", "c77", "children", "className", "g75", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g75Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g75 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconMore_g_2252628a_0", props.g75?.className].filter(Boolean).join(" ")}>
          {props.g75?.children !== undefined ? props.g75.children : (<>
            <_c75Tag cx="12" cy="12" r="1" {..._omit(props.c75 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconMore_circle_1be569d1_0", props.c75?.className].filter(Boolean).join(" ")} />
            <_c76Tag cx="19" cy="12" r="1" {..._omit(props.c76 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconMore_circle_18e56518_0", props.c76?.className].filter(Boolean).join(" ")} />
            <_c77Tag cx="5" cy="12" r="1" {..._omit(props.c77 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconMore_circle_19e566ab_0", props.c77?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g75Tag>
      </>)}
    </_rootTag>
  );
});

export type IconMoreProps = BaseIconMoreProps;
export const IconMore = React.memo(_IconMore);

export type BaseIconSlidersProps = {
  size?: "sm" | "xs" | "md";
  g78?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p78?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g78" | "p78" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconSliders = React.forwardRef<SVGSVGElement, BaseIconSlidersProps>(function _IconSliders(props, ref) {
  const _g78Tag = (props.g78?.as ?? "g") as React.ElementType;
  const _p78Tag = (props.p78?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconSliders_svg_36b747bd_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g78", "p78", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g78Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g78 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconSliders_g_0185d14b_0", props.g78?.className].filter(Boolean).join(" ")}>
          {props.g78?.children !== undefined ? props.g78.children : (<>
            <_p78Tag d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M2 14h4m4-6h4m4 8h4" {..._omit(props.p78 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconSliders_path_56cf0f7b_0", props.p78?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g78Tag>
      </>)}
    </_rootTag>
  );
});

export type IconSlidersProps = BaseIconSlidersProps;
export const IconSliders = React.memo(_IconSliders);

export type BaseIconCopyProps = {
  size?: "sm" | "xs" | "md";
  g79?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p80?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r79?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g79" | "p80" | "pcStyle" | "r79" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconCopy = React.forwardRef<SVGSVGElement, BaseIconCopyProps>(function _IconCopy(props, ref) {
  const _g79Tag = (props.g79?.as ?? "g") as React.ElementType;
  const _p80Tag = (props.p80?.as ?? "path") as React.ElementType;
  const _r79Tag = (props.r79?.as ?? "rect") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconCopy_svg_65d234c0_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g79", "p80", "pcStyle", "r79", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g79Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g79 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconCopy_g_070b6b47_0", props.g79?.className].filter(Boolean).join(" ")}>
          {props.g79?.children !== undefined ? props.g79.children : (<>
            <_r79Tag height="14" rx="2" ry="2" width="14" x="8" y="8" {..._omit(props.r79 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconCopy_rect_e76cb9db_0", props.r79?.className].filter(Boolean).join(" ")} />
            <_p80Tag d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" {..._omit(props.p80 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconCopy_path_265c28c4_0", props.p80?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g79Tag>
      </>)}
    </_rootTag>
  );
});

export type IconCopyProps = BaseIconCopyProps;
export const IconCopy = React.memo(_IconCopy);

export type BaseIconPinProps = {
  size?: "sm" | "xs" | "md";
  g80?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p81?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p82?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g80" | "p81" | "p82" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconPin = React.forwardRef<SVGSVGElement, BaseIconPinProps>(function _IconPin(props, ref) {
  const _g80Tag = (props.g80?.as ?? "g") as React.ElementType;
  const _p81Tag = (props.p81?.as ?? "path") as React.ElementType;
  const _p82Tag = (props.p82?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconPin_svg_68451a68_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g80", "p81", "p82", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g80Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g80 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconPin_g_3b590001_0", props.g80?.className].filter(Boolean).join(" ")}>
          {props.g80?.children !== undefined ? props.g80.children : (<>
            <_p81Tag d="M12 17v5" {..._omit(props.p81 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPin_path_93b0954b_0", props.p81?.className].filter(Boolean).join(" ")} />
            <_p82Tag d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" {..._omit(props.p82 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPin_path_94b096de_0", props.p82?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g80Tag>
      </>)}
    </_rootTag>
  );
});

export type IconPinProps = BaseIconPinProps;
export const IconPin = React.memo(_IconPin);

export type BaseIconZapProps = {
  size?: "sm" | "xs" | "md";
  g81?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p83?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g81" | "p83" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconZap = React.forwardRef<SVGSVGElement, BaseIconZapProps>(function _IconZap(props, ref) {
  const _g81Tag = (props.g81?.as ?? "g") as React.ElementType;
  const _p83Tag = (props.p83?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconZap_svg_27524178_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g81", "p83", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g81Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g81 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconZap_g_94e02275_0", props.g81?.className].filter(Boolean).join(" ")}>
          {props.g81?.children !== undefined ? props.g81.children : (<>
            <_p83Tag d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" {..._omit(props.p83 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconZap_path_233ecb7a_0", props.p83?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g81Tag>
      </>)}
    </_rootTag>
  );
});

export type IconZapProps = BaseIconZapProps;
export const IconZap = React.memo(_IconZap);

export type BaseIconEngineProps = {
  size?: "sm" | "xs" | "md";
  g82?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p84?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p85?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p86?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g82" | "p84" | "p85" | "p86" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconEngine = React.forwardRef<SVGSVGElement, BaseIconEngineProps>(function _IconEngine(props, ref) {
  const _g82Tag = (props.g82?.as ?? "g") as React.ElementType;
  const _p84Tag = (props.p84?.as ?? "path") as React.ElementType;
  const _p85Tag = (props.p85?.as ?? "path") as React.ElementType;
  const _p86Tag = (props.p86?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconEngine_svg_a5fc043f_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g82", "p84", "p85", "p86", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g82Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g82 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconEngine_g_0280bdc3_0", props.g82?.className].filter(Boolean).join(" ")}>
          {props.g82?.children !== undefined ? props.g82.children : (<>
            <_p84Tag d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" {..._omit(props.p84 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconEngine_path_ab6d8ffa_0", props.p84?.className].filter(Boolean).join(" ")} />
            <_p85Tag d="m3.3 7 8.7 5 8.7-5" {..._omit(props.p85 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconEngine_path_ac6d918d_0", props.p85?.className].filter(Boolean).join(" ")} />
            <_p86Tag d="M12 22V12" {..._omit(props.p86 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconEngine_path_a96d8cd4_0", props.p86?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g82Tag>
      </>)}
    </_rootTag>
  );
});

export type IconEngineProps = BaseIconEngineProps;
export const IconEngine = React.memo(_IconEngine);

export type BaseIconTokenProps = {
  size?: "sm" | "xs" | "md";
  c83?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c84?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c85?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c86?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  g83?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "c83" | "c84" | "c85" | "c86" | "children" | "className" | "g83" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconToken = React.forwardRef<SVGSVGElement, BaseIconTokenProps>(function _IconToken(props, ref) {
  const _c83Tag = (props.c83?.as ?? "circle") as React.ElementType;
  const _c84Tag = (props.c84?.as ?? "circle") as React.ElementType;
  const _c85Tag = (props.c85?.as ?? "circle") as React.ElementType;
  const _c86Tag = (props.c86?.as ?? "circle") as React.ElementType;
  const _g83Tag = (props.g83?.as ?? "g") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconToken_svg_cd03dfca_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "c83", "c84", "c85", "c86", "children", "className", "g83", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g83Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g83 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconToken_g_18ac673d_0", props.g83?.className].filter(Boolean).join(" ")}>
          {props.g83?.children !== undefined ? props.g83.children : (<>
            <_c83Tag cx="7.5" cy="7.5" r="2.5" {..._omit(props.c83 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToken_circle_9d41fdd7_0", props.c83?.className].filter(Boolean).join(" ")} />
            <_c84Tag cx="16.5" cy="7.5" r="2.5" {..._omit(props.c84 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToken_circle_9a41f91e_0", props.c84?.className].filter(Boolean).join(" ")} />
            <_c85Tag cx="7.5" cy="16.5" r="2.5" {..._omit(props.c85 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToken_circle_9b41fab1_0", props.c85?.className].filter(Boolean).join(" ")} />
            <_c86Tag cx="16.5" cy="16.5" r="2.5" {..._omit(props.c86 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToken_circle_9841f5f8_0", props.c86?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g83Tag>
      </>)}
    </_rootTag>
  );
});

export type IconTokenProps = BaseIconTokenProps;
export const IconToken = React.memo(_IconToken);

export type BaseIconImageProps = {
  size?: "sm" | "xs" | "md";
  c87?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  g84?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p87?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r84?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "c87" | "children" | "className" | "g84" | "p87" | "pcStyle" | "r84" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconImage = React.forwardRef<SVGSVGElement, BaseIconImageProps>(function _IconImage(props, ref) {
  const _c87Tag = (props.c87?.as ?? "circle") as React.ElementType;
  const _g84Tag = (props.g84?.as ?? "g") as React.ElementType;
  const _p87Tag = (props.p87?.as ?? "path") as React.ElementType;
  const _r84Tag = (props.r84?.as ?? "rect") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconImage_svg_5d411c3a_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "c87", "children", "className", "g84", "p87", "pcStyle", "r84", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g84Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g84 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconImage_g_3441ce0e_0", props.g84?.className].filter(Boolean).join(" ")}>
          {props.g84?.children !== undefined ? props.g84.children : (<>
            <_r84Tag height="18" rx="2" ry="2" width="18" x="3" y="3" {..._omit(props.r84 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconImage_rect_db62cfa7_0", props.r84?.className].filter(Boolean).join(" ")} />
            <_c87Tag cx="9" cy="9" r="2" {..._omit(props.c87 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconImage_circle_b1c879af_0", props.c87?.className].filter(Boolean).join(" ")} />
            <_p87Tag d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" {..._omit(props.p87 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconImage_path_3bef4b15_0", props.p87?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g84Tag>
      </>)}
    </_rootTag>
  );
});

export type IconImageProps = BaseIconImageProps;
export const IconImage = React.memo(_IconImage);

export type BaseIconEyeOffProps = {
  size?: "sm" | "xs" | "md";
  g85?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p88?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p89?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p90?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p91?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g85" | "p88" | "p89" | "p90" | "p91" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconEyeOff = React.forwardRef<SVGSVGElement, BaseIconEyeOffProps>(function _IconEyeOff(props, ref) {
  const _g85Tag = (props.g85?.as ?? "g") as React.ElementType;
  const _p88Tag = (props.p88?.as ?? "path") as React.ElementType;
  const _p89Tag = (props.p89?.as ?? "path") as React.ElementType;
  const _p90Tag = (props.p90?.as ?? "path") as React.ElementType;
  const _p91Tag = (props.p91?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconEyeOff_svg_f0e7bae3_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g85", "p88", "p89", "p90", "p91", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g85Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g85 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconEyeOff_g_8a8214bb_0", props.g85?.className].filter(Boolean).join(" ")}>
          {props.g85?.children !== undefined ? props.g85.children : (<>
            <_p88Tag d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" {..._omit(props.p88 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconEyeOff_path_2e668601_0", props.p88?.className].filter(Boolean).join(" ")} />
            <_p89Tag d="M14.084 14.158a3 3 0 0 1-4.242-4.242" {..._omit(props.p89 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconEyeOff_path_2d66846e_0", props.p89?.className].filter(Boolean).join(" ")} />
            <_p90Tag d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" {..._omit(props.p90 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconEyeOff_path_20643160_0", props.p90?.className].filter(Boolean).join(" ")} />
            <_p91Tag d="m2 2 20 20" {..._omit(props.p91 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconEyeOff_path_216432f3_0", props.p91?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g85Tag>
      </>)}
    </_rootTag>
  );
});

export type IconEyeOffProps = BaseIconEyeOffProps;
export const IconEyeOff = React.memo(_IconEyeOff);

export type BaseIconTrashProps = {
  size?: "sm" | "xs" | "md";
  g86?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p92?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p93?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p94?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g86" | "p92" | "p93" | "p94" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconTrash = React.forwardRef<SVGSVGElement, BaseIconTrashProps>(function _IconTrash(props, ref) {
  const _g86Tag = (props.g86?.as ?? "g") as React.ElementType;
  const _p92Tag = (props.p92?.as ?? "path") as React.ElementType;
  const _p93Tag = (props.p93?.as ?? "path") as React.ElementType;
  const _p94Tag = (props.p94?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconTrash_svg_4c3d2305_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g86", "p92", "p93", "p94", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g86Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g86 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconTrash_g_db5248b3_0", props.g86?.className].filter(Boolean).join(" ")}>
          {props.g86?.children !== undefined ? props.g86.children : (<>
            <_p92Tag d="M3 6h18" {..._omit(props.p92 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconTrash_path_83a06ab9_0", props.p92?.className].filter(Boolean).join(" ")} />
            <_p93Tag d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" {..._omit(props.p93 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconTrash_path_82a06926_0", props.p93?.className].filter(Boolean).join(" ")} />
            <_p94Tag d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" {..._omit(props.p94 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconTrash_path_85a06ddf_0", props.p94?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g86Tag>
      </>)}
    </_rootTag>
  );
});

export type IconTrashProps = BaseIconTrashProps;
export const IconTrash = React.memo(_IconTrash);

export type BaseIconMotionProps = {
  size?: "sm" | "xs" | "md";
  c88?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c89?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  g87?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p95?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "c88" | "c89" | "children" | "className" | "g87" | "p95" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconMotion = React.forwardRef<SVGSVGElement, BaseIconMotionProps>(function _IconMotion(props, ref) {
  const _c88Tag = (props.c88?.as ?? "circle") as React.ElementType;
  const _c89Tag = (props.c89?.as ?? "circle") as React.ElementType;
  const _g87Tag = (props.g87?.as ?? "g") as React.ElementType;
  const _p95Tag = (props.p95?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconMotion_svg_7c15f413_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "c88", "c89", "children", "className", "g87", "p95", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g87Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g87 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconMotion_g_2f7f958e_0", props.g87?.className].filter(Boolean).join(" ")}>
          {props.g87?.children !== undefined ? props.g87.children : (<>
            <_c88Tag cx="19" cy="5" r="2" {..._omit(props.c88 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconMotion_circle_cd73f3bc_0", props.c88?.className].filter(Boolean).join(" ")} />
            <_c89Tag cx="5" cy="19" r="2" {..._omit(props.c89 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconMotion_circle_ce73f54f_0", props.c89?.className].filter(Boolean).join(" ")} />
            <_p95Tag d="M5 17A12 12 0 0 1 17 5" {..._omit(props.p95 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconMotion_path_c2c8a860_0", props.p95?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g87Tag>
      </>)}
    </_rootTag>
  );
});

export type IconMotionProps = BaseIconMotionProps;
export const IconMotion = React.memo(_IconMotion);

export type BaseIconLinkProps = {
  size?: "sm" | "xs" | "md";
  g88?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p96?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p97?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g88" | "p96" | "p97" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconLink = React.forwardRef<SVGSVGElement, BaseIconLinkProps>(function _IconLink(props, ref) {
  const _g88Tag = (props.g88?.as ?? "g") as React.ElementType;
  const _p96Tag = (props.p96?.as ?? "path") as React.ElementType;
  const _p97Tag = (props.p97?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconLink_svg_0ada6811_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g88", "p96", "p97", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g88Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g88 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconLink_g_634cfa7b_0", props.g88?.className].filter(Boolean).join(" ")}>
          {props.g88?.children !== undefined ? props.g88.children : (<>
            <_p96Tag d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" {..._omit(props.p96 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconLink_path_39978263_0", props.p96?.className].filter(Boolean).join(" ")} />
            <_p97Tag d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" {..._omit(props.p97 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconLink_path_389780d0_0", props.p97?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g88Tag>
      </>)}
    </_rootTag>
  );
});

export type IconLinkProps = BaseIconLinkProps;
export const IconLink = React.memo(_IconLink);

export type BaseIconAlignLeftProps = {
  size?: "sm" | "xs" | "md";
  g89?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p100?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p98?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p99?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g89" | "p100" | "p98" | "p99" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconAlignLeft = React.forwardRef<SVGSVGElement, BaseIconAlignLeftProps>(function _IconAlignLeft(props, ref) {
  const _g89Tag = (props.g89?.as ?? "g") as React.ElementType;
  const _p100Tag = (props.p100?.as ?? "path") as React.ElementType;
  const _p98Tag = (props.p98?.as ?? "path") as React.ElementType;
  const _p99Tag = (props.p99?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconAlignLeft_svg_16ee5be7_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g89", "p100", "p98", "p99", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g89Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g89 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconAlignLeft_g_15a17594_0", props.g89?.className].filter(Boolean).join(" ")}>
          {props.g89?.children !== undefined ? props.g89.children : (<>
            <_p98Tag d="M15 12H3" {..._omit(props.p98 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconAlignLeft_path_7d6cab1e_0", props.p98?.className].filter(Boolean).join(" ")} />
            <_p99Tag d="M17 18H3" {..._omit(props.p99 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconAlignLeft_path_7e6cacb1_0", props.p99?.className].filter(Boolean).join(" ")} />
            <_p100Tag d="M21 6H3" {..._omit(props.p100 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconAlignLeft_path_86e3c0fa_0", props.p100?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g89Tag>
      </>)}
    </_rootTag>
  );
});

export type IconAlignLeftProps = BaseIconAlignLeftProps;
export const IconAlignLeft = React.memo(_IconAlignLeft);

export type BaseIconAlignCenterProps = {
  size?: "sm" | "xs" | "md";
  g90?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p101?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p102?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p103?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g90" | "p101" | "p102" | "p103" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconAlignCenter = React.forwardRef<SVGSVGElement, BaseIconAlignCenterProps>(function _IconAlignCenter(props, ref) {
  const _g90Tag = (props.g90?.as ?? "g") as React.ElementType;
  const _p101Tag = (props.p101?.as ?? "path") as React.ElementType;
  const _p102Tag = (props.p102?.as ?? "path") as React.ElementType;
  const _p103Tag = (props.p103?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconAlignCenter_svg_8afb836f_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g90", "p101", "p102", "p103", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g90Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g90 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconAlignCenter_g_f0ac078e_0", props.g90?.className].filter(Boolean).join(" ")}>
          {props.g90?.children !== undefined ? props.g90.children : (<>
            <_p101Tag d="M17 12H7" {..._omit(props.p101 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconAlignCenter_path_575e0de6_0", props.p101?.className].filter(Boolean).join(" ")} />
            <_p102Tag d="M19 18H5" {..._omit(props.p102 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconAlignCenter_path_565e0c53_0", props.p102?.className].filter(Boolean).join(" ")} />
            <_p103Tag d="M21 6H3" {..._omit(props.p103 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconAlignCenter_path_555e0ac0_0", props.p103?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g90Tag>
      </>)}
    </_rootTag>
  );
});

export type IconAlignCenterProps = BaseIconAlignCenterProps;
export const IconAlignCenter = React.memo(_IconAlignCenter);

export type BaseIconAlignRightProps = {
  size?: "sm" | "xs" | "md";
  g91?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p104?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p105?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p106?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g91" | "p104" | "p105" | "p106" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconAlignRight = React.forwardRef<SVGSVGElement, BaseIconAlignRightProps>(function _IconAlignRight(props, ref) {
  const _g91Tag = (props.g91?.as ?? "g") as React.ElementType;
  const _p104Tag = (props.p104?.as ?? "path") as React.ElementType;
  const _p105Tag = (props.p105?.as ?? "path") as React.ElementType;
  const _p106Tag = (props.p106?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconAlignRight_svg_c4834ad0_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g91", "p104", "p105", "p106", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g91Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g91 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconAlignRight_g_1a277347_0", props.g91?.className].filter(Boolean).join(" ")}>
          {props.g91?.children !== undefined ? props.g91.children : (<>
            <_p104Tag d="M21 12H9" {..._omit(props.p104 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconAlignRight_path_6039e1e1_0", props.p104?.className].filter(Boolean).join(" ")} />
            <_p105Tag d="M21 18H7" {..._omit(props.p105 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconAlignRight_path_5f39e04e_0", props.p105?.className].filter(Boolean).join(" ")} />
            <_p106Tag d="M21 6H3" {..._omit(props.p106 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconAlignRight_path_5e39debb_0", props.p106?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g91Tag>
      </>)}
    </_rootTag>
  );
});

export type IconAlignRightProps = BaseIconAlignRightProps;
export const IconAlignRight = React.memo(_IconAlignRight);

export type BaseIconAlignJustifyProps = {
  size?: "sm" | "xs" | "md";
  g92?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p107?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p108?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p109?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g92" | "p107" | "p108" | "p109" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconAlignJustify = React.forwardRef<SVGSVGElement, BaseIconAlignJustifyProps>(function _IconAlignJustify(props, ref) {
  const _g92Tag = (props.g92?.as ?? "g") as React.ElementType;
  const _p107Tag = (props.p107?.as ?? "path") as React.ElementType;
  const _p108Tag = (props.p108?.as ?? "path") as React.ElementType;
  const _p109Tag = (props.p109?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconAlignJustify_svg_8b596816_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g92", "p107", "p108", "p109", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g92Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g92 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconAlignJustify_g_4c6ea400_0", props.g92?.className].filter(Boolean).join(" ")}>
          {props.g92?.children !== undefined ? props.g92.children : (<>
            <_p107Tag d="M3 12h18" {..._omit(props.p107 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconAlignJustify_path_b757b247_0", props.p107?.className].filter(Boolean).join(" ")} />
            <_p108Tag d="M3 18h18" {..._omit(props.p108 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconAlignJustify_path_ac57a0f6_0", props.p108?.className].filter(Boolean).join(" ")} />
            <_p109Tag d="M3 6h18" {..._omit(props.p109 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconAlignJustify_path_ad57a289_0", props.p109?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g92Tag>
      </>)}
    </_rootTag>
  );
});

export type IconAlignJustifyProps = BaseIconAlignJustifyProps;
export const IconAlignJustify = React.memo(_IconAlignJustify);

export type BaseIconFlipHProps = {
  size?: "sm" | "xs" | "md";
  g93?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p110?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p111?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p112?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g93" | "p110" | "p111" | "p112" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconFlipH = React.forwardRef<SVGSVGElement, BaseIconFlipHProps>(function _IconFlipH(props, ref) {
  const _g93Tag = (props.g93?.as ?? "g") as React.ElementType;
  const _p110Tag = (props.p110?.as ?? "path") as React.ElementType;
  const _p111Tag = (props.p111?.as ?? "path") as React.ElementType;
  const _p112Tag = (props.p112?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconFlipH_svg_720c1b42_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g93", "p110", "p111", "p112", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g93Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g93 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconFlipH_g_e10c8c07_0", props.g93?.className].filter(Boolean).join(" ")}>
          {props.g93?.children !== undefined ? props.g93.children : (<>
            <_p110Tag d="M12 3v18" {..._omit(props.p110 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFlipH_path_b0a0df05_0", props.p110?.className].filter(Boolean).join(" ")} />
            <_p111Tag d="M8 7l-5 5 5 5V7z" {..._omit(props.p111 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFlipH_path_afa0dd72_0", props.p111?.className].filter(Boolean).join(" ")} />
            <_p112Tag d="M16 7l5 5-5 5V7z" {..._omit(props.p112 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFlipH_path_aea0dbdf_0", props.p112?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g93Tag>
      </>)}
    </_rootTag>
  );
});

export type IconFlipHProps = BaseIconFlipHProps;
export const IconFlipH = React.memo(_IconFlipH);

export type BaseIconFlipVProps = {
  size?: "sm" | "xs" | "md";
  g94?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p113?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p114?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p115?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g94" | "p113" | "p114" | "p115" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconFlipV = React.forwardRef<SVGSVGElement, BaseIconFlipVProps>(function _IconFlipV(props, ref) {
  const _g94Tag = (props.g94?.as ?? "g") as React.ElementType;
  const _p113Tag = (props.p113?.as ?? "path") as React.ElementType;
  const _p114Tag = (props.p114?.as ?? "path") as React.ElementType;
  const _p115Tag = (props.p115?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconFlipV_svg_f804a2bc_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g94", "p113", "p114", "p115", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g94Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g94 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconFlipV_g_5cdb1fe5_0", props.g94?.className].filter(Boolean).join(" ")}>
          {props.g94?.children !== undefined ? props.g94.children : (<>
            <_p113Tag d="M3 12h18" {..._omit(props.p113 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFlipV_path_fdf8ce9d_0", props.p113?.className].filter(Boolean).join(" ")} />
            <_p114Tag d="M7 8l5-5 5 5H7z" {..._omit(props.p114 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFlipV_path_f6f8c398_0", props.p114?.className].filter(Boolean).join(" ")} />
            <_p115Tag d="M7 16l5 5 5-5H7z" {..._omit(props.p115 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconFlipV_path_f7f8c52b_0", props.p115?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g94Tag>
      </>)}
    </_rootTag>
  );
});

export type IconFlipVProps = BaseIconFlipVProps;
export const IconFlipV = React.memo(_IconFlipV);

export type BaseIconGlobeProps = {
  size?: "sm" | "xs" | "md";
  c95?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  g95?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p116?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p117?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "c95" | "children" | "className" | "g95" | "p116" | "p117" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconGlobe = React.forwardRef<SVGSVGElement, BaseIconGlobeProps>(function _IconGlobe(props, ref) {
  const _c95Tag = (props.c95?.as ?? "circle") as React.ElementType;
  const _g95Tag = (props.g95?.as ?? "g") as React.ElementType;
  const _p116Tag = (props.p116?.as ?? "path") as React.ElementType;
  const _p117Tag = (props.p117?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconGlobe_svg_2f0edc3a_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "c95", "children", "className", "g95", "p116", "p117", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g95Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g95 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconGlobe_g_63a7eac8_0", props.g95?.className].filter(Boolean).join(" ")}>
          {props.g95?.children !== undefined ? props.g95.children : (<>
            <_c95Tag cx="12" cy="12" r="9" {..._omit(props.c95 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconGlobe_circle_c3c2e399_0", props.c95?.className].filter(Boolean).join(" ")} />
            <_p116Tag d="M12 3a14 14 0 0 0 0 18 14 14 0 0 0 0-18" {..._omit(props.p116 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconGlobe_path_9579b317_0", props.p116?.className].filter(Boolean).join(" ")} />
            <_p117Tag d="M3 12h18" {..._omit(props.p117 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconGlobe_path_9479b184_0", props.p117?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g95Tag>
      </>)}
    </_rootTag>
  );
});

export type IconGlobeProps = BaseIconGlobeProps;
export const IconGlobe = React.memo(_IconGlobe);

export type BaseIconMonitorProps = {
  size?: "sm" | "xs" | "md";
  g96?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p118?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p119?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r96?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g96" | "p118" | "p119" | "pcStyle" | "r96" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconMonitor = React.forwardRef<SVGSVGElement, BaseIconMonitorProps>(function _IconMonitor(props, ref) {
  const _g96Tag = (props.g96?.as ?? "g") as React.ElementType;
  const _p118Tag = (props.p118?.as ?? "path") as React.ElementType;
  const _p119Tag = (props.p119?.as ?? "path") as React.ElementType;
  const _r96Tag = (props.r96?.as ?? "rect") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconMonitor_svg_ff05a591_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g96", "p118", "p119", "pcStyle", "r96", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g96Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g96 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconMonitor_g_70459d29_0", props.g96?.className].filter(Boolean).join(" ")}>
          {props.g96?.children !== undefined ? props.g96.children : (<>
            <_r96Tag height="14" rx="2" width="20" x="2" y="3" {..._omit(props.r96 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconMonitor_rect_77c11ae7_0", props.r96?.className].filter(Boolean).join(" ")} />
            <_p118Tag d="M8 21h8" {..._omit(props.p118 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconMonitor_path_2314466b_0", props.p118?.className].filter(Boolean).join(" ")} />
            <_p119Tag d="M12 17v4" {..._omit(props.p119 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconMonitor_path_221444d8_0", props.p119?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g96Tag>
      </>)}
    </_rootTag>
  );
});

export type IconMonitorProps = BaseIconMonitorProps;
export const IconMonitor = React.memo(_IconMonitor);

export type BaseIconSmartphoneProps = {
  size?: "sm" | "xs" | "md";
  g97?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p120?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r97?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g97" | "p120" | "pcStyle" | "r97" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconSmartphone = React.forwardRef<SVGSVGElement, BaseIconSmartphoneProps>(function _IconSmartphone(props, ref) {
  const _g97Tag = (props.g97?.as ?? "g") as React.ElementType;
  const _p120Tag = (props.p120?.as ?? "path") as React.ElementType;
  const _r97Tag = (props.r97?.as ?? "rect") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconSmartphone_svg_14e1856a_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g97", "p120", "pcStyle", "r97", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g97Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g97 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconSmartphone_g_b9f01f5f_0", props.g97?.className].filter(Boolean).join(" ")}>
          {props.g97?.children !== undefined ? props.g97.children : (<>
            <_r97Tag height="20" rx="2" width="14" x="5" y="2" {..._omit(props.r97 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconSmartphone_rect_75a31926_0", props.r97?.className].filter(Boolean).join(" ")} />
            <_p120Tag d="M12 18h.01" {..._omit(props.p120 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconSmartphone_path_8d1e97ca_0", props.p120?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g97Tag>
      </>)}
    </_rootTag>
  );
});

export type IconSmartphoneProps = BaseIconSmartphoneProps;
export const IconSmartphone = React.memo(_IconSmartphone);

export type BaseIconSplitProps = {
  size?: "sm" | "xs" | "md";
  g98?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p121?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r98?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g98" | "p121" | "pcStyle" | "r98" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconSplit = React.forwardRef<SVGSVGElement, BaseIconSplitProps>(function _IconSplit(props, ref) {
  const _g98Tag = (props.g98?.as ?? "g") as React.ElementType;
  const _p121Tag = (props.p121?.as ?? "path") as React.ElementType;
  const _r98Tag = (props.r98?.as ?? "rect") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconSplit_svg_97237377_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g98", "p121", "pcStyle", "r98", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g98Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g98 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconSplit_g_b826f421_0", props.g98?.className].filter(Boolean).join(" ")}>
          {props.g98?.children !== undefined ? props.g98.children : (<>
            <_r98Tag height="18" rx="2" width="18" x="3" y="3" {..._omit(props.r98 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconSplit_rect_031efcd2_0", props.r98?.className].filter(Boolean).join(" ")} />
            <_p121Tag d="M12 3v18" {..._omit(props.p121 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconSplit_path_fb76afa6_0", props.p121?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g98Tag>
      </>)}
    </_rootTag>
  );
});

export type IconSplitProps = BaseIconSplitProps;
export const IconSplit = React.memo(_IconSplit);

export type BaseIconEraserProps = {
  size?: "sm" | "xs" | "md";
  g99?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p122?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p123?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p124?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g99" | "p122" | "p123" | "p124" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconEraser = React.forwardRef<SVGSVGElement, BaseIconEraserProps>(function _IconEraser(props, ref) {
  const _g99Tag = (props.g99?.as ?? "g") as React.ElementType;
  const _p122Tag = (props.p122?.as ?? "path") as React.ElementType;
  const _p123Tag = (props.p123?.as ?? "path") as React.ElementType;
  const _p124Tag = (props.p124?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconEraser_svg_c394c625_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g99", "p122", "p123", "p124", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g99Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g99 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconEraser_g_f74daaa8_0", props.g99?.className].filter(Boolean).join(" ")}>
          {props.g99?.children !== undefined ? props.g99.children : (<>
            <_p122Tag d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21" {..._omit(props.p122 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconEraser_path_abf3711e_0", props.p122?.className].filter(Boolean).join(" ")} />
            <_p123Tag d="M22 21H7" {..._omit(props.p123 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconEraser_path_acf372b1_0", props.p123?.className].filter(Boolean).join(" ")} />
            <_p124Tag d="m5 11 9 9" {..._omit(props.p124 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconEraser_path_adf37444_0", props.p124?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g99Tag>
      </>)}
    </_rootTag>
  );
});

export type IconEraserProps = BaseIconEraserProps;
export const IconEraser = React.memo(_IconEraser);

export type BaseIconPauseProps = {
  size?: "sm" | "xs" | "md";
  g100?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r100?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r99?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g100" | "pcStyle" | "r100" | "r99" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconPause = React.forwardRef<SVGSVGElement, BaseIconPauseProps>(function _IconPause(props, ref) {
  const _g100Tag = (props.g100?.as ?? "g") as React.ElementType;
  const _r100Tag = (props.r100?.as ?? "rect") as React.ElementType;
  const _r99Tag = (props.r99?.as ?? "rect") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconPause_svg_3747eec5_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g100", "pcStyle", "r100", "r99", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g100Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g100 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconPause_g_d51c0c13_0", props.g100?.className].filter(Boolean).join(" ")}>
          {props.g100?.children !== undefined ? props.g100.children : (<>
            <_r99Tag height="16" rx="1" width="4" x="6" y="4" {..._omit(props.r99 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPause_rect_6e24f63e_0", props.r99?.className].filter(Boolean).join(" ")} />
            <_r100Tag height="16" rx="1" width="4" x="14" y="4" {..._omit(props.r100 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPause_rect_c041b343_0", props.r100?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g100Tag>
      </>)}
    </_rootTag>
  );
});

export type IconPauseProps = BaseIconPauseProps;
export const IconPause = React.memo(_IconPause);

export type BaseIconRepeatProps = {
  size?: "sm" | "xs" | "md";
  g101?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p125?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p126?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p127?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p128?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g101" | "p125" | "p126" | "p127" | "p128" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconRepeat = React.forwardRef<SVGSVGElement, BaseIconRepeatProps>(function _IconRepeat(props, ref) {
  const _g101Tag = (props.g101?.as ?? "g") as React.ElementType;
  const _p125Tag = (props.p125?.as ?? "path") as React.ElementType;
  const _p126Tag = (props.p126?.as ?? "path") as React.ElementType;
  const _p127Tag = (props.p127?.as ?? "path") as React.ElementType;
  const _p128Tag = (props.p128?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconRepeat_svg_1e08e412_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g101", "p125", "p126", "p127", "p128", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g101Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g101 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconRepeat_g_d1dfea30_0", props.g101?.className].filter(Boolean).join(" ")}>
          {props.g101?.children !== undefined ? props.g101.children : (<>
            <_p125Tag d="m17 2 4 4-4 4" {..._omit(props.p125 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconRepeat_path_58bbe911_0", props.p125?.className].filter(Boolean).join(" ")} />
            <_p126Tag d="M3 11v-1a4 4 0 0 1 4-4h14" {..._omit(props.p126 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconRepeat_path_55bbe458_0", props.p126?.className].filter(Boolean).join(" ")} />
            <_p127Tag d="m7 22-4-4 4-4" {..._omit(props.p127 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconRepeat_path_56bbe5eb_0", props.p127?.className].filter(Boolean).join(" ")} />
            <_p128Tag d="M21 13v1a4 4 0 0 1-4 4H3" {..._omit(props.p128 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconRepeat_path_53bbe132_0", props.p128?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g101Tag>
      </>)}
    </_rootTag>
  );
});

export type IconRepeatProps = BaseIconRepeatProps;
export const IconRepeat = React.memo(_IconRepeat);

export type BaseIconPenToolProps = {
  size?: "sm" | "xs" | "md";
  c102?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  g102?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p129?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p130?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p131?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "c102" | "children" | "className" | "g102" | "p129" | "p130" | "p131" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconPenTool = React.forwardRef<SVGSVGElement, BaseIconPenToolProps>(function _IconPenTool(props, ref) {
  const _c102Tag = (props.c102?.as ?? "circle") as React.ElementType;
  const _g102Tag = (props.g102?.as ?? "g") as React.ElementType;
  const _p129Tag = (props.p129?.as ?? "path") as React.ElementType;
  const _p130Tag = (props.p130?.as ?? "path") as React.ElementType;
  const _p131Tag = (props.p131?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconPenTool_svg_a7074e82_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "c102", "children", "className", "g102", "p129", "p130", "p131", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g102Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g102 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconPenTool_g_f7e1a295_0", props.g102?.className].filter(Boolean).join(" ")}>
          {props.g102?.children !== undefined ? props.g102.children : (<>
            <_p129Tag d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z" {..._omit(props.p129 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPenTool_path_f7cdc6e1_0", props.p129?.className].filter(Boolean).join(" ")} />
            <_p130Tag d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18" {..._omit(props.p130 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPenTool_path_f4d000bf_0", props.p130?.className].filter(Boolean).join(" ")} />
            <_p131Tag d="m2.3 2.3 7.286 7.286" {..._omit(props.p131 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPenTool_path_f3cfff2c_0", props.p131?.className].filter(Boolean).join(" ")} />
            <_c102Tag cx="11" cy="11" r="2" {..._omit(props.c102 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPenTool_circle_c11f353c_0", props.c102?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g102Tag>
      </>)}
    </_rootTag>
  );
});

export type IconPenToolProps = BaseIconPenToolProps;
export const IconPenTool = React.memo(_IconPenTool);

export type BaseIconPaletteProps = {
  size?: "sm" | "xs" | "md";
  c103?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c104?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c105?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c106?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  g103?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p132?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "c103" | "c104" | "c105" | "c106" | "children" | "className" | "g103" | "p132" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconPalette = React.forwardRef<SVGSVGElement, BaseIconPaletteProps>(function _IconPalette(props, ref) {
  const _c103Tag = (props.c103?.as ?? "circle") as React.ElementType;
  const _c104Tag = (props.c104?.as ?? "circle") as React.ElementType;
  const _c105Tag = (props.c105?.as ?? "circle") as React.ElementType;
  const _c106Tag = (props.c106?.as ?? "circle") as React.ElementType;
  const _g103Tag = (props.g103?.as ?? "g") as React.ElementType;
  const _p132Tag = (props.p132?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconPalette_svg_b26f4d7c_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "c103", "c104", "c105", "c106", "children", "className", "g103", "p132", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g103Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g103 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconPalette_g_17f32146_0", props.g103?.className].filter(Boolean).join(" ")}>
          {props.g103?.children !== undefined ? props.g103.children : (<>
            <_c103Tag cx="13.5" cy="6.5" fill="currentColor" r="0.5" {..._omit(props.c103 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPalette_circle_7e2e7ecf_0", props.c103?.className].filter(Boolean).join(" ")} />
            <_c104Tag cx="17.5" cy="10.5" fill="currentColor" r="0.5" {..._omit(props.c104 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPalette_circle_7b2e7a16_0", props.c104?.className].filter(Boolean).join(" ")} />
            <_c105Tag cx="8.5" cy="7.5" fill="currentColor" r="0.5" {..._omit(props.c105 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPalette_circle_7c2e7ba9_0", props.c105?.className].filter(Boolean).join(" ")} />
            <_c106Tag cx="6.5" cy="12.5" fill="currentColor" r="0.5" {..._omit(props.c106 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPalette_circle_792e76f0_0", props.c106?.className].filter(Boolean).join(" ")} />
            <_p132Tag d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" {..._omit(props.p132 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPalette_path_fdac0be5_0", props.p132?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g103Tag>
      </>)}
    </_rootTag>
  );
});

export type IconPaletteProps = BaseIconPaletteProps;
export const IconPalette = React.memo(_IconPalette);

export type BaseIconHomeProps = {
  size?: "sm" | "xs" | "md";
  g104?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p133?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p134?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g104" | "p133" | "p134" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconHome = React.forwardRef<SVGSVGElement, BaseIconHomeProps>(function _IconHome(props, ref) {
  const _g104Tag = (props.g104?.as ?? "g") as React.ElementType;
  const _p133Tag = (props.p133?.as ?? "path") as React.ElementType;
  const _p134Tag = (props.p134?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconHome_svg_a899091e_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g104", "p133", "p134", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g104Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g104 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconHome_g_5c41c04d_0", props.g104?.className].filter(Boolean).join(" ")}>
          {props.g104?.children !== undefined ? props.g104.children : (<>
            <_p133Tag d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" {..._omit(props.p133 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconHome_path_8b791430_0", props.p133?.className].filter(Boolean).join(" ")} />
            <_p134Tag d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" {..._omit(props.p134 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconHome_path_92791f35_0", props.p134?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g104Tag>
      </>)}
    </_rootTag>
  );
});

export type IconHomeProps = BaseIconHomeProps;
export const IconHome = React.memo(_IconHome);

export type BaseIconMicProps = {
  size?: "sm" | "xs" | "md";
  g105?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  l137?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p135?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p136?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g105" | "l137" | "p135" | "p136" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconMic = React.forwardRef<SVGSVGElement, BaseIconMicProps>(function _IconMic(props, ref) {
  const _g105Tag = (props.g105?.as ?? "g") as React.ElementType;
  const _l137Tag = (props.l137?.as ?? "line") as React.ElementType;
  const _p135Tag = (props.p135?.as ?? "path") as React.ElementType;
  const _p136Tag = (props.p136?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconMic_svg_dea30f7c_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g105", "l137", "p135", "p136", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g105Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g105 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconMic_g_9c7b64dd_0", props.g105?.className].filter(Boolean).join(" ")}>
          {props.g105?.children !== undefined ? props.g105.children : (<>
            <_p135Tag d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" {..._omit(props.p135 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconMic_path_fcf3c444_0", props.p135?.className].filter(Boolean).join(" ")} />
            <_p136Tag d="M19 10v2a7 7 0 0 1-14 0v-2" {..._omit(props.p136 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconMic_path_fff3c8fd_0", props.p136?.className].filter(Boolean).join(" ")} />
            <_l137Tag x1="12" x2="12" y1="19" y2="22" {..._omit(props.l137 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconMic_line_703b1321_0", props.l137?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g105Tag>
      </>)}
    </_rootTag>
  );
});

export type IconMicProps = BaseIconMicProps;
export const IconMic = React.memo(_IconMic);

export type BaseIconBookOpenProps = {
  size?: "sm" | "xs" | "md";
  g106?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p138?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p139?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g106" | "p138" | "p139" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconBookOpen = React.forwardRef<SVGSVGElement, BaseIconBookOpenProps>(function _IconBookOpen(props, ref) {
  const _g106Tag = (props.g106?.as ?? "g") as React.ElementType;
  const _p138Tag = (props.p138?.as ?? "path") as React.ElementType;
  const _p139Tag = (props.p139?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconBookOpen_svg_39cc8224_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g106", "p138", "p139", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g106Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g106 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconBookOpen_g_e4f28fa9_0", props.g106?.className].filter(Boolean).join(" ")}>
          {props.g106?.children !== undefined ? props.g106.children : (<>
            <_p138Tag d="M12 7v14" {..._omit(props.p138 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconBookOpen_path_e5cb1e60_0", props.p138?.className].filter(Boolean).join(" ")} />
            <_p139Tag d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" {..._omit(props.p139 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconBookOpen_path_e6cb1ff3_0", props.p139?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g106Tag>
      </>)}
    </_rootTag>
  );
});

export type IconBookOpenProps = BaseIconBookOpenProps;
export const IconBookOpen = React.memo(_IconBookOpen);

export type BaseIconLayoutProps = {
  size?: "sm" | "xs" | "md";
  g107?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  l107a?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  l107b?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  l107c?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  l107d?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r107a?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r107b?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r107c?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r107d?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g107" | "l107a" | "l107b" | "l107c" | "l107d" | "pcStyle" | "r107a" | "r107b" | "r107c" | "r107d" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconLayout = React.forwardRef<SVGSVGElement, BaseIconLayoutProps>(function _IconLayout(props, ref) {
  const _g107Tag = (props.g107?.as ?? "g") as React.ElementType;
  const _l107aTag = (props.l107a?.as ?? "line") as React.ElementType;
  const _l107bTag = (props.l107b?.as ?? "line") as React.ElementType;
  const _l107cTag = (props.l107c?.as ?? "line") as React.ElementType;
  const _l107dTag = (props.l107d?.as ?? "line") as React.ElementType;
  const _r107aTag = (props.r107a?.as ?? "rect") as React.ElementType;
  const _r107bTag = (props.r107b?.as ?? "rect") as React.ElementType;
  const _r107cTag = (props.r107c?.as ?? "rect") as React.ElementType;
  const _r107dTag = (props.r107d?.as ?? "rect") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconLayout_svg_2dee8c33_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g107", "l107a", "l107b", "l107c", "l107d", "pcStyle", "r107a", "r107b", "r107c", "r107d", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g107Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g107 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconLayout_g_a34261f6_0", props.g107?.className].filter(Boolean).join(" ")}>
          {props.g107?.children !== undefined ? props.g107.children : (<>
            <_r107aTag height="4.5" rx="1" width="4.5" x="3" y="3" {..._omit(props.r107a as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconLayout_rect_ac491320_0", props.r107a?.className].filter(Boolean).join(" ")} />
            <_r107bTag height="4.5" rx="1" width="4.5" x="16.5" y="3" {..._omit(props.r107b as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconLayout_rect_af4917d9_0", props.r107b?.className].filter(Boolean).join(" ")} />
            <_r107cTag height="4.5" rx="1" width="4.5" x="3" y="16.5" {..._omit(props.r107c as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconLayout_rect_ae491646_0", props.r107c?.className].filter(Boolean).join(" ")} />
            <_r107dTag height="4.5" rx="1" width="4.5" x="16.5" y="16.5" {..._omit(props.r107d as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconLayout_rect_b1491aff_0", props.r107d?.className].filter(Boolean).join(" ")} />
            <_l107aTag x1="7.5" x2="16.5" y1="5.25" y2="5.25" {..._omit(props.l107a as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconLayout_line_13c762c2_0", props.l107a?.className].filter(Boolean).join(" ")} />
            <_l107bTag x1="7.5" x2="16.5" y1="18.75" y2="18.75" {..._omit(props.l107b as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconLayout_line_12c7612f_0", props.l107b?.className].filter(Boolean).join(" ")} />
            <_l107cTag x1="5.25" x2="5.25" y1="7.5" y2="16.5" {..._omit(props.l107c as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconLayout_line_11c75f9c_0", props.l107c?.className].filter(Boolean).join(" ")} />
            <_l107dTag x1="18.75" x2="18.75" y1="7.5" y2="16.5" {..._omit(props.l107d as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconLayout_line_10c75e09_0", props.l107d?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g107Tag>
      </>)}
    </_rootTag>
  );
});

export type IconLayoutProps = BaseIconLayoutProps;
export const IconLayout = React.memo(_IconLayout);

export type BaseIconArrowUpRightProps = {
  size?: "sm" | "xs" | "md";
  g108?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p140?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p141?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g108" | "p140" | "p141" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconArrowUpRight = React.forwardRef<SVGSVGElement, BaseIconArrowUpRightProps>(function _IconArrowUpRight(props, ref) {
  const _g108Tag = (props.g108?.as ?? "g") as React.ElementType;
  const _p140Tag = (props.p140?.as ?? "path") as React.ElementType;
  const _p141Tag = (props.p141?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconArrowUpRight_svg_84d7adeb_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g108", "p140", "p141", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g108Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g108 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconArrowUpRight_g_ec42d2d3_0", props.g108?.className].filter(Boolean).join(" ")}>
          {props.g108?.children !== undefined ? props.g108.children : (<>
            <_p140Tag d="M7 7h10v10" {..._omit(props.p140 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconArrowUpRight_path_0006a6f7_0", props.p140?.className].filter(Boolean).join(" ")} />
            <_p141Tag d="M7 17 17 7" {..._omit(props.p141 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconArrowUpRight_path_ff06a564_0", props.p141?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g108Tag>
      </>)}
    </_rootTag>
  );
});

export type IconArrowUpRightProps = BaseIconArrowUpRightProps;
export const IconArrowUpRight = React.memo(_IconArrowUpRight);

export type BaseIconListOrderedProps = {
  size?: "sm" | "xs" | "md";
  g109?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p142?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p143?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p144?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p145?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p146?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p147?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g109" | "p142" | "p143" | "p144" | "p145" | "p146" | "p147" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconListOrdered = React.forwardRef<SVGSVGElement, BaseIconListOrderedProps>(function _IconListOrdered(props, ref) {
  const _g109Tag = (props.g109?.as ?? "g") as React.ElementType;
  const _p142Tag = (props.p142?.as ?? "path") as React.ElementType;
  const _p143Tag = (props.p143?.as ?? "path") as React.ElementType;
  const _p144Tag = (props.p144?.as ?? "path") as React.ElementType;
  const _p145Tag = (props.p145?.as ?? "path") as React.ElementType;
  const _p146Tag = (props.p146?.as ?? "path") as React.ElementType;
  const _p147Tag = (props.p147?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconListOrdered_svg_dff29842_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g109", "p142", "p143", "p144", "p145", "p146", "p147", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g109Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" {..._omit(props.g109 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconListOrdered_g_d83fe04d_0", props.g109?.className].filter(Boolean).join(" ")}>
          {props.g109?.children !== undefined ? props.g109.children : (<>
            <_p142Tag d="M10 6h11" {..._omit(props.p142 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconListOrdered_path_fe3184a7_0", props.p142?.className].filter(Boolean).join(" ")} />
            <_p143Tag d="M10 12h11" {..._omit(props.p143 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconListOrdered_path_fd318314_0", props.p143?.className].filter(Boolean).join(" ")} />
            <_p144Tag d="M10 18h11" {..._omit(props.p144 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconListOrdered_path_fc318181_0", props.p144?.className].filter(Boolean).join(" ")} />
            <_p145Tag d="M4 6h1v4" {..._omit(props.p145 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconListOrdered_path_fb317fee_0", props.p145?.className].filter(Boolean).join(" ")} />
            <_p146Tag d="M4 10h2" {..._omit(props.p146 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconListOrdered_path_fa317e5b_0", props.p146?.className].filter(Boolean).join(" ")} />
            <_p147Tag d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1" {..._omit(props.p147 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconListOrdered_path_f9317cc8_0", props.p147?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g109Tag>
      </>)}
    </_rootTag>
  );
});

export type IconListOrderedProps = BaseIconListOrderedProps;
export const IconListOrdered = React.memo(_IconListOrdered);

export type BaseIconArrowUpProps = {
  size?: "sm" | "xs" | "md";
  g110?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p148?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g110" | "p148" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconArrowUp = React.forwardRef<SVGSVGElement, BaseIconArrowUpProps>(function _IconArrowUp(props, ref) {
  const _g110Tag = (props.g110?.as ?? "g") as React.ElementType;
  const _p148Tag = (props.p148?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconArrowUp_svg_fbf5b347_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 16 16" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g110", "p148", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g110Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" {..._omit(props.g110 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconArrowUp_g_d4dbfb36_0", props.g110?.className].filter(Boolean).join(" ")}>
          {props.g110?.children !== undefined ? props.g110.children : (<>
            <_p148Tag d="M8 12.5V3.5M4 7.5L8 3.5l4 4" {..._omit(props.p148 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconArrowUp_path_68639659_0", props.p148?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g110Tag>
      </>)}
    </_rootTag>
  );
});

export type IconArrowUpProps = BaseIconArrowUpProps;
export const IconArrowUp = React.memo(_IconArrowUp);

export type BaseIconExpandProps = {
  size?: "sm" | "xs" | "md";
  g111?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p149?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g111" | "p149" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconExpand = React.forwardRef<SVGSVGElement, BaseIconExpandProps>(function _IconExpand(props, ref) {
  const _g111Tag = (props.g111?.as ?? "g") as React.ElementType;
  const _p149Tag = (props.p149?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconExpand_svg_e90bce81_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 16 16" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g111", "p149", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g111Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" {..._omit(props.g111 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconExpand_g_77ae9057_0", props.g111?.className].filter(Boolean).join(" ")}>
          {props.g111?.children !== undefined ? props.g111.children : (<>
            <_p149Tag d="M10 2.5h3.5V6M6 13.5H2.5V10M13.5 2.5L9.2 6.8M2.5 13.5l4.3-4.3" {..._omit(props.p149 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconExpand_path_993e8596_0", props.p149?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g111Tag>
      </>)}
    </_rootTag>
  );
});

export type IconExpandProps = BaseIconExpandProps;
export const IconExpand = React.memo(_IconExpand);

export type BaseIconBotProps = {
  size?: "sm" | "xs" | "md";
  c112a?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c112b?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c112c?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  g112?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p150?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p151?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r112?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "c112a" | "c112b" | "c112c" | "children" | "className" | "g112" | "p150" | "p151" | "pcStyle" | "r112" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconBot = React.forwardRef<SVGSVGElement, BaseIconBotProps>(function _IconBot(props, ref) {
  const _c112aTag = (props.c112a?.as ?? "circle") as React.ElementType;
  const _c112bTag = (props.c112b?.as ?? "circle") as React.ElementType;
  const _c112cTag = (props.c112c?.as ?? "circle") as React.ElementType;
  const _g112Tag = (props.g112?.as ?? "g") as React.ElementType;
  const _p150Tag = (props.p150?.as ?? "path") as React.ElementType;
  const _p151Tag = (props.p151?.as ?? "path") as React.ElementType;
  const _r112Tag = (props.r112?.as ?? "rect") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconBot_svg_cc744fae_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 16 16" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "c112a", "c112b", "c112c", "children", "className", "g112", "p150", "p151", "pcStyle", "r112", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g112Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.45" {..._omit(props.g112 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconBot_g_259f95d5_0", props.g112?.className].filter(Boolean).join(" ")}>
          {props.g112?.children !== undefined ? props.g112.children : (<>
            <_p150Tag d="M8 2.2v2" {..._omit(props.p150 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconBot_path_178175ed_0", props.p150?.className].filter(Boolean).join(" ")} />
            <_c112aTag cx="8" cy="1.8" fill="currentColor" r="0.8" stroke="none" {..._omit(props.c112a as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconBot_circle_0d25c81c_0", props.c112a?.className].filter(Boolean).join(" ")} />
            <_r112Tag height="8.4" rx="2.6" width="10.8" x="2.6" y="4.3" {..._omit(props.r112 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconBot_rect_e5c14c8a_0", props.r112?.className].filter(Boolean).join(" ")} />
            <_c112bTag cx="6.1" cy="8.4" fill="currentColor" r="0.95" stroke="none" {..._omit(props.c112b as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconBot_circle_1025ccd5_0", props.c112b?.className].filter(Boolean).join(" ")} />
            <_c112cTag cx="9.9" cy="8.4" fill="currentColor" r="0.95" stroke="none" {..._omit(props.c112c as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconBot_circle_0f25cb42_0", props.c112c?.className].filter(Boolean).join(" ")} />
            <_p151Tag d="M6.2 10.9h3.6" {..._omit(props.p151 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconBot_path_1681745a_0", props.p151?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g112Tag>
      </>)}
    </_rootTag>
  );
});

export type IconBotProps = BaseIconBotProps;
export const IconBot = React.memo(_IconBot);

export type BaseIconUserProps = {
  size?: "sm" | "xs" | "md";
  c113?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  g113?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p152?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "c113" | "children" | "className" | "g113" | "p152" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconUser = React.forwardRef<SVGSVGElement, BaseIconUserProps>(function _IconUser(props, ref) {
  const _c113Tag = (props.c113?.as ?? "circle") as React.ElementType;
  const _g113Tag = (props.g113?.as ?? "g") as React.ElementType;
  const _p152Tag = (props.p152?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconUser_svg_e3fd9132_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 16 16" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "c113", "children", "className", "g113", "p152", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g113Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" {..._omit(props.g113 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconUser_g_8e6501de_0", props.g113?.className].filter(Boolean).join(" ")}>
          {props.g113?.children !== undefined ? props.g113.children : (<>
            <_c113Tag cx="8" cy="5.4" r="2.6" {..._omit(props.c113 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconUser_circle_1f50a311_0", props.c113?.className].filter(Boolean).join(" ")} />
            <_p152Tag d="M3.2 13.4c.7-2.2 2.4-3.4 4.8-3.4s4.1 1.2 4.8 3.4" {..._omit(props.p152 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconUser_path_6e3eeac4_0", props.p152?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g113Tag>
      </>)}
    </_rootTag>
  );
});

export type IconUserProps = BaseIconUserProps;
export const IconUser = React.memo(_IconUser);

export type BaseIconPipetteProps = {
  size?: "sm" | "xs" | "md";
  g114?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p153?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g114" | "p153" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconPipette = React.forwardRef<SVGSVGElement, BaseIconPipetteProps>(function _IconPipette(props, ref) {
  const _g114Tag = (props.g114?.as ?? "g") as React.ElementType;
  const _p153Tag = (props.p153?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconPipette_svg_6a23ef50_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 16 16" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g114", "p153", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g114Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.45" {..._omit(props.g114 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconPipette_g_e258c344_0", props.g114?.className].filter(Boolean).join(" ")}>
          {props.g114?.children !== undefined ? props.g114.children : (<>
            <_p153Tag d="M13.2 2.8a1.7 1.7 0 0 0-2.4 0L8.9 4.7 7.8 3.6 6.7 4.7l1.1 1.1-4.8 4.8-.6 2.6 2.6-.6 4.8-4.8 1.1 1.1 1.1-1.1-1.1-1.1 1.9-1.9a1.7 1.7 0 0 0 .4-2Z" {..._omit(props.p153 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconPipette_path_c4979802_0", props.p153?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g114Tag>
      </>)}
    </_rootTag>
  );
});

export type IconPipetteProps = BaseIconPipetteProps;
export const IconPipette = React.memo(_IconPipette);

export type BaseIconOrbitSpinnerProps = {
  size?: "sm" | "xs" | "md";
  c115a?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  g115?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p154?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "c115a" | "children" | "className" | "g115" | "p154" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconOrbitSpinner = React.forwardRef<SVGSVGElement, BaseIconOrbitSpinnerProps>(function _IconOrbitSpinner(props, ref) {
  const _c115aTag = (props.c115a?.as ?? "circle") as React.ElementType;
  const _g115Tag = (props.g115?.as ?? "g") as React.ElementType;
  const _p154Tag = (props.p154?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconOrbitSpinner_svg_4616e028_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "c115a", "children", "className", "g115", "p154", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g115Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8" {..._omit(props.g115 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconOrbitSpinner_g_ce99b461_0", props.g115?.className].filter(Boolean).join(" ")}>
          {props.g115?.children !== undefined ? props.g115.children : (<>
            <_c115aTag cx="12" cy="12" opacity="0.22" r="9" {..._omit(props.c115a as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconOrbitSpinner_circle_f5740ca2_0", props.c115a?.className].filter(Boolean).join(" ")} />
            <_p154Tag d="M12 3a9 9 0 0 1 9 9" {..._omit(props.p154 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconOrbitSpinner_path_84d14cde_0", props.p154?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g115Tag>
      </>)}
    </_rootTag>
  );
});

export type IconOrbitSpinnerProps = BaseIconOrbitSpinnerProps;
export const IconOrbitSpinner = React.memo(_IconOrbitSpinner);

export type BaseIconToolCardProps = {
  size?: "sm" | "xs" | "md";
  g116?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p155?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r116?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g116" | "p155" | "pcStyle" | "r116" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconToolCard = React.forwardRef<SVGSVGElement, BaseIconToolCardProps>(function _IconToolCard(props, ref) {
  const _g116Tag = (props.g116?.as ?? "g") as React.ElementType;
  const _p155Tag = (props.p155?.as ?? "path") as React.ElementType;
  const _r116Tag = (props.r116?.as ?? "rect") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconToolCard_svg_00948a81_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 16 16" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g116", "p155", "pcStyle", "r116", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g116Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4" {..._omit(props.g116 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconToolCard_g_44d57300_0", props.g116?.className].filter(Boolean).join(" ")}>
          {props.g116?.children !== undefined ? props.g116.children : (<>
            <_r116Tag height="11" rx="2.2" width="11" x="2.5" y="2.5" {..._omit(props.r116 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolCard_rect_4bb994d1_0", props.r116?.className].filter(Boolean).join(" ")} />
            <_p155Tag d="M5 6.2h6M5 9.6h4" {..._omit(props.p155 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolCard_path_b58b460d_0", props.p155?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g116Tag>
      </>)}
    </_rootTag>
  );
});

export type IconToolCardProps = BaseIconToolCardProps;
export const IconToolCard = React.memo(_IconToolCard);

export type BaseIconToolRowProps = {
  size?: "sm" | "xs" | "md";
  g117?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p156?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r117?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g117" | "p156" | "pcStyle" | "r117" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconToolRow = React.forwardRef<SVGSVGElement, BaseIconToolRowProps>(function _IconToolRow(props, ref) {
  const _g117Tag = (props.g117?.as ?? "g") as React.ElementType;
  const _p156Tag = (props.p156?.as ?? "path") as React.ElementType;
  const _r117Tag = (props.r117?.as ?? "rect") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconToolRow_svg_0f035f4d_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 16 16" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g117", "p156", "pcStyle", "r117", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g117Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4" {..._omit(props.g117 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconToolRow_g_f64e5882_0", props.g117?.className].filter(Boolean).join(" ")}>
          {props.g117?.children !== undefined ? props.g117.children : (<>
            <_r117Tag height="9.6" rx="2.2" width="11" x="2.5" y="3.2" {..._omit(props.r117 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolRow_rect_84a83cec_0", props.r117?.className].filter(Boolean).join(" ")} />
            <_p156Tag d="M8 3.2v9.6" {..._omit(props.p156 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolRow_path_224b87a6_0", props.p156?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g117Tag>
      </>)}
    </_rootTag>
  );
});

export type IconToolRowProps = BaseIconToolRowProps;
export const IconToolRow = React.memo(_IconToolRow);

export type BaseIconToolSymbolProps = {
  size?: "sm" | "xs" | "md";
  c118?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  g118?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p157?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r118a?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r118b?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "c118" | "children" | "className" | "g118" | "p157" | "pcStyle" | "r118a" | "r118b" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconToolSymbol = React.forwardRef<SVGSVGElement, BaseIconToolSymbolProps>(function _IconToolSymbol(props, ref) {
  const _c118Tag = (props.c118?.as ?? "circle") as React.ElementType;
  const _g118Tag = (props.g118?.as ?? "g") as React.ElementType;
  const _p157Tag = (props.p157?.as ?? "path") as React.ElementType;
  const _r118aTag = (props.r118a?.as ?? "rect") as React.ElementType;
  const _r118bTag = (props.r118b?.as ?? "rect") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconToolSymbol_svg_c058fe9b_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 16 16" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "c118", "children", "className", "g118", "p157", "pcStyle", "r118a", "r118b", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g118Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4" {..._omit(props.g118 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconToolSymbol_g_6c1d1615_0", props.g118?.className].filter(Boolean).join(" ")}>
          {props.g118?.children !== undefined ? props.g118.children : (<>
            <_r118aTag height="4.4" rx="1.2" width="4.4" x="2.6" y="2.6" {..._omit(props.r118a as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolSymbol_rect_1f5b421d_0", props.r118a?.className].filter(Boolean).join(" ")} />
            <_c118Tag cx="11.2" cy="4.8" r="2.2" {..._omit(props.c118 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolSymbol_circle_9840a045_0", props.c118?.className].filter(Boolean).join(" ")} />
            <_p157Tag d="M4.8 9.2l2.3 4.2H2.5l2.3-4.2z" {..._omit(props.p157 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolSymbol_path_0069d1fa_0", props.p157?.className].filter(Boolean).join(" ")} />
            <_r118bTag height="4.4" rx="1.2" width="4.4" x="9" y="9" {..._omit(props.r118b as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolSymbol_rect_1c5b3d64_0", props.r118b?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g118Tag>
      </>)}
    </_rootTag>
  );
});

export type IconToolSymbolProps = BaseIconToolSymbolProps;
export const IconToolSymbol = React.memo(_IconToolSymbol);

export type BaseIconToolBrushProps = {
  size?: "sm" | "xs" | "md";
  g119?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p158?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p159?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g119" | "p158" | "p159" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconToolBrush = React.forwardRef<SVGSVGElement, BaseIconToolBrushProps>(function _IconToolBrush(props, ref) {
  const _g119Tag = (props.g119?.as ?? "g") as React.ElementType;
  const _p158Tag = (props.p158?.as ?? "path") as React.ElementType;
  const _p159Tag = (props.p159?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconToolBrush_svg_55be1f55_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 16 16" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g119", "p158", "p159", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g119Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4" {..._omit(props.g119 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconToolBrush_g_80c0064e_0", props.g119?.className].filter(Boolean).join(" ")}>
          {props.g119?.children !== undefined ? props.g119.children : (<>
            <_p158Tag d="M12.6 2.6a1.5 1.5 0 0 1 0 2.1L7.3 10l-2.1-2.1 5.3-5.3a1.5 1.5 0 0 1 2.1 0z" {..._omit(props.p158 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolBrush_path_9881148c_0", props.p158?.className].filter(Boolean).join(" ")} />
            <_p159Tag d="M5.2 7.9c-1.4.4-2.1 1.5-2.2 3.1-.1.8-.5 1.3-1 1.6 1.5.5 3.6.3 4.7-.8.6-.6.9-1.2.6-1.8" {..._omit(props.p159 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolBrush_path_9981161f_0", props.p159?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g119Tag>
      </>)}
    </_rootTag>
  );
});

export type IconToolBrushProps = BaseIconToolBrushProps;
export const IconToolBrush = React.memo(_IconToolBrush);

export type BaseIconToolFlowProps = {
  size?: "sm" | "xs" | "md";
  g120?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p160?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p161?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p162?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g120" | "p160" | "p161" | "p162" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconToolFlow = React.forwardRef<SVGSVGElement, BaseIconToolFlowProps>(function _IconToolFlow(props, ref) {
  const _g120Tag = (props.g120?.as ?? "g") as React.ElementType;
  const _p160Tag = (props.p160?.as ?? "path") as React.ElementType;
  const _p161Tag = (props.p161?.as ?? "path") as React.ElementType;
  const _p162Tag = (props.p162?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconToolFlow_svg_7475081f_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 16 16" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g120", "p160", "p161", "p162", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g120Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4" {..._omit(props.g120 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconToolFlow_g_7c9c5aaa_0", props.g120?.className].filter(Boolean).join(" ")}>
          {props.g120?.children !== undefined ? props.g120.children : (<>
            <_p160Tag d="M2.2 11.2c2-3.8 4.4-5.4 7-4.2 1.6.7 2.8.2 4.3-2.2" {..._omit(props.p160 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolFlow_path_cd3ab2b7_0", props.p160?.className].filter(Boolean).join(" ")} />
            <_p161Tag d="M10.7 4.4l2.9.2-.3 2.9" {..._omit(props.p161 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolFlow_path_cc3ab124_0", props.p161?.className].filter(Boolean).join(" ")} />
            <_p162Tag d="M2.5 6.8c1.4-1.5 2.8-2 4.4-1.5" opacity="0.55" {..._omit(props.p162 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolFlow_path_cf3ab5dd_0", props.p162?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g120Tag>
      </>)}
    </_rootTag>
  );
});

export type IconToolFlowProps = BaseIconToolFlowProps;
export const IconToolFlow = React.memo(_IconToolFlow);

export type BaseIconToolParticlesProps = {
  size?: "sm" | "xs" | "md";
  c121?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  g121?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p163?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "c121" | "children" | "className" | "g121" | "p163" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconToolParticles = React.forwardRef<SVGSVGElement, BaseIconToolParticlesProps>(function _IconToolParticles(props, ref) {
  const _c121Tag = (props.c121?.as ?? "circle") as React.ElementType;
  const _g121Tag = (props.g121?.as ?? "g") as React.ElementType;
  const _p163Tag = (props.p163?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconToolParticles_svg_b0171ee6_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 16 16" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "c121", "children", "className", "g121", "p163", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g121Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4" {..._omit(props.g121 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconToolParticles_g_24e57d2d_0", props.g121?.className].filter(Boolean).join(" ")}>
          {props.g121?.children !== undefined ? props.g121.children : (<>
            <_c121Tag cx="8" cy="8" r="2.1" {..._omit(props.c121 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolParticles_circle_320afb43_0", props.c121?.className].filter(Boolean).join(" ")} />
            <_p163Tag d="M8 2.2v1.8M8 12v1.8M2.2 8H4M12 8h1.8M3.9 3.9l1.3 1.3M10.8 10.8l1.3 1.3M12.1 3.9l-1.3 1.3M5.2 10.8l-1.3 1.3" {..._omit(props.p163 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolParticles_path_40977bbf_0", props.p163?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g121Tag>
      </>)}
    </_rootTag>
  );
});

export type IconToolParticlesProps = BaseIconToolParticlesProps;
export const IconToolParticles = React.memo(_IconToolParticles);

export type BaseIconToolHandProps = {
  size?: "sm" | "xs" | "md";
  g122?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p164?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g122" | "p164" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconToolHand = React.forwardRef<SVGSVGElement, BaseIconToolHandProps>(function _IconToolHand(props, ref) {
  const _g122Tag = (props.g122?.as ?? "g") as React.ElementType;
  const _p164Tag = (props.p164?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconToolHand_svg_913ed966_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 16 16" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g122", "p164", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g122Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4" {..._omit(props.g122 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconToolHand_g_f5354c76_0", props.g122?.className].filter(Boolean).join(" ")}>
          {props.g122?.children !== undefined ? props.g122.children : (<>
            <_p164Tag d="M6.2 8.2V3.8a.9.9 0 0 1 1.8 0v3.4M8 4.2a.9.9 0 0 1 1.8 0v3.3M9.8 5.2a.9.9 0 0 1 1.8 0v3.7a4 4 0 0 1-4 4H7a3.5 3.5 0 0 1-3.1-1.9L2.8 8.7a.9.9 0 0 1 1.5-.9L6.2 9.4" {..._omit(props.p164 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolHand_path_8114f484_0", props.p164?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g122Tag>
      </>)}
    </_rootTag>
  );
});

export type IconToolHandProps = BaseIconToolHandProps;
export const IconToolHand = React.memo(_IconToolHand);

export type BaseIconToolDiceProps = {
  size?: "sm" | "xs" | "md";
  c123a?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c123b?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c123c?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c123d?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  c123e?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  g123?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r123?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "c123a" | "c123b" | "c123c" | "c123d" | "c123e" | "children" | "className" | "g123" | "pcStyle" | "r123" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconToolDice = React.forwardRef<SVGSVGElement, BaseIconToolDiceProps>(function _IconToolDice(props, ref) {
  const _c123aTag = (props.c123a?.as ?? "circle") as React.ElementType;
  const _c123bTag = (props.c123b?.as ?? "circle") as React.ElementType;
  const _c123cTag = (props.c123c?.as ?? "circle") as React.ElementType;
  const _c123dTag = (props.c123d?.as ?? "circle") as React.ElementType;
  const _c123eTag = (props.c123e?.as ?? "circle") as React.ElementType;
  const _g123Tag = (props.g123?.as ?? "g") as React.ElementType;
  const _r123Tag = (props.r123?.as ?? "rect") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconToolDice_svg_8e2c05c8_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 16 16" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "c123a", "c123b", "c123c", "c123d", "c123e", "children", "className", "g123", "pcStyle", "r123", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g123Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4" {..._omit(props.g123 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconToolDice_g_17984fc6_0", props.g123?.className].filter(Boolean).join(" ")}>
          {props.g123?.children !== undefined ? props.g123.children : (<>
            <_r123Tag height="10.4" rx="2.2" width="10.4" x="2.8" y="2.8" {..._omit(props.r123 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolDice_rect_1dc35566_0", props.r123?.className].filter(Boolean).join(" ")} />
            <_c123aTag cx="5.8" cy="5.8" fill="currentColor" r="0.9" stroke="none" {..._omit(props.c123a as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolDice_circle_b156ff00_0", props.c123a?.className].filter(Boolean).join(" ")} />
            <_c123bTag cx="10.2" cy="5.8" fill="currentColor" r="0.9" stroke="none" {..._omit(props.c123b as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolDice_circle_b45703b9_0", props.c123b?.className].filter(Boolean).join(" ")} />
            <_c123cTag cx="8" cy="8" fill="currentColor" r="0.9" stroke="none" {..._omit(props.c123c as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolDice_circle_b3570226_0", props.c123c?.className].filter(Boolean).join(" ")} />
            <_c123dTag cx="5.8" cy="10.2" fill="currentColor" r="0.9" stroke="none" {..._omit(props.c123d as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolDice_circle_b65706df_0", props.c123d?.className].filter(Boolean).join(" ")} />
            <_c123eTag cx="10.2" cy="10.2" fill="currentColor" r="0.9" stroke="none" {..._omit(props.c123e as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolDice_circle_b557054c_0", props.c123e?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g123Tag>
      </>)}
    </_rootTag>
  );
});

export type IconToolDiceProps = BaseIconToolDiceProps;
export const IconToolDice = React.memo(_IconToolDice);

export type BaseIconToolShapeProps = {
  size?: "sm" | "xs" | "md";
  c124?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  g124?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r124?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "c124" | "children" | "className" | "g124" | "pcStyle" | "r124" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconToolShape = React.forwardRef<SVGSVGElement, BaseIconToolShapeProps>(function _IconToolShape(props, ref) {
  const _c124Tag = (props.c124?.as ?? "circle") as React.ElementType;
  const _g124Tag = (props.g124?.as ?? "g") as React.ElementType;
  const _r124Tag = (props.r124?.as ?? "rect") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconToolShape_svg_a51652cc_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 16 16" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "c124", "children", "className", "g124", "pcStyle", "r124", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g124Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4" {..._omit(props.g124 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconToolShape_g_08b35803_0", props.g124?.className].filter(Boolean).join(" ")}>
          {props.g124?.children !== undefined ? props.g124.children : (<>
            <_c124Tag cx="6.3" cy="6.3" r="3.3" {..._omit(props.c124 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolShape_circle_d2d8ece7_0", props.c124?.className].filter(Boolean).join(" ")} />
            <_r124Tag height="6.2" rx="1.2" width="6.2" x="7" y="7" {..._omit(props.r124 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolShape_rect_6fa117ac_0", props.r124?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g124Tag>
      </>)}
    </_rootTag>
  );
});

export type IconToolShapeProps = BaseIconToolShapeProps;
export const IconToolShape = React.memo(_IconToolShape);

export type BaseIconToolPenProps = {
  size?: "sm" | "xs" | "md";
  c125?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  g125?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p165?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "c125" | "children" | "className" | "g125" | "p165" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconToolPen = React.forwardRef<SVGSVGElement, BaseIconToolPenProps>(function _IconToolPen(props, ref) {
  const _c125Tag = (props.c125?.as ?? "circle") as React.ElementType;
  const _g125Tag = (props.g125?.as ?? "g") as React.ElementType;
  const _p165Tag = (props.p165?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconToolPen_svg_ce45f592_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 16 16" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "c125", "children", "className", "g125", "p165", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g125Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4" {..._omit(props.g125 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconToolPen_g_13c80e9f_0", props.g125?.className].filter(Boolean).join(" ")}>
          {props.g125?.children !== undefined ? props.g125.children : (<>
            <_p165Tag d="M11.6 2.4l2 2-3.4 3.4-2-2 3.4-3.4zM8.2 5.8L3.4 12.6l6.8-4.8" {..._omit(props.p165 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolPen_path_a157b06d_0", props.p165?.className].filter(Boolean).join(" ")} />
            <_c125Tag cx="6.2" cy="9.8" fill="currentColor" r="0.8" stroke="none" {..._omit(props.c125 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolPen_circle_2d82e283_0", props.c125?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g125Tag>
      </>)}
    </_rootTag>
  );
});

export type IconToolPenProps = BaseIconToolPenProps;
export const IconToolPen = React.memo(_IconToolPen);

export type BaseIconToolAddBoxProps = {
  size?: "sm" | "xs" | "md";
  g126?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  p166?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  r126?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "g126" | "p166" | "pcStyle" | "r126" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconToolAddBox = React.forwardRef<SVGSVGElement, BaseIconToolAddBoxProps>(function _IconToolAddBox(props, ref) {
  const _g126Tag = (props.g126?.as ?? "g") as React.ElementType;
  const _p166Tag = (props.p166?.as ?? "path") as React.ElementType;
  const _r126Tag = (props.r126?.as ?? "rect") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconToolAddBox_svg_9f0319fb_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} fill="none" viewBox="0 0 16 16" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "g126", "p166", "pcStyle", "r126", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_g126Tag fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4" {..._omit(props.g126 as Record<string, unknown> | undefined, ["as", "className", "children"])} className={["_pc_IconToolAddBox_g_8287c4d4_0", props.g126?.className].filter(Boolean).join(" ")}>
          {props.g126?.children !== undefined ? props.g126.children : (<>
            <_r126Tag height="10" rx="2.4" width="10" x="3" y="3" {..._omit(props.r126 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolAddBox_rect_2104fdea_0", props.r126?.className].filter(Boolean).join(" ")} />
            <_p166Tag d="M8 5.6v4.8M5.6 8h4.8" {..._omit(props.p166 as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconToolAddBox_path_57707427_0", props.p166?.className].filter(Boolean).join(" ")} />
          </>)}
        </_g126Tag>
      </>)}
    </_rootTag>
  );
});

export type IconToolAddBoxProps = BaseIconToolAddBoxProps;
export const IconToolAddBox = React.memo(_IconToolAddBox);

export type BaseIconArrowRightProps = {
  size?: "sm" | "xs" | "md";
  a?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  b?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "a" | "b" | "children" | "className" | "pcStyle" | "root" | "size" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconArrowRight = React.forwardRef<SVGSVGElement, BaseIconArrowRightProps>(function _IconArrowRight(props, ref) {
  const _aTag = (props.a?.as ?? "path") as React.ElementType;
  const _bTag = (props.b?.as ?? "path") as React.ElementType;
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const rootClasses = ["_pc_IconArrowRight_svg_d8cb2580_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-hidden="true" fill="none" viewBox="0 0 16 16" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "a", "b", "children", "className", "pcStyle", "root", "size", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_aTag d="M3 8h10" stroke="currentColor" stroke-linecap="round" stroke-width="1.5" {..._omit(props.a as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconArrowRight_path_20495d50_0", props.a?.className].filter(Boolean).join(" ")} />
        <_bTag d="M9.5 4.5L13 8l-3.5 3.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" {..._omit(props.b as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconArrowRight_path_23496209_0", props.b?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconArrowRightProps = BaseIconArrowRightProps;
export const IconArrowRight = React.memo(_IconArrowRight);

export type BaseIconStarProps = {
  size?: "sm" | "xs" | "md";
  root?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.SVGAttributes<SVGSVGElement> & React.RefAttributes<SVGSVGElement>;
  starPath?: { as?: React.ElementType; className?: string; [dataAttr: `data-${string}`]: string | number | boolean | undefined } & React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  pcStyle?: PcStyleInput;
  $$scopeClassName?: string;
  children?: React.ReactNode;
} & Omit<React.SVGAttributes<SVGSVGElement>, "$$scopeClassName" | "children" | "className" | "pcStyle" | "root" | "size" | "starPath" | "style"> & { [dataAttr: `data-${string}`]: string | number | boolean | undefined };

const _IconStar = React.forwardRef<SVGSVGElement, BaseIconStarProps>(function _IconStar(props, ref) {
  const _rootTag = (props.root?.as ?? "svg") as React.ElementType;
  const _starPathTag = (props.starPath?.as ?? "path") as React.ElementType;
  const rootClasses = ["_pc_IconStar_svg_868d80b1_0", `v-${props.size ?? "sm"}`, props.$$scopeClassName, props.pcStyle ? pcStyle(props.pcStyle) : "", props.root?.className, props.className].filter(Boolean).join(" ");
  return (
    <_rootTag ref={ref as React.Ref<never>} aria-hidden="true" fill="none" viewBox="0 0 24 24" {..._omit(props as Record<string, unknown>, ["$$scopeClassName", "children", "className", "pcStyle", "root", "size", "starPath", "style"])} {..._omit(props.root as Record<string, unknown> | undefined, ["as", "className", "style", "children"])} className={rootClasses} style={{ ...props.root?.style, ...props.style }}>
      {props.root?.children !== undefined ? props.root.children : (<>
        <_starPathTag d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.32 6.2 20.37l1.11-6.47-4.7-4.58 6.49-.94L12 2.5z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" {..._omit(props.starPath as Record<string, unknown> | undefined, ["as", "className"])} className={["_pc_IconStar_path_87a618ae_0", props.starPath?.className].filter(Boolean).join(" ")} />
      </>)}
    </_rootTag>
  );
});

export type IconStarProps = BaseIconStarProps;
export const IconStar = React.memo(_IconStar);

