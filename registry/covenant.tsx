// Covenant logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iIzAyMDIwMiIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiMwMGZlOTMiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTM4OS4xIDEyMi45SDEyM1YxOTd2LTc0LjJoNzIuN1YxOTdoMTkzLjV6bS0xOTMuNSAxOTJWMTk3LjFIMTIzdjE5MmgyNjZWMzE1eiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+Cg==";

export type CovenantLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Covenant, brand colour #00FE93. */
export function CovenantLogo({ size = 48, alt = "Covenant", style, ...props }: CovenantLogoProps) {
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

export default CovenantLogo;
