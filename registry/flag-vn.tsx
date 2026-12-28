// Flag of Vietnam, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InZuLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tODUuMyAwaDY4Mi42djUxMkgtODUuM3oiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCN2bi1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoODApc2NhbGUoLjkzNzUpIj48cGF0aCBmaWxsPSIjZGEyNTFkIiBkPSJNLTEyOCAwaDc2OHY1MTJoLTc2OHoiLz48cGF0aCBmaWxsPSIjZmYwIiBkPSJNMzQ5LjYgMzgxIDI2MCAzMTQuM2wtODkgNjcuM0wyMDQgMjcybC04OS02Ny43IDExMC4xLTEgMzQuMi0xMDkuNEwyOTQgMjAzbDExMC4xLjEtODguNSA2OC40IDMzLjkgMTA5LjZ6Ii8+PC9nPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9InZuLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMTc3LjIgMGg3MDguNnY3MDguN0gxNzcuMnoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCN2bi1zcXVhcmUtYSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xMjgpc2NhbGUoLjcyMjQ5KSI+PHBhdGggZmlsbD0iI2RhMjUxZCIgZD0iTTAgMGgxMDYzdjcwOC43SDB6Ii8+PHBhdGggZmlsbD0iI2ZmMCIgZD0ibTY2MSA1MjcuNS0xMjQtOTIuNi0xMjMuMyA5My41IDQ1LjktMTUyLTEyMy4yLTkzLjggMTUyLjQtMS4zTDUzNiAxMjkuOCA1ODQuMyAyODFsMTUyLjQuMi0xMjIuNSA5NC43eiIvPjwvZz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0idm4tcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCN2bi1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGg1MTJ2NTEySDBaIi8+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0ibTE3NiAzNzggMjA4LTE1MEgxMjhsMjA4IDE1MC04MC0yNDRaIi8+PC9nPjwvc3ZnPgo=";

export type FlagVnProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Vietnam. */
export function FlagVn({ height = 24, variant = "icon", alt = "Vietnam", style, ...props }: FlagVnProps) {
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

export default FlagVn;
