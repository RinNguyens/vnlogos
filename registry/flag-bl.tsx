// Flag of St. Barthélemy, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjMDAwMDkxIiBkPSJNMCAwaDIxMy4zdjQ4MEgweiIvPjxwYXRoIGZpbGw9IiNlMTAwMGYiIGQ9Ik00MjYuNyAwSDY0MHY0ODBINDI2Ljd6Ii8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0Ij48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjMDAyNjdmIiBkPSJNMCAwaDE3MC43djUxMkgweiIvPjxwYXRoIGZpbGw9IiNmMzE4MzAiIGQ9Ik0zNDEuMyAwSDUxMnY1MTJIMzQxLjN6Ii8+PC9nPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iYmwtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNibC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgMGg1MTJ2NTEySDB6Ii8+PHBhdGggZmlsbD0iI2FjYWJiMSIgZD0iTTE2NyAxNzhhMjggMjggMCAwIDAtMjggMjhINTVhMjggMjggMCAwIDAgMjggMjggMjggMjggMCAwIDAgMjggMjggMjggMjggMCAwIDAgMjggMjhoMjM0YTI4IDI4IDAgMCAwIDI4LTI4IDI4IDI4IDAgMCAwIDI4LTI4IDI4IDI4IDAgMCAwIDI4LTI4aC04NGEyOCAyOCAwIDAgMC0yOC0yOHoiLz48cGF0aCBmaWxsPSIjZmZkYTQ0IiBkPSJNMTIzIDM1N2g0NHY0NGgtNDR6bTIyMiAwaDQ0djQ0aC00NHptLTE3OCAxMWgxNzh2NDRIMTY3em02Ny0yNjh2MzMuNUwyMjMgMTQ1bC0xMi02di0xN2gtNDR2NTZsODkgMTQgODktMTR2LTU2aC00NHYxN2wtMTIgNi0xMS0xMS41VjEwMHoiLz48cGF0aCBmaWxsPSIjMDA1MmI0IiBkPSJNMTY3IDE3OHYxMTJjMCA2OCA4OSA4OC41IDg5IDg4LjVzODktMjAuNCA4OS04OC41VjE3OHoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMTY3IDIyMi4xaDE3OHY2OUgxNjd6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagBlProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of St. Barthélemy. */
export function FlagBl({ height = 24, variant = "icon", alt = "St. Barthélemy", style, ...props }: FlagBlProps) {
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

export default FlagBl;
