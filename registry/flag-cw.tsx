// Flag of Curaçao, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+PGRlZnM+PGNsaXBQYXRoIGlkPSJjdy1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMCAwaDY4Mi43djUxMkgweiIvPjwvY2xpcFBhdGg+PHBhdGggaWQ9ImN3LWIiIGQ9Im0wLTEgLjIuN0gxTC4zIDBsLjIuN0wwIC40bC0uNi40LjItLjctLjUtLjRoLjd6Ii8+PC9kZWZzPjxnIGNsaXAtcGF0aD0idXJsKCNjdy1hKSIgdHJhbnNmb3JtPSJzY2FsZSguOTQpIj48cGF0aCBmaWxsPSIjMDAyYjdmIiBkPSJNMCAwaDc2OHY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZjllODE0IiBkPSJNMCAzMjBoNzY4djY0SDB6Ii8+PHVzZSB4bGluazpocmVmPSIjY3ctYiIgd2lkdGg9IjEzNTAwIiBoZWlnaHQ9IjkwMDAiIHg9IjIiIHk9IjIiIGZpbGw9IiNmZmYiIHRyYW5zZm9ybT0ic2NhbGUoNDIuNjcpIi8+PHVzZSB4bGluazpocmVmPSIjY3ctYiIgd2lkdGg9IjEzNTAwIiBoZWlnaHQ9IjkwMDAiIHg9IjMiIHk9IjMiIGZpbGw9IiNmZmYiIHRyYW5zZm9ybT0ic2NhbGUoNTYuOSkiLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+PGRlZnM+PGNsaXBQYXRoIGlkPSJjdy1zcXVhcmUtYSI+PHBhdGggZmlsbC1vcGFjaXR5PSIuNyIgZD0iTTAgMGg5MDAwdjkwMDBIMHoiLz48L2NsaXBQYXRoPjxwYXRoIGlkPSJjdy1zcXVhcmUtYiIgZD0ibTAtMSAuMi43SDFMLjMgMGwuMi43TDAgLjRsLS42LjQuMi0uNy0uNS0uNGguN3oiLz48L2RlZnM+PGcgY2xpcC1wYXRoPSJ1cmwoI2N3LXNxdWFyZS1hKSIgdHJhbnNmb3JtPSJzY2FsZSguMDU3KSI+PHBhdGggZmlsbD0iIzAwMmI3ZiIgZD0iTTAgMGgxMzUwMHY5MDAwSDB6Ii8+PHBhdGggZmlsbD0iI2Y5ZTgxNCIgZD0iTTAgNTYyNWgxMzUwMHYxMTI1SDB6Ii8+PHVzZSB4bGluazpocmVmPSIjY3ctc3F1YXJlLWIiIHdpZHRoPSIxMzUwMCIgaGVpZ2h0PSI5MDAwIiB4PSIyIiB5PSIyIiBmaWxsPSIjZmZmIiB0cmFuc2Zvcm09InNjYWxlKDc1MCkiLz48dXNlIHhsaW5rOmhyZWY9IiNjdy1zcXVhcmUtYiIgd2lkdGg9IjEzNTAwIiBoZWlnaHQ9IjkwMDAiIHg9IjMiIHk9IjMiIGZpbGw9IiNmZmYiIHRyYW5zZm9ybT0ic2NhbGUoMTAwMCkiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iY3ctcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNjdy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMGg1MTJ2MzQyLjNsLTIyIDM0LjIgMjIgMzIuNXYxMDNIMFY0MDlsMjUuNC0zMUwwIDM0Mi4yeiIvPjxwYXRoIGZpbGw9IiNlZWUiIGQ9Im0xNzUuMiAxNjQuMiAxMy44IDQyLjVoNDQuN0wxOTcuNiAyMzNsMTMuOCA0Mi41LTM2LjItMjYuMy0zNi4xIDI2LjMgMTMuOC00Mi41LTM2LjItMjYuM2g0NC43em0tNzYuNy00NC41IDguMiAyNS41aDI2LjlMMTExLjkgMTYxbDguMyAyNS41LTIxLjctMTUuNy0yMS43IDE1LjdMODUgMTYxbC0yMS43LTE1LjdoMjYuOXoiLz48cGF0aCBmaWxsPSIjZmZkYTQ0IiBkPSJNMCAzNDIuM2g1MTJWNDA5SDB6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagCwProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Curaçao. */
export function FlagCw({ height = 24, variant = "icon", alt = "Curaçao", style, ...props }: FlagCwProps) {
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

export default FlagCw;
