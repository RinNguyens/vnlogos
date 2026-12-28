// Flag of Singapore, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InNnLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0wIDBoNjQwdjQ4MEgweiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1wYXRoPSJ1cmwoI3NnLWEpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNLTIwIDBoNzIwdjQ4MEgtMjB6Ii8+PHBhdGggZmlsbD0iI2RmMDAwMCIgZD0iTS0yMCAwaDcyMHYyNDBILTIweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNDYgNDAuMmE4NC40IDg0LjQgMCAwIDAgLjggMTY1LjIgODYgODYgMCAwIDEtMTA2LjYtNTkgODYgODYgMCAwIDEgNTktMTA2YzE2LTQuNiAzMC44LTQuNyA0Ni45LS4yeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0xMzMgMTEwIDQuOSAxNS0xMy05LjItMTIuOCA5LjQgNC43LTE1LjItMTIuOC05LjMgMTUuOS0uMiA1LTE1IDUgMTVoMTUuOHptMTcuNSA1MiA1IDE1LjEtMTMtOS4yLTEyLjkgOS4zIDQuOC0xNS4xLTEyLjgtOS40IDE1LjktLjEgNC45LTE1LjEgNSAxNWgxNnptNTguNS0uNCA0LjkgMTUuMi0xMy05LjMtMTIuOCA5LjMgNC43LTE1LjEtMTIuOC05LjMgMTUuOS0uMiA1LTE1IDUgMTVoMTUuOHptMTcuNC01MS42IDQuOSAxNS4xLTEzLTkuMi0xMi44IDkuMyA0LjgtMTUuMS0xMi45LTkuNCAxNi0uMSA0LjgtMTUuMSA1IDE1aDE2em0tNDYuMy0zNC4zIDUgMTUuMi0xMy05LjMtMTIuOSA5LjQgNC44LTE1LjItMTIuOC05LjQgMTUuOC0uMSA1LTE1LjEgNSAxNWgxNnoiLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9InNnLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMjcuNyAwaDcwOC42djcwOC43SDI3Ljd6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXBhdGg9InVybCgjc2ctc3F1YXJlLWEpIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMjApc2NhbGUoLjcyMjQ5KSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGgxMDYzdjcwOC43SDB6Ii8+PHBhdGggZmlsbD0iI2RmMDAwMCIgZD0iTTAgMGgxMDYzdjM1NC4zSDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI0NS4yIDU5LjRhMTI0LjYgMTI0LjYgMCAwIDAgMS4xIDI0My45IDEyNi45IDEyNi45IDAgMSAxLTEuMS0yNDMuOSIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0yMDIgMTYyLjQtMTguOS0xMy44IDIzLjUtLjIgNy4yLTIyLjMgNy41IDIyLjNoMjMuNGwtMTguOCAxNCA3LjIgMjIuM0wyMTQgMTcxbC0xOSAxMy44em0yNiA3Ni45LTE5LTEzLjggMjMuNS0uMiA3LjMtMjIuMyA3LjQgMjIuMmgyMy41bC0xOSAxNCA3LjMgMjIuMy0xOS0xMy42LTE5IDEzLjh6bTg2LjMtLjYtMTktMTMuOCAyMy40LS4yIDcuMy0yMi4zIDcuNCAyMi4zSDM1N2wtMTguOSAxNCA3LjMgMjIuMy0xOS4xLTEzLjctMTkgMTMuOHptMjUuNy03Ni4yLTE5LTEzLjggMjMuNS0uMiA3LjItMjIuMyA3LjUgMjIuMmgyMy40bC0xOC44IDE0IDcuMiAyMi4zLTE5LjEtMTMuNi0xOSAxMy44ek0yNzEuNyAxMTJsLTE5LTEzLjggMjMuNS0uMiA3LjMtMjIuMyA3LjQgMjIuM2gyMy41bC0xOSAxNCA3LjMgMjIuMi0xOS0xMy42LTE5IDEzLjh6Ii8+PC9nPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ic2ctcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNzZy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGg1MTJ2MjU2bC0yNTYgMzJMMCAyNTZaIi8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTIwMCA1NmE3OCA3OCAwIDEgMCAxNyAxNTQgNzggNzggMCAwIDEgMC0xNTJxLTgtMi0xNy0ybTU2IDUtNSAxN2gtMThsMTQgMTEtNSAxNyAxNC0xMSAxNSAxMS02LTE3IDE1LTExaC0xOHptLTQzIDM0LTYgMTdoLTE4bDE1IDEwLTYgMTcgMTUtMTAgMTQgMTAtNS0xNyAxNC0xMGgtMTh6bTg2IDAtNSAxN2gtMThsMTQgMTAtNSAxNyAxNC0xMCAxNSAxMC02LTE3IDE1LTEwaC0xOHptLTcwIDUwLTUgMTdoLTE4bDE0IDEwLTUgMTcgMTQtMTAgMTUgMTAtNi0xNyAxNS0xMGgtMTh6bTU0IDAtNiAxN2gtMThsMTUgMTAtNiAxNyAxNS0xMCAxNCAxMC01LTE3IDE0LTEwaC0xOFpNMCAyNTZ2MjU2aDUxMlYyNTZaIi8+PC9nPjwvc3ZnPgo=";

export type FlagSgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Singapore. */
export function FlagSg({ height = 24, variant = "icon", alt = "Singapore", style, ...props }: FlagSgProps) {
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

export default FlagSg;
