// Flag of St. Vincent and Grenadines, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiNmNGYxMDAiIGQ9Ik0wIDBoNjQwdjQ4MEgweiIvPjxwYXRoIGZpbGw9IiMxOTlhMDAiIGQ9Ik00OTAgMGgxNTB2NDgwSDQ5MHoiLz48cGF0aCBmaWxsPSIjMDA1OGFhIiBkPSJNMCAwaDE1MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjMTk5YTAwIiBkPSJtMjU5LjMgMTMwLTQ2LjQgNzEuMyA0NC43IDc0LjQgNDMuOC03My43em0xMjEuMiAwLTQ2LjMgNzEuMyA0NC43IDc0LjQgNDMuOC03My43em0tNjEuMiA5Ny4zLTQ2LjQgNzEuNCA0NC44IDc0LjQgNDMuOC03My43LTQyLjItNzJ6Ii8+PC9nPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0Ij48cGF0aCBmaWxsPSIjZjRmMTAwIiBkPSJNMCAwaDUxMC40djUxMkgweiIvPjxwYXRoIGZpbGw9IiMxOTlhMDAiIGQ9Ik0zODUuNiAwSDUxMnY1MTJIMzg1LjZ6Ii8+PHBhdGggZmlsbD0iIzAwNThhYSIgZD0iTTAgMGgxMjYuNHY1MTJIMHoiLz48L2c+PHBhdGggZmlsbD0iIzE5OWEwMCIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJtMTkxLjIgMTM4LjYtNDkuNSA3Ni4yIDQ3LjggNzkuMyA0Ni43LTc4LjZ6bTEyOS40IDBMMjcxIDIxNC44bDQ3LjcgNzkuMyA0Ni44LTc4LjYtNDUtNzYuOXptLTY1LjQgMTAzLjktNDkuNCA3Ni4xIDQ3LjcgNzkuNCA0Ni43LTc4Ljd6Ii8+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0idmMtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCN2Yy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0iTTM3OC41IDBIMTMzLjdsLTIyLjMgMjU2IDIyLjMgMjU2aDI0NC44bDIyLjMtMjU2eiIvPjxwYXRoIGZpbGw9IiMzMzhhZjMiIGQ9Ik0xMzMuNyA1MTJWMEgwdjUxMnoiLz48cGF0aCBmaWxsPSIjNmRhNTQ0IiBkPSJNNTEyIDBIMzc4LjV2NTEySDUxMnpNMjAwLjQgMzIyLjggMTU2IDI1Nmw0NC41LTY2LjggNDQuNyA2Ni44em0xMTEuNCAwTDI2Ny4xIDI1Nmw0NC42LTY2LjggNDQuNSA2Ni44em0tNTUuNyA4OUwyMTEuNiAzNDVsNDQuNS02Ni43IDQ0LjUgNjYuN3oiLz48L2c+PC9zdmc+Cg==";

export type FlagVcProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of St. Vincent and Grenadines. */
export function FlagVc({ height = 24, variant = "icon", alt = "St. Vincent and Grenadines", style, ...props }: FlagVcProps) {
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

export default FlagVc;
