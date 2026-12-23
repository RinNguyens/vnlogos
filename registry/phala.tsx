// PHALA logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZDFmZjUyIiBkPSJtNjEuNCA1OC4zLS4xIDM1Ljh2MzUuNWwxNC4yLjJoMTQuMXYyOC4zbC0xNC4xLjJINjEuNHY0My4xaDI4LjVMOTAgMTgwbC4xLTIxLjQgNDIuOS0uMSA0Mi45LS4xLjEtMTQuMy4xLTE0LjIgMTQuMi0uMmgxNFY4Ni44bC0xNC0uMWMtMTEuMyAwLTE0LS4xLTE0LjMtLjQtLjItLjItLjMtNC41LS4zLTE0LjNWNThoLTU3LjFjLTQ1LjYtLjEtNTcuMSAwLTU3LjIuMm0xMTQuMiA1MHYyMS4zSDkwLjFWODdjLjEtLjIgOC44LS4yIDQyLjgtLjJoNDIuN3oiLz48L3N2Zz4K";

export type PhalaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** PHALA, brand colour #D1FF52. */
export function PhalaLogo({ size = 48, alt = "PHALA", style, ...props }: PhalaLogoProps) {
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

export default PhalaLogo;
