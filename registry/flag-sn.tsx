// Flag of Senegal, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0Ij48cGF0aCBmaWxsPSIjMGI3MjI2IiBkPSJNMCAwaDIxMy4zdjQ4MEgweiIvPjxwYXRoIGZpbGw9IiNmZjAiIGQ9Ik0yMTMuMyAwaDIxMy4zdjQ4MEgyMTMuM3oiLz48cGF0aCBmaWxsPSIjYmMwMDAwIiBkPSJNNDI2LjYgMEg2NDB2NDgwSDQyNi42eiIvPjwvZz48cGF0aCBmaWxsPSIjMGI3MjI2IiBkPSJNMzM1LjUgMjI0LjRoNTMuOWwtNDIuNSAzMi43IDE1LjYgNTItNDIuNS0zMi43LTQyLjQgMzEuMkwyOTMgMjU3bC00Mi41LTMyLjdIMzAzbDE3LTUzLjV6Ii8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0Ij48cGF0aCBmaWxsPSIjMGI3MjI2IiBkPSJNMCAwaDE3MC43djUxMkgweiIvPjxwYXRoIGZpbGw9IiNmZjAiIGQ9Ik0xNzAuNyAwaDE3MC42djUxMkgxNzAuN3oiLz48cGF0aCBmaWxsPSIjYmMwMDAwIiBkPSJNMzQxLjMgMEg1MTJ2NTEySDM0MS4zeiIvPjwvZz48cGF0aCBmaWxsPSIjMGI3MjI2IiBkPSJNMjczLjYgMjM5SDMzMWwtNDUuMiAzNSAxNi41IDU1LjQtNDUuMy0zNS00NS4yIDMzLjQgMTYuNS01My45TDE4MyAyMzloNTZsMTguMS01N3oiLz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ic24tcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNzbi1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0iTTE0NC44IDBoMjIyLjRsMzIgMjYwLTMyIDI1MkgxNDQuOGwtMzIuMS0yNTZ6Ii8+PHBhdGggZmlsbD0iIzQ5NmUyZCIgZD0iTTAgMGgxNDQuOHY1MTJIMHoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMzY3LjIgMEg1MTJ2NTEySDM2Ny4yeiIvPjxwYXRoIGZpbGw9IiM0OTZlMmQiIGQ9Im0yNTYuMSAxNjcgMjIuMSA2OGg3MS41TDI5MiAyNzdsMjIgNjgtNTcuOC00Mi01Ny45IDQyIDIyLjEtNjgtNTcuOC00MkgyMzR6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagSnProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Senegal. */
export function FlagSn({ height = 24, variant = "icon", alt = "Senegal", style, ...props }: FlagSnProps) {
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

export default FlagSn;
