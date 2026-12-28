// Flag of Tonga, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0Ij48cGF0aCBmaWxsPSIjYzEwMDAwIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyMDAuM0gweiIvPjxnIGZpbGw9IiNjMTAwMDAiPjxwYXRoIGQ9Ik0xMDIuOCAzMS4yaDM5Ljl2MTM5LjZoLTM5Ljh6Ii8+PHBhdGggZD0iTTE5Mi42IDgxdjQwSDUzVjgxeiIvPjwvZz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0Ij48cGF0aCBmaWxsPSIjYzEwMDAwIiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDIxOC4zdjE3NUgweiIvPjxnIGZpbGw9IiNjMTAwMDAiPjxwYXRoIGQ9Ik04OS44IDI3LjNoMzQuOHYxMjEuOUg4OS44eiIvPjxwYXRoIGQ9Ik0xNjguMiA3MC44djM0LjhINDYuM1Y3MC44eiIvPjwvZz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0idG8tcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCN0by1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMjU2IDI1NiAwaDI1NnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZWVlIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMTY3IDEzMy42di0zMy40aC0zMy40djMzLjRoLTMzLjRWMTY3aDMzLjR2MzMuM0gxNjdWMTY3aDMzLjN2LTMzLjR6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagToProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Tonga. */
export function FlagTo({ height = 24, variant = "icon", alt = "Tonga", style, ...props }: FlagToProps) {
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

export default FlagTo;
