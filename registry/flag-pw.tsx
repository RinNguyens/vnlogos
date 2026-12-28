// Flag of Palau, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InB3LWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tNzAuMyAwaDY0MHY0ODBoLTY0MHoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0IiBjbGlwLXBhdGg9InVybCgjcHctYSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDcwLjMpIj48cGF0aCBmaWxsPSIjNGFhZGQ2IiBkPSJNLTE3My40IDBoODQ2LjN2NDgwaC04NDYuM3oiLz48cGF0aCBmaWxsPSIjZmZkZTAwIiBkPSJNMzM1LjYgMjMyLjFhMTM1LjkgMTMwLjEgMCAxIDEtMjcxLjcgMCAxMzUuOSAxMzAuMSAwIDEgMSAyNzEuNyAwIi8+PC9nPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9InB3LXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNNjEuNyA0LjJoMTcwLjhWMTc1SDYxLjd6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2Utd2lkdGg9IjFwdCIgY2xpcC1wYXRoPSJ1cmwoI3B3LXNxdWFyZS1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTE4NSAtMTIuNSlzY2FsZSgyLjk5NzMpIj48cGF0aCBmaWxsPSIjNGFhZGQ2IiBkPSJNMCA0LjJoMzAxLjJWMTc1SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZGUwMCIgZD0iTTE4NS45IDg2LjhhNTIgNTIgMCAwIDEtNTMgNTAuOCA1MiA1MiAwIDAgMS01My4yLTUwLjhjMC0yOCAyMy44LTUwLjggNTMuMS01MC44czUzIDIyLjcgNTMgNTAuOHoiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0icHctcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNwdy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzMzOGFmMyIgZD0iTTAgMGg1MTJ2NTEySDB6Ii8+PGNpcmNsZSBjeD0iMjAwLjMiIGN5PSIyNTYiIHI9IjExMS4zIiBmaWxsPSIjZmZkYTQ0Ii8+PC9nPjwvc3ZnPgo=";

export type FlagPwProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Palau. */
export function FlagPw({ height = 24, variant = "icon", alt = "Palau", style, ...props }: FlagPwProps) {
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

export default FlagPw;
