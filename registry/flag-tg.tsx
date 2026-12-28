// Flag of Togo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InRnLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0wIDBoNjgyLjd2NTEySDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXBhdGg9InVybCgjdGctYSkiIHRyYW5zZm9ybT0ic2NhbGUoLjkzNzUpIj48cGF0aCBmaWxsPSIjZmZlMzAwIiBkPSJNMCAwaDc2Ny42djUxMkgweiIvPjxwYXRoIGZpbGw9IiMxMTg2MDAiIGQ9Ik0wIDIwOC4xaDc2Ny42VjMxMUgwek0wIC4yaDc2Ny42djEwMi45SDB6Ii8+PHBhdGggZmlsbD0iI2Q4MDAwMCIgZD0iTTAgLjNoMzA2LjV2MzEwLjZIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTM0LjQgMTI4LjRjMC0uOCAxOC45LTUzIDE4LjktNTNsMTcgNTIuMnM1Ny40IDEuNyA1Ny40LjgtNDUuMyAzNC4zLTQ1LjMgMzQuMyAyMS40IDYwIDIwLjUgNTguMi00OS42LTM2LTQ5LjYtMzYtNDkuNyAzNC4zLTQ4LjggMzQuM2MuOCAwIDE4LjgtNTYuNSAxOC44LTU2LjVsLTQ0LjUtMzMuNHoiLz48cGF0aCBmaWxsPSIjMTE4NjAwIiBkPSJNMCA0MDkuMmg3NjcuNlY1MTJIMHoiLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9InRnLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMC0uMmg0OTYuM1Y0OTZIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCN0Zy1zcXVhcmUtYSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgLjMpc2NhbGUoMS4wMzE2KSI+PHBhdGggZmlsbD0iI2ZmZTMwMCIgZD0iTTAtLjJoNzQ0VjQ5NkgweiIvPjxwYXRoIGZpbGw9IiMxMTg2MDAiIGQ9Ik0wIDIwMS41aDc0NHY5OS43SDB6TTAgMGg3NDR2OTkuN0gweiIvPjxwYXRoIGZpbGw9IiNkODAwMDAiIGQ9Ik0wIDBoMjk3LjF2MzAxLjJIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTMwLjMgMTI0LjNjMC0uOSAxOC4zLTUxLjUgMTguMy01MS41bDE2LjYgNTAuNnM1NS42IDEuNyA1NS42LjgtNDQgMzMuMi00NCAzMy4yIDIwLjcgNTguMSAxOS45IDU2LjUtNDguMS0zNC45LTQ4LjEtMzQuOS00OC4yIDMzLjItNDcuMyAzMy4yIDE4LjItNTQuNyAxOC4yLTU0LjdMNzYuNCAxMjV6Ii8+PHBhdGggZmlsbD0iIzExODYwMCIgZD0iTTAgMzk2LjRoNzQ0djk5LjdIMHoiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0idGctcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCN0Zy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzQ5NmUyZCIgZD0iTTI1NiAwaDI1NnYxMDIuNEw0ODMuOCAxNTFsMjguMiA1My44djEwMi40bC0zMC41IDUwLjcgMzAuNSA1MS43VjUxMkgwVjQwOS42bDM0LjctNTFMMCAzMDcuMXoiLz48cGF0aCBmaWxsPSIjZmY5ODExIiBkPSJNMCA0NC41djQyM1YyNTZ6Ii8+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0iTTIzMS43IDEwMi40djEwMi40SDUxMlYxMDIuNHpNMCAzMDcuMnYxMDIuNGg1MTJWMzA3LjJIMjU2bC0xMjguMi0yNi40eiIvPjxwYXRoIGZpbGw9IiNkODAwMjciIGQ9Ik0yNTYgMzA3LjJWMEgwdjMwNy4yeiIvPjxwYXRoIGZpbGw9IiNlZWUiIGQ9Im0xNDEuNCAxMjIuNCAxNi41IDUxaDUzLjdMMTY4IDIwNWwxNi42IDUxLTQzLjQtMzEuNUw5OCAyNTZsMTYuNS01MUw3MSAxNzMuNWg1My43eiIvPjwvZz48L3N2Zz4K";

export type FlagTgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Togo. */
export function FlagTg({ height = 24, variant = "icon", alt = "Togo", style, ...props }: FlagTgProps) {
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

export default FlagTg;
