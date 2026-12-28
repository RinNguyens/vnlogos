// Flag of Trinidad and Tobago, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjZTAwMDAwIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik00NjMuNyA0ODAgMCAxdjQ3OC44ek0xNzYuMyAwIDY0MCA0NzlWLjJ6Ii8+PHBhdGggZmlsbD0iIzAwMDAwMSIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMjcuNy4yaDExOC42bDQ2OC4yIDQ3OS4zSDQ5Mi4yeiIvPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDUxMnY1MTJIMHoiIHN0eWxlPSJ3aWR0aDowIi8+PGcgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBmaWxsPSIjZTAwMDAwIiBkPSJNMzcxIDUxMiAwIDF2NTEwLjd6TTE0MSAwbDM3MSA1MTFWLjJ6Ii8+PHBhdGggZmlsbD0iIzAwMDAwMSIgZD0iTTIyLjIuMmg5NC45bDM3NC41IDUxMS4zaC05Ny45eiIvPjwvZz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0idHQtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCN0dC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMTEwLjIgMTEwLjIgMEg1MTJ2NDAxLjhMNDAxLjggNTEySDB6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTExMC4yIDBINjNMMCA2M3Y0Ny4yTDQwMS44IDUxMkg0NDlsNjMtNjN2LTQ3LjJ6Ii8+PHBhdGggZmlsbD0iIzMzMyIgZD0iTTUxMiA1MTJ2LTYzTDYzIDBIMHY2M2w0NDkgNDQ5eiIvPjwvZz48L3N2Zz4K";

export type FlagTtProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Trinidad and Tobago. */
export function FlagTt({ height = 24, variant = "icon", alt = "Trinidad and Tobago", style, ...props }: FlagTtProps) {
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

export default FlagTt;
