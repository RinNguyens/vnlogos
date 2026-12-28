// Flag of Marshall Islands, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMzYjVhYTMiIGQ9Ik0wIDBoNjM5Ljl2NDgwSDB6Ii8+PHBhdGggZmlsbD0iI2UyYWU1NyIgZD0iTTAgNDY3IDYzOS45IDB2ODdMMCA0ODB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTIyLjQgNDgwIDY0MCAxNzkuMmwtLjEtOTUuNUwwIDQ4MHptMTUzLTQ2NC44TDE2OSAxMThsLTI3LTY1LjYgMTAuNCA2OS44LTQxLjktNTYuNCAyNy41IDY0LjMtNTUtNDIuNiA0Mi44IDUzLjYtNjIuMS0yNy42IDU0LjQgNDEuMi02Ny43LTkgNjQgMjUuNEwxNCAxODAuM2wxMDAuNiA2LjctNjMuNyAyNi4yIDY3LTktNTQuMyA0MCA2My0yNy42LTQzIDU0IDU0LjYtNDEuMy0yNyA2Mi45IDQzLjYtNTQuNy0xMS44IDY4LjEgMjcuNS02My43IDYuMiAxMDAuNyA5LjctMTAwLjQgMjMuNyA2NC05LTY5IDQzLjQgNTQuOC0yOC42LTY0IDU0LjYgNDQtNDMuNC01NC45IDY0LjkgMjctNTcuNC00MS45IDY5LjkgMTEuOC02Ny0yNS43IDEwNC4xLTYuNS0xMDQtOS43IDY4LjUtMjIuOC03MSA5IDU4LjYtNDEtNjYgMjYuNSA0NS42LTU1LjMtNTUuNiA0My40IDI2LjctNjYuNC00My4xIDU2LjQgOS4zLTcwLjQtMjUuNyA2Ni41LTkuNi0xMDIuOHoiLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMzYjVhYTMiIGQ9Ik0wIDBoNTExLjl2NTEySDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTEzOSAxLjItNS4zIDg4LTIzLjItNTYuMSA5IDU5LjctMzUuOS00OC4yIDIzLjUgNTUtNDctMzYuNUw5Ni43IDEwOSA0My41IDg1LjRsNDYuNiAzNS4zLTU4LTcuN0w4NyAxMzQuN2wtODYgNy45IDg2IDUuNy01NC41IDIyLjRMOTAgMTYzbC00Ni40IDM0LjIgNTMuOC0yMy42LTM2LjcgNDYuMiA0Ni43LTM1LjQtMjMuNCA1NCAzNy40LTQ2LjgtMTAgNTguMyAyMy40LTU0LjUgNS40IDg2LjEgOC4yLTg1LjkgMjAuMyA1NC45LTcuNy01OS4xIDM3LjIgNDYuOC0yNC41LTU0LjcgNDYuNyAzNy42LTM3LTQ3IDU1LjQgMjMuMS00OS4xLTM1LjggNTkuOCAxMC01Ny4zLTIyIDg5LTUuNS04OS04LjNMMjUxIDExNmwtNjAuNyA3LjYgNTAuMi0zNS01Ni42IDIyLjcgMzktNDcuMy00Ny41IDM3LjEgMjMtNTYuOC0zNyA0OC4zIDgtNjAuMy0yMiA1Ni45LTguMi04OHoiLz48cGF0aCBmaWxsPSIjZTJhZTU3IiBkPSJNMCA0OTguMiA1MTIgMHY5Mi43TDAgNTEyeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0xOCA1MTIgNDk0LTMyMC44LS4xLTEwMS45TC0uMSA1MTJoMTh6Ii8+PC9nPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ibWgtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNtaC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMGgzOTcuNkw1MTIgMTE0LjJWNTEySDB6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTUxMiAwSDM5Ny42TDAgNTEyIDQ5My40IDUzLjd6Ii8+PHBhdGggZmlsbD0iI2ZmOTgxMSIgZD0ibTAgNTEyIDUxMi0zOTcuOFYweiIvPjxwYXRoIGZpbGw9IiNlZWUiIGQ9Ik0yMjIuMiAxNTAuMSAxOTEgMTY0LjhsMTYuNyAzMC4zLTM0LTYuNS00LjMgMzQuMy0yMy42LTI1LjItMjMuNyAyNS4yLTQuMy0zNC4zLTMzLjkgNi41IDE2LjYtMzAuMy0zMS4yLTE0LjcgMzEuMi0xNC43TDg0IDEwNS4xbDM0IDYuNSA0LjItMzQuMyAyMy43IDI1LjMgMjMuNi0yNS4zIDQuMyAzNC4zIDM0LTYuNS0xNi43IDMwLjN6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagMhProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Marshall Islands. */
export function FlagMh({ height = 24, variant = "icon", alt = "Marshall Islands", style, ...props }: FlagMhProps) {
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

export default FlagMh;
