// Flag of Sierra Leone, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMwMDAwY2QiIGQ9Ik0wIDMyMC4zaDY0MFY0ODBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAxNjAuN2g2NDB2MTU5LjZIMHoiLz48cGF0aCBmaWxsPSIjMDBjZDAwIiBkPSJNMCAwaDY0MHYxNjAuN0gweiIvPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9InNsLXNxdWFyZS1hIj48cmVjdCB3aWR0aD0iMzg0IiBoZWlnaHQ9IjUxMiIgcng9IjQuNiIgcnk9IjcuNiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1wYXRoPSJ1cmwoI3NsLXNxdWFyZS1hKSIgdHJhbnNmb3JtPSJzY2FsZSgxLjMzMzMzIDEpIj48cGF0aCBmaWxsPSIjMDAwMGNkIiBkPSJNMCAzNDEuN2g1MTJWNTEySDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMTcxLjRoNTEydjE3MC4zSDB6Ii8+PHBhdGggZmlsbD0iIzAwY2QwMCIgZD0iTTAgMGg1MTJ2MTcxLjRIMHoiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ic2wtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNzbC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0ibTAgMTY3IDI1My44LTE5LjNMNTEyIDE2N3YxNzhsLTI1NC45IDMyLjNMMCAzNDV6Ii8+PHBhdGggZmlsbD0iIzZkYTU0NCIgZD0iTTAgMGg1MTJ2MTY3SDB6Ii8+PHBhdGggZmlsbD0iIzMzOGFmMyIgZD0iTTAgMzQ1aDUxMnYxNjdIMHoiLz48L2c+PC9zdmc+Cg==";

export type FlagSlProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Sierra Leone. */
export function FlagSl({ height = 24, variant = "icon", alt = "Sierra Leone", style, ...props }: FlagSlProps) {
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

export default FlagSl;
