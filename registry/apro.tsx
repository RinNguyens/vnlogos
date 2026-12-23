// Apro logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMDEwMTAxIiBkPSJNMTI1LjUgMjYuMmMtLjYuNi0yLjcgNC00LjQgN2ExNzYgMTc2IDAgMCAxLTYuNiAxMSAyMDIgMjAyIDAgMCAxLTYuNyAxMS4xbC03LjQgMTIuM2EyNTkgMjU5IDAgMCAxLTcuNSAxMi41bC02IDEwLTMuNyA2LjItNS40IDljLTIuNSA0LjItNiAxMC4yLTguMyAxMy44bC0xMi45IDIxLjUtMi4yIDMuOC0zLjQgNS41LTE2LjMgMjctMS40IDIuMy0yIDMuNWMtMS41IDIuNi0xLjggMy4xLTEuNiAzLjYuMy40LjQuNCA5Ni40LjQgNzQuNCAwIDk2LjEgMCA5Ni40LS4yLjQtLjUuMy0uOS0xLTIuOGwtMi42LTQuMy0zLjgtNi4zLTQuNy03LjgtNC02LjctOC0xMy4zLTIuNC00LjItMTguNC0zMC42YTI4NiAyODYgMCAwIDEtOS40LTE1LjdsLTMtNC44YTE2NjggMTY2OCAwIDAgMC0yMi44LTM4bC01LjMtOC44LTIuOC00LjhjLTIuNS0zLjgtNC43LTcuNS01LjItOC40YTE2IDE2IDAgMCAwLTMtNC4ycS0uMiAwLS42LjRtMTIuOSA0MWMzLjUgMS42IDMuNSAyIC40IDQtMi4yIDEuMy0yLjYgMS41LTMgMXMtLjUtNS41LS4yLTUuOS4yLS40IDIuOC45bS00LjcgMjguNSA0LjQgMS4yIDIgLjctMS40LjRjLTIuMy43LTMuNSAxLjUtNiAzLjgtNC42IDQuNy02LjQgOS01LjUgMTMuOCAxIDUuMiA2LjYgMTEuNCAxMS44IDEzIDcuNSAyLjQgMTYuNC0yLjkgMTkuMy0xMS4zbC44LTIuNWMuMS0uMSAyLjQgNS40IDIuOSA3YTQ1IDQ1IDAgMCAxIC42IDE5LjMgNDQgNDQgMCAwIDEtMTEgMjBjLTcuOCA2LjItMTUgOS0yNC42IDkuNmEzNSAzNSAwIDAgMS0xNi41LTMuMSAzNCAzNCAwIDAgMS0xOS0xOCAzOS41IDM5LjUgMCAwIDEgNy43LTQ0LjMgMzkgMzkgMCAwIDEgNi44LTUuMiA1MCA1MCAwIDAgMSAxMi4zLTQuNCA1MCA1MCAwIDAgMSAxNS41IDAiLz48cGF0aCBmaWxsPSIjMzJlYjA5IiBkPSJtMTIxIDkzLjUtMi43LjRxLS44LjMtMS44LjRhMzkuNyAzOS43IDAgMCAwLS4yIDc3IDQyIDQyIDAgMCAwIDM3LjQtMTAuMyA0NSA0NSAwIDAgMCAxMS4yLTIyLjZjMS4yLTUgMC0xNC41LTIuNi0yMC40LTMtNy4xLTUtOS01LTQuOCAwIDMuNi0yLjMgOC41LTQuOSAxMC42YTE3IDE3IDAgMCAxLTkuNyAzLjdjLTcuNiAwLTE0LjQtNy41LTEzLjktMTUuMy41LTYgNS41LTExLjcgMTEuMS0xMi43IDMuMy0uNiAzLjItLjYgMy4yLTEuMiAwLTEuMy0zLjctMy05LjMtNC4zLTIuNy0uNi05LS45LTEyLjgtLjUiLz48L3N2Zz4K";

export type AproLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Apro, brand colour #32EB09. */
export function AproLogo({ size = 48, alt = "Apro", style, ...props }: AproLogoProps) {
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

export default AproLogo;
