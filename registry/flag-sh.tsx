// Flag of St. Helena, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjMDEyMTY5IiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBmaWxsPSIjRkZGIiBkPSJtNzUgMCAyNDQgMTgxTDU2MiAwaDc4djYyTDQwMCAyNDFsMjQwIDE3OHY2MWgtODBMMzIwIDMwMSA4MSA0ODBIMHYtNjBsMjM5LTE3OEwwIDY0VjB6Ii8+PHBhdGggZmlsbD0iI0M4MTAyRSIgZD0ibTQyNCAyODEgMjE2IDE1OXY0MEwzNjkgMjgxem0tMTg0IDIwIDYgMzVMNTQgNDgwSDB6TTY0MCAwdjNMMzkxIDE5MWwyLTQ0TDU5MCAwek0wIDBsMjM5IDE3NmgtNjBMMCA0MnoiLz48cGF0aCBmaWxsPSIjRkZGIiBkPSJNMjQxIDB2NDgwaDE2MFYwek0wIDE2MHYxNjBoNjQwVjE2MHoiLz48cGF0aCBmaWxsPSIjQzgxMDJFIiBkPSJNMCAxOTN2OTZoNjQwdi05NnpNMjczIDB2NDgwaDk2VjB6Ii8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjMDEyMTY5IiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBmaWxsPSIjRkZGIiBkPSJNNTEyIDB2NjRMMzIyIDI1NmwxOTAgMTg3djY5aC02N0wyNTQgMzI0IDY4IDUxMkgwdi02OGwxODYtMTg3TDAgNzRWMGg2MmwxOTIgMTg4TDQ0MCAweiIvPjxwYXRoIGZpbGw9IiNDODEwMkUiIGQ9Im0xODQgMzI0IDExIDM0TDQyIDUxMkgwdi0zem0xMjQtMTIgNTQgOCAxNTAgMTQ3djQ1ek01MTIgMCAzMjAgMTk2bC00LTQ0TDQ2NiAwek0wIDFsMTkzIDE4OS01OS04TDAgNDl6Ii8+PHBhdGggZmlsbD0iI0ZGRiIgZD0iTTE3NiAwdjUxMmgxNjBWMHpNMCAxNzZ2MTYwaDUxMlYxNzZ6Ii8+PHBhdGggZmlsbD0iI0M4MTAyRSIgZD0iTTAgMjA4djk2aDUxMnYtOTZ6TTIwOCAwdjUxMmg5NlYweiIvPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0ic2gtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNzaC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTI1NiAwaDI1NnY1MTJIMFYyNTZaIi8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTAgMHYzMmwzMiAzMkwwIDk2djE2MGgzMmwzMi0zMiAzMiAzMmgzMnYtODNsODMgODNoNDVsLTgtMTYgOC0xNXYtMTRsLTgzLTgzaDgzVjk2bC0zMi0zMiAzMi0zMlYwSDk2TDY0IDMyIDMyIDBaIi8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTMyIDB2MzJIMHY2NGgzMnYxNjBoNjRWOTZoMTYwVjMySDk2VjBabTk2IDEyOCAxMjggMTI4di0zMWwtOTctOTd6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTI4OCAxMjhoMTYwdjgwbC04MCAzMi04MC0zMnoiLz48cGF0aCBmaWxsPSIjMzMzIiBkPSJNMzY4IDE0MGExNCAxNCAwIDAgMC0xNCAxNGgtNDJhMTQgMTQgMCAwIDAgMTQgMTQgMTQgMTQgMCAwIDAgMTQgMTQgMTQgMTQgMCAwIDAgMTQgMTRoMjhhMTQgMTQgMCAwIDAgMTQtMTQgMTQgMTQgMCAwIDAgMTQtMTQgMTQgMTQgMCAwIDAgMTQtMTRoLTQyYTE0IDE0IDAgMCAwLTE0LTE0Ii8+PHBhdGggZmlsbD0iIzMzOGFmMyIgZD0iTTI4OCAyMDh2NDhjMCA2MSA4MCA4MCA4MCA4MHM4MC0xOSA4MC04MHYtNDh6Ii8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTM3MiAyMjFjLTkgMC0xNSA4LTI1IDEgNSAxMiAxNCA5IDIyIDEwdjZoLTE0cy0xNCAyMCAwIDM4aDE0djVoLTE0Yy05IDAtOS0xMS05LTExaC0zNHYxMWg3YzkgOCAxMyAyNiAyNyAyNmg1MmMxNSAwIDE3LTkgMjAtMTcgMy03IDUtOCA2LTl2LThoLTI5czAgOC04IDhoLTEydi02aDE0Yy0xMS0xNyAwLTM3IDAtMzdoLTE0di0xNmwtNC0xem0tMjMgMTdjLTIwIDYtMzEgMjYtMzEgMjZoMjVjLTItMTcgNi0yNiA2LTI2bTQ0IDZhMzQgMzQgMCAwIDAtMiAyM2gyNGMtNS0xMiAwLTIzIDAtMjN6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagShProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of St. Helena. */
export function FlagSh({ height = 24, variant = "icon", alt = "St. Helena", style, ...props }: FlagShProps) {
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

export default FlagSh;
