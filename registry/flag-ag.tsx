// Flag of Antigua and Barbuda, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImFnLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tNzkuNyAwSDYwM3Y1MTJILTc5Ljd6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXBhdGg9InVybCgjYWctYSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDc0Ljcpc2NhbGUoLjkzNzUpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNLTc5LjcgMEg2MDN2NTEySC03OS43eiIvPjxwYXRoIGZpbGw9IiMwMDAwMDEiIGQ9Ik0tNzkuNiAwSDYwM3YyMDQuOEgtNzkuN3oiLz48cGF0aCBmaWxsPSIjMDA3MmM2IiBkPSJNMjEuMyAyMDMuMmg0ODB2MTEyaC00ODB6Ii8+PHBhdGggZmlsbD0iI2NlMTEyNiIgZD0iTTYwMyAuMVY1MTJIMjYxLjZMNjAzIDB6TS03OS43LjFWNTEyaDM0MS4zTC03OS43IDB6Ii8+PHBhdGggZmlsbD0iI2ZjZDExNiIgZD0iTTQ0MC40IDIwMy4zIDM2NCAxODRsNjQuOS00OS03OS43IDExLjQgNDEtNjkuNS03MC43IDQxTDMzMi4zIDM3bC00Ny45IDYzLjgtMTkuMy03NC0yMS43IDc2LjMtNDcuOC02NSAxMy43IDgzLjJMMTM4LjUgNzhsNDEgNjkuNS03Ny40LTEyLjUgNjMuOCA0Ny44TDg2IDIwMy4zeiIvPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImFnLXNxdWFyZS1hIj48cGF0aCBmaWxsPSIjMjVmZjAxIiBkPSJNMTA5IDQ3LjZoNDY0Ljh2NDY0LjlIMTA5eiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1wYXRoPSJ1cmwoI2FnLXNxdWFyZS1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEyMCAtNTIuNClzY2FsZSgxLjEwMTQpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCA0Ny42aDY5M1Y1MTJIMHoiLz48cGF0aCBmaWxsPSIjMDAwMDAxIiBkPSJNMTA5IDQ3LjZoNDY0Ljh2MTg2LjFIMTA5eiIvPjxwYXRoIGZpbGw9IiMwMDcyYzYiIGQ9Ik0xMjguMyAyMzIuMWg0MzUuOHYxMDMuNUgxMjguM3oiLz48cGF0aCBmaWxsPSIjY2UxMTI2IiBkPSJNNjkyLjUgNDkuMnY0NjMuM0gzNDd6bS02OTEuMyAwdjQ2My4zaDM0NS43eiIvPjxwYXRoIGZpbGw9IiNmY2QxMTYiIGQ9Im01MDguOCAyMzIuMi02OS4zLTE3LjYgNTktNDQuNC03Mi41IDEwLjMgMzcuMy02My02NC4xIDM3LjIgMTEuMy03My41LTQzLjQgNTgtMTcuNi02Ny4zLTE5LjYgNjkuMy00My40LTU5IDEyLjQgNzUuNi02NC4xLTM5LjMgMzcuMiA2My03MC4zLTExLjMgNTcuOSA0My40LTcyLjQgMTguNnoiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iYWctcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNhZy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzMzMyIgZD0iTTAgLjRoNTEybC0zNCAyMjlIMzZ6Ii8+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0ibTM2Ny4zIDIwNS4zLTEwOS43IDE5LjQtMTEyLjktMTkuNCA0NS41LTIxLjMtMjQuMi00NCA0OS4zIDkuNCA2LjMtNDkuOSAzNC40IDM2LjcgMzQuNC0zNi42IDYuMyA1MEwzNDYgMTQwbC0yNC4yIDQ0eiIvPjxwYXRoIGZpbGw9IiMwMDUyYjQiIGQ9Ik0yNS42IDIwNS4zaDQ2Ni44TDI1NyA0MzkuNXoiLz48cGF0aCBmaWxsPSIjZWVlIiBkPSJNMzQgMzA3LjRoNDQ2TDI1NiA1MTEuNnoiLz48cGF0aCBmaWxsPSIjYTIwMDFkIiBkPSJtMCA1MTEuNiAyNTYgLjRMMCAuNHptMjU2IC40IDI1Ni0uNFYweiIvPjwvZz48L3N2Zz4K";

export type FlagAgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Antigua and Barbuda. */
export function FlagAg({ height = 24, variant = "icon", alt = "Antigua and Barbuda", style, ...props }: FlagAgProps) {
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

export default FlagAg;
