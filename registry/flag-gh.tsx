// Flag of Ghana, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjMDA2YjNmIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjZmNkMTE2IiBkPSJNMCAwaDY0MHYzMjBIMHoiLz48cGF0aCBmaWxsPSIjY2UxMTI2IiBkPSJNMCAwaDY0MHYxNjBIMHoiLz48cGF0aCBmaWxsPSIjMDAwMDAxIiBkPSJtMzIwIDE2MCA1MiAxNjAtMTM2LjEtOTguOUg0MDRMMjY4IDMyMHoiLz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjMDA2YjNmIiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZmNkMTE2IiBkPSJNMCAwaDUxMnYzNDEuM0gweiIvPjxwYXRoIGZpbGw9IiNjZTExMjYiIGQ9Ik0wIDBoNTEydjE3MC43SDB6Ii8+PHBhdGggZmlsbD0iIzAwMDAwMSIgZD0ibTI1NiAxNzAuNyA1NS41IDE3MC42TDE2Ni4zIDIzNmgxNzkuNEwyMDAuNiAzNDEuM3oiLz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZ2gtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNnaC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0ibTAgMTY3IDI1Ni0zMiAyNTYgMzJ2MTc4bC0yNTYgMzJMMCAzNDVaIi8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGg1MTJ2MTY3SDBaIi8+PHBhdGggZmlsbD0iIzQ5NmUyZCIgZD0iTTAgMzQ1aDUxMnYxNjdIMFoiLz48cGF0aCBmaWxsPSIjMzMzIiBkPSJtMTk4IDM0NSAxNTEtMTA5SDE2M2wxNTEgMTA5LTU4LTE3OFoiLz48L2c+PC9zdmc+Cg==";

export type FlagGhProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Ghana. */
export function FlagGh({ height = 24, variant = "icon", alt = "Ghana", style, ...props }: FlagGhProps) {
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

export default FlagGh;
