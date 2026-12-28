// Flag of Panama, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjZGIwMDAwIiBkPSJNMzIzIDBoMzU4djIyNS4zSDMyM3oiLz48cGF0aCBmaWxsPSIjMDAwMGFiIiBkPSJNMCAyMjUuM2gzMjMuMVY0ODBIMHoiLz48cGF0aCBmaWxsPSIjMDAwMGFiIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Im0yMTQuOCAxNzcuNy00Mi0yOS40LTQxLjcgMjkuNiAxNS41LTQ4TDEwNSAxMDBsNTEuNi0uNCAxNi00OCAxNi4zIDQ3LjloNTEuNmwtNDEuNSAzMCAxNS45IDQ4eiIvPjxwYXRoIGZpbGw9IiNkODAwMDAiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0ibTUxNi45IDQxMy45LTQyLjQtMjcuNy00Mi4xIDI4IDE1LjYtNDUuNi00Mi0yOCA1Mi0uNSAxNi4yLTQ1LjQgMTYuNCA0NS4zaDUybC00MS44IDI4LjUgMTYgNDUuNHoiLz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9InBhLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCNwYS1zcXVhcmUtYSkiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0tMjYtMjVoNTkyLjV2NTk2SC0yNnoiLz48cGF0aCBmaWxsPSIjZGIwMDAwIiBkPSJNMjU1LjMtMjAuNGgzMTIuMXYyNzUuMmgtMzEyeiIvPjxwYXRoIGZpbGw9IiMwMDAwYWIiIGQ9Ik0tNTQuNSAyNTQuOGgzMDkuOVY1NzFILTU0LjV6TTE3OSAxODEuNmwtNDYuNS0yOS4yLTQ2LjIgMjkuNSAxNy4yLTQ4LTQ2LjItMjkuNiA1Ny4xLS40IDE3LjctNDcuOCAxOC4xIDQ3LjdoNTcuMWwtNDUuOSAzMHoiLz48cGF0aCBmaWxsPSIjZDgwMDAwIiBkPSJtNDM1LjIgNDQ5LTQ2LjQtMjkuMi00Ni4zIDI5LjUgMTcuMi00OC00Ni4yLTI5LjUgNTcuMi0uNCAxNy43LTQ3LjggMTggNDcuN2g1Ny4ybC00NiAzMHoiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0icGEtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNwYS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgMGgyNTZsMjU2IDI1NnYyNTZIMjU2TDAgMjU2eiIvPjxwYXRoIGZpbGw9IiMwMDUyYjQiIGQ9Ik0wIDI1NnYyNTZoMjU2VjI1NnoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMjU2IDBoMjU2djI1NkgyNTZ6Ii8+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0ibTE1Mi40IDg5IDE2LjYgNTFoNTMuNmwtNDMuNCAzMS42IDE2LjYgNTEtNDMuNC0zMS41LTQzLjQgMzEuNSAxNi42LTUxTDgyLjIgMTQwaDUzLjZ6Ii8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0ibTM1OS42IDI4OS40IDE2LjYgNTFoNTMuNkwzODYuNCAzNzJsMTYuNiA1MS00My40LTMxLjUtNDMuNCAzMS42IDE2LjYtNTEtNDMuNC0zMS42SDM0M3oiLz48L2c+PC9zdmc+Cg==";

export type FlagPaProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Panama. */
export function FlagPa({ height = 24, variant = "icon", alt = "Panama", style, ...props }: FlagPaProps) {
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

export default FlagPa;
