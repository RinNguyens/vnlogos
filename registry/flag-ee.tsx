// Flag of Estonia, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjMTc5MWZmIiBkPSJNMCAwaDY0MHYxNjBIMHoiLz48cGF0aCBmaWxsPSIjMDAwMDAxIiBkPSJNMCAxNjBoNjQwdjE2MEgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDMyMGg2NDB2MTYwSDB6Ii8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjMTc5MWZmIiBkPSJNMCAwaDUxMnYxNzAuN0gweiIvPjxwYXRoIGZpbGw9IiMwMDAwMDEiIGQ9Ik0wIDE3MC43aDUxMnYxNzAuNkgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDM0MS4zaDUxMlY1MTJIMHoiLz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZWUtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNlZS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzMzMyIgZD0ibTAgMTY3IDI1NC42LTM2LjZMNTEyIDE2Ni45djE3OGwtMjU0LjYgMzYuNEwwIDM0NC45eiIvPjxwYXRoIGZpbGw9IiMwMDUyYjQiIGQ9Ik0wIDBoNTEydjE2Ni45SDB6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgMzQ0LjloNTEyVjUxMkgweiIvPjwvZz48L3N2Zz4K";

export type FlagEeProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Estonia. */
export function FlagEe({ height = 24, variant = "icon", alt = "Estonia", style, ...props }: FlagEeProps) {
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

export default FlagEe;
