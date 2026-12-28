// Flag of England, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjY2UxMTI0IiBkPSJNMjgxLjYgMGg3Ni44djQ4MGgtNzYuOHoiLz48cGF0aCBmaWxsPSIjY2UxMTI0IiBkPSJNMCAyMDEuNmg2NDB2NzYuOEgweiIvPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjY2UxMTI0IiBkPSJNMjE1IDBoODJ2NTEyaC04MnoiLz48cGF0aCBmaWxsPSIjY2UxMTI0IiBkPSJNMCAyMTVoNTEydjgySDB6Ii8+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZ2ItZW5nLXJvdW5kLWEiPjxjaXJjbGUgY3g9IjI1NiIgY3k9IjI1NiIgcj0iMjU2IiBmaWxsPSIjZmZmIi8+PC9tYXNrPjxnIG1hc2s9InVybCgjZ2ItZW5nLXJvdW5kLWEpIj48cGF0aCBmaWxsPSIjZWVlIiBkPSJNMCAwaDIwOGw0OCAzMiA0OC0zMmgyMDh2MjA4bC0zMiA0OCAzMiA0OHYyMDhIMzA0bC00OC0zMi00OCAzMkgwVjMwNGwzMi00OC0zMi00OFoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMjA4IDB2MjA4SDB2OTZoMjA4djIwOGg5NlYzMDRoMjA4di05NkgzMDRWMHoiLz48L2c+PC9zdmc+Cg==";

export type FlagGbEngProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of England. */
export function FlagGbEng({ height = 24, variant = "icon", alt = "England", style, ...props }: FlagGbEngProps) {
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

export default FlagGbEng;
