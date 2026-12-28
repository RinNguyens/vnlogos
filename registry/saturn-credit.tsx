// Saturn logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAyNDAgMjQwIj48cmVjdCB3aWR0aD0iMjQwIiBoZWlnaHQ9IjI0MCIgZmlsbD0iI2ZmNTEwMCIgcng9IjUyLjUiLz48ZyBjbGlwLXBhdGg9InVybCgjc2F0dXJuLWNyZWRpdC1jbGlwMF8yXzEwMikiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik02MyA2M2gxMTQuOHYxMTQuOEg2M3oiLz48cGF0aCBmaWxsPSIjZmY1MTAwIiBkPSJNMTM1LjEgMTIzLjNoLjljMTcuMi41IDE2LjggMTYuNiA4LjIgMzAuNWwyLjUuMWE0Mi40IDQyLjQgMCAwIDEtNjguMy0zMC42ek0xMjAuNyA3OGE0Mi40IDQyLjQgMCAwIDEgNDIuMSAzNy43SDc4LjZBNDIuNCA0Mi40IDAgMCAxIDEyMC43IDc4Ii8+PHBhdGggZmlsbD0iI2ZmNTEwMCIgZD0iTTE1MyAxNDAuNmExNy4zIDE3LjMgMCAxIDEtMzQuNyAwIDE3LjMgMTcuMyAwIDAgMSAzNC42IDBNMzkuMiAxMjMuM2g0MC45djYuMkgzOS4yem0xMjEuOS0xMy43aDQwLjd2Ni4ySDE2MXoiLz48L2c+PGRlZnM+PGNsaXBQYXRoIGlkPSJzYXR1cm4tY3JlZGl0LWNsaXAwXzJfMTAyIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNjMgNjNoMTE0Ljh2MTE0LjhINjN6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PC9zdmc+Cg==";

export type SaturnCreditLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Saturn, brand colour #FF5100. */
export function SaturnCreditLogo({ size = 48, alt = "Saturn", style, ...props }: SaturnCreditLogoProps) {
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

export default SaturnCreditLogo;
