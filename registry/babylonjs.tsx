// Babylon.js logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNiYjQ2NGIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDAgMS42MDcgNi4wMDJ2MTJMMTIgMjRsMTAuMzkzLTZWNkwxOS4xNCA0LjEyMyAxNi4wMSA1LjkzbDMuMjUyIDEuODc5djguMzg0TDEyIDIwLjM4N2wtNy4yNjQtNC4xOTRWNy44MDdsMTAuMzkzLTZ6bTAgOC4yNDQtMy4yNTQgMS44Nzl2My43NTRoLjAwMnYuMDA0TDEyIDE1Ljc1OGwzLjI1Mi0xLjg3N3YtMy43NnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMCAxLjYwNyA2LjAwMnYxMkwxMiAyNGwxMC4zOTMtNlY2TDE5LjE0IDQuMTIzIDE2LjAxIDUuOTNsMy4yNTIgMS44Nzl2OC4zODRMMTIgMjAuMzg3bC03LjI2NC00LjE5NFY3LjgwN2wxMC4zOTMtNnptMCA4LjI0NC0zLjI1NCAxLjg3OXYzLjc1NGguMDAydi4wMDRMMTIgMTUuNzU4bDMuMjUyLTEuODc3di0zLjc2eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type BabylonjsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Babylon.js, brand colour #BB464B. */
export function BabylonjsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Babylon.js", style, ...props }: BabylonjsLogoProps) {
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

export default BabylonjsLogo;
