// Flag of Timor-Leste, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InRsLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0wIDBoNjgyLjd2NTEySDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXBhdGg9InVybCgjdGwtYSkiIHRyYW5zZm9ybT0ic2NhbGUoLjkzNzUpIj48cGF0aCBmaWxsPSIjY2IwMDBmIiBkPSJNMCAwaDEwMzEuMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZjhjMDBjIiBkPSJNMCAwYzMuMiAwIDUxMiAyNTYuNyA1MTIgMjU2LjdMMCA1MTJ6Ii8+PHBhdGggZmlsbD0iIzAwMDAwMSIgZD0iTTAgMGMyLjEgMCAzNDAuNiAyNTYuNyAzNDAuNiAyNTYuN0wwIDUxMnoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTg3LjcgMjk4LjIgMTI3IDI4NC43bC0zMSA1Mi44LTUtNTkuNy02MC43LTEzLjMgNTQuOS0yNC45LTMuMy01OS4zIDQwLjIgNDMuNCA1NS40LTI1LjMtMjguOSA1NCAzOS4yIDQ1Ljh6Ii8+PC9nPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9InRsLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMCAwaDQ5NnY0OTZIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCN0bC1zcXVhcmUtYSkiIHRyYW5zZm9ybT0ic2NhbGUoMS4wMzIxKSI+PHBhdGggZmlsbD0iI2NiMDAwZiIgZD0iTTAgMGg5OTl2NDk2SDB6Ii8+PHBhdGggZmlsbD0iI2Y4YzAwYyIgZD0iTTAgMGMzLjEgMCA0OTYgMjQ4LjcgNDk2IDI0OC43TDAgNDk2LjF6Ii8+PHBhdGggZmlsbD0iIzAwMDAwMSIgZD0iTTAgMGMyIDAgMzMwIDI0OC43IDMzMCAyNDguN0wwIDQ5Ni4xeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0xODEuOSAyODguOS01OS0xM0w5MyAzMjdsLTUtNTcuOC01OC44LTEzIDUzLjEtMjQtMy4yLTU3LjUgMzkgNDIgNTMuNi0yNC40LTI4IDUyLjIgMzggNDQuNHoiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0idGwtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCN0bC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0ibTAgMCAyMTQgMjUxLjhMMCA1MTJsNDE4LTI1NnoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNNTEyIDBIMGwzNjcuMyAyNTZMMCA1MTJoNTEyeiIvPjxwYXRoIGZpbGw9IiMzMzMiIGQ9Ik0wIDB2NTEybDI1Ni0yNTZ6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0ibTcxIDE5Ny40IDM5IDM2LjggNDctMjUuNi0yMyA0OC40IDM5IDM2LjktNTMuMi03LTIzIDQ4LjUtOS45LTUyLjctNTMuMi03IDQ3LjEtMjUuNnoiLz48L2c+PC9zdmc+Cg==";

export type FlagTlProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Timor-Leste. */
export function FlagTl({ height = 24, variant = "icon", alt = "Timor-Leste", style, ...props }: FlagTlProps) {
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

export default FlagTl;
