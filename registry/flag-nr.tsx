// Flag of Nauru, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9Im5yLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tNTQuNyAwSDYyOHY1MTJILTU0Ljd6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2Utd2lkdGg9IjFwdCIgY2xpcC1wYXRoPSJ1cmwoI25yLWEpIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg1MS4zKXNjYWxlKC45Mzc1KSI+PHBhdGggZmlsbD0iIzAwMjE3MCIgZD0iTS0xNDAgMEg4ODR2NTEySC0xNDB6Ii8+PHBhdGggZmlsbD0iI2ZmYjIwZCIgZD0iTS0xNDAgMjM0LjFIODg0VjI3OEgtMTQweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0xNjEuOCA0MzgtMzMtMzMtMTAuNSA0NS40LTEyLTQ1LTMxLjkgMzQgMTIuMS00NUw0MiA0MDcuOWwzMy0zMy00NS40LTEwLjYgNDUtMTItMzQtMzEuOCA0NSAxMkw3MiAyODhsMzMgMzMgMTAuNi00NS40IDEyIDQ1IDMxLjgtMzQtMTIgNDUgNDQuNS0xMy41LTMzIDMzIDQ1LjQgMTAuNS00NSAxMiAzNCAzMi00NS0xMi4yeiIvPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9Im5yLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMTM1LjYgMGg0OTYuMXY0OTZoLTQ5NnoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0IiBjbGlwLXBhdGg9InVybCgjbnItc3F1YXJlLWEpIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTQwKXNjYWxlKDEuMDMyMSkiPjxwYXRoIGZpbGw9IiMwMDIxNzAiIGQ9Ik0wIDBoOTkyLjF2NDk2SDB6Ii8+PHBhdGggZmlsbD0iI2ZmYjIwZCIgZD0iTTAgMjI2LjhoOTkyLjF2NDIuNEgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0yOTIuNCA0MjQuNC0zMS45LTMyLTEwLjIgNDQtMTEuNy00My43LTMwLjkgMzMgMTEuOC00My42LTQzLjIgMTMgMzItMzEuOC00NC0xMC4zIDQzLjYtMTEuNi0zMy0zMSA0My42IDExLjgtMTMtNDMuMiAzMS44IDMyIDEwLjMtNDQgMTEuNyA0My42IDMwLjgtMzIuOS0xMS43IDQzLjYgNDMuMi0xMy0zMiAzMS44IDQ0IDEwLjNMMjkwIDM2MmwzMyAzMC45LTQzLjctMTEuN3oiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ibnItcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNuci1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMGg1MTJ2MjMzLjdMNDk0LjMgMjU3bDE3LjcgMjEuM1Y1MTJIMFYyNzguM2wxOC43LTIyLjlMMCAyMzMuN3oiLz48cGF0aCBmaWxsPSIjZWVlIiBkPSJtMjExLjUgMzQ1LTI4LjcgMTMuNSAxNS4zIDI3LjgtMzEuMi02LTQgMzEuNS0yMS42LTIzLjEtMjEuNyAyMy4xLTQtMzEuNC0zMS4xIDYgMTUuMy0yNy45TDcxIDM0NWwyOC43LTEzLjQtMTUuMy0yNy44IDMxLjEgNiA0LTMxLjUgMjEuNyAyMy4xIDIxLjctMjMuMSA0IDMxLjQgMzEtNi0xNS4yIDI3Ljl6Ii8+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0iTTAgMjMzLjdoNTEydjQ0LjZIMHoiLz48L2c+PC9zdmc+Cg==";

export type FlagNrProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Nauru. */
export function FlagNr({ height = 24, variant = "icon", alt = "Nauru", style, ...props }: FlagNrProps) {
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

export default FlagNr;
