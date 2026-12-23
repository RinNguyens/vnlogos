// Origin Token logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMWE4MmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTE4LjMgMzcuN0E3MiA3MiAwIDAgMCA1OC45IDc2YTEwOCAxMDggMCAwIDAtNC42IDg3LjhjMS42IDQgMS44IDQuMyAyLjQgNC4zLjMgMCA2LjQtNS45IDEzLjYtMTMuMmwxMy4zLTEzLjItLjItMS4xYy0xLTYuNC0xLTcuMi0xLTE1LjQgMC04LjYuMS0xMC42IDEuMS0xNi4zIDMuOC0yMS43IDE1LjUtMzQuOCAzNC0zOCAyLjktLjUgMTIuNS0uNSAxNS40IDAgNS4zIDEgMTEgMy4zIDE1IDYgMS45IDEuMiA0LjEgMy4yIDQuMSAzLjYgMCAuMi0yMC45IDIxLjItNDYuNCA0Ni43YTQ3MTggNDcxOCAwIDAgMC00Ni4zIDQ2LjYgNzIgNzIgMCAwIDAgNTUuMyAzOGM0LjkuNyAxNi41LjcgMjEuNy0uMXEzMC4xLTQuNCA0OC4yLTI4YzE4LTIzLjMgMjMuNC01OS44IDEzLjYtOTFhNDEgNDEgMCAwIDAtNS0xMS43Yy0uNC0uMi0yNi41IDI1LjctMjYuNyAyNi40djEuNWMxLjMgNS42IDEuNyAyMSAuOCAyNy44LTMuNSAyNC41LTE1LjUgMzkuMS0zNSA0Mi4yYTcyIDcyIDAgMCAxLTE1LjQgMCA0NSA0NSAwIDAgMS0xNS02Yy0yLjMtMS42LTQuMy0zLjQtNC4zLTQgMC0uMiAyMC45LTIxLjIgNDYuNC00Ni43IDM1LTM1IDQ2LjMtNDYuNCA0Ni4zLTQ2LjkgMC0xLjctNi4yLTEwLjMtMTEuMy0xNS42YTcxIDcxIDAgMCAwLTQ1LjYtMjEuOWMtMy4yLS40LTEyLjUtLjUtMTUtLjIiLz48L3N2Zz4K";

export type OriginTokenLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Origin Token, brand colour #1A82FF. */
export function OriginTokenLogo({ size = 48, alt = "Origin Token", style, ...props }: OriginTokenLogoProps) {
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

export default OriginTokenLogo;
