// Flag of Tunisia, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZTcwMDEzIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMzIwIDExOS4yYTEgMSAwIDAgMC0xIDI0MC4zIDEgMSAwIDAgMCAxLTI0MC4zTTM5MiAyOTNhOTAgOTAgMCAxIDEgMC0xMDcgNzIgNzIgMCAxIDAgMCAxMDdtLTQuNy0yMS43LTM3LjQtMTIuMS0yMy4xIDMxLjh2LTM5LjNsLTM3LjQtMTIuMiAzNy40LTEyLjJWMTg4bDIzLjEgMzEuOCAzNy40LTEyLjEtMjMuMSAzMS44eiIvPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZTcwMDEzIiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjU2IDEzNWExIDEgMCAwIDAtMSAyNDAgMSAxIDAgMCAwIDAtMjQxem03MiAxNzRhOTAgOTAgMCAxIDEgMC0xMDcgNzIgNzIgMCAxIDAgMCAxMDdtLTQuNy0yMS43LTM3LjQtMTIuMS0yMy4xIDMxLjh2LTM5LjNsLTM3LjMtMTIuMiAzNy4zLTEyLjJ2LTM5LjRsMjMuMSAzMS45IDM3LjQtMTIuMS0yMy4xIDMxLjh6Ii8+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0idG4tcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCN0bi1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGg1MTJ2NTEySDB6Ii8+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIxMjMiIGZpbGw9IiNlZWUiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMjUxIDE2N2E4OSA4OSAwIDEgMCA2NyAxNTMgNzIgNzIgMCAwIDEtMzQgOCA3MiA3MiAwIDEgMSAzNC0xMzYgODkgODkgMCAwIDAtNjctMjVtMjAgNDJ2MzZsLTM0IDExIDM0IDExdjM2bDIxLTI5IDM0IDExLTIxLTI5IDIxLTI5LTM0IDExeiIvPjwvZz48L3N2Zz4K";

export type FlagTnProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Tunisia. */
export function FlagTn({ height = 24, variant = "icon", alt = "Tunisia", style, ...props }: FlagTnProps) {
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

export default FlagTn;
