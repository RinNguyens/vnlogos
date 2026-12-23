// AltLayer logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMjEyNzIzIiBkPSJtMTE2LjQgNTAuOC0zLjUgMi41LTguNyA2LjhjLTEuMiAxLTMuNSAzLTUgNC4xTDk0IDY4LjUgODUuNSA3NWwtNS4yIDQuMi00LjkgNC0zLjMgMi42LTQuMiAzLjMtNSA0Yy02LjcgNS40LTYuNyA2IC4yIDExLjYgNC4zIDMuNSA0LjcgMy43IDYuNyAzLjcgMi4zIDAgMS41LjUgMTAuOS03LjFsNy4yLTUuOSA1LjItNC4yIDcuNC02IDcuNC02TDExMyA3NWE0MyA0MyAwIDAgMCA3LjMtNi41bC43LTEgLjEtNy41di03LjRsLS42LS45cS0xLjgtMi00LjItMW0xMy4xIDFxLS44LjYtMS40IDEuNGwtLjYuOXYxNDJsLjYuOGMuNyAxIDIgMiAyLjcgMiAxLjUgMCAzLTEuNiAzNy45LTM2LjQgMzEtMzEuMSAzNS4zLTM1LjQgMzUuNi0zNi40LjctMi4zIDMuMS4zLTM1LjItMzhhMjcyNSAyNzI1IDAgMCAwLTM2LTM1LjhxLTIuMS0xLjUtMy42LS40bS0xMy4yIDI4LjYtMy4yIDIuNC0xMi4xIDkuOC01LjQgNC40TDgxIDEwOC45bC01LjggNC43LTUuNiA0LjZjLTguMyA2LjYtOC44IDcuMi04LjggOS4xIDAgMS40LjggMi40IDQuNCA1LjMgNCAzLjIgNC41IDMuNCA2LjcgMy40IDIgMCAyLjYtLjMgNS0yLjNMOTEuNSAxMjJsNC45LTQgMTUuMi0xMi40cTgtNi4zIDguOS03LjhsLjYtMSAuMS03LjFjMC02LjEgMC03LjItLjMtNy44LS44LTEuNi0yLjktMi4yLTQuNi0xLjRtMCAyOS4zLTE4LjEgMTQuNC02LjggNS42TDcyIDE0NS41Yy0yLjIgMS43LTQuOCA0LTYgNS01LjMgNC4zLTUgNSA1IDEyLjhsNCAzLjEgNS40IDQuMyAxMy42IDExIDUuMSA0IDEzLjggMTFjNC4xIDMuNCA1LjUgMy43IDcuNCAxLjhsMS0xdi00Mi45YzAtNDAgMC00My0uNS00My42LS44LTEuNC0zLTItNC40LTEuMiIvPjwvc3ZnPgo=";

export type AltlayerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** AltLayer, brand colour #212723. */
export function AltlayerLogo({ size = 48, alt = "AltLayer", style, ...props }: AltlayerLogoProps) {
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

export default AltlayerLogo;
