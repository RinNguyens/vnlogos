// Loom logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkxvb208L3RpdGxlPjxwYXRoIGZpbGw9IiM2MjVkZjUiIGQ9Ik0yNTYgMTEzLjc2NWgtNzQuODU4bDY0LjgzLTM3LjQzLTE0LjIzNy0yNC42NjctNjQuODMgMzcuNDMgMzcuNDIxLTY0LjgyNS0yNC42NjctMTQuMjQ2LTM3LjQyMSA2NC44MjZWMGgtMjguNDc2djc0Ljg2TDc2LjMyNiAxMC4wMjcgNTEuNjY3IDI0LjI2NiA4OS4wOTYgODkuMDkgMjQuMjY1IDUxLjY2OGwtMTQuMjM4IDI0LjY2IDY0LjgzIDM3LjQzSDB2MjguNDc3aDc0Ljg1bC02NC44MjMgMzcuNDMgMTQuMjM4IDI0LjY2NyA2NC44MjQtMzcuNDIzLTM3LjQzIDY0LjgyNSAyNC42NjcgMTQuMjM5IDM3LjQyOS02NC44MzJWMjU2aDI4LjQ3NnYtNzQuODUzbDM3LjQyMiA2NC44MjYgMjQuNjY1LTE0LjIzOS0zNy40MjgtNjQuODMyIDY0LjgzIDM3LjQzIDE0LjI0LTI0LjY2Ny02NC44MjUtMzcuNDIzaDc0Ljg1di0yOC40Nzd6TTEyOCAxNjYuNzNjLTIxLjQ3MiAwLTM4Ljg3Ni0xNy40MDMtMzguODc2LTM4Ljg3NlMxMDYuNTI4IDg4Ljk3NyAxMjggODguOTc3czM4Ljg3NSAxNy40MDQgMzguODc1IDM4Ljg3NmMwIDIxLjQ3My0xNy40MDMgMzguODc2LTM4Ljg3NSAzOC44NzYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMTAuNjY1aC03LjAxOGw2LjA3OC0zLjUwOS0xLjMzNS0yLjMxMi02LjA3OCAzLjUwOSAzLjUwOC02LjA3N0wxNi44NDMuOTRsLTMuNTA4IDYuMDc3VjBoLTIuNjd2Ny4wMThMNy4xNTYuOTQgNC44NDQgMi4yNzVsMy41MDkgNi4wNzctNi4wNzgtMy41MDhMLjk0IDcuMTU2bDYuMDc4IDMuNTA5SDB2Mi42N2g3LjAxN0wuOTQgMTYuODQ0bDEuMzM1IDIuMzEzIDYuMDc3LTMuNTA4LTMuNTA5IDYuMDc3IDIuMzEyIDEuMzM1IDMuNTA5LTYuMDc4VjI0aDIuNjd2LTcuMDE3bDMuNTA4IDYuMDc3IDIuMzEyLTEuMzM1LTMuNTA5LTYuMDc4IDYuMDc4IDMuNTA5IDEuMzM1LTIuMzEzLTYuMDc3LTMuNTA4aDcuMDE3di0yLjY3em0tMTIgNC45NjZhMy42NDUgMy42NDUgMCAxIDEgMC03LjI5IDMuNjQ1IDMuNjQ1IDAgMCAxIDAgNy4yOSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type LoomLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Loom, brand colour #625DF5. */
export function LoomLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Loom", style, ...props }: LoomLogoProps) {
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

export default LoomLogo;
