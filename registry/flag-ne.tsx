// Flag of Niger, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjMGRiMDJiIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDY0MHYzMjBIMHoiLz48cGF0aCBmaWxsPSIjZTA1MjA2IiBkPSJNMCAwaDY0MHYxNjBIMHoiLz48Y2lyY2xlIGN4PSIzMjAiIGN5PSIyNDAiIHI9IjY4IiBmaWxsPSIjZTA1MjA2Ii8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjMGRiMDJiIiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDUxMnYzNDEuM0gweiIvPjxwYXRoIGZpbGw9IiNlMDUyMDYiIGQ9Ik0wIDBoNTEydjE3MC43SDB6Ii8+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSI3Mi41IiBmaWxsPSIjZTA1MjA2Ii8+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ibmUtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNuZS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0ibTAgMTQ0LjcgMjU1LjMtMzYuNUw1MTIgMTQ0Ljd2MjIyLjZMMjUwLjUgNDA3IDAgMzY3LjN6Ii8+PHBhdGggZmlsbD0iI2ZmOTgxMSIgZD0iTTAgMGg1MTJ2MTQ0LjdIMHoiLz48cGF0aCBmaWxsPSIjNmRhNTQ0IiBkPSJNMCAzNjcuM2g1MTJWNTEySDB6Ii8+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2LjEiIHI9Ijg5IiBmaWxsPSIjZmY5ODExIi8+PC9nPjwvc3ZnPgo=";

export type FlagNeProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Niger. */
export function FlagNe({ height = 24, variant = "icon", alt = "Niger", style, ...props }: FlagNeProps) {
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

export default FlagNe;
