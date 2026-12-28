// Flag of Thailand, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiNmNGY1ZjgiIGQ9Ik0wIDBoNjQwdjQ4MEgweiIvPjxwYXRoIGZpbGw9IiMyZDJhNGEiIGQ9Ik0wIDE2Mi41aDY0MHYxNjBIMHoiLz48cGF0aCBmaWxsPSIjYTUxOTMxIiBkPSJNMCAwaDY0MHY4Mi41SDB6bTAgNDAwaDY0MHY4MEgweiIvPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiNmNGY1ZjgiIGQ9Ik0wIDBoNTEydjUxMkgweiIvPjxwYXRoIGZpbGw9IiMyZDJhNGEiIGQ9Ik0wIDE3My40aDUxMlYzNDRIMHoiLz48cGF0aCBmaWxsPSIjYTUxOTMxIiBkPSJNMCAwaDUxMnY4OEgwem0wIDQyNi43aDUxMlY1MTJIMHoiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0idGgtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCN0aC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGg1MTJ2ODlsLTc5LjIgMTYzLjdMNTEyIDQyM3Y4OUgwdi04OWw4Mi43LTE2OS42TDAgODl6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgODloNTEydjc4bC00Mi42IDkxLjJMNTEyIDM0NXY3OEgwdi03OGw0MC05Mi41TDAgMTY3eiIvPjxwYXRoIGZpbGw9IiMwMDUyYjQiIGQ9Ik0wIDE2N2g1MTJ2MTc4SDB6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagThProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Thailand. */
export function FlagTh({ height = 24, variant = "icon", alt = "Thailand", style, ...props }: FlagThProps) {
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

export default FlagTh;
