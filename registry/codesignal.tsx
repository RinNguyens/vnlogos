// CodeSignal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxMDYyZmIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTI0IDEuMjEyIDEzLjAxMiAyLjc4NyAxMiA1LjYybC0xLjAxLTIuODMzTDAgMS4yMTIgMy42NzIgMTEuNDVsNC41MTIuNjQ2IDMuODE1IDEwLjY5MSAzLjgxNi0xMC42OTEgNC41MTItLjY0NnptLTMuNjI1IDQuNDA2LTQuNTIuNjQ4LS43MyAyLjA0NCA0LjUxNy0uNjQ3LS43MzQgMi4wNDctNC41MTQuNjQ3TDEyIDE3LjA2NGwtMi4zOTMtNi43MDctNC41MTQtLjY0Ny0uNzM1LTIuMDQ3IDQuNTE4LjY0Ny0uNzMtMi4wNDQtNC41Mi0uNjQ4LS43MzUtMi4wNDcgNi42NzYuOTU2TDEyIDExLjM0NWwyLjQzNC02LjgxOCA2LjY3Ni0uOTU2WiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMS4yMTIgMTMuMDEyIDIuNzg3IDEyIDUuNjJsLTEuMDEtMi44MzNMMCAxLjIxMiAzLjY3MiAxMS40NWw0LjUxMi42NDYgMy44MTUgMTAuNjkxIDMuODE2LTEwLjY5MSA0LjUxMi0uNjQ2em0tMy42MjUgNC40MDYtNC41Mi42NDgtLjczIDIuMDQ0IDQuNTE3LS42NDctLjczNCAyLjA0Ny00LjUxNC42NDdMMTIgMTcuMDY0bC0yLjM5My02LjcwNy00LjUxNC0uNjQ3LS43MzUtMi4wNDcgNC41MTguNjQ3LS43My0yLjA0NC00LjUyLS42NDgtLjczNS0yLjA0NyA2LjY3Ni45NTZMMTIgMTEuMzQ1bDIuNDM0LTYuODE4IDYuNjc2LS45NTZaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CodesignalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** CodeSignal, brand colour #1062FB. */
export function CodesignalLogo({ size = 48, variant = "icon", color = "currentColor", alt = "CodeSignal", style, ...props }: CodesignalLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default CodesignalLogo;
