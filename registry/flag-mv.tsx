// Flag of Maldives, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZDIxMDM0IiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjMDA3ZTNhIiBkPSJNMTIwIDEyMGg0MDB2MjQwSDEyMHoiLz48Y2lyY2xlIGN4PSIzNTAiIGN5PSIyNDAiIHI9IjgwIiBmaWxsPSIjZmZmIi8+PGNpcmNsZSBjeD0iMzgwIiBjeT0iMjQwIiByPSI4MCIgZmlsbD0iIzAwN2UzYSIvPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZDIxMDM0IiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjMDA3ZTNhIiBkPSJNMTI4IDEyOGgyNTZ2MjU2SDEyOHoiLz48Y2lyY2xlIGN4PSIyODgiIGN5PSIyNTYiIHI9Ijg1LjMiIGZpbGw9IiNmZmYiLz48ZWxsaXBzZSBjeD0iMzA4LjYiIGN5PSIyNTYiIGZpbGw9IiMwMDdlM2EiIHJ4PSI3My45IiByeT0iODUuMyIvPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ibXYtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNtdi1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTAgMGg1MTJ2NTEySDB6Ii8+PHBhdGggZmlsbD0iIzZkYTU0NCIgZD0iTTg5IDEzMy42aDMzNHYyNDQuOEg4OXoiLz48cGF0aCBmaWxsPSIjZWVlIiBkPSJNMjk3LjIgMzI4LjNhNzIuMyA3Mi4zIDAgMSAxIDM0LjQtMTM2IDg5IDg5IDAgMSAwIDAgMTI3LjMgNzIgNzIgMCAwIDEtMzQuNCA4LjciLz48L2c+PC9zdmc+Cg==";

export type FlagMvProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Maldives. */
export function FlagMv({ height = 24, variant = "icon", alt = "Maldives", style, ...props }: FlagMvProps) {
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

export default FlagMv;
