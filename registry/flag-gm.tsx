// Flag of Gambia, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImdtLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0wLTQ4aDY0MHY0ODBIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0IiBjbGlwLXBhdGg9InVybCgjZ20tYSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgNDgpIj48cGF0aCBmaWxsPSJyZWQiIGQ9Ik0wLTEyOGg2NDBWODUuM0gweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDg1LjNoNjQwVjEyMUgweiIvPjxwYXRoIGZpbGw9IiMwMDkiIGQ9Ik0wIDEyMC45aDY0MFYyNjNIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAyNjMuMWg2NDB2MzUuNkgweiIvPjxwYXRoIGZpbGw9IiMwOTAiIGQ9Ik0wIDI5OC43aDY0MFY1MTJIMHoiLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0Ij48cGF0aCBmaWxsPSJyZWQiIGQ9Ik0wIDBoNTEydjE3MC43SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMTcwLjdoNTEyVjE5OUgweiIvPjxwYXRoIGZpbGw9IiMwMDkiIGQ9Ik0wIDE5OS4xaDUxMlYzMTNIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAzMTIuOWg1MTJ2MjguNEgweiIvPjxwYXRoIGZpbGw9IiMwOTAiIGQ9Ik0wIDM0MS4zaDUxMlY1MTJIMHoiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZ20tcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNnbS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0ibTAgMTU1LjggMjU1LTMwLjYgMjU3IDMwLjZ2MzMuNGwtMjcuNyA2Ny4yIDI3LjcgNjYuNHYzMy40bC0yNTYgMzIuNEwwIDM1Ni4ydi0zMy40bDI4LjgtNjguNUwwIDE4OS4yeiIvPjxwYXRoIGZpbGw9IiNhMjAwMWQiIGQ9Ik0wIDBoNTEydjE1NS44SDB6Ii8+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMTg5LjJoNTEydjEzMy42SDB6Ii8+PHBhdGggZmlsbD0iIzQ5NmUyZCIgZD0iTTAgMzU2LjJoNTEyVjUxMkgweiIvPjwvZz48L3N2Zz4K";

export type FlagGmProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Gambia. */
export function FlagGm({ height = 24, variant = "icon", alt = "Gambia", style, ...props }: FlagGmProps) {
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

export default FlagGm;
