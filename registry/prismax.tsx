// PrismaX logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iI2RmZDhkMCIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiMyMDIwMjAiIGQ9Ik0yNzcuMyAyMTYuOGMwLTIzLjQgOC40LTQ1LjcgMjMuOC02My43bDQuNiA0LjJhOTIgOTIgMCAwIDAgMCAxMTlsLTQuNiA0LjJhOTcgOTcgMCAwIDEtMjMuOC02My43bTEyOC43IDBjMCAyMy40LTguMyA0NS42LTIzLjggNjMuN2wtNC42LTQuMmE5MiA5MiAwIDAgMCAwLTExOWw0LjYtNC4yYTk3IDk3IDAgMCAxIDIzLjggNjMuN00xMDYgMzU5LjN2LTYuMmMyNCAwIDI3LjMtNC42IDI3LjMtMjAuNFYxNzkuNmMwLTE1LjgtMy4zLTIwLjQtMjcuMy0yMC40VjE1M2g3NS44YzQ1LjEgMCA3Mi41IDE4LjMgNzIuNSA1OC4zIDAgNDAuNy0yOC4xIDYwLjgtNjQuNyA2MS4xYTY5IDY5IDAgMCAxLTI3LjQtNC42djY1YzAgMTUuNyAzLjYgMjAuMyAyOC42IDIwLjN2Ni4yem03OC43LTk4LjVjMjcgMCA0MC43LTIwLjYgNDAuNy00OS41IDAtMzItMTcuNS00Ny43LTQyLjMtNDcuN3EtOS40IDAtMTYuMiAyLjhhNyA3IDAgMCAwLTQuNyA3djgzYzYgMi4zIDEzLjIgNC40IDIyLjUgNC40bTE4OC44LTE0cS4xLTEtMS4yLTFjLTQuOCAwLTkuNS0xLjQtMTQtMTAuM2wtOC4zLTE2LjNhMTAgMTAgMCAwIDEgMC05bDYuMy0xMi4zYzQuNi04LjggOS4yLTEwLjMgMTUuMS0xMC4zcTEuNCAwIDEuMy0uOXYtMS41aC02MC44djEuNXEwIDEgMS4xIDFjNSAwIDkuNyAxLjQgMTQuMiAxMC4zbDcuNiAxNC45YTExIDExIDAgMCAxIDAgOWwtNi43IDEzLjZjLTQuMyA4LjgtOC43IDEwLjQtMTQuNCAxMC40cS0xLjMtLjEtMS4yIDF2MS40aDYxem0tMTkuNy00Ny42LTQuNiA4LjdjLTEuNCAyLjYtMy4zIDIuNi00LjYgMGwtNC42LTguN2MtNC4xLTguMi00LjEtMTEuNyA2LjQtMTEuNyAxMS43IDAgMTEuNiAzLjcgNy40IDExLjdtLTIzLjEgMzUgNS0xMGMxLjItMi42IDMuMS0yLjcgNC40IDBsNS4zIDEwLjJjNC4zIDguMiA0LjMgMTEuNi02LjQgMTEuNmgtLjZjLTExLjYgMC0xMS42LTMuOC03LjctMTEuNyIvPjwvc3ZnPgo=";

export type PrismaxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** PrismaX, brand colour #202020. */
export function PrismaxLogo({ size = 48, alt = "PrismaX", style, ...props }: PrismaxLogoProps) {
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

export default PrismaxLogo;
