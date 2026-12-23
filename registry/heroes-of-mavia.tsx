// Heroes of Mavia logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMjE1Y2QyIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNOTUuMSA2My4zYy0xLjMuOC0zLjQgMi42LTMuOCAzLjMtLjggMS4yLS43IDIzIC4xIDI0IC41LjcgNC45IDQgMTUuMyAxMS44TDEyNCAxMTVjMS40IDEgMSAxLjIgMTMuNC04bDguMy02LjJjMTEuMS04LjIgMTIuOS05LjYgMTMuMy0xMC4zLjUtMSAuNS0yMi45IDAtMjQtLjQtLjctMi43LTIuNi0zLjktMy4ycS0xLjEtLjYtMi43LjdMMTMzIDc4LjhsLTQuOSAzLjdxLTIuOCAyLjMtMy43IDEuNWMtLjUtLjItNi44LTUtMjMuNy0xOC00LTMtNC40LTMuMy01LjUtMi43TTU4IDc4LjRhMTQgMTQgMCAwIDAtNC4xIDMuNGMtLjQuOC0uNCA0LjUtLjQgNDFsLjEgNDAuMi44LjhMNjggMTc0LjNsMTQuNiAxMWMyLjggMi4xIDMgMi4xIDUuNi4yIDIuNy0yIDIuNS41IDIuNS0yNiAwLTIzLjMgMC0yNCAuOC0yNC4zLjYtLjIuOC0uMSA1LjUgMy40YTEzNjggMTM2OCAwIDAgMCAyOCAyMC4yYy44IDAgMS4zLS40IDExLjUtOGwxOS4yLTE0LjJjMi4yLTEuNyAyLjQtMS43IDMtMS4yLjQuNS41IDEuMi40IDIzLjcgMCAyNi40LS4xIDI0LjEgMi4zIDI2IDIuNyAyLjMgMy4zIDIuMyA1LjQuN2wxMy05LjggMTMuNi0xMC4zIDIuNS0yIC42LS43VjgxLjlsLTEuNi0xLjRxLTIuNi0yLjQtMy45LTIuMmMtLjYuMi02IDQuMi0zMi4yIDI0LjJsLTggNi0xMC40IDcuOWMtMTEgOC40LTE0IDEwLjYtMTQuNiAxMC45LS45LjQtMS43LjEtMy41LTEuMmwtNi4yLTQuNy0xNy0xMy0xOC40LTEzLjktMTIuMS05LjJDNTkgNzggNTkgNzggNTggNzguNCIvPjwvc3ZnPgo=";

export type HeroesOfMaviaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Heroes of Mavia, brand colour #215CD2. */
export function HeroesOfMaviaLogo({ size = 48, alt = "Heroes of Mavia", style, ...props }: HeroesOfMaviaLogoProps) {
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

export default HeroesOfMaviaLogo;
