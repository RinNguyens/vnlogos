// CurseForge logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmMTY0MzYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE4LjMyNiA5LjIxNXM0LjktLjc3MyA1LjY3NC0zLjAyN2gtNy41MDdWNC40SDBsMi4wMzIgMi4zNTh2Mi40MTVzNS4xMjctLjI2NiA3LjExIDEuMjM3YzIuNzE0IDIuNTE2LTMuMDUzIDUuOTE3LTMuMDUzIDUuOTE3bC0uOTkgMy4yNzNjMS41NDctMS40NzMgNC40OTQtMy4zNzcgOS44OTktMy4yODYtMi4wNTcuNjUtNC4xMjUgMS42NjUtNS43MzUgMy4yODZoMTAuOTI1bC0xLjAyOS0zLjI3M3MtNy45MTgtNC42NjgtLjgzMy03LjExMiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguMzI2IDkuMjE1czQuOS0uNzczIDUuNjc0LTMuMDI3aC03LjUwN1Y0LjRIMGwyLjAzMiAyLjM1OHYyLjQxNXM1LjEyNy0uMjY2IDcuMTEgMS4yMzdjMi43MTQgMi41MTYtMy4wNTMgNS45MTctMy4wNTMgNS45MTdsLS45OSAzLjI3M2MxLjU0Ny0xLjQ3MyA0LjQ5NC0zLjM3NyA5Ljg5OS0zLjI4Ni0yLjA1Ny42NS00LjEyNSAxLjY2NS01LjczNSAzLjI4NmgxMC45MjVsLTEuMDI5LTMuMjczcy03LjkxOC00LjY2OC0uODMzLTcuMTEyIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CurseforgeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** CurseForge, brand colour #F16436. */
export function CurseforgeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "CurseForge", style, ...props }: CurseforgeLogoProps) {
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

export default CurseforgeLogo;
