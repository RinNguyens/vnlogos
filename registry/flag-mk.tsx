// Flag of North Macedonia, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZDIwMDAwIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjZmZlNjAwIiBkPSJNMCAwaDk2bDIyNCAyMzEuNEw1NDQgMGg5NkwwIDQ4MGg5NmwyMjQtMjMxLjRMNTQ0IDQ4MGg5NnptNjQwIDE5MnY5NkwwIDE5MnY5NnpNMjgwIDBsNDAgMjA1LjdMMzYwIDB6bTAgNDgwIDQwLTIwNS43TDM2MCA0ODB6Ii8+PGNpcmNsZSBjeD0iMzIwIiBjeT0iMjQwIiByPSI3Ny4xIiBmaWxsPSIjZmZlNjAwIiBzdHJva2U9IiNkMjAwMDAiIHN0cm9rZS13aWR0aD0iMTcuMSIvPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZDIwMDAwIiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZmZlNjAwIiBkPSJNMCAwaDg2LjhMMjU2IDI0Ni45IDQyNS4yIDBINTEyTDAgNTEyaDg2LjhMMjU2IDI2NS4xIDQyNS4yIDUxMkg1MTJ6bTUxMiAyMDQuOHYxMDIuNEwwIDIwNC44djEwMi40ek0yMDQuOCAwIDI1NiAyMTkuNCAzMDcuMiAwem0wIDUxMkwyNTYgMjkyLjYgMzA3LjIgNTEyeiIvPjxjaXJjbGUgY3g9IjI1NiIgY3k9IjI1NiIgcj0iODIuMyIgZmlsbD0iI2ZmZTYwMCIgc3Ryb2tlPSIjZDIwMDAwIiBzdHJva2Utd2lkdGg9IjE4LjMiLz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ibWstcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNtay1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0iTTAgMGg2OC4ybDg2IDMzLjZMMjE2LjUgMGg3OC44bDYxLjIgMzQuOEw0NDMuOCAwSDUxMnY2OC4zbC0zMS40IDg4IDMxLjQgNjAuMnY3OC44TDQ3Ny40IDM1NmwzNC42IDg3LjhWNTEyaC02OC4ybC03Ny0zNy4zLTcxLjMgMzcuM2gtNzguOGwtNjEtMzkuN0w2OC4yIDUxMkgwdi02OGw0MC4zLTg4LjJMMCAyOTUuNXYtNzguOEw0MC4zIDE1NyAwIDY4LjJ6Ii8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTI5NS41IDUxMmgxNDguM0wyNTYgMjU2em0tNzktNTEySDY4LjJMMjU2IDI1NnptLjIgNTEyTDI1NiAyNTYgNjguMiA1MTJ6TTAgMjE2LjcgMjU2IDI1NiAwIDY4LjJ6bTAgMjI3LjJMMjU2IDI1NiAwIDI5NS41ek01MTIgNjguMyAyNTYgMjU2bDI1Ni0zOS41ek00NDMuOCAwSDI5NS4zTDI1NiAyNTZ6TTUxMiA0NDMuOFYyOTUuM0wyNTYgMjU2eiIvPjxjaXJjbGUgY3g9IjI1NiIgY3k9IjI1NiIgcj0iODkiIGZpbGw9IiNkODAwMjciLz48Y2lyY2xlIGN4PSIyNTYiIGN5PSIyNTYiIHI9IjY2LjgiIGZpbGw9IiNmZmRhNDQiLz48L2c+PC9zdmc+Cg==";

export type FlagMkProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of North Macedonia. */
export function FlagMk({ height = 24, variant = "icon", alt = "North Macedonia", style, ...props }: FlagMkProps) {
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

export default FlagMk;
