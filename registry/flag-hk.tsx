// Flag of Hong Kong, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+PHBhdGggZmlsbD0iI0VDMUIyRSIgZD0iTTAgMGg2NDB2NDgwSDAiLz48cGF0aCBpZD0iaGstYSIgZmlsbD0iI2ZmZiIgZD0iTTM0Ni4zIDEwMy4xQzI2NyA5OCAyMzAuNiAyMDEuOSAzMDUuNiAyNDAuM2MtMjYtMjIuNC0yMC42LTU1LjMtMTAuMS03Mi40bDEuOSAxLjFjLTEzLjggMjMuNS0xMS4yIDUyLjcgMTEuMSA3MS0xMi43LTEyLjMtOS41LTM5IDEyLjEtNDguOXMyMy42LTM5LjMgMTYuNC00OS4xcS0xNC43LTI1LjYgOS4zLTM4LjlNMzA3LjkgMTY0bC00LjcgNy40LTEuOC04LjYtOC42LTIuMyA3LjgtNC4zLS42LTguOSA2LjUgNi4xIDguMy0zLjMtMy43IDguMSA1LjYgNi44eiIvPjx1c2UgeGxpbms6aHJlZj0iI2hrLWEiIHRyYW5zZm9ybT0icm90YXRlKDcyIDMxMi41IDI0My41KSIvPjx1c2UgeGxpbms6aHJlZj0iI2hrLWEiIHRyYW5zZm9ybT0icm90YXRlKDE0NCAzMTIuNSAyNDMuNSkiLz48dXNlIHhsaW5rOmhyZWY9IiNoay1hIiB0cmFuc2Zvcm09InJvdGF0ZSgyMTYgMzEyLjUgMjQzLjUpIi8+PHVzZSB4bGluazpocmVmPSIjaGstYSIgdHJhbnNmb3JtPSJyb3RhdGUoMjg4IDMxMi41IDI0My41KSIvPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+PHBhdGggZmlsbD0iI0VDMUIyRSIgZD0iTTAgMGg1MTJ2NTEySDAiLz48cGF0aCBpZD0iaGstc3F1YXJlLWEiIGZpbGw9IiNmZmYiIGQ9Ik0yODIuMyAxMTkuMkMyMDMgMTE0IDE2Ni42IDIxOCAyNDEuNiAyNTYuNCAyMTUuNiAyMzQgMjIxIDIwMSAyMzEuNSAxODRsMS45IDFjLTEzLjggMjMuNi0xMS4yIDUyLjggMTEgNzEtMTIuNi0xMi4yLTkuNC0zOSAxMi4yLTQ4LjhzMjMuNi0zOS4zIDE2LjQtNDkuMXEtMTQuNy0yNS42IDkuMy0zOXpNMjQzLjkgMTgwbC00LjcgNy40LTEuOC04LjYtOC42LTIuMyA3LjgtNC4zLS42LTkgNi41IDYuMiA4LjMtMy4zLTMuNyA4IDUuNiA2Ljl6Ii8+PHVzZSB4bGluazpocmVmPSIjaGstc3F1YXJlLWEiIHRyYW5zZm9ybT0icm90YXRlKDcyIDI0OC41IDI1OS41KSIvPjx1c2UgeGxpbms6aHJlZj0iI2hrLXNxdWFyZS1hIiB0cmFuc2Zvcm09InJvdGF0ZSgxNDQgMjQ4LjUgMjU5LjUpIi8+PHVzZSB4bGluazpocmVmPSIjaGstc3F1YXJlLWEiIHRyYW5zZm9ybT0icm90YXRlKDIxNiAyNDguNSAyNTkuNSkiLz48dXNlIHhsaW5rOmhyZWY9IiNoay1zcXVhcmUtYSIgdHJhbnNmb3JtPSJyb3RhdGUoMjg4IDI0OC41IDI1OS41KSIvPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iaGstcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNoay1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGg1MTJ2NTEySDB6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTI4Mi40IDE5My43Yy01LjggMjQuMi0xNi4xIDE5LjYtMjEuMiA0MC43YTU1LjcgNTUuNyAwIDAgMSAyNi0xMDguM2MtMTAuMSA0Mi4yLjQgNDYtNC44IDY3LjZNMjA1IDIxMS42YzIxLjIgMTMgMTMuNiAyMS40IDMyLjEgMzIuOGE1NS43IDU1LjcgMCAwIDEtOTQuOS01OC4yYzM3IDIyLjcgNDMuOCAxMy44IDYyLjggMjUuNG0tNyA3OS4zYzE5LTE2LjIgMjQuNy02LjQgNDEuMi0yMC40YTU1LjcgNTUuNyAwIDAgMS04NC43IDcyLjJjMzMtMjguMiAyNi42LTM3LjQgNDMuNi01MS44em03My40IDMxYy05LjYtMjMgMS41LTI1LjMtNi44LTQ1LjNhNTUuNyA1NS43IDAgMCAxIDQyLjYgMTAyLjhjLTE2LjYtNDAtMjcuMy0zNi45LTM1LjgtNTcuNHptNTIuMi02MGMtMjQuOSAyLTIzLjctOS4zLTQ1LjMtNy42YTU1LjcgNTUuNyAwIDAgMSAxMTEtOC43Yy00My4zIDMuNC00My42IDE0LjUtNjUuNyAxNi4zIi8+PC9nPjwvc3ZnPgo=";

export type FlagHkProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Hong Kong. */
export function FlagHk({ height = 24, variant = "icon", alt = "Hong Kong", style, ...props }: FlagHkProps) {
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

export default FlagHk;
