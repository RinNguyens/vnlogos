// United Stables logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzE2MTUxNyIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDczLjIgNjcuOSlzY2FsZSgxLjc3KSI+PHBhdGggZmlsbD0idXJsKCN1bml0ZWQtc3RhYmxlcy1wYWludDBfbGluZWFyXzgwOV85OTQpIiBkPSJNMzcuNiA1NS41QTIwLjUgMjAuNSAwIDAgMSAxNy4zIDM1VjEuNFExNy4yLjEgMTYgMEgxLjRRLjIuMSAwIDEuNFYzNWMwIDE1LjggMTMgMjkgMjkgMjlhMjguNyAyOC43IDAgMCAwIDI4LjgtMjcuNCAyMCAyMCAwIDAgMS0yMC4yIDE4LjkiLz48cGF0aCBmaWxsPSJ1cmwoI3VuaXRlZC1zdGFibGVzLXBhaW50MV9saW5lYXJfODA5Xzk5NCkiIGQ9Ik01Ni40IDBINDEuOXEtMS4zLjEtMS40IDEuNHYzMy44YzAgNi4yLTQuOCAxMS40LTExIDExLjctNi43LjMtMTIuMi00LjktMTIuMi0xMS4zIDAgMTEgOS4xIDE5LjkgMjAuMyAxOS45YTIwIDIwIDAgMCAwIDIwLjItMjB2LTM0UTU3LjcgMCA1Ni40IDAiLz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InVuaXRlZC1zdGFibGVzLXBhaW50MF9saW5lYXJfODA5Xzk5NCIgeDE9IjMxLjMiIHgyPSIyNiIgeTE9IjYzLjEiIHkyPSIxLjciIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjZTlkMjc2Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjYTE4YjJmIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9InVuaXRlZC1zdGFibGVzLXBhaW50MV9saW5lYXJfODA5Xzk5NCIgeDE9IjQxLjEiIHgyPSIzNiIgeTE9IjUxLjciIHkyPSIyLjYiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjOWY5ZmEyIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZDdkN2Q3Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PC9nPjwvc3ZnPgo=";

export type UnitedStablesLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** United Stables, brand colour #161517. */
export function UnitedStablesLogo({ size = 48, alt = "United Stables", style, ...props }: UnitedStablesLogoProps) {
  return (
    <img
      src={icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default UnitedStablesLogo;
