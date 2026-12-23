// Kusama logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTc2LjkgNzkuNEE0NCA0NCAwIDAgMCAxNjEgOTBjLTQgMy40LTQuOCA0LTkuNSA2YTEyNiAxMjYgMCAwIDAtMTguNyAxMGwtNC40IDIuOC0yMiAxMy44LTUuMSAzLjMtNy41IDQuNy01IDMuMWMtMS44IDEuMi0xIDEuNiAzLjQgMS42IDIuOCAwIDMuNSAwIDMuNS4zIDAgLjUtLjEuNi03LjIgNC4ybC0yNiAxMy4zLTYuNSAzLjRxLTQuOSAyLjQtMi4xIDIuM2MxLjcgMCAxLjUuNS0xLjIgMi42LTMuMyAyLjYtMy4yIDIuNy44IDIuNyAyLjggMCAzLjUtLjEgNC42LS42IDEuMi0uNCAxLjUtLjUgMi4yLS4yczEuMS4yIDQtLjlsNC44LTEuOCAzLjQtMS4yYzguNi0zLjEgMjMuOC03LjggMzAuNy05LjQgMTEtMi43IDIxLjYtMy42IDIxLjYtMS45cTAgLjUtMS41Ljl0LTEuNi44YzAgLjQuMy41IDYgLjggMi45LjIgMyAuMyAzLjYgMi4zYTE2IDE2IDAgMCAwIDcgOS4yYzIuNSAxLjggNS4yIDQuMyA1LjUgNS4ycS4yLjUtLjYgMS4xYy0yIDEuNy0yLjIgMS44LTEuOCAyLjIuMy4zLjguMyAyLjktLjIgMi45LS41IDkuMy0uNSAxMi4xLjJxMi43LjYgMS43LS41Yy0uNS0uNS0xLjctMS4yLTQuNC0yLjJhMjkgMjkgMCAwIDEtMTAuNy04LjggMTIgMTIgMCAwIDEtMS4zLTEyLjJjMS4zLTIuNiAzLjMtNCAxMy40LTkuMWE4MyA4MyAwIDAgMCAxMy42LTcuOWM1LjgtNC4yIDcuNi03IDExLjUtMTcuMmwzLjUtOC40YzIuNC01LjcgNS04LjIgMTEuMS0xMC44IDQuNy0yIDUtMiA1LTIuNXMtMi4yLTIuNC05LjQtOC4yYy00LjQtMy41LTkuNC00LjgtMTMuNi0zLjUiLz48L3N2Zz4K";

export type KusamaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Kusama, brand colour #000000. */
export function KusamaLogo({ size = 48, alt = "Kusama", style, ...props }: KusamaLogoProps) {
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

export default KusamaLogo;
