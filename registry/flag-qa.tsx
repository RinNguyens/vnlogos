// Flag of Qatar, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjOGQxYjNkIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwdjQ4MGgxNTguNGw5Ny44LTI2LjctOTcuOC0yNi42IDk3LjctMjYuNy05Ny43LTI2LjcgOTcuNy0yNi42LTk3LjctMjYuNyA5Ny44LTI2LjctOTcuOC0yNi42IDk3LjctMjYuNy05Ny43LTI2LjcgOTcuNy0yNi42LTk3LjctMjYuNyA5Ny44LTI2LjctOTcuOC0yNi42TDI1Ni4xIDgwbC05Ny43LTI2LjcgOTcuOC0yNi42TDE1OC4zIDB6Ii8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjOGQxYjNkIiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwdjUxMmgxMTNsMTA0LjItMjguNEwxMTMgNDU1bDEwNC4yLTI4LjRMMTEzIDM5OC4ybDEwNC4yLTI4LjRMMTEzIDM0MS4zIDIxNy4yIDMxMyAxMTMgMjg0LjQgMjE3LjIgMjU2IDExMyAyMjcuNiAyMTcuMiAxOTkgMTEzIDE3MC43bDEwNC4yLTI4LjVMMTEzIDExMy44bDEwNC4yLTI4LjVMMTEzIDU3bDEwNC4yLTI4LjRMMTEzIDB6Ii8+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0icWEtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNxYS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgMGgxNzNsNjEgMjU1LjhMMTczLjQgNTEySDB6Ii8+PHBhdGggZmlsbD0iIzc1MWE0NiIgZD0ibTE3MyAwLTcyLjcgMzAuOEwxNzYgNjNsLTc1LjcgMzIuMiA3NS43IDMyLjEtNzUuNyAzMi4yIDc1LjcgMzIuMS03NS43IDMyLjEgNzUuNyAzMi4yLTc1LjcgMzIuMiA3NS43IDMyLjEtNzUuNyAzMi4yIDc1LjcgMzIuMS03NS43IDMyLjIgNzUuNyAzMi4xLTc1LjcgMzIuMiA3My4xIDMxSDUxMlYweiIvPjwvZz48L3N2Zz4K";

export type FlagQaProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Qatar. */
export function FlagQa({ height = 24, variant = "icon", alt = "Qatar", style, ...props }: FlagQaProps) {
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

export default FlagQa;
