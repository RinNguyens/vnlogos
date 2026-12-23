// Space and Time logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InNwYWNlLWFuZC10aW1lLWcwIiB4MT0iMTA0LjYiIHgyPSItODAuNyIgeTE9Ii04Ny43IiB5Mj0iNjcuNyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2QzMGFhYiIvPjxzdG9wIG9mZnNldD0iLjIiIHN0b3AtY29sb3I9IiNiZjA5YWUiLz48c3RvcCBvZmZzZXQ9Ii40IiBzdG9wLWNvbG9yPSIjOWQwNmIzIi8+PHN0b3Agb2Zmc2V0PSIuNiIgc3RvcC1jb2xvcj0iIzdmMDRiOCIvPjxzdG9wIG9mZnNldD0iLjgiIHN0b3AtY29sb3I9IiM1ZDAxYmQiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM0YTAxYzAiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0idXJsKCNzcGFjZS1hbmQtdGltZS1nMCkiLz48ZyBmaWxsPSIjZmZmIj48cGF0aCBkPSJNMTgzLjUgMTMzLjFjLTMuNiAwLTYuNSAzLTYuNSA2LjV2MTcuMmwtNTQuNCAzMS44LTU0LjQtMzEuOFY5NS4xYTY3IDY3IDAgMCAxIDU3LjggNjkuNiA2LjUgNi41IDAgMCAwIDYuMiA2LjhoLjNjMy40IDAgNi4zLTIuNiA2LjUtNi4xYTgwIDgwIDAgMCAwLTU2LjYtODAuNWw0MC4yLTIzLjUgMTguOCAxMWE2LjUgNi41IDAgMCAwIDYuNi0xMS4ybC0yMi4xLTEyLjlhNyA3IDAgMCAwLTYuNiAwTDU4LjQgODMuOGE3IDcgMCAwIDAtMy4yIDUuN3Y3MXEuMSAzLjggMy4yIDUuN2w2MC45IDM1LjVhNyA3IDAgMCAwIDYuNiAwbDYwLjgtMzUuNXEzLjItMiAzLjMtNS43di0yMC45YzAtMy42LTMtNi41LTYuNS02LjUiLz48cGF0aCBkPSJNMTc2IDY4LjFhMjguOSAyOC45IDAgMSAwIDAgNTcuOCAyOC45IDI4LjkgMCAwIDAgMC01Ny44bTAgNDQuOGExNS45IDE1LjkgMCAxIDEgMC0zMS44IDE1LjkgMTUuOSAwIDAgMSAwIDMxLjgiLz48L2c+PC9zdmc+Cg==";

export type SpaceAndTimeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Space and Time, brand colour #5901BE. */
export function SpaceAndTimeLogo({ size = 48, alt = "Space and Time", style, ...props }: SpaceAndTimeLogoProps) {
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

export default SpaceAndTimeLogo;
