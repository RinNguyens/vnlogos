// Flag of Barbados, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+PHBhdGggZmlsbD0iIzAwMjY3ZiIgZD0iTTAgMGg2NDB2NDgwSDB6Ii8+PHBhdGggZmlsbD0iI2ZmYzcyNiIgZD0iTTIxMy4zIDBoMjEzLjR2NDgwSDIxMy4zeiIvPjxwYXRoIGlkPSJiYi1hIiBmaWxsPSIjMDAwMDAxIiBkPSJNMzE5LjggMTM1LjVjLTcgMTktMTQgMzguNi0yOS4yIDUzLjcgNC43LTEuNiAxMy0zIDE4LjItMi44djc5LjVsLTIyLjQgMy4zYy0uOCAwLTEtMS4zLTEtMy0yLjItMjQuNy04LTQ1LjUtMTQuOC02Ny0uNS0yLjktOS0xNC0yLjQtMTIgLjggMCA5LjUgMy42IDguMiAxLjlhODUgODUgMCAwIDAtNDYuNC0yNGMtMS41LS4zLTIuNC41LTEgMi4yIDIyLjQgMzQuNiA0MS4zIDc1LjUgNDEuMSAxMjQgOC44IDAgMzAtNS4yIDM4LjctNS4ydjU2LjFIMzIwbDIuNS0xNTYuN3oiLz48dXNlIHhsaW5rOmhyZWY9IiNiYi1hIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09Im1hdHJpeCgtMSAwIDAgMSA2MzkuNSAwKSIvPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+PHBhdGggZmlsbD0iIzAwMjY3ZiIgZD0iTTAtLjJoNTEyVjUxMkgweiIvPjxwYXRoIGZpbGw9IiNmZmM3MjYiIGQ9Ik0xNzAuNy0uMmgxNzAuNlY1MTJIMTcwLjd6Ii8+PHBhdGggaWQ9ImJiLXNxdWFyZS1hIiBmaWxsPSIjMDAwMDAxIiBkPSJNMjU2IDE3My4zYy01LjUgMTUuMS0xMS4yIDMwLjktMjMuMyA0M2E1MiA1MiAwIDAgMSAxNC42LTIuM3Y2My42bC0xOCAyLjdxLTEtLjEtLjktMi40YTI0NCAyNDQgMCAwIDAtMTEuNy01My42Yy0uNC0yLjMtNy4yLTExLjMtMi05LjcuNyAwIDcuNyAzIDYuNiAxLjZhNjggNjggMCAwIDAtMzcuMS0xOS4yYy0xLjItLjMtMiAuMy0uOSAxLjcgMTggMjcuNyAzMy4xIDYwLjQgMzMgOTkuMiA3IDAgMjQtNC4xIDMxLTQuMXY0NC45aDguOGwyLTEyNS40eiIvPjx1c2UgeGxpbms6aHJlZj0iI2JiLXNxdWFyZS1hIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09Im1hdHJpeCgtMSAwIDAgMSA1MTIgMCkiLz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iYmItcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNiYi1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMGgxNDQuOGwxMTIuOSAzNi43TDM2Ny40IDBINTEydjUxMkgzNjcuNGwtMTA4LjktMzguMUwxNDQuOCA1MTJIMHoiLz48cGF0aCBmaWxsPSIjZmZkYTQ0IiBkPSJNMTQ0LjggMGgyMjIuNnY1MTJIMTQ0Ljh6Ii8+PHBhdGggZmlsbD0iIzMzMyIgZD0ibTMzNC4xIDE1NS44IDE0LjggNy41LTE0LjktNy41LTE1LTcuNGMtLjggMS44LTIwLjMgNDEuNC0yMy41IDEwMmgtMjIuN3YtOTQuNmwtMTYuNy0yMi4yLTE2LjcgMjIuMnY5NC42aC0yMi43YTI3OC4zIDI3OC4zIDAgMCAwLTIzLjYtMTAybC0yOS44IDE0LjljLjIuNCAyMC41IDQxLjcgMjAuNSAxMDMuOHYxNi43aDU1LjZ2OTQuNmgzMy40di05NC42aDU1LjZ2LTE2LjdjMC0zMiA1LjYtNTguNiAxMC4zLTc1LjEgNS0xOCAxMC4yLTI4LjYgMTAuMy0yOC43bC0xNS03LjV6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagBbProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Barbados. */
export function FlagBb({ height = 24, variant = "icon", alt = "Barbados", style, ...props }: FlagBbProps) {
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

export default FlagBb;
