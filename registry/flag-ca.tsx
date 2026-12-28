// Flag of Canada, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTUwLjEgMGgzMzkuN3Y0ODBIMTUweiIvPjxwYXRoIGZpbGw9IiNkNTJiMWUiIGQ9Ik0tMTkuNyAwaDE2OS44djQ4MEgtMTkuN3ptNTA5LjUgMGgxNjkuOHY0ODBINDg5Ljl6TTIwMSAyMzJsLTEzLjMgNC40IDYxLjQgNTRjNC43IDEzLjctMS42IDE3LjgtNS42IDI1bDY2LjYtOC40LTEuNiA2NyAxMy45LS4zLTMuMS02Ni42IDY2LjcgOGMtNC4xLTguNy03LjgtMTMuMy00LTI3LjJsNjEuMy01MS0xMC43LTRjLTguOC02LjggMy44LTMyLjYgNS42LTQ4LjkgMCAwLTM1LjcgMTIuMy0zOCA1LjhsLTkuMi0xNy41LTMyLjYgMzUuOGMtMy41LjktNS0uNS01LjktMy41bDE1LTc0LjgtMjMuOCAxMy40cS0zLjIgMS4zLTUuMi0yLjJsLTIzLTQ2LTIzLjYgNDcuOHEtMi44IDIuNS01IC43TDI2NCAxMzAuOGwxMy43IDc0LjFjLTEuMSAzLTMuNyAzLjgtNi43IDIuMmwtMzEuMi0zNS4zYy00IDYuNS02LjggMTcuMS0xMi4yIDE5LjVzLTIzLjUtNC41LTM1LjYtN2M0LjIgMTQuOCAxNyAzOS42IDkgNDcuNyIvPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNODEuMSAwaDM2Mi4zdjUxMkg4MS4xeiIvPjxwYXRoIGZpbGw9IiNkNTJiMWUiIGQ9Ik0tMTAwIDBIODEuMXY1MTJILTEwMHptNTQzLjQgMGgxODEuMXY1MTJINDQzLjR6TTEzNS4zIDI0Ny40bC0xNCA0LjggNjUuNCA1Ny41YzUgMTQuOC0xLjcgMTkuMS02IDI2LjlsNzEtOS0xLjggNzEuNSAxNC44LS41LTMuMy03MC45IDcxLjIgOC40Yy00LjQtOS4zLTguMy0xNC4yLTQuMy0yOWw2NS40LTU0LjUtMTEuNC00LjFjLTkuNC03LjMgNC0zNC44IDYtNTIuMiAwIDAtMzguMSAxMy4xLTQwLjYgNi4ybC05LjktMTguNS0zNC42IDM4Yy0zLjggMS01LjQtLjYtNi4zLTMuOGwxNi03OS43LTI1LjQgMTQuM3EtMy4zIDEuMy01LjYtMi40bC0yNC41LTQ5LTI1LjIgNTAuOXEtMyAyLjctNS40LjhsLTI0LjItMTMuNiAxNC41IDc5LjJjLTEuMSAzLTMuOSA0LTcuMSAyLjNsLTMzLjMtMzcuOGMtNC4zIDctNy4zIDE4LjQtMTMgMjEtNS43IDIuMy0yNS00LjktMzcuOS03LjcgNC40IDE1LjkgMTguMiA0Mi4zIDkuNSA1MXoiLz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iY2Etcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNjYS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMHY1MTJoMTQ0bDExMi02NCAxMTIgNjRoMTQ0VjBIMzY4TDI1NiA2NCAxNDQgMFoiLz48cGF0aCBmaWxsPSIjZWVlIiBkPSJNMTQ0IDBoMjI0djUxMkgxNDRaIi8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0ibTMwMSAyODkgNDQtMjItMjItMTF2LTIybC00NSAyMiAyMy00NGgtMjNsLTIyLTM0LTIyIDMzaC0yM2wyMyA0NS00NS0yMnYyMmwtMjIgMTEgNDUgMjItMTIgMjNoNDV2MzNoMjJ2LTMzaDQ1eiIvPjwvZz48L3N2Zz4K";

export type FlagCaProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Canada. */
export function FlagCa({ height = 24, variant = "icon", alt = "Canada", style, ...props }: FlagCaProps) {
  return (
    <img
      src={variant === "round" ? round : variant === "square" ? square : icon}
      width={variant === "icon" ? Math.round((height * 4) / 3) : height}
      height={height}
      alt={alt}
      draggable={false}
      style={style}
      {...props}
    />
  );
}

export default FlagCa;
