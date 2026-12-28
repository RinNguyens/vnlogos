// Flag of St. Kitts and Nevis, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImtuLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tODAuMSAwaDY4Mi43djUxMkgtODAuMXoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCNrbi1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNzUuMSlzY2FsZSguOTM3NSkiPjxwYXRoIGZpbGw9IiNmZmU5MDAiIGQ9Ik0tMTA3LjguMmg3MzcuNnY1MTEuM2gtNzM3LjZ6Ii8+PHBhdGggZmlsbD0iIzM1YTEwMCIgZD0ibS0xMDguMi4yLjggMzY4LjZMNDY2LjYgMHoiLz48cGF0aCBmaWxsPSIjYzcwMDAwIiBkPSJtNjMwLjcgNTExLjUtMS40LTM4My4yLTU3OSAzODMuNXoiLz48cGF0aCBmaWxsPSIjMDAwMDAxIiBkPSJtLTEwNy45IDM5Ni42LjUgMTE1LjQgMTI1LjMtLjIgNjExLjctNDEwLjFMNjI5IDEuNCA1MDUuMi4yeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0zODAuNCAxNTYuNi05LjgtNDIuMiAzMy4zIDI3IDM4LTI0LjYtMTcuNCA0MS4zIDMzLjQgMjctNDQuMi0xLjUtMTcuMyA0MS4zLTkuOS00Mi4yLTQ0LjEtMS41em0tMjc1LjIgMTc5LTkuOS00Mi4zIDMzLjMgMjcgMzgtMjQuNi0xNy40IDQxLjMgMzMuNCAyNy00NC4xLTEuNS0xNy40IDQxLjMtOS44LTQyLjItNDQuMS0xLjV6Ii8+PC9nPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImtuLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMTUxLjctLjNoNzQ1LjF2NzQ1SDE1MS43eiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1wYXRoPSJ1cmwoI2tuLXNxdWFyZS1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEwNC4yIC4yKXNjYWxlKC42ODcxNCkiPjxwYXRoIGZpbGw9IiNmZmU5MDAiIGQ9Ik0tNS4zIDBoMTA3My41djc0NEgtNS4zeiIvPjxwYXRoIGZpbGw9IiMzNWExMDAiIGQ9Im0tNS44IDAgMS4yIDUzNi40TDgzMC43LS40eiIvPjxwYXRoIGZpbGw9IiNjNzAwMDAiIGQ9Im0xMDY5LjUgNzQ0LTEuOS01NTcuN0wyMjUgNzQ0LjVsODQ0LjUtLjR6Ii8+PHBhdGggZmlsbD0iIzAwMDAwMSIgZD0ibS01LjMgNTc2LjkuNyAxNjcuOSAxODIuMy0uM0wxMDY4IDE0Ny42bC0xLTE0Nkw4ODYuOSAweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im04MTggMjY5LTY0LjItMi4yLTI1LjMgNjAuMi0xNC4zLTYxLjUtNjQuMi0yLjIgNTUuNC0zNS43TDY5MSAxNjZsNDguNSAzOS40IDU1LjMtMzUuOS0yNS40IDYwLjJ6TTQxNy41IDUyOS42bC02NC4zLTIuMy0yNS4yIDYwLjItMTQuMy02MS41LTY0LjMtMi4yIDU1LjQtMzUuOC0xNC40LTYxLjQgNDguNSAzOS40IDU1LjMtMzUuOS0yNS4zIDYwLjF6Ii8+PC9nPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ia24tcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNrbi1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0ibTAgNDAxLjkgMTczLjYtMjI1LjNMNDAxLjkgMEg0NDlsNjMgNjMtLjEgNDcuMy0xNjcuMyAyMjMuNUwxMTAuMyA1MTJINjNMMCA0NDl6Ii8+PHBhdGggZmlsbD0iIzZkYTU0NCIgZD0iTTAgMHY0MDEuOUw0MDEuOSAweiIvPjxwYXRoIGZpbGw9IiNkODAwMjciIGQ9Ik01MTIgNTEyVjExMC4zTDExMC4zIDUxMnoiLz48cGF0aCBmaWxsPSIjMzMzIiBkPSJNMCA1MTJoNjNMNTEyIDYzVjBoLTYzTDAgNDQ5eiIvPjxwYXRoIGZpbGw9IiNlZWUiIGQ9Im0xNjIuOCAzMDIgMjQgMTIuMiAxOS0xOS00LjQgMjYuNSAyNCAxMi4yLTI2LjYgNC4yLTQuMiAyNi41LTEyLTI0TDE1NiAzNDVsMTktMTl6TTMwMiAxNjIuOGwyNCAxMi4xIDE5LTE5LTQuMyAyNi42IDI0IDEyLjEtMjYuNiA0LjItNC4yIDI2LjUtMTIuMi0yMy45LTI2LjUgNC4yIDE5LTE5eiIvPjwvZz48L3N2Zz4K";

export type FlagKnProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of St. Kitts and Nevis. */
export function FlagKn({ height = 24, variant = "icon", alt = "St. Kitts and Nevis", style, ...props }: FlagKnProps) {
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

export default FlagKn;
