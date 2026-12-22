// JUST logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iI2IzMTUxNCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik01Ni42IDU3LjZjLS45LjQtMSAuNi0uOSAzLjJzLjIgNC42LjkgOC40LjggNC42IDEuOCA3LjhhNjkgNjkgMCAwIDAgODEuMiA0NyA2OSA2OSAwIDAgMCA1MC43LTQ5LjkgNTEgNTEgMCAwIDAgMS44LTE1LjljLS42LS45IDAtLjgtMTAuMi0uOC0xMCAwLTkuNiAwLTEwLjEuOC0uMy41LS4zLjMtLjcgNC43YTQ3LjMgNDcuMyAwIDAgMS04NS44IDIycS03LjctMTAuNy04LjctMjQuMmMtLjItMi4zLS4zLTIuNi0xLTMtLjUtLjQtMTguMy0uNS0xOS0uMW02NSAwYTE2IDE2IDAgMCAwLTEzLjcgMTMuOSAxNi4yIDE2LjIgMCAwIDAgMjAuNiAxOCAxNi40IDE2LjQgMCAwIDAtNi45LTMxLjltLTY0LjggODAuOHEtLjkuMy0xIDEuMWMtLjIuNy0uMiAxOS40IDAgMjBxLjEuNyAxIDFjLjguMyAxMzIuNi4zIDEzMy4zIDAgMS4yLS40IDEgLjMgMS0xMXMuMi0xMC41LS45LTExYy0uNS0uMy0xMzIuNi0uNC0xMzMuNC0uMW02Ni4xIDM0LTEuMy4xYTE2IDE2IDAgMCAwLTEyLjggMTAuMSAxOCAxOCAwIDAgMCAwIDEyLjFxMy44IDguMyAxMi40IDEwYTE2LjIgMTYuMiAwIDAgMCAxOC0yMnEtMi40LTYtOC4zLTljLTItLjktNi4yLTEuNi04LTEuNCIvPjwvc3ZnPgo=";

export type JustTokenLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** JUST, brand colour #B31514. */
export function JustTokenLogo({ size = 48, alt = "JUST", style, ...props }: JustTokenLogoProps) {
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

export default JustTokenLogo;
