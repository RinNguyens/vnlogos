// Flag of Liberia, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImxyLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0wIDBoNjgyLjd2NTEySDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXBhdGg9InVybCgjbHItYSkiIHRyYW5zZm9ybT0ic2NhbGUoLjkzNzUpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDc2Ny45djUxMkgweiIvPjxwYXRoIGZpbGw9IiMwMDYiIGQ9Ik0wIDBoMjMyLjd2MjMyLjhIMHoiLz48cGF0aCBmaWxsPSIjYzAwIiBkPSJNMCA0NjQuOWg3NjcuOVY1MTJIMHoiLz48cGF0aCBmaWxsPSIjYzAwIiBkPSJNMCA0NjUuNGg3NjcuOVY1MTJIMHptMC05Mi45aDc2Ny45djQ2LjJIMHptMC05My4yaDc2NlYzMjZIMHpNMjMyLjcgMGg1MzUuMXY0Ni41SDIzMi43em0wIDE4Nmg1MzUuMXY0Ni44SDIzMi43em0wLTkyLjdoNTM1LjF2NDYuNUgyMzIuN3oiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTY2LjMgMTc3LjUtNTAuNy0zMS01MC40IDMxLjMgMTguNy01MC45LTUwLjMtMzEuNCA2Mi4zLS40IDE5LjMtNTAuN0wxMzUgOTVoNjIuM2wtNTAuMSAzMS43eiIvPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImxyLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCNsci1zcXVhcmUtYSkiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoNzY3Ljl2NTEySDB6Ii8+PHBhdGggZmlsbD0iIzAwNiIgZD0iTTAgMGgyMzIuN3YyMzIuOEgweiIvPjxwYXRoIGZpbGw9IiNjMDAiIGQ9Ik0wIDQ2NC45aDc2Ny45VjUxMkgweiIvPjxwYXRoIGZpbGw9IiNjMDAiIGQ9Ik0wIDQ2NS40aDc2Ny45VjUxMkgwem0wLTkyLjloNzY3Ljl2NDYuMkgwem0wLTkzLjJoNzY2VjMyNkgwek0yMzIuNyAwaDUzNS4xdjQ2LjVIMjMyLjd6bTAgMTg2aDUzNS4xdjQ2LjhIMjMyLjd6bTAtOTIuN2g1MzUuMXY0Ni41SDIzMi43eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0xNjYuMyAxNzcuNS01MC43LTMxLTUwLjQgMzEuMyAxOC43LTUwLjktNTAuMy0zMS40IDYyLjMtLjQgMTkuMy01MC43TDEzNSA5NWg2Mi4zbC01MC4xIDMxLjd6Ii8+PC9nPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ibHItcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNsci1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgMjMyLjcgMjU2IDBoMjU2bC0xOS4yIDI0TDUxMiA0Ni40djQ2LjdsLTE5LjYgMjIuNiAxOS42IDIzLjl2NDYuNUw0OTMuOCAyMDlsMTguMiAyMy43djQ2LjZMNDkzIDMwNGwxOSAyMS44djQ2LjZsLTE4IDIzLjUgMTggMjN2NDYuNmwtMjUzLjMgMjFMMCA0NjUuNXYtNDYuNmwxOC44LTIxLjZMMCAzNzIuNHYtNDYuNmwxOS42LTIxLjlMMCAyNzkuM3oiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJtMjU2IDAtMjIgNDYuNWgyNzhWMHptLTE3LjEgOTMuMnY0Ni41SDUxMlY5My4yem0tNC45IDkzIDIyIDQ2LjVoMjU2di00Ni41ek0wIDI3OS4zdjQ2LjVoNTEydi00Ni41em0wIDkzLjF2NDYuNWg1MTJ2LTQ2LjV6bTAgOTMuMVY1MTJoNTEydi00Ni41eiIvPjxwYXRoIGZpbGw9IiMwMDUyYjQiIGQ9Ik0wIDBoMjU2djIzMi43SDB6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0ibTE1Mi40IDY2LjggMTYuNiA1MWg1My42bC00My40IDMxLjUgMTYuNiA1MS00My40LTMxLjUtNDMuNCAzMS41IDE2LjYtNTEtNDMuNC0zMS41aDUzLjZ6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagLrProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Liberia. */
export function FlagLr({ height = 24, variant = "icon", alt = "Liberia", style, ...props }: FlagLrProps) {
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

export default FlagLr;
