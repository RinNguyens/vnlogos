// Flag of Syria, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBkPSJNMCAwaDY0MHY0ODBIMFoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDY0MHYzMjBIMFoiLz48cGF0aCBmaWxsPSIjMDA3YTNkIiBkPSJNMCAwaDY0MHYxNjBIMFoiLz48cGF0aCBmaWxsPSIjY2UxMTI2IiBkPSJtMTAxIDMwMCAzOS0xMjAgMzkgMTIwLTEwMi03NC4yaDEyNk00NjEgMzAwbDM5LTEyMCAzOSAxMjAtMTAyLTc0LjJoMTI2TTI4MSAzMDBsMzktMTIwIDM5IDEyMC0xMDIuMS03NC4yaDEyNi4yIi8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBkPSJNMCAwaDUxMnY1MTJIMFoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDUxMnYzNDEuM0gwWiIvPjxwYXRoIGZpbGw9IiMwMDdhM2QiIGQ9Ik0wIDBoNTEydjE3MC43SDBaIi8+PHBhdGggZmlsbD0iI2NlMTEyNiIgZD0iTTI2LjMgMzE3LjkgNjcuMiAxOTIgMTA4IDMxNy45IDEgMjQwaDEzMi40bTI3MC41IDc3LjhMNDQ1IDE5Mmw0MC44IDEyNS45LTEwNy03Ny44SDUxMW0tMjk1LjkgNzcuOEwyNTYgMTkybDQwLjkgMTI1LjktMTA3LTc3LjhoMTMyLjMiLz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ic3ktcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNzeS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0ibTAgMTY3IDI1My44LTE5LjNMNTEyIDE2N3YxNzhsLTI1NC45IDMyLjNMMCAzNDV6Ii8+PHBhdGggZmlsbD0iIzQ5NmUyZCIgZD0iTTAgMGg1MTJ2MTY3SDB6Ii8+PHBhdGggZmlsbD0iIzMzMyIgZD0iTTAgMzQ1aDUxMnYxNjdIMHoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJtMTEwIDIwMCAzNiAxMTItOTUtNjloMTE3bC05NCA2OXptMTQ2IDAgMzYgMTEyLTk0LTY5aDExN2wtOTUgNjl6bTE0NiAwIDM2IDExMi05NC02OWgxMTdsLTk1IDY5eiIvPjwvZz48L3N2Zz4K";

export type FlagSyProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Syria. */
export function FlagSy({ height = 24, variant = "icon", alt = "Syria", style, ...props }: FlagSyProps) {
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

export default FlagSy;
