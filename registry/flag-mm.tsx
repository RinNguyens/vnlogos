// Flag of Myanmar (Burma), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+PHBhdGggZmlsbD0iI2ZlY2IwMCIgZD0iTTAgMGg2NDB2NDgwSDB6Ii8+PHBhdGggZmlsbD0iIzM0YjIzMyIgZD0iTTAgMTYwaDY0MHYzMjBIMHoiLz48cGF0aCBmaWxsPSIjZWEyODM5IiBkPSJNMCAzMjBoNjQwdjE2MEgweiIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMyMCAyNTYuOSlzY2FsZSgxNzYuODc5OTkpIj48cGF0aCBpZD0ibW0tYSIgZmlsbD0iI2ZmZiIgZD0ibTAtMSAuMyAxaC0uNnoiLz48dXNlIHhsaW5rOmhyZWY9IiNtbS1hIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgtMTQ0KSIvPjx1c2UgeGxpbms6aHJlZj0iI21tLWEiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0icm90YXRlKC03MikiLz48dXNlIHhsaW5rOmhyZWY9IiNtbS1hIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSg3MikiLz48dXNlIHhsaW5rOmhyZWY9IiNtbS1hIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgxNDQpIi8+PC9nPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+PHBhdGggZmlsbD0iI2ZlY2IwMCIgZD0iTTAgMGg1MTJ2NTEySDB6Ii8+PHBhdGggZmlsbD0iIzM0YjIzMyIgZD0iTTAgMTcwLjdoNTEyVjUxMkgweiIvPjxwYXRoIGZpbGw9IiNlYTI4MzkiIGQ9Ik0wIDM0MS4zaDUxMlY1MTJIMHoiLz48cGF0aCBpZD0ibW0tc3F1YXJlLWEiIGZpbGw9IiNmZmYiIHN0cm9rZS13aWR0aD0iMTg4LjciIGQ9Ik0zMTIuNiAyNzRIMTk5LjRMMjU2IDg1LjNaIi8+PHVzZSB4bGluazpocmVmPSIjbW0tc3F1YXJlLWEiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0icm90YXRlKC0xNDQgMjU2IDI3NCkiLz48dXNlIHhsaW5rOmhyZWY9IiNtbS1zcXVhcmUtYSIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdHJhbnNmb3JtPSJyb3RhdGUoLTcyIDI1NiAyNzQpIi8+PHVzZSB4bGluazpocmVmPSIjbW0tc3F1YXJlLWEiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0icm90YXRlKDcyIDI1NiAyNzQpIi8+PHVzZSB4bGluazpocmVmPSIjbW0tc3F1YXJlLWEiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0icm90YXRlKDE0NCAyNTYgMjc0KSIvPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ibW0tcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNtbS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzZkYTU0NCIgZD0ibTAgMTY3IDI1My44LTE5LjNMNTEyIDE2N3YxNzhsLTI1NC45IDMyLjNMMCAzNDV6Ii8+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0iTTAgMGg1MTJ2MTY3SDB6Ii8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMzQ1aDUxMnYxNjdIMHoiLz48cGF0aCBmaWxsPSIjZWVlIiBkPSJNNDMxLjUgMjE2LjVoLTEzNEwyNTYgODlsLTQxLjQgMTI3LjZoLTEzNGwxMDguMyA3OC44TDE0Ny41IDQyMyAyNTYgMzQ1bDEwOC41IDc4LTQxLjQtMTI3LjZ6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagMmProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Myanmar (Burma). */
export function FlagMm({ height = 24, variant = "icon", alt = "Myanmar (Burma)", style, ...props }: FlagMmProps) {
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

export default FlagMm;
