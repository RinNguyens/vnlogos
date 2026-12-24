// Magnific logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjk3IC0wLjk3IDQ5Ljk0IDQ5Ljk0Ij48dGl0bGU+TWFnbmlmaWM8L3RpdGxlPjxyZWN0IHdpZHRoPSI0OCIgaGVpZ2h0PSI0OCIgZmlsbD0iIzAwMCIgcng9IjQiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjcuNiAxMSAyNCAxOS45NyAyMC40IDExaC03LjJMNiAzN2g5bDktMTEuNjZMMzMgMzdoOWwtNy4yLTI2eiIvPjwvc3ZnPgo=";

export type MagnificLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Magnific, brand colour #000000. */
export function MagnificLogo({ size = 48, alt = "Magnific", style, ...props }: MagnificLogoProps) {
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

export default MagnificLogo;
