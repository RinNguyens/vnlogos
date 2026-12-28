// Flag of Sudan, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InNkLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0wIDBoNjgyLjd2NTEySDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2Utd2lkdGg9IjFwdCIgY2xpcC1wYXRoPSJ1cmwoI3NkLWEpIiB0cmFuc2Zvcm09InNjYWxlKC45Mzc1KSI+PHBhdGggZmlsbD0iIzAwMDAwMSIgZD0iTTAgMzQxLjNoMTAyNFY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAxNzAuNmgxMDI0djE3MC43SDB6Ii8+PHBhdGggZmlsbD0icmVkIiBkPSJNMCAwaDEwMjQuOHYxNzAuN0gweiIvPjxwYXRoIGZpbGw9IiMwMDlhMDAiIGQ9Ik0wIDB2NTEybDM0MS4zLTI1NnoiLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9InNkLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMCAwaDQ5NnY0OTZIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0IiBjbGlwLXBhdGg9InVybCgjc2Qtc3F1YXJlLWEpIiB0cmFuc2Zvcm09InNjYWxlKDEuMDMyMSkiPjxwYXRoIGZpbGw9IiMwMDAwMDEiIGQ9Ik0wIDMzMC43aDk5Mi4xdjE2NS40SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMTY1LjNoOTkyLjF2MTY1LjRIMHoiLz48cGF0aCBmaWxsPSJyZWQiIGQ9Ik0wIDBoOTkyLjl2MTY1LjRIMHoiLz48cGF0aCBmaWxsPSIjMDA5YTAwIiBkPSJNMCAwdjQ5NmwzMzAuNy0yNDh6Ii8+PC9nPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ic2Qtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNzZC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTQzLjYgMTA5LjQgNTEyIDE0NC43djIyMi42TDQzLjggMzk3LjJ6Ii8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGg1MTJ2MTQ0LjdIMTExeiIvPjxwYXRoIGZpbGw9IiMzMzMiIGQ9Ik0xMTEgMzY3LjNoNDAxVjUxMkgweiIvPjxwYXRoIGZpbGw9IiM0OTZlMmQiIGQ9Ik0wIDB2NTEybDI1Ni0yNTZ6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagSdProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Sudan. */
export function FlagSd({ height = 24, variant = "icon", alt = "Sudan", style, ...props }: FlagSdProps) {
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

export default FlagSd;
