// XDC Network logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxODAgMTgwIj48cGF0aCBkPSJNMCAwaDE4MHYxODBIMHoiLz48cGF0aCBmaWxsPSIjYTNkYWQ0IiBkPSJNMTE4LjMgMzYuNGMtLjkgMC0zLjUuOC00LjUgMS4yYTIyIDIyIDAgMCAwLTguOCA3LjdsLTMuOCA0LjgtMy42IDQuNi0zLjYgNC42LTMuNyA0LjctMyAzLjdxLTEuMSAxLjUtMi4zLjRhNjUgNjUgMCAwIDEtNS41LTYuOEw3NiA1Ni43bC0zLjktNS0zLjctNC42LTEuOS0yLjRjLTMuNi00LjgtNi43LTctMTEuNy04LTEuMy0uNC0xOC42LS40LTE5LjYtLjFxLTMgLjctMyAzLjVjMCAxLjUuNCAyLjMgMS43IDRsNS4yIDYuNiAzLjggNC44IDQgNSAzLjYgNC42IDMuOSA1IDMuNyA0LjYgMy44IDQuOCAzLjkgNC45IDEuNyAyLjJjMS4yIDEuNCAxLjQgMiAxLjEgMi43LS4yLjUtMS40IDItMi41IDMuNWwtMy43IDQuNi0xLjkgMi41LTEuNiAyLjEtMy44IDQuOS0zLjUgNC4zTDQ4IDExNmwtMy41IDQuNS0yLjEgMi43LTMuMiA0LTMuOCA1LTIgMi4zYy0yLjQgMy0zLjIgNC40LTMuMSA2cTAgMyAzIDMuNmg4LjljMTAuMiAwIDExIDAgMTMuMi0uOCAzLjctMS41IDYuNC0zLjggMTAuMS04LjlsNC01IDMuNC00LjQgMy41LTQuNSAzLjctNC43IDMuNy00LjdjMi4xLTIuOSAyLjYtMi44IDQuOC4ybDMuOSA0LjkgMy43IDQuNyAzLjYgNC42IDQgNSAzLjMgNC4zYzMuOSA1IDYuNiA3LjMgMTAuNiA4LjcgMS43LjUgMS41LjUgMTQuOC41IDEzLjUgMCAxMi42IDAgMTIuOC0uNnMwLS45LTEuNS0yLjhsLTMuNy00LjctNS42LTcuMS0zLjgtNC43LTQtNS0zLjQtNC42LTMuOC00LjgtMy43LTQuNi0zLjctNC43LTMuOC00LjgtMy42LTQuNmMtMS42LTIuMi0xLjYtMi40LjItNC42bDMuNS00LjQgMy44LTQuOCAzLjYtNC42IDMuNy00LjcgNC01IDMuNi00LjYgNS40LTYuOCA0LTUgMS44LTIuNCAzLjgtNC44YzEtMS4zIDEuMy0xLjcgMS0yLjItLjItLjcuNy0uNy0xMi40LS43em0xMC40IDI2LjgtMi4zIDIuNy0zLjcgNC43LTMuNiA0LjYtNSA2LjQtNC4yIDUuM2MtMS41IDEuOS0xLjQgMi4zIDEuOSA2LjFsMi45IDMuOCAxLjEgMS40IDMuMSAzLjkgMy44IDQuOWE0NiA0NiAwIDAgMSAzLjkgNC44bDEuNCAxLjhxMS4xIDEuNSAxLjkuN2MuMi0uMy4zLTguNi4zLTMzLjEgMC0xNi4yIDAtMTcuNS0uNC0xOHEtLjQtLjQtMS4xIDAiLz48L3N2Zz4K";

export type XdcLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** XDC Network, brand colour #244B81. */
export function XdcLogo({ size = 48, alt = "XDC Network", style, ...props }: XdcLogoProps) {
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

export default XdcLogo;
