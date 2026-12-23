// Nillion logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMDAwMGZlIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNjcuNiA2Ny42Yy0uNS40LS41IDExNC43IDAgMTE1LjFzMzUuNy40IDM2LjEgMGMuMi0uMi4zLTkuMy4zLTM5LjNzMC0zOS4xLjMtMzkuNGMuNC0uNCA0MS4yLS40IDQxLjYgMCAuMy4zLjMgOS4zLjMgMzkuNHMuMSAzOSAuNCAzOS4zYy40LjQgMzUuNy40IDM2LjEgMHMuNC0xMTQuNyAwLTExNS4xYy0uNC0uNS0xMTQuNy0uNS0xMTUuMSAwIi8+PC9zdmc+Cg==";

export type NillionLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Nillion, brand colour #0000FE. */
export function NillionLogo({ size = 48, alt = "Nillion", style, ...props }: NillionLogoProps) {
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

export default NillionLogo;
