// Flag of Wallis and Futuna, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjMDAwMDkxIiBkPSJNMCAwaDIxMy4zdjQ4MEgweiIvPjxwYXRoIGZpbGw9IiNlMTAwMGYiIGQ9Ik00MjYuNyAwSDY0MHY0ODBINDI2Ljd6Ii8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjMDAwMDkxIiBkPSJNMCAwaDE3MC43djUxMkgweiIvPjxwYXRoIGZpbGw9IiNlMTAwMGYiIGQ9Ik0zNDEuMyAwSDUxMnY1MTJIMzQxLjN6Ii8+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0id2Ytcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCN3Zi1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTI1NiAwaDI1NnY1MTJIMFYyNTZaIi8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgMGgyNTZ2MjU2SDBaIi8+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMGg3NXYyMjRIMFoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMTQ5IDBoNzV2MjI0aC03NXoiLz48cGF0aCBmaWxsPSIjZWVlIiBkPSJtMzg0IDIzMi03Mi03MmgxNDR6bS0yNCAyNC03Mi03MnYxNDR6bTI0IDI0LTcyIDcyaDE0NHptMjQtMjQgNzItNzJ2MTQ0eiIvPjwvZz48L3N2Zz4K";

export type FlagWfProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Wallis and Futuna. */
export function FlagWf({ height = 24, variant = "icon", alt = "Wallis and Futuna", style, ...props }: FlagWfProps) {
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

export default FlagWf;
