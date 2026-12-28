// Flag of North Korea, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImtwLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik01IC4xaDY4Mi42VjUxMkg1LjF6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXBhdGg9InVybCgja3AtYSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC00LjggLS4xKXNjYWxlKC45Mzc2OCkiPjxwYXRoIGZpbGw9IiNmZmYiIHN0cm9rZT0iIzAwMCIgZD0iTTc3NiA1MTEuNUgtNzZWLjVoODUyeiIvPjxwYXRoIGZpbGw9IiMzZTU2OTgiIGQ9Ik03NzYgNDE5SC03NnY5Mi41aDg1MnoiLz48cGF0aCBmaWxsPSIjYzYwMDAwIiBkPSJNNzc2IDM5Ny42SC03NlYxMTQuNGg4NTJ6Ii8+PHBhdGggZmlsbD0iIzNlNTY5OCIgZD0iTTc3NiAuNkgtNzZWOTNoODUyeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0zMjguNSAyNTZjMCA2My41LTUzIDExNS0xMTguNiAxMTVTOTEuMyAzMTkuNSA5MS4zIDI1NnM1My0xMTQuOCAxMTguNi0xMTQuOCAxMTguNiA1MS40IDExOC42IDExNC45eiIvPjxwYXRoIGZpbGw9IiNjNDAwMDAiIGQ9Im0xNzUuOCAyNzAuNi01Ny00MC43IDcxLS4yIDIyLjctNjYuNCAyMS4xIDY2LjEgNzEtLjQtNTcuOSA0MS4yIDIxLjMgNjYuMS01Ny00MC43LTU4IDQxLjN6Ii8+PC9nPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImtwLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNOTIuMiA3LjhoNTkzLjZ2NDg1LjVIOTIuMnoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCNrcC1zcXVhcmUtYSkiIHRyYW5zZm9ybT0ibWF0cml4KC44NjI1NCAwIDAgMS4wNTQ2IC03OS41IC04LjMpIj48cGF0aCBmaWxsPSIjZmZmIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMS4xIiBkPSJNOTkxLjggNDkyLjlINC4yVjguNGg5ODcuNnoiLz48cGF0aCBmaWxsPSIjM2U1Njk4IiBkPSJNOTkxLjggNDA1LjJINC4yVjQ5M2g5ODcuNnoiLz48cGF0aCBmaWxsPSIjYzYwMDAwIiBkPSJNOTkxLjggMzg0LjlINC4yVjExNi40aDk4Ny42eiIvPjxwYXRoIGZpbGw9IiMzZTU2OTgiIGQ9Ik05OTEuOCA4LjRINC4yVjk2aDk4Ny42eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik00NzMgMjUwLjdjMCA2MC4xLTYxLjUgMTA4LjktMTM3LjQgMTA4LjlTMTk4IDMxMC44IDE5OCAyNTAuNmMwLTYwLjEgNjEuNi0xMDguOSAxMzcuNi0xMDguOVM0NzMgMTkwLjUgNDczIDI1MC43Ii8+PHBhdGggZmlsbD0iI2M0MDAwMCIgZD0ibTQwMi45IDMyNi44LTY2LjEtMzguNi02Ny4xIDM5IDI2LjMtNjIuOC02Ni4xLTM4LjUgODIuNC0uMyAyNi4yLTYzIDI0LjUgNjIuOCA4Mi40LS40LTY3LjIgMzl6Ii8+PC9nPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ia3Atcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNrcC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMGg1MTJ2ODlsLTYxLjIgMTY1LjZMNTEyIDQyM3Y4OUgwdi04OWw2Mi41LTE3NC42TDAgODl6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgODloNTEydjMzLjRsLTI4LjEgMTMwTDUxMiAzODkuN1Y0MjNIMHYtMzMuNEwzMCAyNTUgMCAxMjIuNHoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMCAxMjIuNGg1MTJ2MjY3LjJIMHoiLz48Y2lyY2xlIGN4PSIxNTcuNSIgY3k9IjI1NiIgcj0iOTguNSIgZmlsbD0iI2VlZSIvPjxwYXRoIGZpbGw9IiNkODAwMjciIGQ9Im0xNTcuNSAxNTcuNSAyMi4xIDY4aDcxLjZsLTU4IDQyIDIyLjMgNjguMy01OC00Mi4zLTU4IDQyLjIgMjIuMi02OC4xLTU3LjktNDJoNzEuNnoiLz48L2c+PC9zdmc+Cg==";

export type FlagKpProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of North Korea. */
export function FlagKp({ height = 24, variant = "icon", alt = "North Korea", style, ...props }: FlagKpProps) {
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

export default FlagKp;
