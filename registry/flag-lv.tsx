// Flag of Latvia, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiM5ODFlMzIiIGQ9Ik0wIDBoNjQwdjE5MkgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDE5Mmg2NDB2OTZIMHoiLz48cGF0aCBmaWxsPSIjOTgxZTMyIiBkPSJNMCAyODhoNjQwdjE5MkgweiIvPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoNTEydjUxMkgweiIvPjxwYXRoIGZpbGw9IiM5ODFlMzIiIGQ9Ik0wIDBoNTEydjIwNC44SDB6bTAgMzA3LjJoNTEyVjUxMkgweiIvPjwvZz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ibHYtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNsdi1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2EyMDAxZCIgZD0iTTAgMGg1MTJ2MTg5LjJsLTM4LjUgNzAgMzguNSA2My42VjUxMkgwVjMyMi44bDM5LjQtNjNMMCAxODkuMXoiLz48cGF0aCBmaWxsPSIjZWVlIiBkPSJNMCAxODkuMmg1MTJ2MTMzLjZIMHoiLz48L2c+PC9zdmc+Cg==";

export type FlagLvProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Latvia. */
export function FlagLv({ height = 24, variant = "icon", alt = "Latvia", style, ...props }: FlagLvProps) {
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

export default FlagLv;
