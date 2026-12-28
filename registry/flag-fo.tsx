// Flag of Faroe Islands, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImZvLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tNzggMzJoNjQwdjQ4MEgtNzh6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2Utd2lkdGg9IjAiIGNsaXAtcGF0aD0idXJsKCNmby1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNzggLTMyKSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTS03OCAzMmg2NjMuOXY0ODBILTc4eiIvPjxwYXRoIGZpbGw9IiMwMDM4OTciIGQ9Ik0tNzYgMjE4LjdoMTg1LjlWMzJIMjE2djE4Ni43aDM3MS44djEwNi42SDIxNlY1MTJIMTA5LjlWMzI1LjNoLTE4NnoiLz48cGF0aCBmaWxsPSIjZDcyODI4IiBkPSJNLTc2IDI0NS4zaDIxMi40VjMyaDUzLjF2MjEzLjNINTg4djUzLjRIMTg5LjVWNTEyaC01M1YyOTguN0gtNzZ6Ii8+PC9nPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImZvLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMCIgY2xpcC1wYXRoPSJ1cmwoI2ZvLXNxdWFyZS1hKSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTS03OCAwaDcwOC4ydjUxMkgtNzh6Ii8+PHBhdGggZmlsbD0iIzAwMzg5NyIgZD0iTS03NS45IDE5OS4xaDE5OC4zVjBoMTEzLjN2MTk5LjFoMzk2LjZWMzEzSDIzNS43djE5OUgxMjIuNFYzMTIuOUgtNzZ6Ii8+PHBhdGggZmlsbD0iI2Q3MjgyOCIgZD0iTS03NS45IDIyNy42aDIyNi42VjBoNTYuN3YyMjcuNmg0MjQuOXY1Ni45aC00MjVWNTEyaC01Ni42VjI4NC40SC03NS45eiIvPjwvZz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZm8tcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNmby1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgMGgxMDAuMmw2Ni4xIDUzLjVMMjMzLjcgMEg1MTJ2MTg5LjNMNDY2LjMgMjU3bDQ1LjcgNjUuOFY1MTJIMjMzLjdsLTY4LTUwLjctNjUuNSA1MC43SDBWMzIyLjhsNTEuNC02OC41LTUxLjQtNjV6Ii8+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTEwMC4yIDB2MTg5LjNIMHYzMy40bDI0LjYgMzNMMCAyODkuNXYzMy40aDEwMC4yVjUxMmgzMy40bDMwLjYtMjYuMyAzNi4xIDI2LjNoMzMuNFYzMjIuOEg1MTJ2LTMzLjRsLTI0LjYtMzMuNyAyNC42LTMzdi0zMy40SDIzMy43VjBoLTMzLjRsLTMzLjggMjUuM0wxMzMuNiAweiIvPjxwYXRoIGZpbGw9IiNkODAwMjciIGQ9Ik0xMzMuNiAwdjIyMi43SDB2NjYuN2gxMzMuNlY1MTJoNjYuN1YyODkuNEg1MTJ2LTY2LjdIMjAwLjNWMHoiLz48L2c+PC9zdmc+Cg==";

export type FlagFoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Faroe Islands. */
export function FlagFo({ height = 24, variant = "icon", alt = "Faroe Islands", style, ...props }: FlagFoProps) {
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

export default FlagFo;
