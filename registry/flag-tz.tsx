// Flag of Tanzania, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InR6LWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0xMCAwaDE2MHYxMjBIMTB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2Utd2lkdGg9IjFwdCIgY2xpcC1wYXRoPSJ1cmwoI3R6LWEpIiB0cmFuc2Zvcm09Im1hdHJpeCg0IDAgMCA0IC00MCAwKSI+PHBhdGggZmlsbD0iIzA5ZiIgZD0iTTAgMGgxODB2MTIwSDB6Ii8+PHBhdGggZmlsbD0iIzA5MCIgZD0iTTAgMGgxODBMMCAxMjB6Ii8+PHBhdGggZmlsbD0iIzAwMDAwMSIgZD0iTTAgMTIwaDQwbDE0MC05NVYwaC00MEwwIDk1eiIvPjxwYXRoIGZpbGw9IiNmZjAiIGQ9Ik0wIDkxLjUgMTM3LjIgMGgxMy41TDAgMTAwLjV6TTI5LjMgMTIwIDE4MCAxOS41djlMNDIuOCAxMjB6Ii8+PC9nPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9InR6LXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMTAyLjkgMGg0OTZ2NDk2SDEwM3oiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBjbGlwLXBhdGg9InVybCgjdHotc3F1YXJlLWEpIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTA2LjIpc2NhbGUoMS4wMzIxKSI+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2Utd2lkdGg9IjFwdCI+PHBhdGggZmlsbD0iIzA5ZiIgZD0iTTAgMGg3NDQuMXY0OTZIMHoiLz48cGF0aCBmaWxsPSIjMDkwIiBkPSJNMCAwaDc0NC4xTDAgNDk2eiIvPjxwYXRoIGZpbGw9IiMwMDAwMDEiIGQ9Ik0wIDQ5NmgxNjUuNEw3NDQgMTAzLjRWMEg1NzguN0wwIDM5Mi43djEwMy40eiIvPjxwYXRoIGZpbGw9IiNmZjAiIGQ9Ik0wIDM3OCA1NjcgMGg1NkwwIDQxNS4zdi0zNy4yem0xMjEuMSAxMTggNjIzLTQxNS4zVjExOEwxNzcgNDk2eiIvPjwvZz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0idHotcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCN0ei1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0iTTM5OSAwIDAgMzk5djQ1bDY4IDY4aDQ1bDM5OS0zOTlWNjhMNDQ0IDB6Ii8+PHBhdGggZmlsbD0iIzMzMyIgZD0iTTQ0NCAwIDAgNDQ0djY4aDY4TDUxMiA2OFYweiIvPjxwYXRoIGZpbGw9IiMzMzhhZjMiIGQ9Im0xMTMgNTEyIDM5OS0zOTl2Mzk5eiIvPjxwYXRoIGZpbGw9IiM2ZGE1NDQiIGQ9Ik0wIDM5OVYwaDM5OXoiLz48L2c+PC9zdmc+Cg==";

export type FlagTzProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Tanzania. */
export function FlagTz({ height = 24, variant = "icon", alt = "Tanzania", style, ...props }: FlagTzProps) {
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

export default FlagTz;
