// Flag of Kuwait, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9Imt3LWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0wIDBoNjgyLjd2NTEySDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2Utd2lkdGg9IjFwdCIgY2xpcC1wYXRoPSJ1cmwoI2t3LWEpIiB0cmFuc2Zvcm09InNjYWxlKC45Mzc1KSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMTcwLjZoMTAyNHYxNzAuN0gweiIvPjxwYXRoIGZpbGw9IiNmMzE4MzAiIGQ9Ik0wIDM0MS4zaDEwMjRWNTEySDB6Ii8+PHBhdGggZmlsbD0iIzAwZDk0MSIgZD0iTTAgMGgxMDI0djE3MC43SDB6Ii8+PHBhdGggZmlsbD0iIzAwMDAwMSIgZD0iTTAgMHY1MTJsMjU1LjQtMTcwLjcuNi0xNzAuOHoiLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9Imt3LXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMCAwaDQ5NnY0OTZIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0IiBjbGlwLXBhdGg9InVybCgja3ctc3F1YXJlLWEpIiB0cmFuc2Zvcm09InNjYWxlKDEuMDMyMSkiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDE2NS4zaDk5Mi4xdjE2NS40SDB6Ii8+PHBhdGggZmlsbD0iI2YzMTgzMCIgZD0iTTAgMzMwLjdoOTkyLjF2MTY1LjRIMHoiLz48cGF0aCBmaWxsPSIjMDBkOTQxIiBkPSJNMCAwaDk5Mi4xdjE2NS40SDB6Ii8+PHBhdGggZmlsbD0iIzAwMDAwMSIgZD0iTTAgMHY0OTZsMjQ3LjUtMTY1LjMuNS0xNjUuNXoiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ia3ctcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNrdy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTEzOC40IDE0NyA1MTIgMTY3djE3OGwtMzczLjYgMjB6Ii8+PHBhdGggZmlsbD0iIzZkYTU0NCIgZD0ibTAgMCAxMzguNCAxNjdINTEyVjB6Ii8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0ibTAgNTEyIDEzOC40LTE2N0g1MTJ2MTY3eiIvPjxwYXRoIGZpbGw9IiMzMzMiIGQ9Ik0xNjcgMTY3IDAgMHY1MTJsMTY3LTE2N3oiLz48L2c+PC9zdmc+Cg==";

export type FlagKwProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Kuwait. */
export function FlagKw({ height = 24, variant = "icon", alt = "Kuwait", style, ...props }: FlagKwProps) {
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

export default FlagKw;
