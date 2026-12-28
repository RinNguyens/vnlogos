// Flag of Somalia, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InNvLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tODUuMyAwaDY4Mi42djUxMkgtODUuM3oiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCNzby1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoODApc2NhbGUoLjkzNzUpIj48cGF0aCBmaWxsPSIjNDBhNmZmIiBkPSJNLTEyOCAwaDc2OHY1MTJoLTc2OHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMzM2LjUgMzgxLjIgMjU0IDMyNy43bC04Mi4xIDU0IDMwLjUtODcuNy04Mi01NC4yTDIyMiAyMzlsMzEuNC04Ny41IDMyLjEgODcuMyAxMDEuNC4xLTgxLjUgNTQuN3oiLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9InNvLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMTc3LjIgMGg3MDguNnY3MDguN0gxNzcuMnoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCNzby1zcXVhcmUtYSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xMjgpc2NhbGUoLjcyMjQ5KSI+PHBhdGggZmlsbD0iIzQwYTZmZiIgZD0iTTAgMGgxMDYzdjcwOC43SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTY0MyA1MjcuNi0xMTQuMy03NC0xMTMuNiA3NC44IDQyLjMtMTIxLjUtMTEzLjUtNzUgMTQwLjQtMSA0My41LTEyMS4xIDQ0LjUgMTIwLjggMTQwLjMuMS0xMTIuOSA3NS43eiIvPjwvZz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ic28tcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNzby1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzMzOGFmMyIgZD0iTTAgMGg1MTJ2NTEySDB6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0ibTI1NiAxMzMuNiAyNy42IDg1SDM3M0wzMDAuNyAyNzFsMjcuNiA4NS03Mi4zLTUyLjUtNzIuMyA1Mi42IDI3LjYtODUtNzIuMy01Mi42aDg5LjR6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagSoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Somalia. */
export function FlagSo({ height = 24, variant = "icon", alt = "Somalia", style, ...props }: FlagSoProps) {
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

export default FlagSo;
