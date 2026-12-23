// Nomina logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjYThmZTk5IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMWMxYTFiIiBkPSJNMTE2IDQxLjdoMTYuNnYxNjYuNkgxMTZ6bTMzLjUgODMuMWgxNi42VjE5MmgtMTYuNnpNODIuNyA1OC42aDE2LjZ2NjcuMUg4Mi43em02Ni44IDBoMTYuNnYzNS4xaC0xNi42em0tNjYuOCA5OC4yaDE2LjZWMTkySDgyLjd6bTEwMC4yLTY1LjFoMTYuNXY2Ni41SDE4M3ptLTEzMy41LjdoMTYuNXY2Ni40SDQ5LjR6IiBjbGFzcz0iY2xzLTEiLz48L3N2Zz4K";

export type NominaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Nomina, brand colour #A8FE99. */
export function NominaLogo({ size = 48, alt = "Nomina", style, ...props }: NominaLogoProps) {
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

export default NominaLogo;
