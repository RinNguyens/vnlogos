// Kyber Network Crystal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMzJjYjlkIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTI5LjkgNDQuOGMtMSAuNy0xLjMgMS41LTEuOSA0LjVsLTIuMiAxMC4yLTYgMjguMS0uOCAzLjQtLjggMy41LS42IDMtMS41IDcuMS0xLjYgNy44cS0uMyAyIC43IDEuN2wyNC0xMy43IDIwLTExLjUgMy44LTIuMSAzLjUtMmM4LTQuNyA4LjUtNSA4LjUtNi44IDAtMS41LS42LTIuMy0yLjctNGE1NDQgNTQ0IDAgMCAxLTE3LTEyLjlsLTcuMy01LjUtMTAuMi03LjdjLTQuMS0zLjItNC44LTMuNi02LTMuNnEtMS4zIDAtMS45LjVtLTE5LjcgNC45LTcuMyA1LjUtOS4yIDctMTYuNCAxMi42Yy02LjggNS4yLTcuMiA1LjUtOC4xIDcuNGwtLjggMS43LS4xIDQwLjZ2NDAuNmwuNiAxLjhjLjkgMi41IDEuNiAzLjMgNy43IDcuOEw4NiAxODJhODE4IDgxOCAwIDAgMCAyNi44IDIwLjIgMyAzIDAgMCAwIDMuNC0uN2MxLjMtMS4zIDEuMy0xLjctLjgtMTEuMWwtMS41LTcuMi00LTE4LjYtMS00LjUtMy44LTE3LjUtMy0xNC41LS43LTMgLjctMy4zIDEtNS4zIDMuNC0xNS42IDEuNi03LjQgNi42LTMxYzIuNi0xMS41IDIuNy0xMiAyLjEtMTMuMXEtLjktMS44LTMtMS45Yy0uNyAwLTEuMy40LTMuNyAyLjJNMTc1LjggOTFsLTggNC41LTE2IDkuMi01LjcgMy4zLTExLjEgNi40Yy04IDQuNS0xNi43IDkuNi0xNy4xIDEwcy0uNS41IDAgMWwzMyAxOWMyLjIgMS4zIDUuMyAzIDYuOCA0bDYuNiAzLjdjMiAxLjIgNC4zIDIuNiA1LjIgMyA3LjUgNC40IDguNCA0LjggOS42IDQuOHExLjggMCAyLjYtMS43Yy41LTEuMi41LTY1LjQgMC02Ni42cS0xLjQtMy02LS42bS02MS4zIDQ1cS0uMy4zIDAgMS42bDQuNCAyMC43LjggNC4xIDEuMyA1LjggNCAxOC42IDEuNyA4IDEgNC43YzEgNC42IDEuNCA1LjUgMi44IDZxMS44LjggNC4yLTFsMy0yLjQgMy43LTIuNyAxMy4yLTEwLjEgMTIuNy05LjcgNS45LTQuNWMxLjYtMS4xIDEuOC0xLjYgMS44LTMgMC0yLS4zLTIuMy02LjUtNS44bC0xNC4yLTguMi0xOS0xMC44Yy0yMi42LTEzLTIwLjQtMTEuOC0yMC44LTExLjMiLz48L3N2Zz4K";

export type KyberNetworkCrystalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Kyber Network Crystal, brand colour #32CB9D. */
export function KyberNetworkCrystalLogo({ size = 48, alt = "Kyber Network Crystal", style, ...props }: KyberNetworkCrystalLogoProps) {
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

export default KyberNetworkCrystalLogo;
