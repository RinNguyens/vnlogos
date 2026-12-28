// Flag of Jordan, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImpvLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tMTE3LjggMGg2ODIuNnY1MTJoLTY4Mi42eiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGNsaXAtcGF0aD0idXJsKCNqby1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTEwLjUpc2NhbGUoLjkzNzUpIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0Ij48cGF0aCBmaWxsPSIjMDAwMDAxIiBkPSJNLTExNy44IDBoMTAyNHYxNzAuN2gtMTAyNHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNLTExNy44IDE3MC43aDEwMjR2MTcwLjZoLTEwMjR6Ii8+PHBhdGggZmlsbD0iIzA5MCIgZD0iTS0xMTcuOCAzNDEuM2gxMDI0VjUxMmgtMTAyNHoiLz48cGF0aCBmaWxsPSJyZWQiIGQ9Im0tMTE3LjggNTEyIDUxMi0yNTYtNTEyLTI1NnoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMjQuNSAyODkgNS43LTI0LjlINC43bDIzLTExLTE1LjktMTkuOSAyMyAxMSA1LjYtMjQuOCA1LjcgMjQuOUw2OSAyMzMuMmwtMTYgMTkuOSAyMyAxMUg1MC42bDUuNyAyNC45LTE1LjktMjB6Ii8+PC9nPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImpvLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMTEzLjYgMEg2MDd2NDkzLjVIMTEzLjZ6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgY2xpcC1wYXRoPSJ1cmwoI2pvLXNxdWFyZS1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTExNy44KXNjYWxlKDEuMDM3NSkiPjxnIGZpbGwtcnVsZT0iZXZlbm9kZCIgc3Ryb2tlLXdpZHRoPSIxcHQiPjxwYXRoIGZpbGw9IiMwMDAwMDEiIGQ9Ik0wIDBoOTg3djE2NC41SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMTY0LjVoOTg3VjMyOUgweiIvPjxwYXRoIGZpbGw9IiMwOTAiIGQ9Ik0wIDMyOWg5ODd2MTY0LjVIMHoiLz48cGF0aCBmaWxsPSJyZWQiIGQ9Im0wIDQ5My41IDQ5My41LTI0Ni44TDAgMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTY0LjggMjQ0IDIyIDEwLjZoLTI0LjVsNS41IDI0LTE1LjMtMTkuMy0xNS4zIDE5LjIgNS41LTIzLjlIMTE4bDIyLjEtMTAuNy0xNS4zLTE5LjEgMjIuMSAxMC42IDUuNS0yMy45IDUuNSAyNCAyMi0xMC43eiIvPjwvZz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iam8tcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNqby1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0ibTEyNiAxNTggMTI3LjgtMTAuM0w1MTIgMTY3djE3OGwtMjU0LjkgMzIuM0wxMjYgMzM1Ljl6Ii8+PHBhdGggZmlsbD0iIzMzMyIgZD0iTTAgMGg1MTJ2MTY3SDEwN3oiLz48cGF0aCBmaWxsPSIjNmRhNTQ0IiBkPSJNMTA3IDM0NWg0MDV2MTY3SDB6Ii8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMHY1MTJsMjU2LTI1NnoiLz48cGF0aCBmaWxsPSIjZWVlIiBkPSJtMTAxLjYgMjAwLjMgMTQgMjkuNCAzMS44LTcuMy0xNC4yIDI5LjMgMjUuNSAyMC4yLTMxLjggNy4yLjEgMzIuNi0yNS40LTIwLjQtMjUuNCAyMC40VjI3OWwtMzEuNy03LjIgMjUuNS0yMC0xNC4yLTI5LjQgMzEuOCA3LjN6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagJoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Jordan. */
export function FlagJo({ height = 24, variant = "icon", alt = "Jordan", style, ...props }: FlagJoProps) {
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

export default FlagJo;
