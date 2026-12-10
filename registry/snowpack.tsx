// Snowpack logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIwNSI+PHBhdGggZD0iTTI1My45NjQgMTg1LjA3OCAxMzguNzY0IDUuODhBMTIuOCAxMi44IDAgMCAwIDEyNy45OTggMGExMi44IDEyLjggMCAwIDAtMTAuNzY4IDUuODhMMi4wMyAxODUuMDc4YTEyLjggMTIuOCAwIDAgMC0uNDY4IDEzLjA1NiAxMi44IDEyLjggMCAwIDAgMTEuMjM2IDYuNjY0aDIzMC4zOThjNC42ODQgMCA4Ljk5Mi0yLjU1NiAxMS4yMzYtNi42NjhhMTIuNzkgMTIuNzkgMCAwIDAtLjQ2OC0xMy4wNTJNMTI3Ljk5NyAzNi40NzJsMzQuMTU2IDUzLjEyN2gtMzQuMTU2bC0yNS42IDI1LjYtMTUuMjI0LTE1LjIyNHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIwNSI+PHBhdGggZD0iTTI1My45NjQgMTg1LjA3OCAxMzguNzY0IDUuODhBMTIuOCAxMi44IDAgMCAwIDEyNy45OTggMGExMi44IDEyLjggMCAwIDAtMTAuNzY4IDUuODhMMi4wMyAxODUuMDc4YTEyLjggMTIuOCAwIDAgMC0uNDY4IDEzLjA1NiAxMi44IDEyLjggMCAwIDAgMTEuMjM2IDYuNjY0aDIzMC4zOThjNC42ODQgMCA4Ljk5Mi0yLjU1NiAxMS4yMzYtNi42NjhhMTIuNzkgMTIuNzkgMCAwIDAtLjQ2OC0xMy4wNTJNMTI3Ljk5NyAzNi40NzJsMzQuMTU2IDUzLjEyN2gtMzQuMTU2bC0yNS42IDI1LjYtMTUuMjI0LTE1LjIyNHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjMuODEgMTkuNzUxLTEwLjgtMTYuOGExLjIgMS4yIDAgMCAwLTIuMDIgMGwtMTAuOCAxNi44YTEuMiAxLjIgMCAwIDAtLjA0MyAxLjIyNEExLjIgMS4yIDAgMCAwIDEuMiAyMS42aDIxLjZhMS4yIDEuMiAwIDAgMCAxLjA1My0uNjI1IDEuMiAxLjIgMCAwIDAtLjA0NC0xLjIyNE0xMiA1LjgybDMuMjAyIDQuOTgxSDEybC0yLjQgMi40LTEuNDI3LTEuNDI3eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SnowpackLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Snowpack, brand colour #2E5E82. */
export function SnowpackLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Snowpack", style, ...props }: SnowpackLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default SnowpackLogo;
