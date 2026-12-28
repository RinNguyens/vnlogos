// Flag of Micronesia, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImZtLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tODEuMyAwaDY4Mi42djUxMkgtODEuM3oiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0IiBjbGlwLXBhdGg9InVybCgjZm0tYSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDc2LjMpc2NhbGUoLjk0KSI+PHBhdGggZmlsbD0iIzY3OTdkNiIgZD0iTS0yNTIgMEg3NzJ2NTEySC0yNTJ6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTI1OS44IDEyMy0zMi40IDIyLjIgMTIuNC0zNS45LTMyLjUtMjIuMmg0MC4xbDEyLjQtMzUuOSAxMi40IDM2aDQwbC0zMi40IDIyLjEgMTIuNCAzNS45TTI1OS44IDM5MGwtMzIuNC0yMi4yIDEyLjQgMzYtMzIuNSAyMi4xaDQwLjFsMTIuNCAzNS45IDEyLjQtMzYgNDAgLjEtMzIuNC0yMi4yIDEyLjQtMzUuOW0tMTg4LjQtOTIuNEw3OS4zIDMwNmwxLjQtMzgtMzcuNS0xMS43IDM4LjQtMTEuNyAxLjMtMzggMjIuMyAzMC44IDM4LjQtMTEuOC0yNC42IDMwLjcgMjIuNCAzMC43bTI3NC4yLTExLjcgMjQuNiAzMC43LTEuNC0zOCAzNy41LTExLjctMzguNC0xMS43LTEuMy0zOC0yMi4zIDMwLjgtMzguNC0xMS44IDI0LjYgMzAuNy0yMi40IDMwLjciLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImZtLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMjQ0LjIgMGg0OTZ2NDk2aC00OTZ6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2Utd2lkdGg9IjFwdCIgY2xpcC1wYXRoPSJ1cmwoI2ZtLXNxdWFyZS1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTI1MilzY2FsZSgxLjAzMikiPjxwYXRoIGZpbGw9IiM2Nzk3ZDYiIGQ9Ik0wIDBoOTkyLjF2NDk2SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTUwNy45IDg0LjVoMzguOGwtMzEuNSAyMS40IDEyIDM0LjgtMzEuMy0yMS41LTMxLjUgMjEuNSAxMi0zNC44TDQ0NSA4NC40aDM5bDEyLTM0LjdtMTIgMzYzaDM4LjhsLTMxLjUtMjEuNSAxMi0zNC44LTMxLjMgMjEuNS0zMS41LTIxLjUgMTIgMzQuOC0zMS40IDIxLjVINDg0bDEyIDM0LjdNMzQ2IDIzMC4xbDM3LjItMTEuNC0yMy45IDI5LjggMjEuNyAyOS43LTM2LjMtMTEuNC0yMy44IDI5LjggMS40LTM2LjgtMzYuNC0xMS40IDM3LjItMTEuMyAxLjMtMzYuOG0zMjEgMjkuOC0zNy4xLTExLjQgMjMuOCAyOS43LTIxLjcgMjkuOCAzNi40LTExLjQgMjMuNyAyOS44LTEuMy0zNi44IDM2LjQtMTEuNC0zNy4yLTExLjMtMS4zLTM2LjgiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZm0tcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNmbS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzMzOGFmMyIgZD0iTTAgMGg1MTJ2NTEySDB6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0ibTI1NiAxMTEuMyAxMSAzNGgzNS44bC0yOSAyMSAxMS4xIDM0LTI4LjktMjEtMjkgMjEgMTEuMS0zNC0yOS0yMUgyNDV6TTExMS4zIDI1NmwzNC0xMXYtMzUuOGwyMSAyOSAzNC0xMS4xLTIxIDI4LjkgMjEgMjktMzQtMTEuMS0yMSAyOVYyNjd6TTI1NiA0MDAuN2wtMTEtMzRoLTM1LjhsMjktMjEtMTEuMS0zNCAyOC45IDIxIDI5LTIxLTExLjEgMzQgMjkgMjFIMjY3ek00MDAuNyAyNTZsLTM0IDExdjM1LjhsLTIxLTI5LTM0IDExLjEgMjEtMjguOS0yMS0yOSAzNCAxMS4xIDIxLTI5VjI0NXoiLz48L2c+PC9zdmc+Cg==";

export type FlagFmProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Micronesia. */
export function FlagFm({ height = 24, variant = "icon", alt = "Micronesia", style, ...props }: FlagFmProps) {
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

export default FlagFm;
