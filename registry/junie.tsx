// Junie logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0OCA0OCI+PHRpdGxlPkp1bmllPC90aXRsZT48cGF0aCBmaWxsPSIjNDhlMDU0IiBkPSJNNDggMTZ2Mi43QzQ4IDM3LjMgNDAgNDggMTguNyA0OEgxNlYzMmgyLjdDMjggMzIgMzIgMjggMzIgMTguN1YxNnpNMTYgMzJIMFYxNmgxNnptMTYtMTZIMTZWMGgxNnoiLz48L3N2Zz4K";

export type JunieLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Junie, brand colour #48E054. */
export function JunieLogo({ size = 48, alt = "Junie", style, ...props }: JunieLogoProps) {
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

export default JunieLogo;
