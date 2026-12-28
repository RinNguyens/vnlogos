// Flag of Azerbaijan, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjM2Y5YzM1IiBkPSJNLjEgMGg2NDB2NDgwSC4xeiIvPjxwYXRoIGZpbGw9IiNlZDI5MzkiIGQ9Ik0uMSAwaDY0MHYzMjBILjF6Ii8+PHBhdGggZmlsbD0iIzAwYjllNCIgZD0iTS4xIDBoNjQwdjE2MEguMXoiLz48Y2lyY2xlIGN4PSIzMDQiIGN5PSIyNDAiIHI9IjcyIiBmaWxsPSIjZmZmIi8+PGNpcmNsZSBjeD0iMzIwIiBjeT0iMjQwIiByPSI2MCIgZmlsbD0iI2VkMjkzOSIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0zODQgMjAwIDcuNyAyMS41IDIwLjYtOS44LTkuOCAyMC43TDQyNCAyNDBsLTIxLjUgNy43IDkuOCAyMC42LTIwLjYtOS44TDM4NCAyODBsLTcuNy0yMS41LTIwLjYgOS44IDkuOC0yMC42TDM0NCAyNDBsMjEuNS03LjctOS44LTIwLjYgMjAuNiA5Ljh6Ii8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjM2Y5YzM1IiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZWQyOTM5IiBkPSJNMCAwaDUxMnYzNDEuM0gweiIvPjxwYXRoIGZpbGw9IiMwMGI5ZTQiIGQ9Ik0wIDBoNTEydjE3MC43SDB6Ii8+PGNpcmNsZSBjeD0iMjM4LjgiIGN5PSIyNTYiIHI9Ijc2LjgiIGZpbGw9IiNmZmYiLz48Y2lyY2xlIGN4PSIyNTUuOSIgY3k9IjI1NiIgcj0iNjQiIGZpbGw9IiNlZDI5MzkiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMzI0LjIgMjEzLjMgOC4xIDIzIDIyLTEwLjUtMTAuNCAyMiAyMyA4LjItMjMgOC4yIDEwLjQgMjItMjItMTAuNS04LjEgMjMtOC4yLTIzLTIyIDEwLjUgMTAuNS0yMi0yMy04LjIgMjMtOC4yLTEwLjUtMjIgMjIgMTAuNXoiLz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iYXotcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNhei1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0ibTAgMTY3IDI1Ni0zMiAyNTYgMzJ2MTc4bC0yNTYgMzJMMCAzNDVaIi8+PHBhdGggZmlsbD0iIzMzOGFmMyIgZD0iTTAgMGg1MTJ2MTY3SDBaIi8+PHBhdGggZmlsbD0iIzZkYTU0NCIgZD0iTTAgMzQ1aDUxMnYxNjdIMFoiLz48cGF0aCBmaWxsPSIjZWVlIiBkPSJNMjI5IDE2N2E4OSA4OSAwIDEgMCA2NyAxNTMgNzIgNzIgMCAwIDEtMzQgOCA3MiA3MiAwIDEgMSAzNC0xMzYgODkgODkgMCAwIDAtNjctMjVtODggMzktOSAyNy0yNi0xMiAxMiAyNS0yNyAxMCAyNyAxMC0xMiAyNSAyNi0xMiA5IDI3IDEwLTI3IDI2IDEyLTEzLTI1IDI3LTEwLTI3LTEwIDEzLTI1LTI2IDEyeiIvPjwvZz48L3N2Zz4K";

export type FlagAzProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Azerbaijan. */
export function FlagAz({ height = 24, variant = "icon", alt = "Azerbaijan", style, ...props }: FlagAzProps) {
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

export default FlagAz;
