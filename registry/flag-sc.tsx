// Flag of Seychelles, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDY0MHY0ODBIMFoiLz48cGF0aCBmaWxsPSIjZDkyMjIzIiBkPSJNMCA0ODBWMGg2NDB2MTYweiIvPjxwYXRoIGZpbGw9IiNmY2Q5NTUiIGQ9Ik0wIDQ4MFYwaDQyNi43eiIvPjxwYXRoIGZpbGw9IiMwMDNkODgiIGQ9Ik0wIDQ4MFYwaDIxMy4zeiIvPjxwYXRoIGZpbGw9IiMwMDdhMzkiIGQ9Im0wIDQ4MCA2NDAtMTYwdjE2MHoiLz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDUxMnY1MTJIMFoiLz48cGF0aCBmaWxsPSIjZDkyMjIzIiBkPSJNMCA1MTJWMGg1MTJ2MTcwLjd6Ii8+PHBhdGggZmlsbD0iI2ZjZDk1NSIgZD0iTTAgNTEyVjBoMzQxLjN6Ii8+PHBhdGggZmlsbD0iIzAwM2Q4OCIgZD0iTTAgNTEyVjBoMTcwLjd6Ii8+PHBhdGggZmlsbD0iIzAwN2EzOSIgZD0ibTAgNTEyIDUxMi0xNzAuN1Y1MTJaIi8+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ic2Mtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNzYy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMHYzMzJsMTUwLjktMTM4LjVMMjI1LjIgMHoiLz48cGF0aCBmaWxsPSIjZmZkYTQ0IiBkPSJNMjczLjEgMjUzLjMgNTEyIDBIMjI1LjJMMCAzMzJ2ODAuMnoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNNTEyIDAgMCA0MTIuMnY1MC40TDI3Ny45IDM5MCA1MTIgMjU2eiIvPjxwYXRoIGZpbGw9IiNlZWUiIGQ9Ik0wIDQ2Mi42IDUxMiAyNTZ2MTMzLjVsLTIyMy45IDc4LjhMMCA0ODguNHoiLz48cGF0aCBmaWxsPSIjNmRhNTQ0IiBkPSJtNTEyIDM4OS41LTUxMiA5OVY1MTJoNTEyeiIvPjwvZz48L3N2Zz4K";

export type FlagScProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Seychelles. */
export function FlagSc({ height = 24, variant = "icon", alt = "Seychelles", style, ...props }: FlagScProps) {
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

export default FlagSc;
