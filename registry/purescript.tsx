// Purescript logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE1OCI+PHBhdGggZmlsbD0iIzFkMjIyZCIgZD0iTTUxLjY3NiA0Ni43NyA2NC44OCA1OS45OGwtNDIuMzUyIDQyLjM0NiA0Mi4zNTIgNDIuMzU3LTEzLjIwNSAxMy4xOTZMMi43MiAxMDguOTI0QTkuMjYgOS4yNiAwIDAgMSAwIDEwMi4zMjhhOS4yNCA5LjI0IDAgMCAxIDIuNzIxLTYuNnptMTEwLjIwNyA2OS42MDQgMTkuOTg3IDE4LjY2M0g5NC4xMDJsLTE5Ljk4Ny0xOC42NjN6TTIwNC4zMjggMGw0OC45MzUgNDguOTZBOS4yNyA5LjI3IDAgMCAxIDI1NiA1NS41NWE5LjMgOS4zIDAgMCAxLTIuNzM3IDYuNjE1bC00OC45MzUgNDguOTQ1LTEzLjItMTMuMjAyIDQyLjMzLTQyLjM1MS00Mi4zMy00Mi4zNTV6TTE4MS44NyA2OS42MTJsLTE5Ljk4NyAxOC42NjNINzQuMTE1bDE5Ljk4Ny0xOC42NjN6bS0xOS45ODctNDYuNzc0IDE5Ljk4IDE4LjY3aC04Ny43Nkw3NC4xMiAyMi44Mzd6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE1OCI+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTUxLjY3NiA0Ni43NyA2NC44OCA1OS45OGwtNDIuMzUyIDQyLjM0NiA0Mi4zNTIgNDIuMzU3LTEzLjIwNSAxMy4xOTZMMi43MiAxMDguOTI0QTkuMjYgOS4yNiAwIDAgMSAwIDEwMi4zMjhhOS4yNCA5LjI0IDAgMCAxIDIuNzIxLTYuNnptMTEwLjIwNyA2OS42MDQgMTkuOTg3IDE4LjY2M0g5NC4xMDJsLTE5Ljk4Ny0xOC42NjN6TTIwNC4zMjggMGw0OC45MzUgNDguOTZBOS4yNyA5LjI3IDAgMCAxIDI1NiA1NS41NWE5LjMgOS4zIDAgMCAxLTIuNzM3IDYuNjE1bC00OC45MzUgNDguOTQ1LTEzLjItMTMuMjAyIDQyLjMzLTQyLjM1MS00Mi4zMy00Mi4zNTV6TTE4MS44NyA2OS42MTJsLTE5Ljk4NyAxOC42NjNINzQuMTE1bDE5Ljk4Ny0xOC42NjN6bS0xOS45ODctNDYuNzc0IDE5Ljk4IDE4LjY3aC04Ny43Nkw3NC4xMiAyMi44Mzd6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE1OCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNTEuNjc2IDQ2Ljc3IDY0Ljg4IDU5Ljk4bC00Mi4zNTIgNDIuMzQ2IDQyLjM1MiA0Mi4zNTctMTMuMjA1IDEzLjE5NkwyLjcyIDEwOC45MjRBOS4yNiA5LjI2IDAgMCAxIDAgMTAyLjMyOGE5LjI0IDkuMjQgMCAwIDEgMi43MjEtNi42em0xMTAuMjA3IDY5LjYwNCAxOS45ODcgMTguNjYzSDk0LjEwMmwtMTkuOTg3LTE4LjY2M3pNMjA0LjMyOCAwbDQ4LjkzNSA0OC45NkE5LjI3IDkuMjcgMCAwIDEgMjU2IDU1LjU1YTkuMyA5LjMgMCAwIDEtMi43MzcgNi42MTVsLTQ4LjkzNSA0OC45NDUtMTMuMi0xMy4yMDIgNDIuMzMtNDIuMzUxLTQyLjMzLTQyLjM1NXpNMTgxLjg3IDY5LjYxMmwtMTkuOTg3IDE4LjY2M0g3NC4xMTVsMTkuOTg3LTE4LjY2M3ptLTE5Ljk4Ny00Ni43NzQgMTkuOTggMTguNjdoLTg3Ljc2TDc0LjEyIDIyLjgzN3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type PurescriptLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Purescript. */
export function PurescriptLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Purescript", style, ...props }: PurescriptLogoProps) {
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

export default PurescriptLogo;
