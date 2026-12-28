// Flag of Central African Republic, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImNmLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tMTIuNCAzMmg2NDB2NDgwaC02NDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXBhdGg9InVybCgjY2YtYSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEyLjQgLTMyKSI+PHBhdGggZmlsbD0iIzAwZiIgZD0iTS01MiAzMmg3MTkuM3YxMTlILTUyeiIvPjxwYXRoIGZpbGw9IiNmZjAiIGQ9Ik0tNTIgMzkxLjZoNzE5LjNWNTEySC01MnoiLz48cGF0aCBmaWxsPSIjMDA5YTAwIiBkPSJNLTUyIDI3MS4zaDcxOS4zdjEyMC4zSC01MnoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNLTUyIDE1MWg3MTkuM3YxMjAuM0gtNTJ6Ii8+PHBhdGggZmlsbD0icmVkIiBkPSJNMjQ3LjcgMzIuNWgxMTkuOVY1MTJIMjQ3Ljd6Ii8+PHBhdGggZmlsbD0iI2ZmMCIgZD0ibTk5LjMgMTM3LjctMzEuNS0yMS44LTMxLjMgMjJMNDcuNCAxMDEgMTYuOSA3OGwzOC4yLTEgMTIuNS0zNi4zTDgwLjMgNzdsMzguMS43TDg4LjIgMTAxIi8+PC9nPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImNmLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCNjZi1zcXVhcmUtYSkiPjxwYXRoIGZpbGw9IiMwMGYiIGQ9Ik0tNTItLjVoNzY4djEyN0gtNTJ6Ii8+PHBhdGggZmlsbD0iI2ZmMCIgZD0iTS01MiAzODMuNWg3NjhWNTEySC01MnoiLz48cGF0aCBmaWxsPSIjMDA5YTAwIiBkPSJNLTUyIDI1NWg3Njh2MTI4LjVILTUyeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0tNTIgMTI2LjVoNzY4VjI1NUgtNTJ6Ii8+PHBhdGggZmlsbD0icmVkIiBkPSJNMjY4IDBoMTI4djUxMkgyNjh6Ii8+PHBhdGggZmlsbD0iI2ZmMCIgZD0iTTEwOS41IDExMi4zIDc1LjkgODkuMWwtMzMuNCAyMy40IDExLjYtMzkuMi0zMi41LTI0LjYgNDAuNy0xTDc1LjcgOC44bDEzLjUgMzguNiA0MC44LjhMOTcuNiA3MyIvPjwvZz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iY2Ytcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNjZi1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0ibTAgMzc4LjQgMjUyLjktMjguOEw1MTIgMzc4LjRWNTEySDMyMi44TDI1NiA0ODFsLTY2LjggMzFIMHoiLz48cGF0aCBmaWxsPSIjNmRhNTQ0IiBkPSJtMCAyNTYgMjQ5LjgtMjhMNTEyIDI1NnYxMjIuNEgweiIvPjxwYXRoIGZpbGw9IiNlZWUiIGQ9Im0wIDEzMy42IDI1NS4zLTI4LjNMNTEyIDEzMy42VjI1NkgweiIvPjxwYXRoIGZpbGw9IiMwMDUyYjQiIGQ9Ik0wIDBoMTg5LjJMMjU2IDMwbDY2LjgtMzBINTEydjEzMy42SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0ibTEzNy43IDU1LjcgNi45IDIxLjJIMTY3TDE0OC45IDkwbDYuOSAyMS4zLTE4LjEtMTMuMS0xOCAxMy4xIDYuOC0yMS4zLTE4LTEzaDIyLjN6Ii8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTE4OS4yIDBoMTMzLjZ2NTEySDE4OS4yeiIvPjwvZz48L3N2Zz4K";

export type FlagCfProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Central African Republic. */
export function FlagCf({ height = 24, variant = "icon", alt = "Central African Republic", style, ...props }: FlagCfProps) {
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

export default FlagCf;
