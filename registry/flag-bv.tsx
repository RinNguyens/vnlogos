// Flag of Bouvet Island, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImJ2LWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0wIDBoNjQwdjQ4MEgweiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGZpbGwtcnVsZT0iZXZlbm9kZCIgc3Ryb2tlLXdpZHRoPSIxcHQiIGNsaXAtcGF0aD0idXJsKCNidi1hKSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTS0yOCAwaDY5OS43djUxMkgtMjh6Ii8+PHBhdGggZmlsbD0iI2Q3MjgyOCIgZD0iTS01My03Ny44aDIxOC43djI3Ni4ySC01M3pNMjg5LjQtLjZoMzgxdjE5OWgtMzgxek0tMjcuNiAzMjBoMTkwLjR2MTkwLjNILTI3LjZ6bTMxOS42IDIuMWgzNzguM3YxODguMkgyOTJ6Ii8+PHBhdGggZmlsbD0iIzAwMzg5NyIgZD0iTTE5Ni43LTI1LjRIMjYxdjUzNS43aC02NC41eiIvPjxwYXRoIGZpbGw9IiMwMDM4OTciIGQ9Ik0tMjcuNiAyMjQuOGg2OTh2NjMuNWgtNjk4eiIvPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImJ2LXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0IiBjbGlwLXBhdGg9InVybCgjYnYtc3F1YXJlLWEpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNLTY4IDBoNjk5Ljd2NTEySC02OHoiLz48cGF0aCBmaWxsPSIjZDcyODI4IiBkPSJNLTkzLTc3LjhoMjE4Ljd2Mjc2LjJILTkzek0yNDkuNC0uNmgzODF2MTk5aC0zODF6TS02Ny42IDMyMGgxOTAuNHYxOTAuM0gtNjcuNXptMzE5LjYgMi4xaDM3OC4zdjE4OC4ySDI1MnoiLz48cGF0aCBmaWxsPSIjMDAzODk3IiBkPSJNMTU2LjctMjUuNEgyMjF2NTM1LjdoLTY0LjV6Ii8+PHBhdGggZmlsbD0iIzAwMzg5NyIgZD0iTS02Ny41IDIyNC44aDY5Ny44djYzLjVILTY3LjV6Ii8+PC9nPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iYnYtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNidi1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGgxMDAuMmw2Ni4xIDUzLjVMMjMzLjcgMEg1MTJ2MTg5LjNMNDY2LjMgMjU3bDQ1LjcgNjUuOFY1MTJIMjMzLjdsLTY4LTUwLjctNjUuNSA1MC43SDBWMzIyLjhsNTEuNC02OC41LTUxLjQtNjV6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTEwMC4yIDB2MTg5LjNIMHYzMy40bDI0LjYgMzNMMCAyODkuNXYzMy40aDEwMC4yVjUxMmgzMy40bDMwLjYtMjYuMyAzNi4xIDI2LjNoMzMuNFYzMjIuOEg1MTJ2LTMzLjRsLTI0LjYtMzMuNyAyNC42LTMzdi0zMy40SDIzMy43VjBoLTMzLjRsLTMzLjggMjUuM0wxMzMuNiAweiIvPjxwYXRoIGZpbGw9IiMwMDUyYjQiIGQ9Ik0xMzMuNiAwdjIyMi43SDB2NjYuN2gxMzMuNlY1MTJoNjYuN1YyODkuNEg1MTJ2LTY2LjdIMjAwLjNWMHoiLz48L2c+PC9zdmc+Cg==";

export type FlagBvProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Bouvet Island. */
export function FlagBv({ height = 24, variant = "icon", alt = "Bouvet Island", style, ...props }: FlagBvProps) {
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

export default FlagBv;
