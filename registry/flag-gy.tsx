// Flag of Guyana, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMzOTk0MDgiIGQ9Ik0yLjQgMEg2NDB2NDgwSDIuNHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNLjIgMGMtLjkgMCA2MTkuNiAyNDEuNSA2MTkuNiAyNDEuNUwwIDQ3OS44eiIvPjxwYXRoIGZpbGw9IiNmZmRlMDgiIGQ9Ik0uMyAyMC4yYzMuNCAwIDU1OSAyMTcuOSA1NTUuOSAyMjBMMS45IDQ2My4yLjMgMjAuM3oiLz48cGF0aCBmaWxsPSIjMDAwMDAxIiBkPSJNMS45LjhjMS44IDAgMjkwLjkgMjQwLjkgMjkwLjkgMjQwLjlMMS44IDQ3N3oiLz48cGF0aCBmaWxsPSIjZGUyMTEwIiBkPSJNLjMgMzMuOWMxLjYtMTUgMjYwLjkgMjA4LjQgMjYwLjkgMjA4LjRMLjIgNDUxLjdWMzMuOXoiLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMzOTk0MDgiIGQ9Ik0yIDBoNTEwdjUxMkgyeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0uMSAwYy0uNiAwIDQ5NS43IDI1Ny42IDQ5NS43IDI1Ny42TDAgNTExLjd6Ii8+PHBhdGggZmlsbD0iI2ZmZGUwOCIgZD0iTS4yIDIxLjVDMyAyMS41IDQ0Ny41IDI1NCA0NDUgMjU2LjJMMS41IDQ5NC4yLjIgMjEuNHoiLz48cGF0aCBmaWxsPSIjMDAwMDAxIiBkPSJNMS41LjhjMS41IDAgMjMyLjggMjU3IDIzMi44IDI1N0wxLjUgNTA4Ljh6Ii8+PHBhdGggZmlsbD0iI2RlMjExMCIgZD0iTS4yIDM2LjJDMS42IDIwLjIgMjA5IDI1OC41IDIwOSAyNTguNUwuMiA0ODEuOHoiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZ3ktcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNneS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzZkYTU0NCIgZD0iTTc3LjcgMEg1MTJ2NTEySDc3Ljh6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTQyNS40IDI1NC43IDMxLjQgNTEyaDQ2LjRMNTEyIDI1NiA3Ny43IDBIMzEuNHoiLz48cGF0aCBmaWxsPSIjZmZkYTQ0IiBkPSJNMjU2IDI1NiAzMS40IDUxMmw0MzYuOC0yNTZMMzEuNCAweiIvPjxwYXRoIGZpbGw9IiMzMzMiIGQ9Ik0wIDB2MS44bDIxOS42IDI1My44TDAgNTEwdjJoMzEuNGwyNTYtMjU2TDMxLjQgMHoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMCAwdjUxMmwyNTYtMjU2eiIvPjwvZz48L3N2Zz4K";

export type FlagGyProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Guyana. */
export function FlagGy({ height = 24, variant = "icon", alt = "Guyana", style, ...props }: FlagGyProps) {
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

export default FlagGy;
