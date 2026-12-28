// Flag of South Africa, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InphLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tNzEuOSAwaDY4Mi43djUxMkgtNzEuOXoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBjbGlwLXBhdGg9InVybCgjemEtYSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDY3LjQpc2NhbGUoLjkzNzQ4KSI+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2Utd2lkdGg9IjFwdCI+PHBhdGggZmlsbD0iIzAwMDAwMSIgZD0iTS03MS45IDQwNy44VjEwNC40TDE1NCAyNTYuMXoiLz48cGF0aCBmaWxsPSIjMDAwYzhhIiBkPSJtODIuMiA1MTIuMSAyNTMuNi0xNzAuNkg2OTZWNTEySDgyLjJ6Ii8+PHBhdGggZmlsbD0iI2UxMzkyZCIgZD0iTTY2IDBoNjMwdjE3MC44SDMzNS43UzY5LjMtMS43IDY2IDAiLz48cGF0aCBmaWxsPSIjZmZiOTE1IiBkPSJNLTcxLjkgNjR2NDAuNEwxNTQgMjU2LTcyIDQwNy44djQwLjNsMjg0LjUtMTkyeiIvPjxwYXRoIGZpbGw9IiMwMDc4NDciIGQ9Ik0tNzEuOSA2NFYwaDk1bDMwMS4yIDIwNGgzNzEuOHYxMDQuMkgzMjQuM0wyMyA1MTJoLTk0Ljl2LTYzLjlsMjg0LjQtMTkyTC03MS44IDY0eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yMyAwaDU5LjJsMjUzLjYgMTcwLjdINjk2VjIwNEgzMjQuM3ptMCA1MTIuMWg1OS4ybDI1My42LTE3MC42SDY5NnYtMzMuMkgzMjQuM0wyMyA1MTJ6Ii8+PC9nPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9InphLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNNzAuMSAwaDQ5OS42djQ5OS42SDcwLjF6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgY2xpcC1wYXRoPSJ1cmwoI3phLXNxdWFyZS1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTcxLjkpc2NhbGUoMS4wMjQ4KSI+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2Utd2lkdGg9IjFwdCI+PHBhdGggZmlsbD0iIzAwMDAwMSIgZD0iTTAgMzk3Ljl2LTI5NmwyMjAuNCAxNDcuOXoiLz48cGF0aCBmaWxsPSIjMDAwYzhhIiBkPSJtMTUwLjQgNDk5LjcgMjQ3LjQtMTY2LjVoMzUxLjZ2MTY2LjV6Ii8+PHBhdGggZmlsbD0iI2UxMzkyZCIgZD0iTTEzNC41IDBoNjE1djE2Ni42SDM5Ny43UzEzNy44LTEuNiAxMzQuNSAwIi8+PHBhdGggZmlsbD0iI2ZmYjkxNSIgZD0iTTAgNjIuNXYzOS4zbDIyMC40IDE0OEwwIDM5Ny44djM5LjRsMjc3LjYtMTg3LjR6Ii8+PHBhdGggZmlsbD0iIzAwNzg0NyIgZD0iTTAgNjIuNVYwaDkyLjZsMjk0IDE5OWgzNjIuOHYxMDEuN0gzODYuNmwtMjk0IDE5OC45SDB2LTYyLjRsMjc3LjYtMTg3LjR6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTkyLjYgMGg1Ny44bDI0Ny40IDE2Ni42aDM1MS42VjE5OUgzODYuNnptMCA0OTkuN2g1Ny44bDI0Ny40LTE2Ni41aDM1MS42di0zMi40SDM4Ni42eiIvPjwvZz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iemEtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCN6YS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0ibTAgMCAxOTIgMjU2TDAgNTEyaDQ3bDQ2NS0xODl2LTM0bC0zMi0zMyAzMi0zM3YtMzRMNDcgMFoiLz48cGF0aCBmaWxsPSIjMzMzIiBkPSJNMCAxNDJ2MjI4bDE0MC0xMTR6Ii8+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0iTTE5MiAyNTYgMCA5NXY0N2wxMTQgMTE0TDAgMzcwdjQ3eiIvPjxwYXRoIGZpbGw9IiM2ZGE1NDQiIGQ9Ik01MTIgMjIzSDIyM0wwIDB2OTRsMTYxIDE2MkwwIDQxOHY5NGwyMjMtMjIzaDI4OXoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNNTEyIDBINDdsMTg5IDE4OWgyNzZ6Ii8+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTUxMiA1MTJINDdsMTg5LTE4OWgyNzZ6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagZaProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of South Africa. */
export function FlagZa({ height = 24, variant = "icon", alt = "South Africa", style, ...props }: FlagZaProps) {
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

export default FlagZa;
