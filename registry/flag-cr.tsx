// Flag of Costa Rica, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0Ij48cGF0aCBmaWxsPSIjMDAwMGI0IiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCA3NS40aDY0MHYzMjIuM0gweiIvPjxwYXRoIGZpbGw9IiNkOTAwMDAiIGQ9Ik0wIDE1Ny43aDY0MHYxNTcuN0gweiIvPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0Ij48cGF0aCBmaWxsPSIjMDAwMGI0IiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCA4MC41aDUxMnYzNDMuN0gweiIvPjxwYXRoIGZpbGw9IiNkOTAwMDAiIGQ9Ik0wIDE2OC4yaDUxMnYxNjguMkgweiIvPjwvZz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iY3Itcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNjci1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMGg1MTJ2ODlsLTY2LjMgMTY3LjVMNTEyIDQyM3Y4OUgwdi04OWw2OS43LTE2Ny4zTDAgODl6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgODloNTEydjc4bC0zOS43IDkxLjFMNTEyIDM0NXY3OEgwdi03OGwzNi4zLTg1LjZMMCAxNjd6Ii8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMTY3aDUxMnYxNzhIMHoiLz48L2c+PC9zdmc+Cg==";

export type FlagCrProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Costa Rica. */
export function FlagCr({ height = 24, variant = "icon", alt = "Costa Rica", style, ...props }: FlagCrProps) {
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

export default FlagCr;
