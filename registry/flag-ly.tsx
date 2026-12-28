// Flag of Libya, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9Imx5LWEiPjxwYXRoIGQ9Ik0xNjYuNy0yMGg2NjYuNnY1MDBIMTY2Ljd6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgY2xpcC1wYXRoPSJ1cmwoI2x5LWEpIiB0cmFuc2Zvcm09Im1hdHJpeCguOTYgMCAwIC45NiAtMTYwIDE5LjIpIj48cGF0aCBmaWxsPSIjMjM5ZTQ2IiBkPSJNMC0yMGgxMDAwdjUwMEgweiIvPjxwYXRoIGZpbGw9IiMwMDAwMDEiIGQ9Ik0wLTIwaDEwMDB2Mzc1SDB6Ii8+PHBhdGggZmlsbD0iI2U3MDAxMyIgZD0iTTAtMjBoMTAwMHYxMjVIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNTQ0LjIgMTg1LjhhNTQuMyA1NC4zIDAgMSAwIDAgODguNCA2Mi41IDYyLjUgMCAxIDEgMC04OC40TTUzMC40IDIzMGw4NC4xLTI3LjMtNTIgNzEuNXYtODguNGw1MiA3MS41eiIvPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9Imx5LXNxdWFyZS1hIj48cGF0aCBkPSJNMjUwIDEyaDUwMHY1MDBIMjUweiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGNsaXAtcGF0aD0idXJsKCNseS1zcXVhcmUtYSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yNTYgLTEyLjMpc2NhbGUoMS4wMjQpIj48cGF0aCBmaWxsPSIjMjM5ZTQ2IiBkPSJNMCAxMmgxMDAwdjUwMEgweiIvPjxwYXRoIGZpbGw9IiMwMDAwMDEiIGQ9Ik0wIDEyaDEwMDB2Mzc1SDB6Ii8+PHBhdGggZmlsbD0iI2U3MDAxMyIgZD0iTTAgMTJoMTAwMHYxMjVIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNTQ0LjIgMjE3LjhhNTQuMyA1NC4zIDAgMSAwIDAgODguNCA2Mi41IDYyLjUgMCAxIDEgMC04OC40TTUzMC40IDI2Mmw4NC4xLTI3LjMtNTIgNzEuNXYtODguNGw1MiA3MS41eiIvPjwvZz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ibHktcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNseS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzMzMyIgZD0ibTAgMTQ0IDI1Ni0zMiAyNTYgMzJ2MjI0bC0yNTYgMzJMMCAzNjhaIi8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGg1MTJ2MTQ0SDBaIi8+PHBhdGggZmlsbD0iIzQ5NmUyZCIgZD0iTTAgMzY4aDUxMnYxNDRIMFoiLz48cGF0aCBmaWxsPSIjZWVlIiBkPSJNMjI2IDE2N2E4OSA4OSAwIDEgMCA2NyAxNTMgNzIgNzIgMCAwIDEtMzUgOCA3MiA3MiAwIDEgMSAzNS0xMzYgODkgODkgMCAwIDAtNjctMjVtOTAgNDJ2MzZsLTM0IDExIDM0IDExdjM2bDIxLTI5IDM0IDExLTIxLTI5IDIxLTI5LTM0IDExeiIvPjwvZz48L3N2Zz4K";

export type FlagLyProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Libya. */
export function FlagLy({ height = 24, variant = "icon", alt = "Libya", style, ...props }: FlagLyProps) {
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

export default FlagLy;
