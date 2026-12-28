// Flag of Türkiye, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiNlMzBhMTciIGQ9Ik0wIDBoNjQwdjQ4MEgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik00MDcgMjQ3LjVjMCA2Ni4yLTU0LjYgMTE5LjktMTIyIDExOS45cy0xMjItNTMuNy0xMjItMTIwIDU0LjYtMTE5LjggMTIyLTExOS44IDEyMiA1My43IDEyMiAxMTkuOSIvPjxwYXRoIGZpbGw9IiNlMzBhMTciIGQ9Ik00MTMgMjQ3LjVjMCA1My00My42IDk1LjktOTcuNSA5NS45cy05Ny42LTQzLTk3LjYtOTYgNDMuNy05NS44IDk3LjYtOTUuOCA5Ny42IDQyLjkgOTcuNiA5NS45eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im00MzAuNyAxOTEuNS0xIDQ0LjMtNDEuMyAxMS4yIDQwLjggMTQuNS0xIDQwLjcgMjYuNS0zMS44IDQwLjIgMTQtMjMuMi0zNC4xIDI4LjMtMzMuOS00My41IDEyLTI1LjgtMzd6Ii8+PC9nPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiNlMzBhMTciIGQ9Ik0wIDBoNTEydjUxMkgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0zNDguOCAyNjRjMCA3MC42LTU4LjMgMTI3LjktMTMwLjEgMTI3LjlzLTEzMC4xLTU3LjMtMTMwLjEtMTI4IDU4LjItMTI3LjggMTMwLTEyNy44UzM0OC45IDE5My4zIDM0OC45IDI2NHoiLz48cGF0aCBmaWxsPSIjZTMwYTE3IiBkPSJNMzU1LjMgMjY0YzAgNTYuNS00Ni42IDEwMi4zLTEwNC4xIDEwMi4zcy0xMDQtNDUuOC0xMDQtMTAyLjMgNDYuNS0xMDIuMyAxMDQtMTAyLjMgMTA0IDQ1LjggMTA0IDEwMi4zeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0zNzQuMSAyMDQuMi0xIDQ3LjMtNDQuMiAxMiA0My41IDE1LjUtMSA0My4zIDI4LjMtMzMuOCA0Mi45IDE0LjgtMjQuOC0zNi4zIDMwLjItMzYuMS00Ni40IDEyLjh6Ii8+PC9nPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0idHItcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCN0ci1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGg1MTJ2NTEySDB6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTIwOCAxMTVhMTQxIDE0MSAwIDEgMCAxMDYgMjQycS0yNSAxMy01NCAxM2ExMTQgMTE0IDAgMSAxIDU0LTIxNSAxNDEgMTQxIDAgMCAwLTEwNi00MG0xNDIgNjd2NTZsLTU0IDE4IDU0IDE3djU3bDMzLTQ2IDU0IDE4LTMzLTQ2IDMzLTQ2LTU0IDE4eiIvPjwvZz48L3N2Zz4K";

export type FlagTrProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Türkiye. */
export function FlagTr({ height = 24, variant = "icon", alt = "Türkiye", style, ...props }: FlagTrProps) {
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

export default FlagTr;
