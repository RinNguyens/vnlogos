// Flag of United Arab Emirates, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjMDA3MzJmIiBkPSJNMCAwaDY0MHYxNjBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAxNjBoNjQwdjE2MEgweiIvPjxwYXRoIGZpbGw9IiMwMDAwMDEiIGQ9Ik0wIDMyMGg2NDB2MTYwSDB6Ii8+PHBhdGggZmlsbD0icmVkIiBkPSJNMCAwaDIyMHY0ODBIMHoiLz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjMDA3MzJmIiBkPSJNMCAwaDUxMnYxNzAuN0gweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDE3MC43aDUxMnYxNzAuNkgweiIvPjxwYXRoIGZpbGw9IiMwMDAwMDEiIGQ9Ik0wIDM0MS4zaDUxMlY1MTJIMHoiLz48cGF0aCBmaWxsPSJyZWQiIGQ9Ik0wIDBoMTgwdjUxMkgweiIvPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iYWUtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNhZS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2EyMDAxZCIgZD0iTTAgMGgxNjdsNTIuMyAyNTJMMTY3IDUxMkgweiIvPjxwYXRoIGZpbGw9IiNlZWUiIGQ9Im0xNjcgMTY3IDE3MC44LTQ0LjZMNTEyIDE2N3YxNzhsLTE3My4yIDM2LjlMMTY3IDM0NXoiLz48cGF0aCBmaWxsPSIjNmRhNTQ0IiBkPSJNMTY3IDBoMzQ1djE2N0gxNjd6Ii8+PHBhdGggZmlsbD0iIzMzMyIgZD0iTTE2NyAzNDVoMzQ1djE2N0gxNjd6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagAeProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of United Arab Emirates. */
export function FlagAe({ height = 24, variant = "icon", alt = "United Arab Emirates", style, ...props }: FlagAeProps) {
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

export default FlagAe;
