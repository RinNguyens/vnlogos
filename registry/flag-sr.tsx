// Flag of Suriname, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjMzc3ZTNmIiBkPSJNLjEgMGg2NDB2NDgwSC4xeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0uMSA5Nmg2NDB2Mjg4SC4xeiIvPjxwYXRoIGZpbGw9IiNiNDBhMmQiIGQ9Ik0uMSAxNDRoNjQwdjE5MkguMXoiLz48cGF0aCBmaWxsPSIjZWNjODFkIiBkPSJtMzIwIDE1My4yIDU2LjQgMTczLjYtMTQ3LjctMTA3LjNoMTgyLjZMMjYzLjYgMzI2Ljh6Ii8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjMzc3ZTNmIiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAxMDIuNGg1MTJ2MzA3LjJIMHoiLz48cGF0aCBmaWxsPSIjYjQwYTJkIiBkPSJNMCAxNTMuNmg1MTJ2MjA0LjhIMHoiLz48cGF0aCBmaWxsPSIjZWNjODFkIiBkPSJtMjU1LjkgMTYzLjQgNjAuMiAxODUuMi0xNTcuNi0xMTQuNWgxOTQuOEwxOTUuNyAzNDguNnoiLz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ic3Itcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNzci1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzZkYTU0NCIgZD0iTTAgMGg1MTJ2MTExLjNsLTg1LjMgMTQzLjFMNTEyIDQwMC43VjUxMkgwVjQwMC43bDg3LTE0OUwwIDExMS4zeiIvPjxwYXRoIGZpbGw9IiNlZWUiIGQ9Ik0wIDExMS4zaDUxMlYxNjdsLTQxIDg0LjcgNDEgOTMuM3Y1NS43SDBWMzQ1bDQ0LjItODYuNkwwIDE2N3oiLz48cGF0aCBmaWxsPSIjYTIwMDFkIiBkPSJNMCAxNjdoNTEydjE3OEgweiIvPjxwYXRoIGZpbGw9IiNmZmRhNDQiIGQ9Im0yNTYgMTY3IDIyLjEgNjhoNzEuNWwtNTcuOCA0MiAyMiA2OC01Ny44LTQyLTU3LjkgNDIgMjIuMS02OC01Ny44LTQyaDcxLjV6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagSrProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Suriname. */
export function FlagSr({ height = 24, variant = "icon", alt = "Suriname", style, ...props }: FlagSrProps) {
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

export default FlagSr;
