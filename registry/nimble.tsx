// Nimble logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBkPSJNNjQgNTEuMyAyLjMgMzAuNFY5Mkw2NCAxMTYuM1ptMCAwIi8+PHBhdGggZmlsbD0iIzFjMWMxYyIgZD0iTTEyNS43IDMwLjQgNjQgNTEuNHY2NWw2MS43LTI0LjV6bTAgMCIvPjxwYXRoIGZpbGw9IiMzNTMzMzgiIGQ9Ik0xMjUuOCAzMC40IDY0LjEgMTAuMSAyLjQgMzAuNGw2MS43IDIxWm0wIDAiLz48cGF0aCBmaWxsPSIjYzViNTE0IiBkPSJNOTEuOCA1OC4yczItMi4zIDIuNi0yYzEuOC41IDQuMyAxLjUgNS4yLjYgMS41LTEuMyAzLjItMiAzLjItMlYzOC4xbC0xMSAzLjd6bTAgMCIvPjxwYXRoIGZpbGw9IiNlZWQ3MTQiIGQ9Im00MSAxNy43IDYxLjggMjAuNS0xMSAzLjdMMzAgMjEuM1ptMCAwIi8+PHBhdGggZmlsbD0iI2Y1ZTgzZiIgZD0iTTQyLjggNzQuNWExNyAxNyAwIDAgMC0xMi42LTEyYy01LjktMS4yLTEwLjQgMS43LTExLjMgNmwtMSAxLTEuNC00LjYtMS4xLTcuNSAxLjkgMS43Yy41LS43LjktMS4zIDIuMi0yLjJsMS4zLTMuOCAyLjIgM2MxLjYtLjIgMy4xLS41IDUgMGwyLjItMyAyLjQgMy44cTIuOC41IDUuMyAybDIuNi0yLjMgMS42IDQuOGMxLjcgMS42IDIuMSAyLjQgMi44IDMuNWwyLjUtLjktMS41IDgtMS44IDQuNHptMCAwIi8+PHBhdGggZmlsbD0iI2Y1ZTgzZiIgZD0ibTQ0LjMgNzUuMy0xLjUtMS0yLjcgNC4yLTMuNi41LTYuMy03LTYgMy41LTMtMi4zLTIuMy00LjktMS4yLjItMS4yLTMuNyAyLjQgMTEuNGEyMCAyMCAwIDAgMCAxMS4zIDEyLjJjNCAxLjMgMTAuNC40IDEyLjYtNS4ybDMuMS0xMS40Wm0wIDAiLz48L3N2Zz4K";

export type NimbleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Nimble, brand colour #FFE953. */
export function NimbleLogo({ size = 48, alt = "Nimble", style, ...props }: NimbleLogoProps) {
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

export default NimbleLogo;
