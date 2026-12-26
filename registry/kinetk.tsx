// KINETK logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik02MS40IDE5MS44aDIwLjJWMjQ2bDI1LjctNTRoMjAuMWwtMjQgNDcgMjQuNCA4MS4zaC0yMUw4OS42IDI2M2wtOCAxNi4zdjQwLjlINjEuM3ptNzUuOSAwaDIwLjJ2MTI4LjRoLTIwLjJ6bTM1LjMgMEgxOThsMTkuNiA3Ni45aC40di03Ni45aDE4djEyOC40aC0yMWwtMjQtOTMuN2gtLjN2OTMuN2gtMTh6bTc4LjIgMGg1NXYxOC40SDI3MVYyNDRoMjcuN3YxOC4zSDI3MXYzOS40aDM0Ljh2MTguNGgtNTV6bTgyLjQgMTguNGgtMjF2LTE4LjRoNjIuMnYxOC40aC0yMXYxMTBoLTIwLjJ6bTUxLTE4LjRoMjAuMlYyNDZsMjUuNi01NGgyMC4ybC0yNCA0NyAyNC40IDgxLjNoLTIxLjFsLTE3LTU3LjItOC4xIDE2LjN2NDAuOWgtMjAuMnoiLz48L3N2Zz4K";

export type KinetkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** KINETK, brand colour #000000. */
export function KinetkLogo({ size = 48, alt = "KINETK", style, ...props }: KinetkLogoProps) {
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

export default KinetkLogo;
