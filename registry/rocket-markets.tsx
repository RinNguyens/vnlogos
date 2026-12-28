// Rocket Markets logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iIzNkMDBiNiIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yNTUuMiAyMDEuOWMtMTEuNCAxLjktNDguOS0zLjMtNjMuNS00LjFsLTQ2LjIgNDYuM2MzIDQuNCAzLjkgNS4yIDcuNiA5IDEwLjIgMi40IDIyLjMgMy45IDMyLjkgNC41cTIuOSAwIDUuNi4zYzYuMy40IDIuNC42IDUuNyAxLjlsLTE4LjcgMTguNiA1NC4zIDU0LjRjNy43LTUuMyAxMy4yLTE0IDIwLjQtMTcuMSAyLjggMTMuMyAyLjMgMjguMiA1LjUgNDMgMy43IDMuOCA0LjcgNC45IDkgOGw0Ni4zLTQ2LjJjLS42LTIwLjUtMy41LTQxLTQuOS02MS42bDMuOS01IDMxLjYtMzEuN2MxNS44LTE1LjcgNDcuNS04Mi41LjMtNzkuOS0xMy4xLjctMzQuMiAxMC41LTQ1IDE3LjMtOC4xIDUtMTIuNiAxMC0xOS4xIDE2LjZsLTE5IDE5LjF6Ii8+PHBhdGggZmlsbD0iI2ZmMDAzYSIgZD0iTTE0NC4yIDM2Ny43YzEgMCAzLjQgMS4zIDguNy45cTEzLjctMS4xIDI2LjgtNS4yYzEzLjItNC4xIDIyLjYtMTAuOSAyMy4yLTI2IDEuMi0yNy41LTM2LjMtMzguNy01MC4xLTE2LjMtMy4xIDUuMS0xMy44IDQ2LjYtOC42IDQ2LjYiLz48L3N2Zz4K";

export type RocketMarketsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Rocket Markets, brand colour #3D00B6. */
export function RocketMarketsLogo({ size = 48, alt = "Rocket Markets", style, ...props }: RocketMarketsLogoProps) {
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

export default RocketMarketsLogo;
