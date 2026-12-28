// Flag of Palestinian Territories, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjMDA5NjM5IiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDY0MHYzMjBIMHoiLz48cGF0aCBkPSJNMCAwaDY0MHYxNjBIMHoiLz48cGF0aCBmaWxsPSIjZWQyZTM4IiBkPSJtMCAwIDMyMCAyNDBMMCA0ODBaIi8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjMDA5NjM5IiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDUxMnYzNDEuM0gweiIvPjxwYXRoIGQ9Ik0wIDBoNTEydjE3MC43SDB6Ii8+PHBhdGggZmlsbD0iI2VkMmUzOCIgZD0ibTAgMCAzNDEuMyAyNTZMMCA1MTJaIi8+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0icHMtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNwcy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTQxLjMgMTIxLjkgNTEyIDE2N3YxNzhMNDMuOCAzOTEuM3oiLz48cGF0aCBmaWxsPSIjMzMzIiBkPSJNMCAwaDUxMnYxNjdIMTExeiIvPjxwYXRoIGZpbGw9IiM2ZGE1NDQiIGQ9Ik0xMTEgMzQ1aDQwMXYxNjdIMHoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMCAwdjUxMmwyNTYtMjU2eiIvPjwvZz48L3N2Zz4K";

export type FlagPsProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Palestinian Territories. */
export function FlagPs({ height = 24, variant = "icon", alt = "Palestinian Territories", style, ...props }: FlagPsProps) {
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

export default FlagPs;
