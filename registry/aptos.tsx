// Aptos logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZDVmYWQzIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMGYwZTBiIiBkPSJNMTIwIDMxLjdjLTE4IC44LTM2LjQgNy41LTUxLjMgMTguOGEzOSAzOSAwIDAgMC04LjIgNy4yYy4xLjQgMy43LjQgNDIgLjUgMzYuNyAwIDQyIC4xIDQyLjIuNCAwIC40LTEgMi4zLTYuNiAxMC44bC00LjUgNy00LjQgNi44LTEuMSAxLjggMyA0LjYgOC4yIDEyLjcgNS44IDguNy42LjhoMzUuNGMxOS41IDAgMzUuNS0uMSAzNS44LS4yLjUtLjIuNC0xLjItLjMtNC45YTg1IDg1IDAgMCAwLTctMjEuM2MtLjQtLjQtMS44LS40LTIzLjUtLjRhNDgzIDQ4MyAwIDAgMS0yMy42LS4ybC0xLTEuMi02LjItOS43LTcuNi0xMS45Yy0xLjEtMS43LTItMy4yLTEuOC0zLjQgMC0uMyAzLjYtLjQgMjEuOC0uNCAxOS41IDAgMjEuNy0uMSAyMS44LS41YTkzIDkzIDAgMCAwLTY5LjQtMjZNNDAuNyA4NS4zYy0yLjQgMS44LTkgMjQuNC03LjcgMjYgLjMuNCA0IC41IDM4LjYuNSAyOC42IDAgMzguNCAwIDM4LjYuMy40LjMuNi0uMS00LjYgNy45bC0yLjEgMy40LTggMTIuMy0xLjUgMi43YzAgLjIgMSAxLjcgMiAzLjQgMi4yIDMuMyA0LjMgNi41IDEwLjggMTYuOCAyIDMuMiA0IDYgNC4yIDYgLjQuNCA5Ny4zLjYgOTguMS4zIDIuMi0uOSA5LjMtMjQuNiA3LjktMjYuMy0uMy0uMy01LjYtLjMtNDQuNS0uM2gtNDQuMmwtLjUtLjZhNDk3IDQ5NyAwIDAgMS0xMy4zLTIwLjdsLTMuNS01LjMuNS0xIDIuNS0zLjcgMTMuNi0yMS43Yy0uMi0uNS04Ni40LS40LTg3IDBtLTcuOCA1My40cS0uNC40LS4zLjhsLjMgMS40YTg4IDg4IDAgMCAwIDcuNiAyMy43Yy4zLjQgMS41LjQgMTcuOC40IDEzLjkgMCAxNy41IDAgMTcuNy4zLjMuNC0uNCAxLjYtMyA1LjVsLTMuNSA1LjUtNCA2LjItMi43IDQuMy0yIDNxLTEgMS42LS45IDJjLjUgMS4yIDkuMyA4LjQgMTQuMSAxMS41YTk0IDk0IDAgMCAwIDExMi42LThxMi44LTIuNiAyLjgtM2MwLS40LTQuMy0uNC00Ny43LS42LTI2LjEgMC00Ny43LS4xLTQ3LjgtLjJsLTIuNy00LTguNC0xM2MtNS4zLTguMi02LTkuNC01LjctOS44bDctMTEuMiAyLjItMy40IDQtNi4yYzMtNC42IDMuMy01LjIgMi41LTUuNS0uMiAwLTEzLjYtLjItMzAtLjItMjYuNyAwLTI5LjUgMC0zMCAuNSIvPjwvc3ZnPgo=";

export type AptosLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Aptos, brand colour #D5FAD3. */
export function AptosLogo({ size = 48, alt = "Aptos", style, ...props }: AptosLogoProps) {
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

export default AptosLogo;
