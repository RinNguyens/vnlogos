// Bamboo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiYW1ib28tYSIgeDE9IjUwJSIgeDI9IjUwJSIgeTE9Ii05OC4zJSIgeTI9IjM4LjIlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMDA1MmNjIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMjY4NGZmIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImJhbWJvby1iIiB4MT0iNTAlIiB4Mj0iNTAlIiB5MT0iLjglIiB5Mj0iMTM4LjYlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMDA1MmNjIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMjY4NGZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0iIzI2ODRmZiIgZD0iTTI0Ny4yIDE2Ny45aC02MS40YTggOCAwIDAgMC04IDYuOCA1MC41IDUwLjUgMCAwIDEtNTAgNDMuNWwxNi42IDc2YzYwLjItOCAxMDYuNi01Ny4xIDExMC44LTExNy43YTggOCAwIDAgMC04LTguNm0tMTA2LjMtMkwyMjkuMyA5MGE4IDggMCAwIDAgMC0xMkwxNDAuOSAyYTggOCAwIDAgMC0xMy4yIDZ2MTUyYTggOCAwIDAgMCAxMy4yIDYiLz48cGF0aCBmaWxsPSJ1cmwoI2JhbWJvby1hKSIgZD0iTTEuMiAxODQuNWExMjggMTI4IDAgMCAwIDEyNi41IDExMC45di03Ny4yQTUwLjQgNTAuNCAwIDAgMSA3Ny4zIDE2OHoiLz48cGF0aCBmaWxsPSJ1cmwoI2JhbWJvby1iKSIgZD0iTTAgMTY2Ljd2MS4yaDc3LjNhNTAuNCA1MC40IDAgMCAxIDUwLjQtNTAuM2wtMTYuNS03NkExMjggMTI4IDAgMCAwIDAgMTY2LjYiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiYW1ib28tYSIgeDE9IjUwJSIgeDI9IjUwJSIgeTE9Ii05OC4zJSIgeTI9IjM4LjIlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMDA1OGRiIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMjY4NGZmIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImJhbWJvby1iIiB4MT0iNTAlIiB4Mj0iNTAlIiB5MT0iLjglIiB5Mj0iMTM4LjYlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMDA1OGRiIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMjY4NGZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0iIzI2ODRmZiIgZD0iTTI0Ny4yIDE2Ny45aC02MS40YTggOCAwIDAgMC04IDYuOCA1MC41IDUwLjUgMCAwIDEtNTAgNDMuNWwxNi42IDc2YzYwLjItOCAxMDYuNi01Ny4xIDExMC44LTExNy43YTggOCAwIDAgMC04LTguNm0tMTA2LjMtMkwyMjkuMyA5MGE4IDggMCAwIDAgMC0xMkwxNDAuOSAyYTggOCAwIDAgMC0xMy4yIDZ2MTUyYTggOCAwIDAgMCAxMy4yIDYiLz48cGF0aCBmaWxsPSJ1cmwoI2JhbWJvby1hKSIgZD0iTTEuMiAxODQuNWExMjggMTI4IDAgMCAwIDEyNi41IDExMC45di03Ny4yQTUwLjQgNTAuNCAwIDAgMSA3Ny4zIDE2OHoiLz48cGF0aCBmaWxsPSJ1cmwoI2JhbWJvby1iKSIgZD0iTTAgMTY2Ljd2MS4yaDc3LjNhNTAuNCA1MC40IDAgMCAxIDUwLjQtNTAuM2wtMTYuNS03NkExMjggMTI4IDAgMCAwIDAgMTY2LjYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNzEgMTMuNjRoLTQuOTlhLjY1LjY1IDAgMCAwLS42NS41NiA0LjEgNC4xIDAgMCAxLTQuMDYgMy41M2wxLjM1IDYuMTdhMTAuNCAxMC40IDAgMCAwIDktOS41NC42NS42NSAwIDAgMC0uNjUtLjcybS04LjYzLS4xNSA3LjItNi4xOGEuNjUuNjUgMCAwIDAgMC0uOThMMTMuMDguMTZhLjY1LjY1IDAgMCAwLTEuMDcuNDhWMTNhLjY1LjY1IDAgMCAwIDEuMDcuNU0xLjczIDE1QTEwLjQgMTAuNCAwIDAgMCAxMiAyNHYtNi4yN2E0LjEgNC4xIDAgMCAxLTQuMS00LjA5em0tLjEtMS40NXYuMWg2LjI4YTQuMSA0LjEgMCAwIDEgNC4xLTQuMDlsLTEuMzUtNi4xN2ExMC40IDEwLjQgMCAwIDAtOS4wMyAxMC4xNiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type BambooLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bamboo, brand colour #0052CC. */
export function BambooLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bamboo", style, ...props }: BambooLogoProps) {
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

export default BambooLogo;
