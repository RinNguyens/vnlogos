// Avalanche logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjQuOSIgY3k9IjEyNC45IiByPSIxMjQuOSIgZmlsbD0iI2U4NDE0MiIvPjxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTEyMy42IDQ3cS0yIC41LTMuNyAzTDEwMCA4NWwtMSAxLjgtMS4yIDItOC44IDE1LjUtOC44IDE1LjUtMi4yIDRjLS4zLjUtMSAxLjUtMS4zIDIuM0w2OSAxMzkuNWwtOS4yIDE2LjEtMi45IDUuMWEzMCAzMCAwIDAgMC0zLjMgNy40IDYgNiAwIDAgMCAzLjkgNmMxLjMuNSAzIC41IDIwLjYuNSAyMS41IDAgMjEuNiAwIDI1LTEuNiAzLjktMS44IDYtNCA4LjctOC4zIDEtMS41IDcuNy0xMy4zIDEwLTE3LjVsMS4yLTIgMS4yLTIuMiAxMi42LTIyLjMgMS4yLTJjLjMtLjYgMS0xLjcgMS4zLTIuNWw0LjctOC4yYzYuOC0xMS45IDYuOS0xMi4xIDYuOS0xNy40IDAtNC44LS4yLTUuMy00LjEtMTIuNWwtMS44LTMtMS0xLjgtMS0xLjctMS0xLjctMS0xLjgtMS0xLjctMS0xLjgtMS0xLjctMy43LTYuNWMtNC02LjgtNC43LTgtNi4xLTguOC0xLjItLjctMy4xLTEtNC42LS42bTQzIDc1LjljLTIuMi41LTMgMS41LTcuNyA5LjVsLTIuOSA1LTQgNi43Yy0xMy43IDIzLjctMTMgMjIuNS0xMyAyNC42cS0uMSAyLjYgMS43IDQuMmMxLjkgMS44LjkgMS43IDI3LjQgMS43IDI3IDAgMjUuOC4xIDI3LjctMS44YTYgNiAwIDAgMCAxLjMtNi4yIDE3MiAxNzIgMCAwIDAtMTAuMS0xNy44bC0zLTUuMi0zLTUuMmMtOC0xMy43LTktMTUuMi0xMS4yLTE1LjVsLTEuNC0uM3EtLjYgMC0xLjcuMyIvPjwvc3ZnPgo=";

export type AvalancheLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Avalanche, brand colour #E84142. */
export function AvalancheLogo({ size = 48, alt = "Avalanche", style, ...props }: AvalancheLogoProps) {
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

export default AvalancheLogo;
