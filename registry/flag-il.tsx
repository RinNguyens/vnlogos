// Flag of Israel, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImlsLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tODcuNiAwSDU5NXY1MTJILTg3LjZ6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXBhdGg9InVybCgjaWwtYSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDgyLjEpc2NhbGUoLjk0KSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTYxOS40IDUxMkgtMTEyVjBoNzMxLjR6Ii8+PHBhdGggZmlsbD0iIzAwMzhiOCIgZD0iTTYxOS40IDExNS4ySC0xMTJWNDhoNzMxLjR6bTAgMzUwLjVILTExMnYtNjcuMmg3MzEuNHptLTQ4My0yNzUgMTEwLjEgMTkxLjZMMzU5IDE5MS42eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0yMjUuOCAzMTcuOCAyMC45IDM1LjUgMjEuNC0zNS4zeiIvPjxwYXRoIGZpbGw9IiMwMDM4YjgiIGQ9Ik0xMzYgMzIwLjYgMjQ2LjIgMTI5bDExMi40IDE5MC44eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0yMjUuOCAxOTEuNiAyMC45LTM1LjUgMjEuNCAzNS40ek0xODIgMjcxLjFsLTIxLjcgMzYgNDEtLjEtMTkuMy0zNnptLTIxLjMtNjYuNSA0MS4yLjMtMTkuOCAzNi4zem0xNTEuMiA2NyAyMC45IDM1LjUtNDEuNy0uNXptMjAuNS02Ny00MS4yLjMgMTkuOCAzNi4zem0tMTE0LjMgMEwxODkuNyAyNTZsMjguOCA1MC4zIDUyLjggMS4yIDMyLTUxLjUtMjkuNi01MnoiLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImlsLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCNpbC1zcXVhcmUtYSkiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik02MTkuNCA1MTJILTExMlYwaDczMS40eiIvPjxwYXRoIGZpbGw9IiMwMDM4YjgiIGQ9Ik02MTkuNCAxMTUuMkgtMTEyVjQ4aDczMS40em0wIDM1MC41SC0xMTJ2LTY3LjJoNzMxLjR6bS00ODMtMjc1IDExMC4xIDE5MS42TDM1OSAxOTEuNnoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMjI1LjggMzE3LjggMjAuOSAzNS41IDIxLjQtMzUuM3oiLz48cGF0aCBmaWxsPSIjMDAzOGI4IiBkPSJNMTM2IDMyMC42IDI0Ni4yIDEyOWwxMTIuNCAxOTAuOHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMjI1LjggMTkxLjYgMjAuOS0zNS41IDIxLjQgMzUuNHpNMTgyIDI3MS4xbC0yMS43IDM2IDQxLS4xLTE5LjMtMzZ6bS0yMS4zLTY2LjUgNDEuMi4zLTE5LjggMzYuM3ptMTUxLjIgNjcgMjAuOSAzNS41LTQxLjctLjV6bTIwLjUtNjctNDEuMi4zIDE5LjggMzYuM3ptLTExNC4zIDBMMTg5LjcgMjU2bDI4LjggNTAuMyA1Mi44IDEuMiAzMi01MS41LTI5LjYtNTJ6Ii8+PC9nPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iaWwtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNpbC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgMGg1MTJ2NTUuN2wtMjUgMzIuNyAyNSAzNHYyNjcuMmwtMjYgMzYgMjYgMzAuN1Y1MTJIMHYtNTUuN2wyNC44LTM0LjFMMCAzODkuNlYxMjIuNGwyNy4yLTMzLjJMMCA1NS43eiIvPjxwYXRoIGZpbGw9IiMwMDUyYjQiIGQ9Ik0wIDU1Ljd2NjYuN2g1MTJWNTUuN3ptMCAzMzMuOXY2Ni43aDUxMnYtNjYuN3ptMzUyLjQtMTg5LjNIMjg4bC0zMi01NS42LTMyLjEgNTUuNmgtNjQuM2wzMi4xIDU1LjctMzIgNTUuN2g2NC4ybDMyLjEgNTUuNiAzMi4xLTU1LjZoNjQuM0wzMjAuMyAyNTZsMzItNTUuN3ptLTU3IDU1LjctMTkuNyAzNC4yaC0zOS40TDIxNi41IDI1NmwxOS44LTM0LjJoMzkuNGwxOS44IDM0LjJ6TTI1NiAxODcuNmw3LjMgMTIuN2gtMTQuNnptLTU5LjIgMzQuMmgxNC43bC03LjQgMTIuN3ptMCA2OC40IDcuMy0xMi43IDcuNCAxMi43em01OS4yIDM0LjItNy4zLTEyLjdoMTQuNnptNTkuMi0zNC4yaC0xNC43bDcuNC0xMi43em0tMTQuNy02OC40aDE0LjdsLTcuMyAxMi43eiIvPjwvZz48L3N2Zz4K";

export type FlagIlProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Israel. */
export function FlagIl({ height = 24, variant = "icon", alt = "Israel", style, ...props }: FlagIlProps) {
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

export default FlagIl;
