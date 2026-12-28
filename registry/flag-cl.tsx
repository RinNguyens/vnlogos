// Flag of Chile, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImNsLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0wIDBoNjgyLjd2NTEySDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXBhdGg9InVybCgjY2wtYSkiIHRyYW5zZm9ybT0ic2NhbGUoLjkzNzUpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjU2IDBoNTEydjI1NkgyNTZ6Ii8+PHBhdGggZmlsbD0iIzAwMzlhNiIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE2Ny44IDE5MS43IDEyOC4yIDE2MmwtMzkuNSAzMCAxNC43LTQ4LjhMNjQgMTEzLjFsNDguNy0uNUwxMjcuOCA2NGwxNS41IDQ4LjUgNDguNy4xLTM5LjIgMzAuNHoiLz48cGF0aCBmaWxsPSIjZDUyYjFlIiBkPSJNMCAyNTZoNzY4djI1NkgweiIvPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImNsLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMCAwaDcwOC43djcwOC43SDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXBhdGg9InVybCgjY2wtc3F1YXJlLWEpIiB0cmFuc2Zvcm09InNjYWxlKC43MjIpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMzU0LjMgMEgxMDYzdjM1NC4zSDM1NC4zeiIvPjxwYXRoIGZpbGw9IiMwMDM5YTYiIGQ9Ik0wIDBoMzU0LjN2MzU0LjNIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMjMyLjMgMjY1LjMtNTUtNDEuMS01NC41IDQxLjUgMjAuMy02Ny41LTU0LjUtNDEuNyA2Ny40LS42IDIxLTY3LjMgMjEuMyA2Ny4yaDY3LjVMMjExLjQgMTk4eiIvPjxwYXRoIGZpbGw9IiNkNTJiMWUiIGQ9Ik0wIDM1NC4zaDEwNjN2MzU0LjRIMHoiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iY2wtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNjbC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0ibTAgMjU2IDI1NC41LTUxLjNMNTEyIDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjMDA1MmI0IiBkPSJNMCAwaDI1Nmw1Mi43IDEzMi44TDI1NiAyNTZIMHoiLz48cGF0aCBmaWxsPSIjZWVlIiBkPSJNMjU2IDBoMjU2djI1NkgyNTZ6TTE1Mi40IDg5bDE2LjYgNTFoNTMuNmwtNDMuNCAzMS42IDE2LjYgNTEtNDMuNC0zMS41LTQzLjQgMzEuNSAxNi42LTUxTDgyLjIgMTQwaDUzLjZ6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagClProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Chile. */
export function FlagCl({ height = 24, variant = "icon", alt = "Chile", style, ...props }: FlagClProps) {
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

export default FlagCl;
