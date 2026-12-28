// Flag of Benin, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImJqLWEiPjxwYXRoIGZpbGw9ImdyYXkiIGQ9Ik02Ny42LTE1NGg2NjZ2NjY2aC02NjZ6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgY2xpcC1wYXRoPSJ1cmwoI2JqLWEpIiB0cmFuc2Zvcm09Im1hdHJpeCguOTYxIDAgMCAuNzIwNyAtNjUgMTExKSI+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2Utd2lkdGg9IjFwdCI+PHBhdGggZmlsbD0iIzMxOTQwMCIgZD0iTTAtMTU0aDMzM3Y2NjZIMHoiLz48cGF0aCBmaWxsPSIjZmZkNjAwIiBkPSJNMzMzLTE1NGg2NjZ2MzMzSDMzM3oiLz48cGF0aCBmaWxsPSIjZGUyMTEwIiBkPSJNMzMzIDE3OWg2NjZ2MzMzSDMzM3oiLz48L2c+PC9nPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImJqLXNxdWFyZS1hIj48cGF0aCBmaWxsPSJncmF5IiBkPSJNNjcuNi0xNTRoNjY2djY2NmgtNjY2eiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGNsaXAtcGF0aD0idXJsKCNiai1zcXVhcmUtYSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC01MiAxMTguNClzY2FsZSguNzY4OCkiPjxnIGZpbGwtcnVsZT0iZXZlbm9kZCIgc3Ryb2tlLXdpZHRoPSIxcHQiPjxwYXRoIGZpbGw9IiMzMTk0MDAiIGQ9Ik0wLTE1NGgzMzN2NjY2SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZDYwMCIgZD0iTTMzMy0xNTRoNjY2djMzM0gzMzN6Ii8+PHBhdGggZmlsbD0iI2RlMjExMCIgZD0iTTMzMyAxNzloNjY2djMzM0gzMzN6Ii8+PC9nPjwvZz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iYmotcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNiai1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzZkYTU0NCIgZD0iTTAgMGgxODkuMmw1NCAyNTcuNi01NCAyNTQuNEgweiIvPjxwYXRoIGZpbGw9IiNmZmRhNDQiIGQ9Ik0xODkuMiAwSDUxMnYyNTZsLTE1OSA1My41TDE4OS4xIDI1NnoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMTg5LjIgMjU2SDUxMnYyNTZIMTg5LjJ6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagBjProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Benin. */
export function FlagBj({ height = 24, variant = "icon", alt = "Benin", style, ...props }: FlagBjProps) {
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

export default FlagBj;
