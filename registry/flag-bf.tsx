// Flag of Burkina Faso, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiNkZTAwMDAiIGQ9Ik02NDAgNDc5LjZILjRWMEg2NDB6Ii8+PHBhdGggZmlsbD0iIzM1YTEwMCIgZD0iTTYzOS42IDQ4MEgwVjI0MC4yaDYzOS42eiIvPjxwYXRoIGZpbGw9IiNmZmYzMDAiIGQ9Im0zMjAgMTYwIDE4IDU1LjNoNTguMWwtNDcgMzQuMSAxNy45IDU1LjMtNDctMzQuMS00NyAzNC4xIDE3LjktNTUuMy00Ny0zNC4xSDMwMnoiLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiNkZTAwMDAiIGQ9Ik01MTIgNTExLjZILjVWMEg1MTJ6Ii8+PHBhdGggZmlsbD0iIzM1YTEwMCIgZD0iTTUxMS44IDUxMkgwVjI1Ni4yaDUxMS43eiIvPjwvZz48cGF0aCBmaWxsPSIjZmZmMzAwIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Im0yNTYgMTcwLjcgMTkuMiA1OC45aDYyTDI4NyAyNjYuMWwxOS4yIDU4LjktNTAuMi0zNi40LTUwLjIgMzYuNCAxOS4yLTU4LjktNTAuMS0zNi41aDYyeiIvPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iYmYtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNiZi1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGg1MTJ2MjU2bC0yNTUuMiA0OEwwIDI1NnoiLz48cGF0aCBmaWxsPSIjNmRhNTQ0IiBkPSJNMCAyNTZoNTEydjI1NkgweiIvPjxwYXRoIGZpbGw9IiNmZmRhNDQiIGQ9Im0yNTYgMTY3IDE5LjMgNTkuNUgzMzhsLTUwLjYgMzYuOCAxOS4zIDU5LjVMMjU2IDI4NmwtNTAuNiAzNi44IDE5LjMtNTkuNS01MC42LTM2LjhoNjIuNnoiLz48L2c+PC9zdmc+Cg==";

export type FlagBfProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Burkina Faso. */
export function FlagBf({ height = 24, variant = "icon", alt = "Burkina Faso", style, ...props }: FlagBfProps) {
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

export default FlagBf;
