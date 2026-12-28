// Flag of Basque Country, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjRDUyQjFFIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjMDA5QjQ4IiBkPSJNMCAwaDUzLjFsMTMzLjQgMTAwLjEgMTMzLjUgMTAwTDU4Ni45IDBINjQwdjM5LjlsLTEzMy40IDEwMEwzNzMuMiAyNDAgNjQwIDQ0MC4yVjQ4MGgtNTMuMUw0NTMuNSAzODAgMzIwIDI3OS45IDUzLjEgNDgwSDB2LTM5LjhsMTMzLjQtMTAwLjFMMjY2LjggMjQwIDAgMzkuOXYtMjB6Ii8+PHBhdGggZmlsbD0iI0ZGRiIgZD0iTTI4OC4xIDBoNjMuOHYyMDguMUg2NDB2NjMuOEgzNTEuOVY0ODBoLTYzLjhWMjcxLjlIMHYtNjMuOGgyODguMXYtMTA0eiIvPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZDUyYjFlIiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjMDA5YjQ4IiBkPSJNMCAwaDQyLjVsMTA2LjcgMTA2LjdMMjU2IDIxMy40IDQ2OS41IDBINTEydjQyLjVMNDA1LjMgMTQ5LjIgMjk4LjYgMjU2IDUxMiA0NjkuNVY1MTJoLTQyLjVMMzYyLjggNDA1LjMgMjU2IDI5OC42IDQyLjUgNTEySDB2LTQyLjVsMTA2LjctMTA2LjdMMjEzLjQgMjU2IDAgNDIuNVYyMS4zeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yMjEuOSAwaDY4LjJ2MjIxLjlINTEydjY4LjJIMjkwLjFWNTEyaC02OC4yVjI5MC4xSDB2LTY4LjJoMjIxLjl2LTExMXoiLz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZXMtcHYtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNlcy1wdi1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgNDcuMiA0Ny4yIDBoMTc1LjRMMjU2IDI3LjMgMjg5LjQgMEg0NjVsNDcgNDcuM3YxNzUuM2wtMjQuMiAzNS4yIDI0LjIgMzEuNnYxNzUuNEw0NjQuOCA1MTJIMjg5LjRsLTMyLTI2LjQtMzQuOCAyNi40SDQ3LjJMMCA0NjQuOFYyODkuNEwyNSAyNTcgMCAyMjIuNnoiLz48cGF0aCBmaWxsPSIjNDk2ZTJkIiBkPSJNMCAwdjQ3LjJMMjA4LjggMjU2IDAgNDY0LjhWNTEyaDQ3LjJMMjU2IDMwMy4yIDQ2NC44IDUxMkg1MTJ2LTQ3LjJMMzAzLjIgMjU2IDUxMiA0Ny4zVjBoLTQ3TDI1NiAyMDguOCA0Ny4yIDB6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTIyMi42IDB2MjIyLjZIMHY2Ni44aDIyMi42VjUxMmg2Ni44VjI4OS40SDUxMnYtNjYuOEgyODkuNFYweiIvPjwvZz48L3N2Zz4K";

export type FlagEsPvProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Basque Country. */
export function FlagEsPv({ height = 24, variant = "icon", alt = "Basque Country", style, ...props }: FlagEsPvProps) {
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

export default FlagEsPv;
