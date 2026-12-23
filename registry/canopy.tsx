// Canopy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZyBmaWxsPSIjNGJiMTRiIiB0cmFuc2Zvcm09InNjYWxlKC41NjU4NykiPiZhcG9zOyArCiAgICAmYXBvczsmYXBvczsgKwogICAgJmFwb3M7PHBhdGggZD0ibTEwMS4zIDQwLjMtMzEgMjgxLjJhNTEgNTEgMCAwIDEtMTQuNyAzMC40bC03IDdBMjIxLjYgMjIxLjYgMCAwIDEgOTYuNSAzNy4zYzIuMi0xLjUgNS4yLjIgNSAzIi8+JmFwb3M7ICsKICAgICZhcG9zOzxwYXRoIGQ9Im0xMjAuOSAzNzEuNiAyODAuNi0zMS4yYTMuMiAzLjIgMCAwIDEgMyA1IDIyMS42IDIyMS42IDAgMCAxLTMyMS4yIDQ4bDctNy4yYTUxIDUxIDAgMCAxIDMwLjYtMTQuNiIvPiZhcG9zOyArCiAgICAmYXBvczs8cGF0aCBkPSJtMTYyLjUgMjQ1LTQ1LjcgNDUuNyAzMC45LTI3Ny40cS4zLTIgMi4xLTIuN0EyMjAgMjIwIDAgMCAxIDE5NyAwYzItLjIgMy43IDEuNSAzLjUgMy41bC0yMy40IDIxMWE1MSA1MSAwIDAgMS0xNC42IDMwLjYiLz4mYXBvczsgKwogICAgJmFwb3M7PHBhdGggZD0ibTI2OS40IDEzOC4yLTQ1LjYgNDUuNkwyNDMuOCAzYy4yLTEuOCAxLjgtMyAzLjUtMi44YTIyMSAyMjEgMCAwIDEgNDUgMTBjMS40LjUgMi4zIDEuOSAyLjIgMy40bC0xMC40IDk0YTUxIDUxIDAgMCAxLTE0LjcgMzAuNiIvPiZhcG9zOyArCiAgICAmYXBvczs8cGF0aCBkPSJtNDA2LjUgMTA2LjUtNjQgNy4xYTEzIDEzIDAgMCAxLTE0LjMtMTQuNGw3LjEtNjMuOWEzLjIgMy4yIDAgMCAxIDQuOC0yLjMgMjIzIDIyMyAwIDAgMSA2OC44IDY4LjdjMS4yIDIgMCA0LjYtMi40IDQuOCIvPiZhcG9zOyArCiAgICAmYXBvczs8cGF0aCBkPSJtNDM4LjggMTk4LTE4MC4yIDIwIDQ1LjYtNDUuNmE1MSA1MSAwIDAgMSAzMC41LTE0LjdsOTMuNS0xMC4zYzEuNS0uMiAzIC43IDMuNCAyLjFxNy41IDIyIDEwIDQ1Yy4yIDEuNy0xIDMuMy0yLjggMy41Ii8+JmFwb3M7ICsKICAgICZhcG9zOzxwYXRoIGQ9Ik00NDEuOCAyNDQuOHEtMi43IDI0LTEwLjYgNDcuMi0uNyAxLjktMi43IDIuMUwxNTEuNyAzMjVsNDUuNi00NS42YTUxIDUxIDAgMCAxIDMwLjQtMTQuNmwyMTAuNi0yMy40YzItLjIgMy43IDEuNSAzLjUgMy41Ii8+JmFwb3M7ICsKICAgICZhcG9zOzwvZz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZyBmaWxsPSJjdXJyZW50Q29sb3IiIHRyYW5zZm9ybT0ic2NhbGUoLjU2NTg3KSI+JmFwb3M7ICsKICAgICZhcG9zOyZhcG9zOyArCiAgICAmYXBvczs8cGF0aCBkPSJtMTAxLjMgNDAuMy0zMSAyODEuMmE1MSA1MSAwIDAgMS0xNC43IDMwLjRsLTcgN0EyMjEuNiAyMjEuNiAwIDAgMSA5Ni41IDM3LjNjMi4yLTEuNSA1LjIuMiA1IDMiLz4mYXBvczsgKwogICAgJmFwb3M7PHBhdGggZD0ibTEyMC45IDM3MS42IDI4MC42LTMxLjJhMy4yIDMuMiAwIDAgMSAzIDUgMjIxLjYgMjIxLjYgMCAwIDEtMzIxLjIgNDhsNy03LjJhNTEgNTEgMCAwIDEgMzAuNi0xNC42Ii8+JmFwb3M7ICsKICAgICZhcG9zOzxwYXRoIGQ9Im0xNjIuNSAyNDUtNDUuNyA0NS43IDMwLjktMjc3LjRxLjMtMiAyLjEtMi43QTIyMCAyMjAgMCAwIDEgMTk3IDBjMi0uMiAzLjcgMS41IDMuNSAzLjVsLTIzLjQgMjExYTUxIDUxIDAgMCAxLTE0LjYgMzAuNiIvPiZhcG9zOyArCiAgICAmYXBvczs8cGF0aCBkPSJtMjY5LjQgMTM4LjItNDUuNiA0NS42TDI0My44IDNjLjItMS44IDEuOC0zIDMuNS0yLjhhMjIxIDIyMSAwIDAgMSA0NSAxMGMxLjQuNSAyLjMgMS45IDIuMiAzLjRsLTEwLjQgOTRhNTEgNTEgMCAwIDEtMTQuNyAzMC42Ii8+JmFwb3M7ICsKICAgICZhcG9zOzxwYXRoIGQ9Im00MDYuNSAxMDYuNS02NCA3LjFhMTMgMTMgMCAwIDEtMTQuMy0xNC40bDcuMS02My45YTMuMiAzLjIgMCAwIDEgNC44LTIuMyAyMjMgMjIzIDAgMCAxIDY4LjggNjguN2MxLjIgMiAwIDQuNi0yLjQgNC44Ii8+JmFwb3M7ICsKICAgICZhcG9zOzxwYXRoIGQ9Im00MzguOCAxOTgtMTgwLjIgMjAgNDUuNi00NS42YTUxIDUxIDAgMCAxIDMwLjUtMTQuN2w5My41LTEwLjNjMS41LS4yIDMgLjcgMy40IDIuMXE3LjUgMjIgMTAgNDVjLjIgMS43LTEgMy4zLTIuOCAzLjUiLz4mYXBvczsgKwogICAgJmFwb3M7PHBhdGggZD0iTTQ0MS44IDI0NC44cS0yLjcgMjQtMTAuNiA0Ny4yLS43IDEuOS0yLjcgMi4xTDE1MS43IDMyNWw0NS42LTQ1LjZhNTEgNTEgMCAwIDEgMzAuNC0xNC42bDIxMC42LTIzLjRjMi0uMiAzLjcgMS41IDMuNSAzLjUiLz4mYXBvczsgKwogICAgJmFwb3M7PC9nPjwvc3ZnPgo=\") center / contain no-repeat";

export type CanopyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Canopy, brand colour #4BB14B. */
export function CanopyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Canopy", style, ...props }: CanopyLogoProps) {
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

export default CanopyLogo;
