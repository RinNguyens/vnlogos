// Mira logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTQyIDU1LjVhMTA1IDEwNSAwIDAgMC05LjIgNS45bC0uOC45djEyLjNsLjEgMTIuNCA3LjUgMTEgMTIuMyAxOC41IDEyLjYgMTguOCAxMC43IDE1LjljMy40IDUgNC4yIDUuOCA1LjUgNS44IDEuOSAwIDEuOC40IDEuOC0xMi4yIDAtMTEgMC0xMS4yLjUtMTEuOS4zLS4zIDMuOC0yLjYgNy43LTUgOC00LjcgOC44LTUuMiA4LjgtNS44IDAtLjQtMS44LTMuMi0xMy4xLTIwbC04LjgtMTMtOS43LTE0LjUtMTAuMy0xNS4zYy01LjctOC40LTYtOC44LTYuNy04LjgtLjMgMC00LjMgMi4zLTguOSA1bS0zMyAxNi43LTIuNyAxLjYtOC40IDVjLTMuNCAyLjEtNi40IDQtNi42IDQuM2E4MiA4MiAwIDAgMC0uMiAxM3YxMi41TDk4IDExOWwxNS45IDIzLjZMMTM1IDE3NGMzLjMgNC44IDQuNCA1LjYgNS45IDQuMWwuNi0uNnYtMjIuNmwuOC0uOGMuNC0uNCA0LjItMi43IDguMy01LjIgNC0yLjQgNy41LTQuNyA3LjctNXEuMy0uNC0uNS0xLjZMMTQwIDExNS44bC0xOS4xLTI4LjNjLTExLjMtMTYuOS0xMC41LTE1LjgtMTItMTUuMm0tNDEuNCAyMmMtMy40IDEuOC0xNiA5LjUtMTYuOCAxMC4ybC0uOC44djEyLjVsLjEgMTIuNCAxLjIgMS43IDcuMyAxMC43TDY5IDE1OC4zbDIwLjYgMzAuNmMzLjYgNS40IDcgMTAuMSA3LjMgMTAuNXExLjcgMSAzIC4ybC41LS41di0xMWMwLTEwLjIgMC0xMSAuNS0xMS44LjMtLjcgMS44LTEuNyA4LTUuNCA3LjctNC43IDguNS01LjIgOC41LTUuOCAwLS40LTIuNS00LjItMTUuNi0yMy43TDcwLjUgOTQuOGMtMS0xLjItMS41LTEuNC0zLS42Ii8+PC9zdmc+Cg==";

export type MiraLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Mira, brand colour #000000. */
export function MiraLogo({ size = 48, alt = "Mira", style, ...props }: MiraLogoProps) {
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

export default MiraLogo;
