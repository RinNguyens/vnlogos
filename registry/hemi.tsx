// Hemi logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmY2YjAxIiBkPSJNMTAxLjkgMTIuOWExMTIgMTEyIDAgMCAwLTc5LjggNjUgMTIwIDEyMCAwIDAgMC02LjcgNzQgMTEyIDExMiAwIDAgMCA4OCA4NS41cTIuMi4zIDIuNy0xLjdsLjUtMi42LjgtNC4zYy4xLTEuNC41LTMuNy44LTUuM2wxLjItNi43IDEuMi03LjQgMS4zLTcuMyAxLTYgLjYtMy42LjYtMy41IDQuNC0yNS45LjUtMy4xYy44LTUgLjUtNC43IDYtNC43IDQuMSAwIDQuNCAwIDQuOS40cS42LjcgMS4zIDZsLjcgMy42LjYgMy42IDEuOSAxMS4yIDEuOCAxMS4yLjcgMy40IDEuMSA2LjggMy44IDIyIC44IDUuNC44IDQuMi41IDIuNnEuNSAyIDIuNyAxLjdhMTEyLjUgMTEyLjUgMCAwIDAgODkuMi05MS4zIDEyNSAxMjUgMCAwIDAgLjYtMzcuOCAxMTMgMTEzIDAgMCAwLTg0LjYtOTQuNmMtNS4zLTEuNC03LjItMS4zLTcuOC4xLS4yLjctMS4yIDUuOS0yLjEgMTEuM2wtMy4xIDE4LjQtNC40IDI1LjgtMS4yIDYuNi0uNiAzLjhjMCAuNy0uNCAyLjctLjcgNC41bC0xLjIgNi40Yy0uNyA0LjUtLjMgNC4yLTUuNyA0LjJzLTUuMiAwLTUuOC0zLjVMMTEzIDU1LjlsLTIuNS0xNC41LTIuNC0xNC44Yy0yLjMtMTMuMy0yLjItMTMuMS0zLjItMTMuNi0uOC0uNS0xLS41LTMuMSAwIi8+PC9zdmc+Cg==";

export type HemiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Hemi, brand colour #FF6B01. */
export function HemiLogo({ size = 48, alt = "Hemi", style, ...props }: HemiLogoProps) {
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

export default HemiLogo;
