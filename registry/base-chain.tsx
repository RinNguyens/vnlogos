// Base logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0yNS45IC0yNS45IDEzMzEuOSAzNzUuNyI+PHRpdGxlPkJhc2U8L3RpdGxlPjxwYXRoIGQ9Ik00NDcuMiAzMjMuNmMtMjUuMiAwLTQ5LjUtOS4yLTYzLjgtMzMuNkgzNzV2MjYuN2gtNTcuM1YwSDM3NXYxMTUuMmg4LjRjMTQuNy0yNS4yIDQyLjItMzUgNjctMzUgNjIgMCAxMDMuOCA0OS42IDEwMy44IDExOS40cy00NiAxMjMuOS0xMDcgMTIzLjlabS0xMi40LTUxLjNjMzUuMyAwIDYwLjYtMjkgNjAuNi03MC4zcy0yNS44LTcwLjMtNjAuNi03MC4zLTU5LjYgMjcuNS01OS42IDcwLjMgMjUuMiA3MC4zIDU5LjYgNzAuM20yMjUuNCA1MS4zYy00NCAwLTc5LjktMjYuNi03OS45LTcwLjNzMzkuNS02OCA4Ny4yLTczbDY3LjUtNi45di0xMi44YzAtMTkuNy0xNi4xLTMzLjUtNDQuNi0zMy41cy00Mi43IDExLjktNDcuNyAyOS44aC01NWM1LjUtNDMuNiA0MS43LTc2LjYgMTAyLjctNzYuNnM5Ny44IDI4LjQgOTcuOCA4NHYxMTJjMCAxNC4xIDEuNCAzMy44IDIuMyAzOS4zdjFoLTU1Yy0uNS03LjktLjUtMTUuMi0uNS0yM2gtOC4zYy0xNC4zIDIzLTM5IDI5LjgtNjYuNiAyOS44em0xNS42LTQzLjJhNTcgNTcgMCAwIDAgNTkuMy01Ny4zdi0xMS41bC01MC42IDZjLTMxLjIgMy43LTQ2LjMgMTIuOC00Ni4zIDMzczE1LjYgMjkuOSAzNy42IDI5LjlabTI1MC4zIDQzLjJjLTU3LjkgMC05OS4yLTI5LTEwNS42LTc0LjRoNTYuNGM2LjQgMjAuMiAyNy42IDI5IDQ5LjYgMjlzNDAuOC05LjcgNDAuOC0yNi43LTE3LjQtMjEuNi00MS4zLTI1LjdsLTI0LjQtNC4xYy00Ni03LjgtNzQuMy0yNy4xLTc0LjMtNjguNHMzOS40LTczIDk0LTczIDg4LjYgMjUgOTguMiA2OGgtNTVjLTYuNC0xNy0yMy40LTIzLjgtNDIuOC0yMy44cy0zOC41IDEwLjItMzguNSAyNC40IDEyIDE5LjMgMzYuNyAyMy40bDI0LjQgNGM0NC41IDcuNCA3OC40IDI1LjggNzguNCA3MC40cy00MC40IDc3LjEtOTYuOSA3Ny4xem0yNDAuNSAwYy03MC43IDAtMTE3LjUtNDguMy0xMTcuNS0xMjIuMXM0OS41LTEyMS4zIDExOC0xMjEuMyAxMTMgNTMuMyAxMTMgMTIzLjZ2MTBoLTE3NWMyLjkgMzguMiAyOS41IDYwLjYgNjEuNiA2MC42czQyLjgtOS4yIDUwLjYtMjUuMmg1OC43Yy0xMS45IDQzLjEtNTQuNiA3NC40LTEwOS4zIDc0LjR6bTU3LjMtMTQ3LjdjLTQuNi0zMC43LTI4LjktNDguNy01Ny4zLTQ4LjdzLTU1IDE3LjQtNjAuNSA0OC43aDExOHoiLz48cGF0aCBmaWxsPSIjMDBmIiBkPSJNMTMuOCAzMTYuOFEwIDMxNi44IDAgMzAzVjEwMXEwLTEzLjggMTMuOC0xMy44aDIwMnExMy44IDAgMTMuOCAxMy44djIwMnEwIDEzLjgtMTMuOCAxMy44eiIvPjwvc3ZnPgo=";

export type BaseChainLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Base, brand colour #0000FF. */
export function BaseChainLogo({ size = 48, alt = "Base", style, ...props }: BaseChainLogoProps) {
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

export default BaseChainLogo;
