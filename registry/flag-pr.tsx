// Flag of Puerto Rico, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InByLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tMzcuMyAwaDY4Mi43djUxMkgtMzcuM3oiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCNwci1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzUpc2NhbGUoLjkzNzUpIj48cGF0aCBmaWxsPSIjZWQwMDAwIiBkPSJNLTM3LjMgMGg3Njh2NTEyaC03Njh6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTS0zNy4zIDEwMi40aDc2OHYxMDIuNGgtNzY4em0wIDIwNC44aDc2OHYxMDIuNGgtNzY4eiIvPjxwYXRoIGZpbGw9IiMwMDUwZjAiIGQ9Im0tMzcuMyAwIDQ0MC43IDI1NS43TC0zNy4zIDUxMXoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTU2LjQgMzI1LjUgMTA5IDI5MGwtNDcuMiAzNS44IDE3LjYtNTguMS00Ny4yLTM2IDU4LjMtLjQgMTguMS01OCAxOC41IDU3LjggNTguMy4xLTQ2LjkgMzYuM3oiLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9InByLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNNTEuNiAwaDcwOC43djcwOC43SDUxLjZ6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXBhdGg9InVybCgjcHItc3F1YXJlLWEpIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzcuMylzY2FsZSguNzIyNDkpIj48cGF0aCBmaWxsPSIjZWQwMDAwIiBkPSJNMCAwaDEwNjN2NzA4LjdIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAxNDEuN2gxMDYzdjE0MS44SDB6bTAgMjgzLjVoMTA2M3YxNDEuN0gweiIvPjxwYXRoIGZpbGw9IiMwMDUwZjAiIGQ9Im0wIDAgNjEwIDM1My45TDAgNzA3LjN6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTI2OC4yIDQ1MC41LTY1LjctNDktNjUuMyA0OS41IDI0LjMtODAuNS02NS4zLTQ5LjcgODAuNy0uNyAyNS04MC4yIDI1LjYgODAgODAuNy4xLTY0LjkgNTAuMnoiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0icHItcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNwci1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0ibTI3IDYzLjMgNDg1IDM5LjF2MTAyLjRMNDc3LjMgMjU5bDM0LjcgNDguMnYxMDIuNEwyNy40IDQ0Ni45eiIvPjxwYXRoIGZpbGw9IiNkODAwMjciIGQ9Im0wIDAgNTEuMiAxMDIuNEg1MTJWMHptMCA1MTJoNTEyVjQwOS42SDUxLjJ6bTE4MC0yMDQuOGgzMzJWMjA0LjhIMTgweiIvPjxwYXRoIGZpbGw9IiMwMDUyYjQiIGQ9Ik0wIDB2NTEybDI1Ni0yNTZ6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0ibTEwMy42IDE4OS4yIDE2LjYgNTFoNTMuNmwtNDMuNCAzMS42IDE2LjYgNTEtNDMuNC0zMS41LTQzLjQgMzEuNSAxNi42LTUxLTQzLjQtMzEuNkg4N3oiLz48L2c+PC9zdmc+Cg==";

export type FlagPrProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Puerto Rico. */
export function FlagPr({ height = 24, variant = "icon", alt = "Puerto Rico", style, ...props }: FlagPrProps) {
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

export default FlagPr;
