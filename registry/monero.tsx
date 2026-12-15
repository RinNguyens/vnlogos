// Monero logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2Y2MCIgZD0iTTEyOCAwQTEyOCAxMjggMCAwIDAgNi41IDE2OC40aDM4LjNWNjAuN0wxMjggMTQ0bDgzLjItODMuMnYxMDcuN2gzOC4zcTYuNC0xOS4yIDYuNS00MC40QTEyOCAxMjggMCAwIDAgMTI4IDAiLz48cGF0aCBmaWxsPSIjNGM0YzRjIiBkPSJtMTA4LjkgMTYzLTM2LjMtMzYuMnY2Ny43aC01NGExMjggMTI4IDAgMCAwIDIxOC44IDBoLTU0di02Ny43TDE0Ny4xIDE2MyAxMjggMTgyeiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2Y2MCIgZD0iTTEyOCAwQzU3LjMyIDAgMCA1Ny4zMiAwIDEyOGMwIDE0LjEzIDIuMjkgMjcuNzEgNi41MiA0MC40M0g0NC44VjYwLjczbDgzLjIgODMuMiA4My4yLTgzLjJ2MTA3LjdoMzguMjhBMTI4IDEyOCAwIDAgMCAyNTYgMTI4QzI1NiA1Ny4zMiAxOTguNjggMCAxMjggMCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0xMDguODcgMTYzLjA2LTM2LjMxLTM2LjN2NjcuNzZIMTguNjJDNDEuMSAyMzEuMzggODEuNjcgMjU2IDEyOCAyNTZzODYuOS0yNC42MiAxMDkuMzctNjEuNDhoLTUzLjkzdi02Ny43N2wtMzYuMzEgMzYuMzFMMTI4IDE4Mi4xOXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0ibW9uZXJvLW1vbm8tY3V0IiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgeD0iMCIgeT0iMCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyOCAwQTEyOCAxMjggMCAwIDAgNi41IDE2OC40aDM4LjNWNjAuN0wxMjggMTQ0bDgzLjItODMuMnYxMDcuN2gzOC4zcTYuNC0xOS4yIDYuNS00MC40QTEyOCAxMjggMCAwIDAgMTI4IDAiLz48cGF0aCBkPSJtMTA4LjkgMTYzLTM2LjMtMzYuMnY2Ny43aC01NGExMjggMTI4IDAgMCAwIDIxOC44IDBoLTU0di02Ny43TDE0Ny4xIDE2MyAxMjggMTgyeiIvPjwvbWFzaz48L2RlZnM+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMCAwaDI1NnYyNTZIMHoiIG1hc2s9InVybCgjbW9uZXJvLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MoneroLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Monero, brand colour #FF6600. */
export function MoneroLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Monero", style, ...props }: MoneroLogoProps) {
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

export default MoneroLogo;
