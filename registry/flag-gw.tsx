// Flag of Guinea-Bissau, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+PHBhdGggZmlsbD0iI2NlMTEyNiIgZD0iTTAgMGgyMjB2NDgwSDB6Ii8+PHBhdGggZmlsbD0iI2ZjZDExNiIgZD0iTTIyMCAwaDQyMHYyNDBIMjIweiIvPjxwYXRoIGZpbGw9IiMwMDllNDkiIGQ9Ik0yMjAgMjQwaDQyMHYyNDBIMjIweiIvPjxnIGlkPSJndy1iIiB0cmFuc2Zvcm09Im1hdHJpeCg4MCAwIDAgODAgMTEwIDI0MCkiPjxwYXRoIGlkPSJndy1hIiBmaWxsPSIjMDAwMDAxIiBkPSJNMC0xdjFoLjUiIHRyYW5zZm9ybT0icm90YXRlKDE4IDAgLTEpIi8+PHVzZSB4bGluazpocmVmPSIjZ3ctYSIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdHJhbnNmb3JtPSJzY2FsZSgtMSAxKSIvPjwvZz48dXNlIHhsaW5rOmhyZWY9IiNndy1iIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSg3MiAxMTAgMjQwKSIvPjx1c2UgeGxpbms6aHJlZj0iI2d3LWIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0icm90YXRlKDE0NCAxMTAgMjQwKSIvPjx1c2UgeGxpbms6aHJlZj0iI2d3LWIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0icm90YXRlKC0xNDQgMTEwIDI0MCkiLz48dXNlIHhsaW5rOmhyZWY9IiNndy1iIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgtNzIgMTEwIDI0MCkiLz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+PHBhdGggZmlsbD0iI2NlMTEyNiIgZD0iTTAgMGgxNjB2NTEySDB6Ii8+PHBhdGggZmlsbD0iI2ZjZDExNiIgZD0iTTE2MCAwaDM1MnYyNTZIMTYweiIvPjxwYXRoIGZpbGw9IiMwMDllNDkiIGQ9Ik0xNjAgMjU2aDM1MnYyNTZIMTYweiIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKC00Ni4yIDcyLjgpc2NhbGUoLjc4ODYpIj48ZyBpZD0iZ3ctc3F1YXJlLWIiIHRyYW5zZm9ybT0ibWF0cml4KDgwIDAgMCA4MCAxNjAgMjQwKSI+PHBhdGggaWQ9Imd3LXNxdWFyZS1hIiBmaWxsPSIjMDAwMDAxIiBkPSJNMC0xdjFoLjUiIHRyYW5zZm9ybT0icm90YXRlKDE4IDAgLTEpIi8+PHVzZSB4bGluazpocmVmPSIjZ3ctc3F1YXJlLWEiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0ic2NhbGUoLTEgMSkiLz48L2c+PHVzZSB4bGluazpocmVmPSIjZ3ctc3F1YXJlLWIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0icm90YXRlKDcyIDE2MCAyNDApIi8+PHVzZSB4bGluazpocmVmPSIjZ3ctc3F1YXJlLWIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0icm90YXRlKDE0NCAxNjAgMjQwKSIvPjx1c2UgeGxpbms6aHJlZj0iI2d3LXNxdWFyZS1iIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgtMTQ0IDE2MCAyNDApIi8+PHVzZSB4bGluazpocmVmPSIjZ3ctc3F1YXJlLWIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0icm90YXRlKC03MiAxNjAgMjQwKSIvPjwvZz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZ3ctcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNndy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGgxODkuMmw1NCAyNTcuNi01NCAyNTQuNEgweiIvPjxwYXRoIGZpbGw9IiNmZmRhNDQiIGQ9Ik0xODkuMiAwSDUxMnYyNTZsLTE1OSA1My41TDE4OS4xIDI1NnoiLz48cGF0aCBmaWxsPSIjNmRhNTQ0IiBkPSJNMTg5LjIgMjU2SDUxMnYyNTZIMTg5LjJ6Ii8+PHBhdGggZmlsbD0iIzMzMyIgZD0ibTk2LjcgMTg5LjIgMTYuNiA1MUgxNjdsLTQzLjQgMzEuNiAxNi41IDUxLTQzLjQtMzEuNS00My40IDMxLjUgMTYuNi01MS00My40LTMxLjZoNTMuN3oiLz48L2c+PC9zdmc+Cg==";

export type FlagGwProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Guinea-Bissau. */
export function FlagGw({ height = 24, variant = "icon", alt = "Guinea-Bissau", style, ...props }: FlagGwProps) {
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

export default FlagGw;
