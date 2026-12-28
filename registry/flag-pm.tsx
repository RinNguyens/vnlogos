// Flag of St. Pierre and Miquelon, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjMDAwMDkxIiBkPSJNMCAwaDIxMy4zdjQ4MEgweiIvPjxwYXRoIGZpbGw9IiNlMTAwMGYiIGQ9Ik00MjYuNyAwSDY0MHY0ODBINDI2Ljd6Ii8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjMDAwMDkxIiBkPSJNMCAwaDE3MC43djUxMkgweiIvPjxwYXRoIGZpbGw9IiNlMTAwMGYiIGQ9Ik0zNDEuMyAwSDUxMnY1MTJIMzQxLjN6Ii8+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0icG0tcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNwbS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzMzOGFmMyIgZD0iTTE2MCAwaDM1MnY1MTJIMTYwbC0zMi0yNTZ6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0ibTAgMTYwIDgwLTMyIDgwIDMydjE5MmwtODAgMzItODAtMzJ6Ii8+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNkODAwMjciIHJ5PSIwIi8+PHBhdGggZmlsbD0iIzZkYTU0NCIgZD0iTTE2MCAyMVYwaC0yMEwwIDEzOXYyMWgyMHoiLz48cGF0aCBmaWxsPSIjNmRhNTQ0IiBkPSJNMCAyMVYwaDIwbDE0MCAxMzl2MjFoLTIweiIvPjxwYXRoIGZpbGw9IiNlZWUiIGQ9Ik0wIDY0aDE2MHYzMkgweiIvPjxwYXRoIGZpbGw9IiNlZWUiIGQ9Ik02NCAwaDMydjE2MEg2NHoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMCA1MTJoMTYwVjM1MkgweiIvPjxwYXRoIGZpbGw9IiNmZmRhNDQiIGQ9Ik0zNDAgMTQ2djE1OGgtNDBjLTI0IDAtMjQtMzItMjQtMzJoLTk2djMyaDIwbDE0NyAzMiAxNDUtMzJ2LTI0aC04MHMwIDI0LTI0IDI0aC0zMlYxNDZ6Ii8+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0iTTM1NiAxMzh2MzJjLTMxLTExLTYxIDgtODAtMzIgMzMgMjMgNTEtMTAgODAgMG0tNzIgNDZzLTI0IDI0LTE2IDcyaC03MnMzMi01NiA4OC03Mm0xNiAxMDRoOTVjLTMxLTQ4IDAtMTA0IDAtMTA0aC05NXMtNDAgNTYgMCAxMDRtMTAxLTI0YTk2IDk2IDAgMCAxIDQtNjRoNjNzLTE2IDMyLTEgNjR6bS0xMDEgNDBoMTkycy04IDAtMTYgMjQtMTYgNDgtNTYgNDhIMjc2Yy0zOSAwLTUyLTUwLTc2LTcyeiIvPjxyZWN0IHdpZHRoPSI5NiIgaGVpZ2h0PSIzMiIgeD0iMzIiIHk9IjM4NCIgZmlsbD0iI2ZmZGE0NCIgcng9IjE2IiByeT0iMTYiLz48cmVjdCB3aWR0aD0iOTYiIGhlaWdodD0iMzIiIHg9IjMyIiB5PSI0NDgiIGZpbGw9IiNmZmRhNDQiIHJ4PSIxNiIgcnk9IjE2Ii8+PC9nPjwvc3ZnPgo=";

export type FlagPmProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of St. Pierre and Miquelon. */
export function FlagPm({ height = 24, variant = "icon", alt = "St. Pierre and Miquelon", style, ...props }: FlagPmProps) {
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

export default FlagPm;
