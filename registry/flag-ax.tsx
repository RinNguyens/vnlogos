// Flag of Åland Islands, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImF4LWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0xMDYuMyAwaDExMzMuM3Y4NTBIMTA2LjN6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgY2xpcC1wYXRoPSJ1cmwoI2F4LWEpIiB0cmFuc2Zvcm09Im1hdHJpeCguNTY0NzIgMCAwIC41NjQ4MiAtNjAgLS4xKSI+PHBhdGggZmlsbD0iIzAwNTNhNSIgZD0iTTAgMGgxMzAwdjg1MEgweiIvPjxnIGZpbGw9IiNmZmNlMDAiPjxwYXRoIGQ9Ik00MDAgMGgyNTB2ODUwSDQwMHoiLz48cGF0aCBkPSJNMCAzMDBoMTMwMHYyNTBIMHoiLz48L2c+PGcgZmlsbD0iI2QyMTAzNCI+PHBhdGggZD0iTTQ3NSAwaDEwMHY4NTBINDc1eiIvPjxwYXRoIGQ9Ik0wIDM3NWgxMzAwdjEwMEgweiIvPjwvZz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImF4LXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMTY2IDBoODUwdjg1MEgxNjZ6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgY2xpcC1wYXRoPSJ1cmwoI2F4LXNxdWFyZS1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEwMClzY2FsZSguNjAyNCkiPjxwYXRoIGZpbGw9IiMwMDUzYTUiIGQ9Ik0wIDBoMTMwMHY4NTBIMHoiLz48ZyBmaWxsPSIjZmZjZTAwIj48cGF0aCBkPSJNNDAwIDBoMjUwdjg1MEg0MDB6Ii8+PHBhdGggZD0iTTAgMzAwaDEzMDB2MjUwSDB6Ii8+PC9nPjxnIGZpbGw9IiNkMjEwMzQiPjxwYXRoIGQ9Ik00NzUgMGgxMDB2ODUwSDQ3NXoiLz48cGF0aCBkPSJNMCAzNzVoMTMwMHYxMDBIMHoiLz48L2c+PC9nPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iYXgtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNheC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMGgxMDAuMmw2OC4zIDQwLjdMMjMzLjcgMEg1MTJ2MTg5LjJsLTQ1LjUgNjYgNDUuNSA2OC42VjUxMkgyMzMuN2wtNjUuOC0zOS4yLTY3LjcgMzkuMkgwVjMyMi44bDQ1LjYtNjcuNUwwIDE4OS4yeiIvPjxwYXRoIGZpbGw9IiNmZmRhNDQiIGQ9Ik0xMDAuMiAwdjE4OS4ySDB2MzMuNGwyMyAzNC0yMyAzMi44djMzLjRoMTAwLjJWNTEyaDMzLjRsMzMuOS0yMi42IDMyLjggMjIuNmgzMy40VjMyMy44SDUxMnYtMzQuNGwtMjQuMi0zMi4yIDI0LjItMzQuNnYtMzMuNEgyMzMuN1YwaC0zMy40bC0zMi42IDIwLTM0LjEtMjB6Ii8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTEzMy42IDB2MjIyLjZIMHY2Ni44aDEzMy42VjUxMmg2Ni43VjI4OS40SDUxMnYtNjYuOEgyMDAuM1YweiIvPjwvZz48L3N2Zz4K";

export type FlagAxProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Åland Islands. */
export function FlagAx({ height = 24, variant = "icon", alt = "Åland Islands", style, ...props }: FlagAxProps) {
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

export default FlagAx;
