// Flag of Germany, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZmMwIiBkPSJNMCAzMjBoNjQwdjE2MEgweiIvPjxwYXRoIGZpbGw9IiMwMDAwMDEiIGQ9Ik0wIDBoNjQwdjE2MEgweiIvPjxwYXRoIGZpbGw9InJlZCIgZD0iTTAgMTYwaDY0MHYxNjBIMHoiLz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZmMwIiBkPSJNMCAzNDEuM2g1MTJWNTEySDB6Ii8+PHBhdGggZmlsbD0iIzAwMDAwMSIgZD0iTTAgMGg1MTJ2MTcwLjdIMHoiLz48cGF0aCBmaWxsPSJyZWQiIGQ9Ik0wIDE3MC43aDUxMnYxNzAuNkgweiIvPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZGUtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNkZS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0ibTAgMzQ1IDI1Ni43LTI1LjVMNTEyIDM0NXYxNjdIMHoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJtMCAxNjcgMjU1LTIzIDI1NyAyM3YxNzhIMHoiLz48cGF0aCBmaWxsPSIjMzMzIiBkPSJNMCAwaDUxMnYxNjdIMHoiLz48L2c+PC9zdmc+Cg==";

export type FlagDeProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Germany. */
export function FlagDe({ height = 24, variant = "icon", alt = "Germany", style, ...props }: FlagDeProps) {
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

export default FlagDe;
