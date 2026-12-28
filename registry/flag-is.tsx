// Flag of Iceland, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImlzLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0wIDBoNjQwdjQ4MEgweiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGZpbGwtcnVsZT0iZXZlbm9kZCIgc3Ryb2tlLXdpZHRoPSIwIiBjbGlwLXBhdGg9InVybCgjaXMtYSkiPjxwYXRoIGZpbGw9IiMwMDM4OTciIGQ9Ik0wIDBoNjY2Ljd2NDgwSDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMTg2LjdoMTg2LjdWMGgxMDYuNnYxODYuN2gzNzMuNHYxMDYuNkgyOTMuM1Y0ODBIMTg2LjdWMjkzLjNIMHoiLz48cGF0aCBmaWxsPSIjZDcyODI4IiBkPSJNMCAyMTMuM2gyMTMuM1YwaDUzLjR2MjEzLjNoNDAwdjUzLjRoLTQwMFY0ODBoLTUzLjRWMjY2LjdIMHoiLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImlzLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNODUuNCAwaDQ4NnY0ODZoLTQ4NnoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMCIgY2xpcC1wYXRoPSJ1cmwoI2lzLXNxdWFyZS1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTkwKXNjYWxlKDEuMDUzNSkiPjxwYXRoIGZpbGw9IiMwMDM4OTciIGQ9Ik0wIDBoNjc1djQ4NkgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDE4OWgxODlWMGgxMDh2MTg5aDM3OHYxMDhIMjk3djE4OUgxODlWMjk3SDB6Ii8+PHBhdGggZmlsbD0iI2Q3MjgyOCIgZD0iTTAgMjE2aDIxNlYwaDU0djIxNmg0MDV2NTRIMjcwdjIxNmgtNTRWMjcwSDB6Ii8+PC9nPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iaXMtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNpcy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMGgxMDAuMmw2Ni4xIDUzLjVMMjMzLjcgMEg1MTJ2MTg5LjNMNDY2LjMgMjU3bDQ1LjcgNjUuOFY1MTJIMjMzLjdsLTY4LTUwLjctNjUuNSA1MC43SDBWMzIyLjhsNTEuNC02OC41LTUxLjQtNjV6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTEwMC4yIDB2MTg5LjNIMHYzMy40bDI0LjYgMzNMMCAyODkuNXYzMy40aDEwMC4yVjUxMmgzMy40bDMwLjYtMjYuMyAzNi4xIDI2LjNoMzMuNFYzMjIuOEg1MTJ2LTMzLjRsLTI0LjYtMzMuNyAyNC42LTMzdi0zMy40SDIzMy43VjBoLTMzLjRsLTMzLjggMjUuM0wxMzMuNiAweiIvPjxwYXRoIGZpbGw9IiNkODAwMjciIGQ9Ik0xMzMuNiAwdjIyMi43SDB2NjYuN2gxMzMuNlY1MTJoNjYuN1YyODkuNEg1MTJ2LTY2LjdIMjAwLjNWMHoiLz48L2c+PC9zdmc+Cg==";

export type FlagIsProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Iceland. */
export function FlagIs({ height = 24, variant = "icon", alt = "Iceland", style, ...props }: FlagIsProps) {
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

export default FlagIs;
