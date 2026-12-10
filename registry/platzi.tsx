// Platzi logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM5OGNhM2YiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEwLjY0IDEuMTI3IDIuNDg1IDkuMjgyYTMuODQgMy44NCAwIDAgMCAwIDUuNDM2bDguMTU1IDguMTU1YTMuODQgMy44NCAwIDAgMCA1LjQzNiAwbDIuNzItMi43MTgtMi43Mi0yLjcxOC0yLjcxOCAyLjcxOEw1LjIwMyAxMmw4LjE1NS04LjE1NSA1LjQzNyA1LjQzNy01LjQzNyA1LjQzNiAyLjcxOCAyLjcyTDIxLjUxMyAxMmEzLjg0IDMuODQgMCAwIDAgMC01LjQzN2wtNS40NDgtNS40MzZhMy44MyAzLjgzIDAgMCAwLTUuNDI1IDAiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTAuNjQgMS4xMjcgMi40ODUgOS4yODJhMy44NCAzLjg0IDAgMCAwIDAgNS40MzZsOC4xNTUgOC4xNTVhMy44NCAzLjg0IDAgMCAwIDUuNDM2IDBsMi43Mi0yLjcxOC0yLjcyLTIuNzE4LTIuNzE4IDIuNzE4TDUuMjAzIDEybDguMTU1LTguMTU1IDUuNDM3IDUuNDM3LTUuNDM3IDUuNDM2IDIuNzE4IDIuNzJMMjEuNTEzIDEyYTMuODQgMy44NCAwIDAgMCAwLTUuNDM3bC01LjQ0OC01LjQzNmEzLjgzIDMuODMgMCAwIDAtNS40MjUgMCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type PlatziLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Platzi, brand colour #98CA3F. */
export function PlatziLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Platzi", style, ...props }: PlatziLogoProps) {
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

export default PlatziLogo;
