// Flag of Laos, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImxhLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0wIDBoNjQwdjQ4MEgweiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1wYXRoPSJ1cmwoI2xhLWEpIj48cGF0aCBmaWxsPSIjY2UxMTI2IiBkPSJNLTQwIDBoNzIwdjQ4MEgtNDB6Ii8+PHBhdGggZmlsbD0iIzAwMjg2OCIgZD0iTS00MCAxMTkuM2g3MjB2MjQxLjRILTQweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik00MjMuNCAyNDBhMTAzLjQgMTAzLjQgMCAxIDEtMjA2LjggMCAxMDMuNCAxMDMuNCAwIDEgMSAyMDYuOCAwIi8+PC9nPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImxhLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMTc3LjIgMGg3MDguNnY3MDguN0gxNzcuMnoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCNsYS1zcXVhcmUtYSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xMjgpc2NhbGUoLjcyMjQ5KSI+PHBhdGggZmlsbD0iI2NlMTEyNiIgZD0iTTAgMGgxMDYzdjcwOC43SDB6Ii8+PHBhdGggZmlsbD0iIzAwMjg2OCIgZD0iTTAgMTc2aDEwNjN2MzU2LjZIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNjg0LjIgMzU0LjNhMTUyLjcgMTUyLjcgMCAxIDEtMzA1LjQgMCAxNTIuNyAxNTIuNyAwIDAgMSAzMDUuNCAwIi8+PC9nPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ibGEtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNsYS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGg1MTJ2MTQ0LjhsLTQ1LjggMTEzTDUxMiAzNjcuNFY1MTJIMFYzNjcuNGw0Ni4zLTExMS4xTDAgMTQ0Ljh6Ii8+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMTQ0LjhoNTEydjIyMi42SDB6Ii8+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2LjEiIHI9Ijg5IiBmaWxsPSIjZWVlIi8+PC9nPjwvc3ZnPgo=";

export type FlagLaProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Laos. */
export function FlagLa({ height = 24, variant = "icon", alt = "Laos", style, ...props }: FlagLaProps) {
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

export default FlagLa;
