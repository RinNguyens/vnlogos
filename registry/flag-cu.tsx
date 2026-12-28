// Flag of Cuba, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImN1LWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tMzIgMGg2ODIuN3Y1MTJILTMyeiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1wYXRoPSJ1cmwoI2N1LWEpIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzMClzY2FsZSguOTQpIj48cGF0aCBmaWxsPSIjMDAyYThmIiBkPSJNLTMyIDBoNzY4djUxMkgtMzJ6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTS0zMiAxMDIuNGg3Njh2MTAyLjRILTMyem0wIDIwNC44aDc2OHYxMDIuNEgtMzJ6Ii8+PHBhdGggZmlsbD0iI2NiMTUxNSIgZD0ibS0zMiAwIDQ0MC43IDI1NS43TC0zMiA1MTF6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE2MS44IDMyNS41IDExNC4zIDI5MGwtNDcuMiAzNS44IDE3LjYtNTguMS00Ny4yLTM2IDU4LjMtLjQgMTguMS01OCAxOC41IDU3LjggNTguMy4xLTQ2LjkgMzYuM3oiLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImN1LXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCNjdS1zcXVhcmUtYSkiPjxwYXRoIGZpbGw9IiMwMDJhOGYiIGQ9Ik0tMzIgMGg3Njh2NTEySC0zMnoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNLTMyIDEwMi40aDc2OHYxMDIuNEgtMzJ6bTAgMjA0LjhoNzY4djEwMi40SC0zMnoiLz48cGF0aCBmaWxsPSIjY2IxNTE1IiBkPSJtLTMyIDAgNDQwLjcgMjU1LjdMLTMyIDUxMXoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTYxLjggMzI1LjUgMTE0LjMgMjkwbC00Ny4yIDM1LjggMTcuNi01OC4xLTQ3LjItMzYgNTguMy0uNCAxOC4xLTU4IDE4LjUgNTcuOCA1OC4zLjEtNDYuOSAzNi4zeiIvPjwvZz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iY3Utcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNjdS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMGg1MTJ2MTAyLjRMNDgzLjggMTUxbDI4LjIgNTMuOHYxMDIuNGwtMzAuNSA1MC43IDMwLjUgNTEuN1Y1MTJIMGwzOS44LTI1N3oiLz48cGF0aCBmaWxsPSIjZmY5ODExIiBkPSJNMCA0NC41djQyM1YyNTZ6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTI3LjIgMTAyLjR2MTAyLjRINTEyVjEwMi40em0wIDIwNC44djEwMi40SDUxMlYzMDcuMnoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMCAwdjUxMmwyNTYtMjU2eiIvPjxwYXRoIGZpbGw9IiNlZWUiIGQ9Im0xMDMuNiAxODkuMiAxNi42IDUxaDUzLjZsLTQzLjQgMzEuNiAxNi42IDUxLTQzLjQtMzEuNS00My40IDMxLjUgMTYuNi01MS00My40LTMxLjZIODd6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagCuProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Cuba. */
export function FlagCu({ height = 24, variant = "icon", alt = "Cuba", style, ...props }: FlagCuProps) {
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

export default FlagCu;
