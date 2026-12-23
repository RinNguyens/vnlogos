// Aethir logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAuNCAwLjMgMjQ5LjYgMjQ5LjYiPjxkZWZzPjxjbGlwUGF0aCBpZD0iYWV0aGlyLWMiPjxjaXJjbGUgY3g9IjEyNS4zIiBjeT0iMTI1LjEiIHI9IjEyNC44Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1LjMiIGN5PSIxMjUuMSIgcj0iMTI0LjgiIGZpbGw9IiMxZjI5MjUiLz48ZyBjbGlwLXBhdGg9InVybCgjYWV0aGlyLWMpIj48cGF0aCBmaWxsPSIjZDdmZTUxIiBkPSJNMTA2LjggNTcuN2ExMCAxMCAwIDAgMC02IDMuOWMtLjUuNi0yLjUgNC43LTQuNiA5TDg3LjQgODljLTUuOCAxMi01LjkgMTItNC40IDE1YTYgNiAwIDAgMCAzLjQgMy4zYzEuNC41IDI2LjUuNSAyOC4yLS4xIDIuNy0xIDMuNy0yLjMgNy05LjJzMy42LTcuNCA0LTYuOWMuMi4yIDIuNCA0LjYgNC44IDkuOGw3LjMgMTUgNy42IDE1LjYgNy43IDE2YzQuMiA4LjUgNC4xIDguMyAxLjYgNi41bC0yLjUtMS44LTMuMi0yLjRMMTM4IDE0MmwtMTYuMi0xMS43Yy00LjItMy4xLTguMy02LTkuMi02LjNsLTEuNC0uOEg3NC40bC0xLjUuOGMtMy40IDEuNi0zIC45LTE1LjcgMjcuMi0yLjUgNS40LTUuOSAxMi4zLTcuNCAxNS4zLTIuNSA1LjMtMi42IDUuNS0yLjcgNy4zLS4xIDIuMy4yIDMuMyAxLjcgNSAyIDIgMS45IDIgMTYgMiAxMy4xIDAgMTQgMCAxNS44LTEuMnMzLTIuOCA1LjMtNy44TDkzIDE1N2w2LjItMTIuNyAxLjUtMi44IDIzIDE3LjNjMjQuOCAxOC45IDI1LjQgMTkuMyAyOC4zIDIwLjQgMy44IDEuNSA0LjMgMS42IDI2LjEgMS42IDIyLjYgMCAyMS42IDAgMjMuNy0ycTItMiAyLTQuOWMwLTEuMy0uNi0yLjctMy42LTguOGwtOC4zLTE3LjFjLTcuNS0xNS40LTE3LTM1LjMtMjAuMi00MS42LTEtMi40LTQuMy05LjEtNy4yLTE1bC03LjItMTQuOS00LjUtOS4zYy0zLjQtNy01LTguNy05LTkuNS0xLjYtLjItMzUuNi0uMi0zNyAwIi8+PC9nPjwvc3ZnPgo=";

export type AethirLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Aethir, brand colour #D7FE51. */
export function AethirLogo({ size = 48, alt = "Aethir", style, ...props }: AethirLogoProps) {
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

export default AethirLogo;
