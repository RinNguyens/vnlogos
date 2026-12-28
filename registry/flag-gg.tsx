// Flag of Guernsey, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGg2NDB2NDgwSDB6Ii8+PHBhdGggZmlsbD0iI2U4MTEyZCIgZD0iTTI1NiAwaDEyOHY0ODBIMjU2eiIvPjxwYXRoIGZpbGw9IiNlODExMmQiIGQ9Ik0wIDE3Nmg2NDB2MTI4SDB6Ii8+PHBhdGggaWQ9ImdnLWEiIGZpbGw9IiNmOWRkMTYiIGQ9Im0xMTAgMjg2LjcgMjMuMy0yMy40aDIxMHYtNDYuNmgtMjEwTDExMCAxOTMuM3oiLz48dXNlIHhsaW5rOmhyZWY9IiNnZy1hIiB3aWR0aD0iMzYiIGhlaWdodD0iMjQiIHRyYW5zZm9ybT0icm90YXRlKDkwIDMyMCAyNDApIi8+PHVzZSB4bGluazpocmVmPSIjZ2ctYSIgd2lkdGg9IjM2IiBoZWlnaHQ9IjI0IiB0cmFuc2Zvcm09InJvdGF0ZSgtOTAgMzIwIDI0MCkiLz48dXNlIHhsaW5rOmhyZWY9IiNnZy1hIiB3aWR0aD0iMzYiIGhlaWdodD0iMjQiIHRyYW5zZm9ybT0icm90YXRlKDE4MCAzMjAgMjQwKSIvPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGg1MTJ2NTEySDB6Ii8+PHBhdGggZmlsbD0iI2U4MTEyZCIgZD0iTTE5MiAwaDEyOHY1MTJIMTkyeiIvPjxwYXRoIGZpbGw9IiNlODExMmQiIGQ9Ik0wIDE4Ny43aDUxMnYxMzYuNkgweiIvPjxwYXRoIGlkPSJnZy1zcXVhcmUtYSIgZmlsbD0iI2Y5ZGQxNiIgZD0ibTQ2IDMwNS44IDIzLjMtMjVoMjEwdi00OS43aC0yMTBMNDYgMjA2LjJ6Ii8+PHVzZSB4bGluazpocmVmPSIjZ2ctc3F1YXJlLWEiIHdpZHRoPSIzNiIgaGVpZ2h0PSIyNCIgdHJhbnNmb3JtPSJtYXRyaXgoMCAxLjA2NjY3IC0uOTM3NSAwIDQ5NiAtMTcpIi8+PHVzZSB4bGluazpocmVmPSIjZ2ctc3F1YXJlLWEiIHdpZHRoPSIzNiIgaGVpZ2h0PSIyNCIgdHJhbnNmb3JtPSJtYXRyaXgoMCAtMS4wNjY2NyAuOTM3NSAwIDE2IDUyOSkiLz48dXNlIHhsaW5rOmhyZWY9IiNnZy1zcXVhcmUtYSIgd2lkdGg9IjM2IiBoZWlnaHQ9IjI0IiB0cmFuc2Zvcm09InJvdGF0ZSgxODAgMjU2IDI1NikiLz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZ2ctcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNnZy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgMGgyMjIuNmwzMSAyMy40TDI4OS40IDBINTEydjIyMi42bC0yMS41IDMxIDIxLjUgMzUuOFY1MTJIMjg5LjRsLTM0LjItMjAuNS0zMi42IDIwLjVIMFYyODkuNGwyMi43LTMyLjZMMCAyMjIuNnoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMjIyLjYgMHYyMjIuNkgwdjY2LjhoMjIyLjZWNTEyaDY2LjhWMjg5LjRINTEydi02Ni44SDI4OS40VjB6Ii8+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0ibTMyOC4zIDI2NyAxNi43IDExLjN2LTQ0LjdMMzI4LjMgMjQ1aC02MS4ydi02MS4ybDExLjItMTYuOGgtNDQuNmwxMS4yIDE2Ljh2NjEuMWgtNjEuMkwxNjcgMjMzLjZ2NDQuN2wxNi43LTExLjNoNjEuMnY2MS4zbC0xMS4yIDE2LjZoNDQuNkwyNjcgMzI4LjNWMjY3eiIvPjwvZz48L3N2Zz4K";

export type FlagGgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Guernsey. */
export function FlagGg({ height = 24, variant = "icon", alt = "Guernsey", style, ...props }: FlagGgProps) {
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

export default FlagGg;
