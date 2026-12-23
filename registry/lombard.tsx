// Lombard logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMDBlNjc2IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMTMxNTE0IiBkPSJtNjMuNiA2My42LS42LjZ2MzAuMWMwIDI2LjggMCAzMC4yLjQgMzAuN2wuNC41SDgxYzE1LjUgMCAxNy40IDAgMTcuOC0uNHMuNS0yMC41IDAtMjFjLS4yLS4zLTItLjMtNi44LS4zcy02LjYtLjEtNi44LS4zYy0uNC0uNS0uNC0xNy44IDAtMTguMmE0OSA0OSAwIDAgMSA5LS4zYzYuNiAwIDkgMCA5LjIuM3MuMyAxMiAuMyA1MS4xYzAgNDUuOCAwIDUwLjguNCA1MS4yLjUuNiA4Mi40LjYgODMuMiAwbC42LS40VjE0NmMwLTM3LjMgMC00MS40LS40LTQxLjctLjYtLjctNTYuMS0uNy01Ni43IDBzLS42IDIwLjMgMCAyMC45Yy41LjQgMiAuNCAxNy42LjQgMTMgMCAxNy4yIDAgMTcuNC4zLjUuNC41IDM5LjcgMCA0MC4xLS40LjUtMzkuNy41LTQwLjEgMC0uMi0uMi0uMy0xMS45LS4zLTUxLjJ2LTUxbC0uNS0uM2MtLjUtLjQtMy45LS40LTMwLjctLjRoLTMweiIvPjwvc3ZnPgo=";

export type LombardLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Lombard, brand colour #00E676. */
export function LombardLogo({ size = 48, alt = "Lombard", style, ...props }: LombardLogoProps) {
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

export default LombardLogo;
