// Flag of Samoa, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0Ij48cGF0aCBmaWxsPSIjY2UxMTI2IiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjMDAyYjdmIiBkPSJNMCAwaDMyMHYyNDBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTgwIDIyOS4zLTIwLjctMTQtMTkuOSAxNC4xIDYuNS0yNC45LTE5LTE1LjIgMjQuNS0xLjUgOC4xLTIzLjYgOC44IDI0IDI0IC43LTE5IDE2LjN6bS0zLjYtMTY1LjZMMTU5LjggNTNsLTE2IDEwLjQgNC40LTIwLTE0LjYtMTIuNyAxOS40LTEuNiA3LjItMTguNiA3LjQgMTguNyAxOS4xIDEuN0wxNzIgNDQuM3ptLTczIDU5LjUtMTYtMTEtMTYuNyAxMSA1LjItMTkuNEw2MC44IDkxIDgwIDkwbDctMTkgNi44IDE4LjkgMTkuNiAxLjEtMTUgMTIuNXpNMjUwIDExMGwtMTUuNC0xMC0xNSAxMCA0LjQtMTguMy0xNC0xMS44IDE4LjMtMS41IDYuMy0xNy4yIDcgMTcuNCAxNy43IDEtMTMuNyAxMi4zem0tNDMuMSA0My40LTEwLjMtNi40LTEwLjMgNi42IDIuNy0xMi4zLTkuMi04LjMgMTItMSA0LjYtMTEuNiA0LjkgMTEuNiAxMS45IDEtOS4xIDguM3oiLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0Ij48cGF0aCBmaWxsPSIjY2UxMTI2IiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjMDAyYjdmIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTQ3IDIzMS40LTE5LjYtMTMuMy0xOC45IDEzLjUgNi0yMy41LTE4LTE0LjcgMjMuMi0xLjMgNy43LTIyLjQgOC41IDIyLjggMjIuOC41LTE4LjIgMTUuNXptLTMuNC0xNTYuOC0xNS42LTEwLTE1LjQgMTAgNC4yLTE5LTEzLjctMTIuMSAxOC4zLTEuNiA2LjgtMTcuNSA3LjEgMTcuNyAxOCAxLjQtMTQgMTIuNXpNNzQuMyAxMzFsLTE1LjItMTAuOC0xNS40IDEwLjQgNC42LTE4LjNMMzQgMTAwLjJsMTguMi0uOCA2LjctMTguMSA2LjYgMTcuOCAxOC4zIDEuMS0xNC4zIDEyem0xMzktMTIuNy0xNC43LTkuNS0xNC4zIDkuNyA0LTE3LjQtMTMtMTEuMiAxNy4zLTEuNCA2LTE2LjQgNi42IDE2LjYgMTYuOCAxLTEzLjIgMTEuNnptLTQxLjEgNDEuMy05LjctNi4yLTkuNiA2LjIgMi41LTExLjYtOC43LTcuNyAxMS40LTEgNC40LTExIDQuNSAxMSAxMS4yIDEtOC41IDcuN3oiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0id3Mtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCN3cy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMjU2IDI1NiAwaDI1NnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjMDA1MmI0IiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjZWVlIiBkPSJtMjA1IDE2NyA0LjIgMTIuN2gxMy40bC0xMC44IDcuOSA0LjEgMTIuNy0xMC44LTcuOC0xMC45IDcuOCA0LjEtMTIuNy0xMC44LTcuOWgxMy40ek0xMzcuOCA2Ni44bDcgMjEuMkgxNjdsLTE4LjEgMTMuMiA2LjkgMjEuMi0xOC4xLTEzLjEtMTggMTMuMSA2LjgtMjEuMi0xOC0xMy4yaDIyLjN6TTIwNC41IDg5bDYuOSAyMS4zaDIyLjNsLTE4IDEzLjEgNi45IDIxLjMtMTguMS0xMy4xLTE4LjEgMTMuMSA3LTIxLjMtMTguMi0xMy4xaDIyLjR6bS01Mi44IDg5IDYuOSAyMS4zSDE4MWwtMTguMSAxMy4yIDYuOSAyMS4yLTE4LjEtMTMuMS0xOCAxMy4xIDYuOC0yMS4yLTE4LTEzLjJoMjIuM3ptLTU4LjUtNTUuNiA2LjkgMjEuM2gyMi4zbC0xOCAxMy4xIDYuOSAyMS4zLTE4LjEtMTMuMkw3NSAxNzguMWw2LjktMjEuMy0xOC0xMy4xaDIyLjN6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagWsProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Samoa. */
export function FlagWs({ height = 24, variant = "icon", alt = "Samoa", style, ...props }: FlagWsProps) {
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

export default FlagWs;
