// Glide logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxOGJlZDQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEwLjggMTcuNTJhNi43MiA2LjcyIDAgMCAxIDYuNzItNi43MkgyNEwxMC44IDI0Wk0wIDEzLjIgMTMuMiAwdjYuNDhhNi43MiA2LjcyIDAgMCAxLTYuNzIgNi43MnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTAuOCAxNy41MmE2LjcyIDYuNzIgMCAwIDEgNi43Mi02LjcySDI0TDEwLjggMjRaTTAgMTMuMiAxMy4yIDB2Ni40OGE2LjcyIDYuNzIgMCAwIDEtNi43MiA2LjcyeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GlideLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Glide, brand colour #18BED4. */
export function GlideLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Glide", style, ...props }: GlideLogoProps) {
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

export default GlideLogo;
