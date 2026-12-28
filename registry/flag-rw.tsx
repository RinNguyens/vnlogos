// Flag of Rwanda, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+PHBhdGggZmlsbD0iIzIwNjAzZCIgZD0iTTAgMGg2NDB2NDgwSDB6Ii8+PHBhdGggZmlsbD0iI2ZhZDIwMSIgZD0iTTAgMGg2NDB2MzYwSDB6Ii8+PHBhdGggZmlsbD0iIzAwYTFkZSIgZD0iTTAgMGg2NDB2MjQwSDB6Ii8+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTExIDEyNS40KXNjYWxlKC42NjY2NykiPjxnIGlkPSJydy1iIj48cGF0aCBpZD0icnctYSIgZmlsbD0iI2U1YmUwMSIgZD0iTTExNi4xIDAgMzUuNyA0LjdsNzYuNCAyNS40LTc4LjgtMTYuM0wxMDAuNiA1OGwtNzItMzYuMkw4MiA4Mi4xIDIxLjkgMjguNmwzNi4yIDcyLTQ0LjMtNjcuM0wzMCAxMTIgNC43IDM1LjcgMCAxMTYuMS0xLTF6Ii8+PHVzZSB4bGluazpocmVmPSIjcnctYSIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdHJhbnNmb3JtPSJzY2FsZSgxIC0xKSIvPjwvZz48dXNlIHhsaW5rOmhyZWY9IiNydy1iIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InNjYWxlKC0xIDEpIi8+PGNpcmNsZSByPSIzNC4zIiBmaWxsPSIjZTViZTAxIiBzdHJva2U9IiMwMGExZGUiIHN0cm9rZS13aWR0aD0iMy40Ii8+PC9nPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+PHBhdGggZmlsbD0iIzIwNjAzZCIgZD0iTTAgMGg1MTJ2NTEySDB6Ii8+PHBhdGggZmlsbD0iI2ZhZDIwMSIgZD0iTTAgMGg1MTJ2Mzg0SDB6Ii8+PHBhdGggZmlsbD0iIzAwYTFkZSIgZD0iTTAgMGg1MTJ2MjU2SDB6Ii8+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzc0LjQgMTMzLjgpc2NhbGUoLjcxMTEpIj48ZyBpZD0icnctc3F1YXJlLWIiPjxwYXRoIGlkPSJydy1zcXVhcmUtYSIgZmlsbD0iI2U1YmUwMSIgZD0iTTExNi4xIDAgMzUuNyA0LjdsNzYuNCAyNS40LTc4LjgtMTYuM0wxMDAuNiA1OGwtNzItMzYuMkw4MiA4Mi4xIDIxLjkgMjguNmwzNi4yIDcyLTQ0LjMtNjcuM0wzMCAxMTIgNC43IDM1LjcgMCAxMTYuMS0xLTF6Ii8+PHVzZSB4bGluazpocmVmPSIjcnctc3F1YXJlLWEiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0ic2NhbGUoMSAtMSkiLz48L2c+PHVzZSB4bGluazpocmVmPSIjcnctc3F1YXJlLWIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0ic2NhbGUoLTEgMSkiLz48Y2lyY2xlIHI9IjM0LjMiIGZpbGw9IiNlNWJlMDEiIHN0cm9rZT0iIzAwYTFkZSIgc3Ryb2tlLXdpZHRoPSIzLjQiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0icnctcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNydy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzQ5NmUyZCIgZD0ibTAgMzc4LjUgMjU0LjEtMjIuMUw1MTIgMzc4LjVWNTEySDB6Ii8+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0ibTAgMjU2LjEgMjU1LTMwLjMgMjU3IDMwLjN2MTIyLjRIMHoiLz48cGF0aCBmaWxsPSIjMzM4YWYzIiBkPSJNMCAwaDUxMnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjZmZkYTQ0IiBkPSJtMjg5LjQgMTUwIDMxLjMgMTQuNkwzMDQgMTk1bDM0LTYuNSA0LjMgMzQuMyAyMy42LTI1LjIgMjMuNyAyNS4yIDQuMy0zNC4zIDM0IDYuNS0xNi43LTMwLjMgMzEuMi0xNC43LTMxLjItMTQuNyAxNi42LTMwLjMtMzQgNi41LTQuMi0zNC4zLTIzLjcgMjUuMy0yMy42LTI1LjMtNC4zIDM0LjMtMzQtNi41IDE2LjcgMzAuM3oiLz48L2c+PC9zdmc+Cg==";

export type FlagRwProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Rwanda. */
export function FlagRw({ height = 24, variant = "icon", alt = "Rwanda", style, ...props }: FlagRwProps) {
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

export default FlagRw;
