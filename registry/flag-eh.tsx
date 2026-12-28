// Flag of Western Sahara, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImVoLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tMTU4LjcgMEg1MjR2NTEyaC02ODIuN3oiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCNlaC1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTQ4Ljgpc2NhbGUoLjk0KSI+PHBhdGggZmlsbD0iIzAwMDAwMSIgZD0iTS0xNTguMyAwaDY4MC45djI1NS4zaC02ODAuOXoiLz48cGF0aCBmaWxsPSIjMDA3YTNkIiBkPSJNLTE1OC4zIDI1NS4zaDY4MC45djI1NS4zaC02ODAuOXoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNLTE1OC4zIDE0OC45aDY4MC45djIxMi44aC02ODAuOXoiLz48cGF0aCBmaWxsPSIjYzQxMTFiIiBkPSJtLTE1OC4zIDAgMzQwLjQgMjU1LjMtMzQwLjQgMjU1LjNaIi8+PGNpcmNsZSBjeD0iMzUyLjMiIGN5PSIyNTUuMyIgcj0iNjguMSIgZmlsbD0iI2M0MTExYiIvPjxjaXJjbGUgY3g9IjM3Ny45IiBjeT0iMjU1LjMiIHI9IjY4LjEiIGZpbGw9IiNmZmYiLz48cGF0aCBmaWxsPSIjYzQxMTFiIiBkPSJtMzM0IDI5Ni41IDI5LjEtMjAuNyAyOC44IDIxLTEwLjgtMzQgMjktMjAuOS0zNS43LS4yLTExLTM0LTExLjIgMzMuOS0zNS43LS4yIDI4LjcgMjEuMi0xMS4xIDM0eiIvPjwvZz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjMDAwMDAxIiBkPSJNMCAwaDUxMnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjMDA3YTNkIiBkPSJNMCAyNTZoNTEydjI1NkgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDE0OS4zaDUxMnYyMTMuM0gweiIvPjxwYXRoIGZpbGw9IiNjNDExMWIiIGQ9Im0wIDAgMjU2IDI1NkwwIDUxMloiLz48ZyBzdHJva2Utd2lkdGg9IjEuNyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEzNSAtNi41KXNjYWxlKDEuMDI1MzkpIj48Y2lyY2xlIGN4PSI1MTIiIGN5PSIyNTYiIHI9IjY4LjMiIGZpbGw9IiNjNDExMWIiLz48Y2lyY2xlIGN4PSI1MzcuNiIgY3k9IjI1NiIgcj0iNjguMyIgZmlsbD0iI2ZmZiIvPjxwYXRoIGZpbGw9IiNjNDExMWIiIGQ9Im00OTMuNyAyOTcuMyAyOS0yMC44IDI5IDIxLjItMTAuOC0zNC4yIDI5LTIxLTM1LjgtLjItMTEtMzQtMTEuMyAzMy45LTM1LjctLjEgMjguNyAyMS4yeiIvPjwvZz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZWgtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNlaC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0ibTkwLjEgMTQ0LjggMjEwLjUtMjcuN0w1MTIgMTQ0Ljh2MjIyLjZsLTIwOSAzMi40LTIxMy0zMi40eiIvPjxwYXRoIGZpbGw9IiMzMzMiIGQ9Ik0wIDBoNTEydjE0NC44SDI4LjJ6Ii8+PHBhdGggZmlsbD0iIzQ5NmUyZCIgZD0iTTM5LjUgMzY3LjRINTEyVjUxMkgweiIvPjxwYXRoIGZpbGw9IiNkODAwMjciIGQ9Ik0wIC4xVjUxMmguMUwyNTYgMjU2LjF6bTM2NS4xIDE3OC4xYTc4IDc4IDAgMSAwIDE4LjkgMTU0IDc4IDc4IDAgMCAxIDAtMTUyLjIgNzguMiA3OC4yIDAgMCAwLTE4LjktMS44Ii8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0ibTM4Ny4zIDIwNi4xIDExIDM0aDM1LjhsLTI5IDIxIDExLjEgMzQtMjktMjEtMjguOSAyMSAxMS4xLTM0LTI5LTIxaDM1Ljh6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagEhProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Western Sahara. */
export function FlagEh({ height = 24, variant = "icon", alt = "Western Sahara", style, ...props }: FlagEhProps) {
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

export default FlagEh;
