// Flag of Svalbard and Jan Mayen, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZWYyYjJkIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTgwIDBoMTIwdjQ4MEgxODB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMTgwaDY0MHYxMjBIMHoiLz48cGF0aCBmaWxsPSIjMDAyODY4IiBkPSJNMjEwIDBoNjB2NDgwaC02MHoiLz48cGF0aCBmaWxsPSIjMDAyODY4IiBkPSJNMCAyMTBoNjQwdjYwSDB6Ii8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZWYyYjJkIiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTI4IDBoMTI4djUxMkgxMjh6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMTkyaDUxMnYxMjhIMHoiLz48cGF0aCBmaWxsPSIjMDAyODY4IiBkPSJNMTYwIDBoNjR2NTEyaC02NHoiLz48cGF0aCBmaWxsPSIjMDAyODY4IiBkPSJNMCAyMjRoNTEydjY0SDB6Ii8+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ic2otcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNzai1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGgxMDAuMmw2Ni4xIDUzLjVMMjMzLjcgMEg1MTJ2MTg5LjNMNDY2LjMgMjU3bDQ1LjcgNjUuOFY1MTJIMjMzLjdsLTY4LTUwLjctNjUuNSA1MC43SDBWMzIyLjhsNTEuNC02OC41LTUxLjQtNjV6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTEwMC4yIDB2MTg5LjNIMHYzMy40bDI0LjYgMzNMMCAyODkuNXYzMy40aDEwMC4yVjUxMmgzMy40bDMwLjYtMjYuMyAzNi4xIDI2LjNoMzMuNFYzMjIuOEg1MTJ2LTMzLjRsLTI0LjYtMzMuNyAyNC42LTMzdi0zMy40SDIzMy43VjBoLTMzLjRsLTMzLjggMjUuM0wxMzMuNiAweiIvPjxwYXRoIGZpbGw9IiMwMDUyYjQiIGQ9Ik0xMzMuNiAwdjIyMi43SDB2NjYuN2gxMzMuNlY1MTJoNjYuN1YyODkuNEg1MTJ2LTY2LjdIMjAwLjNWMHoiLz48L2c+PC9zdmc+Cg==";

export type FlagSjProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Svalbard and Jan Mayen. */
export function FlagSj({ height = 24, variant = "icon", alt = "Svalbard and Jan Mayen", style, ...props }: FlagSjProps) {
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

export default FlagSj;
