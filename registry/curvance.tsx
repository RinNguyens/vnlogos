// Curvance logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjE0OS42IDE1NC41IDMwMC44IDI5MC45Ij48cGF0aCBmaWxsPSIjNjQ0YWVlIiBkPSJNMTQ5LjYgMTU0LjVoNDQuNnYyOTAuOWgtNDQuNnoiLz48cGF0aCBmaWxsPSIjZWVlIiBkPSJNMTk0LjMgMTU0LjVoMjExLjVWMzAwSDE5NC4zeiIvPjxwYXRoIGZpbGw9IiNiNmI2YjYiIGQ9Ik0xOTQuMyAzMDBoMjExLjV2MTQ1LjVIMTk0LjN6Ii8+PHBhdGggZmlsbD0iIzY0NGFlZSIgZD0iTTMyMi40IDMyMS44aDQ5LjV2MTAxLjhoLTQ5LjV6bTgzLjQtMTY3LjNoNDQuNnYyOTAuOWgtNDQuNnoiLz48L3N2Zz4K";

export type CurvanceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Curvance, brand colour #644AEE. */
export function CurvanceLogo({ size = 48, alt = "Curvance", style, ...props }: CurvanceLogoProps) {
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

export default CurvanceLogo;
