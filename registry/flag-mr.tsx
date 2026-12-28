// Flag of Mauritania, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjY2QyYTNlIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjMDA2MjMzIiBkPSJNMCA3Mmg2NDB2MzM2SDB6Ii8+PHBhdGggZmlsbD0iI2ZmYzQwMCIgZD0iTTQ3MCAxNTQuNmExNTAgMTUwIDAgMCAxLTMwMCAwIDE1NSAxNTUgMCAwIDAtNSAzOS4yIDE1NSAxNTUgMCAxIDAgMzEwIDAgMTU0IDE1NCAwIDAgMC01LTM5LjIiIGNsYXNzPSJtci1zdDEiLz48cGF0aCBmaWxsPSIjZmZjNDAwIiBkPSJtMzIwIDkzLjgtMTMuNSA0MS41SDI2M2wzNS4zIDI1LjYtMTMuNSA0MS40IDM1LjMtMjUuNiAzNS4zIDI1LjYtMTMuNS00MS40IDM1LjMtMjUuNmgtNDMuNnoiLz48L3N2Zz4K";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjY2QyYTNlIiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjMDA2MjMzIiBkPSJNMCA3Ni44aDUxMnYzNTguNEgweiIvPjxwYXRoIGZpbGw9IiNmZmM0MDAiIGQ9Ik00MTYgMTY0LjlhMTYwIDE2MCAwIDAgMS0zMjAgMCAxNjUgMTY1IDAgMCAwLTUuNCA0MS44QTE2NS40IDE2NS40IDAgMSAwIDQxNiAxNjV6IiBjbGFzcz0ibXItc3QxIi8+PHBhdGggZmlsbD0iI2ZmYzQwMCIgZD0ibTI1NiAxMDAtMTQuNCA0NC4zaC00Ni41bDM3LjYgMjcuMy0xNC4zIDQ0LjIgMzcuNi0yNy4zIDM3LjYgMjcuMy0xNC40LTQ0LjIgMzcuNy0yNy4zaC00Ni41eiIvPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ibXItcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNtci1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGg1MTJ2MTI4bC0zMiAxMjggMzIgMTI4djEyOEgwVjM4NGwzMi0xMjhMMCAxMjhaIi8+PHBhdGggZmlsbD0iIzZkYTU0NCIgZD0iTTAgMTI4aDUxMnYyNTZIMFoiLz48cGF0aCBmaWxsPSIjZmZkYTQ0IiBkPSJtMjU2IDE3OC04IDI2aC0yN2wyMiAxNS05IDI2IDIyLTE2IDIyIDE2LTktMjYgMjItMTVoLTI3em0tODcgNDgtMiAxOWE4OSA4OSAwIDAgMCAxNzggMGwtMi0xOWE4OSA4OSAwIDAgMS04NyA3MCA4OSA4OSAwIDAgMS04Ny03MCIvPjwvZz48L3N2Zz4K";

export type FlagMrProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Mauritania. */
export function FlagMr({ height = 24, variant = "icon", alt = "Mauritania", style, ...props }: FlagMrProps) {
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

export default FlagMr;
