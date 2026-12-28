// cp0x logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iIzE1MTUxZCIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiMyYmZmZmYiIGQ9Ik0yNTkgNTcuMWMtOC42IDAtMTguMS0uNC0yNi42LjctMjcgMy41LTUwLjggMTQuMS02OS4yIDM0LjYtMTcuMyAxOS4zLTI3LjIgNDYuNS0zMS40IDcxLjgtMS4yIDctMyAxOS41LTMgMjYuNGwtLjEgMTE0LjggMS43IDIxYy45IDEwLjggNSAyNyA4LjcgMzcuMyAxMy45IDM5LjEgNDAuMiA2Ni40IDgxLjYgNzUuMiA0NiA5LjcgOTUuOS0yLjMgMTIzLjctNDIuNGExNjAgMTYwIDAgMCAwIDI0LjctNjkuOWwxLjctMTkuNVYxOTQuM2wtLjMtNy0xLjMtMTMuMmMtMy43LTM2LjYtMjAuMi03Ny4zLTUxLjktOTguMy0xOS40LTEyLjctMzUuNy0xNi40LTU4LjMtMTguN202MyAxMTUuMUwxNzYuMyAyODR2LTk3LjljMC0xMC4xIDIuNi0yNiA1LjEtMzUuOCAxMC41LTQxLjMgNDAtNTkuMyA4MS43LTUzLjUgMzguNyA1LjQgNTYuOCAzOS40IDU4LjkgNzUuNE0xNzcuOCAzMjguOWwxNDUuNC0xMTEuM3Y5NS42YzAgNy40LTIuMSAyMy4yLTMuOCAzMC41LTcuOSAzMy4xLTI1LjMgNTcuNS02MS45IDU5LjMtNTAuNiAyLjUtNzQuNS0yNi4yLTc5LjctNzQuMSIvPjwvc3ZnPgo=";

export type Cp0xLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** cp0x, brand colour #2BFFFF. */
export function Cp0xLogo({ size = 48, alt = "cp0x", style, ...props }: Cp0xLogoProps) {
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

export default Cp0xLogo;
