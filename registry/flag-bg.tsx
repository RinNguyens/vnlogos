// Flag of Bulgaria, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDY0MHYxNjBIMHoiLz48cGF0aCBmaWxsPSIjMDA5NjZlIiBkPSJNMCAxNjBoNjQwdjE2MEgweiIvPjxwYXRoIGZpbGw9IiNkNjI2MTIiIGQ9Ik0wIDMyMGg2NDB2MTYwSDB6Ii8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDUxMnYxNzAuN0gweiIvPjxwYXRoIGZpbGw9IiMwMDk2NmUiIGQ9Ik0wIDE3MC43aDUxMnYxNzAuNkgweiIvPjxwYXRoIGZpbGw9IiNkNjI2MTIiIGQ9Ik0wIDM0MS4zaDUxMlY1MTJIMHoiLz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iYmctcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNiZy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzQ5NmUyZCIgZD0ibTAgMTY2LjkgMjU4LTMxLjcgMjU0IDMxLjd2MTc4bC0yNTEuNCA0MS4zTDAgMzQ0Ljl6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgMGg1MTJ2MTY2LjlIMHoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMCAzNDQuOWg1MTJWNTEySDB6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagBgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Bulgaria. */
export function FlagBg({ height = 24, variant = "icon", alt = "Bulgaria", style, ...props }: FlagBgProps) {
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

export default FlagBg;
