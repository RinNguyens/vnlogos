// Flag of Pakistan, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InBrLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tNTIuMyAwaDY4Mi42djUxMkgtNTIuM3oiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0IiBjbGlwLXBhdGg9InVybCgjcGstYSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ5KXNjYWxlKC45Mzc1KSI+PHBhdGggZmlsbD0iIzBjNTkwYiIgZD0iTS05NSAwaDc2OHY1MTJILTk1eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0tOTUgMEg5Ny41djUxMkgtOTV6Ii8+PGcgZmlsbD0iI2ZmZiI+PHBhdGggZD0ibTQwMy43IDIyNS40LTMxLjItNi42LTE2LjQgMjcuMy0zLjQtMzEuNi0zMS03LjIgMjktMTMtMi43LTMxLjcgMjEuNCAyMy42IDI5LjMtMTIuNC0xNS45IDI3LjYgMjEgMjR6Ii8+PHBhdGggZD0iTTQxNS40IDMwNmExMjEgMTIxIDAgMCAxLTE2MS4zIDU5LjQgMTIyIDEyMiAwIDAgMS01OS41LTE2Mi4xQTExOSAxMTkgMCAwIDEgMjY2IDEzOWExNTYgMTU2IDAgMCAwLTExLjggMTAuOUExMTIuMyAxMTIuMyAwIDAgMCA0MTUuNSAzMDZ6Ii8+PC9nPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9InBrLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0IiBjbGlwLXBhdGg9InVybCgjcGstc3F1YXJlLWEpIj48cGF0aCBmaWxsPSIjMGM1OTBiIiBkPSJNLTk1IDBoNzY4djUxMkgtOTV6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTS05NSAwSDk3LjV2NTEySC05NXoiLz48ZyBmaWxsPSIjZmZmIj48cGF0aCBkPSJtNDAzLjcgMjI1LjQtMzEuMi02LjYtMTYuNCAyNy4zLTMuNC0zMS42LTMxLTcuMiAyOS0xMy0yLjctMzEuNyAyMS40IDIzLjYgMjkuMy0xMi40LTE1LjkgMjcuNiAyMSAyNHoiLz48cGF0aCBkPSJNNDE1LjQgMzA2YTEyMSAxMjEgMCAwIDEtMTYxLjMgNTkuNCAxMjIgMTIyIDAgMCAxLTU5LjUtMTYyLjFBMTE5IDExOSAwIDAgMSAyNjYgMTM5YTE1NiAxNTYgMCAwIDAtMTEuOCAxMC45QTExMi4zIDExMi4zIDAgMCAwIDQxNS41IDMwNnoiLz48L2c+PC9nPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0icGstcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNway1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgMGgxMzMuNmw1MC4yIDI1Mi41TDEzMy42IDUxMkgweiIvPjxwYXRoIGZpbGw9IiM0OTZlMmQiIGQ9Ik0xMzMuNiAwSDUxMnY1MTJIMTMzLjZ6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTM2NS41IDI5OC4zQTcyLjMgNzIuMyAwIDEgMSAzMTMuNyAxNjhhODkgODkgMCAxIDAgNzQuNiAxMDMuMiA3MiA3MiAwIDAgMS0yMi44IDI3LjJ6TTM2NCAxNjdsMTguMiAxOS42IDI0LjMtMTEuMy0xMyAyMy41IDE4LjIgMTkuNi0yNi4zLTUuMS0xMyAyMy40LTMuMy0yNi43LTI2LjEtNSAyNC40LTExLjN6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagPkProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Pakistan. */
export function FlagPk({ height = 24, variant = "icon", alt = "Pakistan", style, ...props }: FlagPkProps) {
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

export default FlagPk;
