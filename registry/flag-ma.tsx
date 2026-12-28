// Flag of Morocco, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjYzEyNzJkIiBkPSJNNjQwIDBIMHY0ODBoNjQweiIvPjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwNjIzMyIgc3Ryb2tlLXdpZHRoPSIxMS43IiBkPSJNMzIwIDE3OS40IDI4NC40IDI4OWw5My4yLTY3LjZIMjYyLjRsOTMuMiA2Ny42eiIvPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjYzEyNzJkIiBkPSJNNTEyIDBIMHY1MTJoNTEyeiIvPjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwNjIzMyIgc3Ryb2tlLXdpZHRoPSIxMi41IiBkPSJtMjU2IDE5MS40LTM4IDExNi44IDk5LjQtNzIuMkgxOTQuNmw5OS4zIDcyLjJ6Ii8+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ibWEtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNtYS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGg1MTJ2NTEySDB6Ii8+PHBhdGggZmlsbD0iIzQ5NmUyZCIgZD0iTTQwNy4zIDIxMEgyOTEuN0wyNTYgMTAwLjMgMjIwLjMgMjEwSDEwNC43bDkzLjUgNjgtMzUuNyAxMDkuOEwyNTYgMzIwbDkzLjUgNjgtMzUuNy0xMTB6bS0xODMgNTkuNSAxMi4yLTM3LjFoMzlsMTIuMSAzNy4xLTMxLjYgMjMtMzEuNi0yM3ptNDQtNTkuNGgtMjQuNmwxMi4zLTM3Ljl6bTM4LjMgNDUuNy03LjctMjMuNGgzOS45ek0yMTMgMjMyLjRsLTcuNyAyMy40LTMyLjItMjMuNHptLTguMyA5Ny4zIDEyLjMtMzggMjAgMTQuNXptNzAuMS0yMy40IDIwLTE0LjUgMTIuMyAzNy45eiIvPjwvZz48L3N2Zz4K";

export type FlagMaProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Morocco. */
export function FlagMa({ height = 24, variant = "icon", alt = "Morocco", style, ...props }: FlagMaProps) {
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

export default FlagMa;
