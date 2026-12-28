// Flag of Scotland, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjMDA2NWJkIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iLjYiIGQ9Im0wIDAgNSAzTTAgM2w1LTMiIHRyYW5zZm9ybT0ic2NhbGUoMTI4IDE2MCkiLz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjMDA2NWJkIiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iLjYiIGQ9Im0wIDAgNSAzTTAgM2w1LTMiIHRyYW5zZm9ybT0ic2NhbGUoMTAyLjQgMTcwLjY2NjY3KSIvPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZ2Itc2N0LXJvdW5kLWEiPjxjaXJjbGUgY3g9IjI1NiIgY3k9IjI1NiIgcj0iMjU2IiBmaWxsPSIjZmZmIi8+PC9tYXNrPjxnIG1hc2s9InVybCgjZ2Itc2N0LXJvdW5kLWEpIj48cGF0aCBmaWxsPSIjMDA1MmI0IiBkPSJNMCA2OCA2OCAwaDM3Nmw2OCA2OHYzNzZsLTY4IDY4SDY4TDAgNDQ0WiIvPjxwYXRoIGZpbGw9IiNlZWUiIGQ9Ik0wIDB2NjhsMTg4IDE4OEwwIDQ0NHY2OGg2OGwxODgtMTg4IDE4OCAxODhoNjh2LTY4TDMyNCAyNTYgNTEyIDY4VjBoLTY4TDI1NiAxODggNjggMHoiLz48L2c+PC9zdmc+Cg==";

export type FlagGbSctProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Scotland. */
export function FlagGbSct({ height = 24, variant = "icon", alt = "Scotland", style, ...props }: FlagGbSctProps) {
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

export default FlagGbSct;
