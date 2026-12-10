// Replit logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwOCI+PHRpdGxlPnJlcGxpdDwvdGl0bGU+PHBhdGggZmlsbD0iI2YyNjIwNyIgZD0iTTAgMTkuMkMwIDguNTk2IDguNTk2IDAgMTkuMiAwaDg5LjZDMTE5LjQwNCAwIDEyOCA4LjU5NiAxMjggMTkuMnY4My4ySDE5LjJDOC41OTYgMTAyLjQgMCA5My44MDQgMCA4My4yem0xMjggODMuMmgxMDguOGMxMC42MDQgMCAxOS4yIDguNTk2IDE5LjIgMTkuMnY2NGMwIDEwLjYwNC04LjU5NiAxOS4yLTE5LjIgMTkuMkgxMjh6TTAgMjI0YzAtMTAuNjA0IDguNTk2LTE5LjIgMTkuMi0xOS4ySDEyOFYyODhjMCAxMC42MDQtOC41OTYgMTkuMi0xOS4yIDE5LjJIMTkuMkM4LjU5NiAzMDcuMiAwIDI5OC42MDQgMCAyODh6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMiAxLjVBMS41IDEuNSAwIDAgMSAzLjUgMGg3QTEuNSAxLjUgMCAwIDEgMTIgMS41VjhIMy41QTEuNSAxLjUgMCAwIDEgMiA2LjVaTTEyIDhoOC41QTEuNSAxLjUgMCAwIDEgMjIgOS41djVhMS41IDEuNSAwIDAgMS0xLjUgMS41SDEyWk0yIDE3LjVBMS41IDEuNSAwIDAgMSAzLjUgMTZIMTJ2Ni41YTEuNSAxLjUgMCAwIDEtMS41IDEuNWgtN0ExLjUgMS41IDAgMCAxIDIgMjIuNVoiLz48L3N2Zz4K\") center / contain no-repeat";

export type ReplitLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Replit, brand colour #F26207. */
export function ReplitLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Replit", style, ...props }: ReplitLogoProps) {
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

export default ReplitLogo;
