// Flag of Caribbean Netherlands, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjMjE0NjhiIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDY0MHYzMjBIMHoiLz48cGF0aCBmaWxsPSIjYWUxYzI4IiBkPSJNMCAwaDY0MHYxNjBIMHoiLz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjMjE0NjhiIiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDUxMnYzNDEuM0gweiIvPjxwYXRoIGZpbGw9IiNhZTFjMjgiIGQ9Ik0wIDBoNTEydjE3MC43SDB6Ii8+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iYnEtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNicS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTExMy43IDExOS44IDI3NiAwaDIzNnYzMS43TDMwNiAyODkuNSAzMS42IDUxMkgwVjI3NnoiLz48cGF0aCBmaWxsPSIjZmZkYTQ0IiBkPSJNMCAwdjI3NkwyNzYgMHoiLz48cGF0aCBmaWxsPSIjMDA1MmI0IiBkPSJNNTEyIDMxLjcgMzEuNyA1MTJINTEyeiIvPjxwYXRoIGZpbGw9IiMzMzMiIGQ9Im0yNTUgMjQ1LjcgMjIuMS0xMi0yMi0xMmE3OCA3OCAwIDAgMC02NS02NWwtMTItMjItMTIgMjJhNzggNzggMCAwIDAtNjUgNjVsLTIyIDEyIDIyIDEyYTc4IDc4IDAgMCAwIDY1IDY1bDEyIDIyLjEgMTItMjJhNzggNzggMCAwIDAgNjUtNjV6bS03NyAzMi42YTQ0LjUgNDQuNSAwIDEgMSAwLTg5IDQ0LjUgNDQuNSAwIDAgMSAwIDg5Ii8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0ibTE3OCAyMDAuMyA5LjcgMTYuN0gyMDdsLTkuNiAxNi43IDkuNiAxNi43aC0xOS4zbC05LjYgMTYuNy05LjctMTYuN2gtMTkuMmw5LjYtMTYuNy05LjYtMTYuN2gxOS4yeiIvPjwvZz48L3N2Zz4K";

export type FlagBqProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Caribbean Netherlands. */
export function FlagBq({ height = 24, variant = "icon", alt = "Caribbean Netherlands", style, ...props }: FlagBqProps) {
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

export default FlagBq;
