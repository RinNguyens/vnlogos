// Flag of Czechia, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDY0MHYyNDBIMHoiLz48cGF0aCBmaWxsPSIjZDcxNDFhIiBkPSJNMCAyNDBoNjQwdjI0MEgweiIvPjxwYXRoIGZpbGw9IiMxMTQ1N2UiIGQ9Ik0zNjAgMjQwIDAgMHY0ODB6Ii8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDUxMnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjZDcxNDFhIiBkPSJNMCAyNTZoNTEydjI1NkgweiIvPjxwYXRoIGZpbGw9IiMxMTQ1N2UiIGQ9Ik0zMDAgMjU2IDAgNTZ2NDAweiIvPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iY3otcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNjei1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgMGg1MTJ2MjU2bC0yNjUgNDUuMnoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMjEwIDI1NmgzMDJ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMHY1MTJsMjU2LTI1NnoiLz48L2c+PC9zdmc+Cg==";

export type FlagCzProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Czechia. */
export function FlagCz({ height = 24, variant = "icon", alt = "Czechia", style, ...props }: FlagCzProps) {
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

export default FlagCz;
