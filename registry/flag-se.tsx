// Flag of Sweden, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjMDA1MjkzIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjZmVjYjAwIiBkPSJNMTc2IDB2MTkySDB2OTZoMTc2djE5Mmg5NlYyODhoMzY4di05NkgyNzJWMHoiLz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjMDA1MjkzIiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZmVjYjAwIiBkPSJNMTM0IDB2MjA0LjhIMHYxMDIuNGgxMzRWNTEyaDEwMi40VjMwNy4ySDUxMlYyMDQuOEgyMzYuNFYweiIvPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ic2Utcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNzZS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMGgxMzMuNmwzNS4zIDE2LjdMMjAwLjMgMEg1MTJ2MjIyLjZsLTIyLjYgMzEuNyAyMi42IDM1LjFWNTEySDIwMC4zbC0zMi0xOS44LTM0LjcgMTkuOEgwVjI4OS40bDIyLjEtMzMuM0wwIDIyMi42eiIvPjxwYXRoIGZpbGw9IiNmZmRhNDQiIGQ9Ik0xMzMuNiAwdjIyMi42SDB2NjYuOGgxMzMuNlY1MTJoNjYuN1YyODkuNEg1MTJ2LTY2LjhIMjAwLjNWMHoiLz48L2c+PC9zdmc+Cg==";

export type FlagSeProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Sweden. */
export function FlagSe({ height = 24, variant = "icon", alt = "Sweden", style, ...props }: FlagSeProps) {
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

export default FlagSe;
