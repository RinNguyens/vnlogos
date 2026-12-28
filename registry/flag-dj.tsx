// Flag of Djibouti, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImRqLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tNDAgMGg2ODIuN3Y1MTJILTQweiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1wYXRoPSJ1cmwoI2RqLWEpIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzNy41KXNjYWxlKC45NCkiPjxwYXRoIGZpbGw9IiMwYzAiIGQ9Ik0tNDAgMGg3Njh2NTEySC00MHoiLz48cGF0aCBmaWxsPSIjNjlmIiBkPSJNLTQwIDBoNzY4djI1NkgtNDB6Ii8+PHBhdGggZmlsbD0iI2ZmZmVmZSIgZD0ibS00MCAwIDM4Mi43IDI1NS43TC00MCA1MTF6Ii8+PHBhdGggZmlsbD0icmVkIiBkPSJNMTE5LjggMjkyIDg5IDI3MGwtMzAuNyAyMi40TDY5LjcgMjU2bC0zMC42LTIyLjUgMzcuOS0uMyAxMS43LTM2LjMgMTIgMzYuMmgzNy45bC0zMC41IDIyLjcgMTEuNyAzNi40eiIvPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImRqLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNNTUuNCAwSDc2NHY3MDguN0g1NS40eiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1wYXRoPSJ1cmwoI2RqLXNxdWFyZS1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTQwKXNjYWxlKC43MjIpIj48cGF0aCBmaWxsPSIjMGMwIiBkPSJNMCAwaDEwNjN2NzA4LjdIMHoiLz48cGF0aCBmaWxsPSIjNjlmIiBkPSJNMCAwaDEwNjN2MzU0LjNIMHoiLz48cGF0aCBmaWxsPSIjZmZmZWZlIiBkPSJtMCAwIDUyOS43IDM1My45TDAgNzA3LjN6Ii8+PHBhdGggZmlsbD0icmVkIiBkPSJtMjIxLjIgNDA0LjMtNDIuNy0zMC44LTQyLjQgMzEgMTUuOC01MC4zLTQyLjQtMzEuMiA1Mi40LS40IDE2LjMtNTAuMiAxNi42IDUwIDUyLjQuMi00Mi4xIDMxLjR6Ii8+PC9nPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZGotcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNkai1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzMzOGFmMyIgZD0iTTAgMGg1MTJ2MjU2bC0xNTMuMiAzNS43TDIxMCAyNTZ6Ii8+PHBhdGggZmlsbD0iIzZkYTU0NCIgZD0iTTIxMCAyNTZoMzAydjI1NkgweiIvPjxwYXRoIGZpbGw9IiNlZWUiIGQ9Ik0wIDB2NTEybDI1Ni0yNTZ6Ii8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0ibTEwMy42IDE4OS4yIDE2LjYgNTFoNTMuNmwtNDMuNCAzMS42IDE2LjYgNTEtNDMuNC0zMS41LTQzLjQgMzEuNSAxNi42LTUxLTQzLjQtMzEuNkg4N3oiLz48L2c+PC9zdmc+Cg==";

export type FlagDjProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Djibouti. */
export function FlagDj({ height = 24, variant = "icon", alt = "Djibouti", style, ...props }: FlagDjProps) {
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

export default FlagDj;
