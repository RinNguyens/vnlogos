// Flag of São Tomé and Príncipe, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNjQwIDQ4MCI+PHBhdGggZmlsbD0iIzEyYWQyYiIgZD0iTTAgMGg2NDB2NDgwSDB6Ii8+PHBhdGggZmlsbD0iI2ZmY2UwMCIgZD0iTTAgMTM3LjFoNjQwVjM0M0gweiIvPjxwYXRoIGZpbGw9IiNkMjEwMzQiIGQ9Ik0wIDB2NDgwbDI0MC0yNDAiLz48ZyBpZD0ic3QtYyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzUxLjYgMjQwKXNjYWxlKC4zNDI4NikiPjxnIGlkPSJzdC1iIj48cGF0aCBpZD0ic3QtYSIgZmlsbD0iIzAwMDAwMSIgZD0iTTAtMjAwVjBoMTAwIiB0cmFuc2Zvcm09InJvdGF0ZSgxOCAwIC0yMDApIi8+PHVzZSB4bGluazpocmVmPSIjc3QtYSIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdHJhbnNmb3JtPSJzY2FsZSgtMSAxKSIvPjwvZz48dXNlIHhsaW5rOmhyZWY9IiNzdC1iIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSg3MikiLz48dXNlIHhsaW5rOmhyZWY9IiNzdC1iIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgxNDQpIi8+PHVzZSB4bGluazpocmVmPSIjc3QtYiIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdHJhbnNmb3JtPSJyb3RhdGUoLTE0NCkiLz48dXNlIHhsaW5rOmhyZWY9IiNzdC1iIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgtNzIpIi8+PC9nPjx1c2UgeGxpbms6aHJlZj0iI3N0LWMiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHg9IjcwMCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTUyMy4yKSIvPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+PHBhdGggZmlsbD0iIzEyYWQyYiIgZD0iTTAgMGg1MTJ2NTEySDB6Ii8+PHBhdGggZmlsbD0iI2ZmY2UwMCIgZD0iTTAgMTQ2LjNoNTEydjIxOS40SDB6Ii8+PHBhdGggZmlsbD0iI2QyMTAzNCIgZD0iTTAgMHY1MTJsMTkyLTI1NiIvPjxnIGlkPSJzdC1zcXVhcmUtYyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjc2LjkgMjYxLjUpc2NhbGUoLjMzMTY3KSI+PGcgaWQ9InN0LXNxdWFyZS1iIj48cGF0aCBpZD0ic3Qtc3F1YXJlLWEiIGZpbGw9IiMwMDAwMDEiIGQ9Ik0wLTIwMFYwaDEwMCIgdHJhbnNmb3JtPSJyb3RhdGUoMTggMCAtMjAwKSIvPjx1c2UgeGxpbms6aHJlZj0iI3N0LXNxdWFyZS1hIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InNjYWxlKC0xIDEpIi8+PC9nPjx1c2UgeGxpbms6aHJlZj0iI3N0LXNxdWFyZS1iIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSg3MikiLz48dXNlIHhsaW5rOmhyZWY9IiNzdC1zcXVhcmUtYiIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdHJhbnNmb3JtPSJyb3RhdGUoMTQ0KSIvPjx1c2UgeGxpbms6aHJlZj0iI3N0LXNxdWFyZS1iIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgtMTQ0KSIvPjx1c2UgeGxpbms6aHJlZj0iI3N0LXNxdWFyZS1iIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgtNzIpIi8+PC9nPjx1c2UgeGxpbms6aHJlZj0iI3N0LXNxdWFyZS1jIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4PSI3MDAiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC01NTAuOSkiLz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ic3Qtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNzdC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzZkYTU0NCIgZD0iTTAgMGg1MTJ2MTY3bC01Mi42IDgzLjhMNTEyIDM0NXYxNjdIMGw3Mi0yNjQuM3oiLz48cGF0aCBmaWxsPSIjZmZkYTQ0IiBkPSJNMTE0LjkgMTY2LjlINTEydjE3OEgxMTQuOXoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMCAwdjUxMmwyNTYtMjU2eiIvPjxwYXRoIGZpbGw9IiMzMzMiIGQ9Im0zMjUgMjExLjUgMTEuMSAzNEgzNzJsLTI5IDIxIDExLjEgMzQtMjktMjEtMjguOSAyMSAxMS0zNC0yOC44LTIxSDMxNHptMTExLjQgMCAxMSAzNGgzNS44bC0yOSAyMSAxMS4xIDM0LTI5LTIxLTI4LjkgMjEgMTEuMS0zNC0yOS0yMWgzNS44eiIvPjwvZz48L3N2Zz4K";

export type FlagStProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of São Tomé and Príncipe. */
export function FlagSt({ height = 24, variant = "icon", alt = "São Tomé and Príncipe", style, ...props }: FlagStProps) {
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

export default FlagSt;
