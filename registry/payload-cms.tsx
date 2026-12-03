// Payload CMS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjkgMjAuNHEuMS4xLjIgMGw1LjUtMy4ycS4xLS4wNS4yIDBsMi42IDEuNXEuMi4xNSAwIC4zbC04LjMgNWgtLjJMMS44IDE4LjFxLS4yLS4xLS4yLS4zVjYuMnEwLS4yLjItLjNsMS4zLS44cS4xNS0uMS4zIDBsOS44IDUuN3EuMi4xLjIuM3YzLjFxMCAuMy0uMi4yTDQuOSA5LjZxLS4yLS4xLS4yLjJWMTZxMCAuMi4yLjN6TTIyLjMgNS45cS4xLjEuMS4ydjkuOHEwIC4yLS4yLjFsLTIuNy0xLjVxLS4yLS4xLS4yLS4zVjcuOXEwLS4yLS4yLS4zbC03LTRxLS4xLS4wNS0uMiAwTDkuNSA1cS0uMS4wNS0uMiAwTDYuNyAzLjRxLS4yLS4xNSAwLS4zTDExLjkgMGguMnoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjkgMjAuNHEuMS4xLjIgMGw1LjUtMy4ycS4xLS4wNS4yIDBsMi42IDEuNXEuMi4xNSAwIC4zbC04LjMgNWgtLjJMMS44IDE4LjFxLS4yLS4xLS4yLS4zVjYuMnEwLS4yLjItLjNsMS4zLS44cS4xNS0uMS4zIDBsOS44IDUuN3EuMi4xLjIuM3YzLjFxMCAuMy0uMi4yTDQuOSA5LjZxLS4yLS4xLS4yLjJWMTZxMCAuMi4yLjN6TTIyLjMgNS45cS4xLjEuMS4ydjkuOHEwIC4yLS4yLjFsLTIuNy0xLjVxLS4yLS4xLS4yLS4zVjcuOXEwLS4yLS4yLS4zbC03LTRxLS4xLS4wNS0uMiAwTDkuNSA1cS0uMS4wNS0uMiAwTDYuNyAzLjRxLS4yLS4xNSAwLS4zTDExLjkgMGguMnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOSAyMC40cS4xLjEuMiAwbDUuNS0zLjJxLjEtLjA1LjIgMGwyLjYgMS41cS4yLjE1IDAgLjNsLTguMyA1aC0uMkwxLjggMTguMXEtLjItLjEtLjItLjNWNi4ycTAtLjIuMi0uM2wxLjMtLjhxLjE1LS4xLjMgMGw5LjggNS43cS4yLjEuMi4zdjMuMXEwIC4zLS4yLjJMNC45IDkuNnEtLjItLjEtLjIuMlYxNnEwIC4yLjIuM3pNMjIuMyA1LjlxLjEuMS4xLjJ2OS44cTAgLjItLjIuMWwtMi43LTEuNXEtLjItLjEtLjItLjNWNy45cTAtLjItLjItLjNsLTctNHEtLjEtLjA1LS4yIDBMOS41IDVxLS4xLjA1LS4yIDBMNi43IDMuNHEtLjItLjE1IDAtLjNMMTEuOSAwaC4yeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type PayloadCmsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Payload CMS, brand colour #000000. */
export function PayloadCmsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Payload CMS", style, ...props }: PayloadCmsLogoProps) {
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

export default PayloadCmsLogo;
