// Flag of Mauritius, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMwMGEwNGQiIGQ9Ik0wIDM2MGg2NDB2MTIwSDB6Ii8+PHBhdGggZmlsbD0iIzE1MWY2ZCIgZD0iTTAgMTIwaDY0MHYxMjBIMHoiLz48cGF0aCBmaWxsPSIjZWUyNzM3IiBkPSJNMCAwaDY0MHYxMjBIMHoiLz48cGF0aCBmaWxsPSIjZmZjZDAwIiBkPSJNMCAyNDBoNjQwdjEyMEgweiIvPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMwMDlmNGQiIGQ9Ik0wIDM4NGg1MTJ2MTI4SDB6Ii8+PHBhdGggZmlsbD0iIzE1MWY2ZCIgZD0iTTAgMTI4aDUxMnYxMjhIMHoiLz48cGF0aCBmaWxsPSIjZWUyNzM3IiBkPSJNMCAwaDUxMnYxMjhIMHoiLz48cGF0aCBmaWxsPSIjZmZjZDAwIiBkPSJNMCAyNTZoNTEydjEyOEgweiIvPjwvZz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ibXUtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNtdS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzZkYTU0NCIgZD0ibTAgMzc4LjMgMjU0LTM3LjEgMjU4IDM3VjUxMkgweiIvPjxwYXRoIGZpbGw9IiNmZmRhNDQiIGQ9Im0wIDI1Ni4xIDI1Mi4yLTMzLjNMNTEyIDI1NnYxMjIuNEgweiIvPjxwYXRoIGZpbGw9IiMwMDUyYjQiIGQ9Ik0wIDEzMy43IDI0OS43IDk3IDUxMiAxMzMuN3YxMjIuNEgweiIvPjxwYXRoIGZpbGw9IiNkODAwMjciIGQ9Ik0wIDBoNTEydjEzMy43SDB6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagMuProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Mauritius. */
export function FlagMu({ height = 24, variant = "icon", alt = "Mauritius", style, ...props }: FlagMuProps) {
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

export default FlagMu;
