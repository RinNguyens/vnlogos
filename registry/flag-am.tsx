// Flag of Armenia, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZDkwMDEyIiBkPSJNMCAwaDY0MHYxNjBIMHoiLz48cGF0aCBmaWxsPSIjMDAzM2EwIiBkPSJNMCAxNjBoNjQwdjE2MEgweiIvPjxwYXRoIGZpbGw9IiNmMmE4MDAiIGQ9Ik0wIDMyMGg2NDB2MTYwSDB6Ii8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZDkwMDEyIiBkPSJNMCAwaDUxMnYxNzAuN0gweiIvPjxwYXRoIGZpbGw9IiMwMDMzYTAiIGQ9Ik0wIDE3MC43aDUxMnYxNzAuNkgweiIvPjxwYXRoIGZpbGw9IiNmMmE4MDAiIGQ9Ik0wIDM0MS4zaDUxMlY1MTJIMHoiLz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iYW0tcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNhbS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0ibTAgMTcxIDI1Ni0zMiAyNTYgMzJ2MTcwbC0yNTYgMzJMMCAzNDFaIi8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGg1MTJ2MTcxSDBaIi8+PHBhdGggZmlsbD0iI2ZmOTgxMSIgZD0iTTAgMzQxaDUxMnYxNzFIMFoiLz48L2c+PC9zdmc+Cg==";

export type FlagAmProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Armenia. */
export function FlagAm({ height = 24, variant = "icon", alt = "Armenia", style, ...props }: FlagAmProps) {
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

export default FlagAm;
