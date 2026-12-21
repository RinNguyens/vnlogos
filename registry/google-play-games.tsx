// Google Play Games logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOTIgMTkyIj48dGl0bGU+R29vZ2xlIFBsYXkgR2FtZXM8L3RpdGxlPjxwYXRoIGZpbGw9Im5vbmUiIGQ9Ik0wIDBoMTkydjE5MkgweiIvPjxwYXRoIGZpbGw9IiMxODgwMzgiIGQ9Ik0yMCAxNjQuNDl2LTMxLjg2bDMuNzUtMy43NVY2My4wOUwyMCA1OS4zNFYyNy41MWMwLTE1IDE2LjI0LTI0LjM3IDI5LjIyLTE2Ljg3bDExOC42MyA2OC40OWMxMi45OSA3LjUgMTIuOTkgMjYuMjUgMCAzMy43NGwtNTIuODEgMzAuNDktNC4yNy0xLjg3LTI1LjA1IDE0LjQ2djQuMzNsLTM2LjQ5IDIxLjA3QzM2LjI0IDE4OC44NiAyMCAxNzkuNDkgMjAgMTY0LjQ5Ii8+PHBhdGggZmlsbD0iIzkyZmZkNyIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMTA0Ljk1IDg1Ljc4YTMxLjg1IDMxLjg1IDAgMCAwLTMxLjQzLTI2LjQ0SDIwdjczLjI5aDM4LjA1bDI3LjY2IDI3LjY2IDI5LjMzLTE2Ljkzek01Ny45OSA2OS4yN2E5LjE4IDkuMTggMCAxIDEtLjA0IDE4LjM2IDkuMTggOS4xOCAwIDAgMSAuMDQtMTguMzZNNDAuNDQgMTA1LjJhOS4xOCA5LjE4IDAgMSAxIC4wNC0xOC4zNiA5LjE4IDkuMTggMCAwIDEtLjA0IDE4LjM2bTE3LjU1IDE3LjVhOS4xNSA5LjE1IDAgMSAxIDAtMTguMzIgOS4xNyA5LjE3IDAgMCAxIDAgMTguMzJtMTcuNzItMTcuNWE5LjIgOS4yIDAgMSAxLS4wMy0xOC4zOSA5LjIgOS4yIDAgMCAxIC4wMyAxOC4zOSIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+Cg==";

export type GooglePlayGamesLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Google Play Games, brand colour #188038. */
export function GooglePlayGamesLogo({ size = 48, alt = "Google Play Games", style, ...props }: GooglePlayGamesLogoProps) {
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

export default GooglePlayGamesLogo;
