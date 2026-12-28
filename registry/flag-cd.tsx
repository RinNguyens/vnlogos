// Flag of Congo - Kinshasa, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjMDA3ZmZmIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjZjdkNjE4IiBkPSJNMjguOCA5Nkg5NmwyMC44LTY3LjJMMTM3LjYgOTZoNjcuMmwtNTQuNCA0MS42IDIwLjggNjcuMi01NC40LTQxLjYtNTQuNCA0MS42IDIwLjgtNjcuMnpNNjAwIDAgMCAzNjB2MTIwaDQwbDYwMC0zNjBWMHoiLz48cGF0aCBmaWxsPSIjY2UxMDIxIiBkPSJNNjQwIDAgMCAzODR2OTZMNjQwIDk2eiIvPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImNkLXNxdWFyZS1hIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMC04OGg2MDB2NjAwSDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgY2xpcC1wYXRoPSJ1cmwoI2NkLXNxdWFyZS1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCA3NS4xKXNjYWxlKC44NTMpIj48cGF0aCBmaWxsPSIjMDA3ZmZmIiBkPSJNMC04OGg4MDB2NjAwSDB6Ii8+PHBhdGggZmlsbD0iI2Y3ZDYxOCIgZD0iTTM2IDMyaDg0bDI2LTg0IDI2IDg0aDg0bC02OCA1MiAyNiA4NC02OC01Mi02OCA1MiAyNi04NHpNNzUwLTg4IDAgMzYydjE1MGg1MEw4MDAgNjJWLTg4eiIvPjxwYXRoIGZpbGw9IiNjZTEwMjEiIGQ9Ik04MDAtODggMCAzOTJ2MTIwTDgwMCAzMnoiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iY2Qtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNjZC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzMzOGFmMyIgZD0iTTAgMGg0MDEuOUw1MTIgMTEwLjNWNTEySDExMC4zTDAgNDAxLjl6Ii8+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0iTTQwMS45IDAgMCA0MDEuOVY0NDlsNjMgNjNoNDcuM0w1MTIgMTEwLjNWNjNMNDQ5IDB6Ii8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTQ0OSAwIDAgNDQ5djYzaDYzTDUxMiA2M1YweiIvPjxwYXRoIGZpbGw9IiNmZmRhNDQiIGQ9Im0xMzYuNCA3OCAxMy44IDQyLjRIMTk1bC0zNiAyNi4zIDEzLjcgNDIuNS0zNi4yLTI2LjMtMzYgMjYuMyAxMy43LTQyLjVMNzggMTIwLjRoNDQuN3oiLz48L2c+PC9zdmc+Cg==";

export type FlagCdProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Congo - Kinshasa. */
export function FlagCd({ height = 24, variant = "icon", alt = "Congo - Kinshasa", style, ...props }: FlagCdProps) {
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

export default FlagCd;
