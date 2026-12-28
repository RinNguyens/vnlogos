// Flag of Bahrain, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDY0MHY0ODBIMCIvPjxwYXRoIGZpbGw9IiNjZTExMjYiIGQ9Ik02NDAgMEg5NmwxMTAuNyA0OEw5NiA5NmwxMTAuNyA0OEw5NiAxOTJsMTEwLjcgNDhMOTYgMjg4bDExMC43IDQ4TDk2IDM4NGwxMTAuNyA0OEw5NiA0ODBoNTQ0Ii8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDUxMnY1MTJIMCIvPjxwYXRoIGZpbGw9IiNjZTExMjYiIGQ9Ik01MTIgMEgxMDIuNGw4My40IDUxLjItODMuNCA1MS4yIDgzLjQgNTEuMi04My40IDUxLjIgODMuNCA1MS4yLTgzLjQgNTEuMiA4My40IDUxLjItODMuNCA1MS4yIDgzLjQgNTEuMi04My40IDUxLjJINTEyIi8+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iYmgtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNiaC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgMGgxODIuNWw4OC4xIDI2OC41LTg4IDI0My41SDB6Ii8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0ibTE4Mi41IDAtODIuMyA0Mi43IDgyLjMgNDIuNy04Mi4zIDQyLjYgODIuMyA0Mi43LTgyLjMgNDIuNyA4Mi4zIDQyLjYtODIuMyA0Mi43IDgyLjMgNDIuNy04Mi4zIDQyLjYgODIuMyA0Mi43LTgyLjMgNDIuNyA4Mi4zIDQyLjZINTEyVjB6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagBhProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Bahrain. */
export function FlagBh({ height = 24, variant = "icon", alt = "Bahrain", style, ...props }: FlagBhProps) {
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

export default FlagBh;
