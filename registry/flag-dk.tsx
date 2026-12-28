// Flag of Denmark, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjYzgxMDJlIiBkPSJNMCAwaDY0MC4xdjQ4MEgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yMDUuNyAwaDY4LjZ2NDgwaC02OC42eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDIwNS43aDY0MC4xdjY4LjZIMHoiLz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjYzgxMDJlIiBkPSJNMCAwaDUxMi4xdjUxMkgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNDQgMGg3My4xdjUxMkgxNDR6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMjE5LjRoNTEyLjF2NzMuMkgweiIvPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZGstcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNkay1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGgxMzMuNmwzMi43IDIwLjMgMzQtMjAuM0g1MTJ2MjIyLjZMNDkxLjQgMjU2bDIwLjYgMzMuNFY1MTJIMjAwLjNsLTMxLjctMjAuNC0zNSAyMC40SDBWMjg5LjRsMjkuNC0zM0wwIDIyMi43eiIvPjxwYXRoIGZpbGw9IiNlZWUiIGQ9Ik0xMzMuNiAwdjIyMi42SDB2NjYuOGgxMzMuNlY1MTJoNjYuN1YyODkuNEg1MTJ2LTY2LjhIMjAwLjNWMHoiLz48L2c+PC9zdmc+Cg==";

export type FlagDkProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Denmark. */
export function FlagDk({ height = 24, variant = "icon", alt = "Denmark", style, ...props }: FlagDkProps) {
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

export default FlagDk;
