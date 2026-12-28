// Flag of Madagascar, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0Ij48cGF0aCBmaWxsPSIjZmMzZDMyIiBkPSJNMjEzLjMgMEg2NDB2MjQwSDIxMy4zeiIvPjxwYXRoIGZpbGw9IiMwMDdlM2EiIGQ9Ik0yMTMuMyAyNDBINjQwdjI0MEgyMTMuM3oiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDIxMy4zdjQ4MEgweiIvPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0Ij48cGF0aCBmaWxsPSIjZmMzZDMyIiBkPSJNMTcwLjcgMEg1MTJ2MjU2SDE3MC43eiIvPjxwYXRoIGZpbGw9IiMwMDdlM2EiIGQ9Ik0xNzAuNyAyNTZINTEydjI1NkgxNzAuN3oiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDE3MC43djUxMkgweiIvPjwvZz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ibWctcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNtZy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgMGgxNjdsNDUuNiAyNTcuNkwxNjcuMSA1MTJIMHoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMTY3IDBoMzQ1djI1NmwtMTc2LjcgNTMuNUwxNjYuOSAyNTZ6Ii8+PHBhdGggZmlsbD0iIzZkYTU0NCIgZD0iTTE2NyAyNTZoMzQ1djI1NkgxNjd6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagMgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Madagascar. */
export function FlagMg({ height = 24, variant = "icon", alt = "Madagascar", style, ...props }: FlagMgProps) {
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

export default FlagMg;
