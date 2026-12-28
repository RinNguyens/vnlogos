// Flag of South Sudan, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjMDc4OTMwIiBkPSJNMCAzMzZoNjQwdjE0NEgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDE0NGg2NDB2MTkySDB6Ii8+PHBhdGggZmlsbD0iIzAwMDAwMSIgZD0iTTAgMGg2NDB2MTQ0SDB6Ii8+PHBhdGggZmlsbD0iI2RhMTIxYSIgZD0iTTAgMTY4aDY0MHYxNDRIMHoiLz48cGF0aCBmaWxsPSIjMGY0N2FmIiBkPSJtMCAwIDQxNS43IDI0MEwwIDQ4MHoiLz48cGF0aCBmaWxsPSIjZmNkZDA5IiBkPSJNMjAwLjcgMTk0LjggNjEuNyAyNDBsMTM5IDQ1LjFMMTE0LjkgMTY3djE0NnoiLz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjMDc4OTMwIiBkPSJNMCAzNTguNGg1MTJWNTEySDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMTUzLjZoNTEydjIwNC44SDB6Ii8+PHBhdGggZmlsbD0iIzAwMDAwMSIgZD0iTTAgMGg1MTJ2MTUzLjZIMHoiLz48cGF0aCBmaWxsPSIjZGExMjFhIiBkPSJNMCAxNzkuMmg1MTJ2MTUzLjZIMHoiLz48cGF0aCBmaWxsPSIjMGY0N2FmIiBkPSJtMCAwIDQzMyAyNTZMMCA1MTJ6Ii8+PHBhdGggZmlsbD0iI2ZjZGQwOSIgZD0iTTIwOSAyMDcuOCA2NC40IDI1NmwxNDQuOCA0OC4xLTg5LjUtMTI2djE1NS44eiIvPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ic3Mtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNzcy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTc0LjEgMTE1IDUxMiAxNTYuOXYzMS41bC00Mi40IDcwLjMgNDIuNCA2NC4ydjMxLjVMNzQuMSAzODYuOHoiLz48cGF0aCBmaWxsPSIjMzMzIiBkPSJNMCAwaDUxMnYxNTYuOEg1MHoiLz48cGF0aCBmaWxsPSIjYTIwMDFkIiBkPSJNMTUwLjYgMTg4LjNINTEydjEzNC41SDE1MC42eiIvPjxwYXRoIGZpbGw9IiM0OTZlMmQiIGQ9Ik01MCAzNTQuM2g0NjJWNTEySDB6Ii8+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMHY1MTJsMjU2LTI1NnoiLz48cGF0aCBmaWxsPSIjZmZkYTQ0IiBkPSJtODMuNCAxOTIuNCAzMS4yIDQzLjYgNTEuMi0xNi4zLTMxLjkgNDMuMiAzMS4zIDQzLjYtNTEtMTYuOS0zMS43IDQzLjIuMy01My43TDMyIDI2Mi4yIDgzIDI0NnoiLz48L2c+PC9zdmc+Cg==";

export type FlagSsProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of South Sudan. */
export function FlagSs({ height = 24, variant = "icon", alt = "South Sudan", style, ...props }: FlagSsProps) {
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

export default FlagSs;
