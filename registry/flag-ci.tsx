// Flag of Côte d’Ivoire, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMwMDlhNDQiIGQ9Ik00MjYuOCAwSDY0MHY0ODBINDI2Ljh6Ii8+PHBhdGggZmlsbD0iI2ZmODIwMCIgZD0iTTAgMGgyMTIuOXY0ODBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjEyLjkgMGgyMTR2NDgwaC0yMTR6Ii8+PC9nPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMwMDlhNDQiIGQ9Ik0zNDEuNSAwSDUxMnY1MTJIMzQxLjV6Ii8+PHBhdGggZmlsbD0iI2ZmODIwMCIgZD0iTTAgMGgxNzAuM3Y1MTJIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTcwLjMgMGgxNzEuMnY1MTJIMTcwLjN6Ii8+PC9nPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iY2ktcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNjaS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTE2NyAwaDE3OGwzMSAyNTMuMkwzNDUgNTEySDE2N2wtMzMuNC0yNTcuNHoiLz48cGF0aCBmaWxsPSIjZmY5ODExIiBkPSJNMCAwaDE2N3Y1MTJIMHoiLz48cGF0aCBmaWxsPSIjNmRhNTQ0IiBkPSJNMzQ1IDBoMTY3djUxMkgzNDV6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagCiProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Côte d’Ivoire. */
export function FlagCi({ height = 24, variant = "icon", alt = "Côte d’Ivoire", style, ...props }: FlagCiProps) {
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

export default FlagCi;
