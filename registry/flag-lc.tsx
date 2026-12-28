// Flag of St. Lucia, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiM2NWNmZmYiIGQ9Ik0wIDBoNjQwdjQ4MEgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0zMTguOSA0MiAxNjIuNyAzOTUuMy0zMjIuNi45eiIvPjxwYXRoIGZpbGw9IiMwMDAwMDEiIGQ9Im0zMTkgOTYuNSAxNDAuOCAzNDAtMjc5IC44eiIvPjxwYXRoIGZpbGw9IiNmZmNlMDAiIGQ9Im0zMTguOSAyNDAuMSAxNjIuNyAxOTcuNi0zMjIuNi41eiIvPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiM2NWNmZmYiIGQ9Ik0wIDBoNTEydjUxMkgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0yNTQuOCA0NC44IDE3My41IDQyMS42LTM0NCAxTDI1NC43IDQ0Ljh6Ii8+PHBhdGggZmlsbD0iIzAwMDAwMSIgZD0ibTI1NSAxMDMgMTUwIDM2Mi42LTI5Ny41Ljh6Ii8+PHBhdGggZmlsbD0iI2ZmY2UwMCIgZD0ibTI1NC44IDI1Ni4xIDE3My41IDIxMC44LTM0NCAuNXoiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ibGMtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNsYy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzMzOGFmMyIgZD0iTTAgMGg1MTJ2NTEySDB6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTE2MS40IDM0NWgxODkuMkwyNTYgMTIyLjR6Ii8+PHBhdGggZmlsbD0iIzMzMyIgZD0iTTE5NC4zIDMyMi44IDI1NiAxODIuNGw2MS43IDE0MC40eiIvPjxwYXRoIGZpbGw9IiNmZmRhNDQiIGQ9Ik0xNjEuNCAzNDVoMTg5LjJMMjU2IDI1NnoiLz48L2c+PC9zdmc+Cg==";

export type FlagLcProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of St. Lucia. */
export function FlagLc({ height = 24, variant = "icon", alt = "St. Lucia", style, ...props }: FlagLcProps) {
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

export default FlagLc;
