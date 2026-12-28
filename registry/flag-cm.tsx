// Flag of Cameroon, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+PHBhdGggZmlsbD0iIzAwN2E1ZSIgZD0iTTAgMGgyMTMuM3Y0ODBIMHoiLz48cGF0aCBmaWxsPSIjY2UxMTI2IiBkPSJNMjEzLjMgMGgyMTMuNHY0ODBIMjEzLjN6Ii8+PHBhdGggZmlsbD0iI2ZjZDExNiIgZD0iTTQyNi43IDBINjQwdjQ4MEg0MjYuN3oiLz48ZyBmaWxsPSIjZmNkMTE2IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzMjAgMjQwKXNjYWxlKDcuMTExMSkiPjxnIGlkPSJjbS1iIj48cGF0aCBpZD0iY20tYSIgZD0iTTAtOC0yLjUtLjQgMS4zLjl6Ii8+PHVzZSB4bGluazpocmVmPSIjY20tYSIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdHJhbnNmb3JtPSJzY2FsZSgtMSAxKSIvPjwvZz48dXNlIHhsaW5rOmhyZWY9IiNjbS1iIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSg3MikiLz48dXNlIHhsaW5rOmhyZWY9IiNjbS1iIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgxNDQpIi8+PHVzZSB4bGluazpocmVmPSIjY20tYiIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdHJhbnNmb3JtPSJyb3RhdGUoLTE0NCkiLz48dXNlIHhsaW5rOmhyZWY9IiNjbS1iIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgtNzIpIi8+PC9nPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+PHBhdGggZmlsbD0iIzAwN2E1ZSIgZD0iTTAgMGgxNzAuN3Y1MTJIMHoiLz48cGF0aCBmaWxsPSIjY2UxMTI2IiBkPSJNMTcwLjcgMGgxNzAuNnY1MTJIMTcwLjd6Ii8+PHBhdGggZmlsbD0iI2ZjZDExNiIgZD0iTTM0MS4zIDBINTEydjUxMkgzNDEuM3oiLz48ZyBmaWxsPSIjZmNkMTE2IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNTYgMjU2KXNjYWxlKDUuNjg4OSkiPjxnIGlkPSJjbS1zcXVhcmUtYiI+PHBhdGggaWQ9ImNtLXNxdWFyZS1hIiBkPSJNMC04LTIuNS0uNCAxLjMuOXoiLz48dXNlIHhsaW5rOmhyZWY9IiNjbS1zcXVhcmUtYSIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdHJhbnNmb3JtPSJzY2FsZSgtMSAxKSIvPjwvZz48dXNlIHhsaW5rOmhyZWY9IiNjbS1zcXVhcmUtYiIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdHJhbnNmb3JtPSJyb3RhdGUoNzIpIi8+PHVzZSB4bGluazpocmVmPSIjY20tc3F1YXJlLWIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0icm90YXRlKDE0NCkiLz48dXNlIHhsaW5rOmhyZWY9IiNjbS1zcXVhcmUtYiIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdHJhbnNmb3JtPSJyb3RhdGUoLTE0NCkiLz48dXNlIHhsaW5rOmhyZWY9IiNjbS1zcXVhcmUtYiIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdHJhbnNmb3JtPSJyb3RhdGUoLTcyKSIvPjwvZz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iY20tcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNjbS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTE0NC44IDBoMjIyLjRsMzIgMjYwLTMyIDI1MkgxNDQuOGwtMzIuMS0yNTZ6Ii8+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0ibTI1Ni4xIDE2NyAyMi4xIDY4aDcxLjVMMjkyIDI3N2wyMiA2OC01Ny44LTQyLTU3LjkgNDIgMjIuMS02OC01Ny44LTQySDIzNHoiLz48cGF0aCBmaWxsPSIjNDk2ZTJkIiBkPSJNMCAwaDE0NC44djUxMkgweiIvPjxwYXRoIGZpbGw9IiNmZmRhNDQiIGQ9Ik0zNjcuMiAwSDUxMnY1MTJIMzY3LjJ6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagCmProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Cameroon. */
export function FlagCm({ height = 24, variant = "icon", alt = "Cameroon", style, ...props }: FlagCmProps) {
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

export default FlagCm;
