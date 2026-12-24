// Google One logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0zLjUyIC0zLjU3IDk0LjQzIDE4My4xNCI+PHRpdGxlPkdvb2dsZSBPbmU8L3RpdGxlPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKC00Mi4xNCAtNykiPjxwYXRoIGZpbGw9IiMzNGE4NTMiIGQ9Ik0xMjkuNTMgMTQ0Ljk5djE4LjQ2YzAgMTAuOC04LjczIDE5LjU2LTE5LjUgMTkuNTZzLTE5LjUtOC43NS0xOS41LTE5LjU2di00OC4zM3oiLz48bGluZWFyR3JhZGllbnQgaWQ9Imdvb2dsZS1vbmUtYSIgeDE9IjExMC4wMyIgeDI9IjExMC4wMyIgeTE9IjE0NS45MSIgeTI9IjI2LjUxIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMWE3M2U4Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNDI4NWY0Ii8+PC9saW5lYXJHcmFkaWVudD48cGF0aCBmaWxsPSJ1cmwoI2dvb2dsZS1vbmUtYSkiIGQ9Ik0xMjkuNTMgMjYuNTZ2MTE4LjQzbC0zOS0yOS44N3YtNDcuMWwzMS45MS0yNi4zOGExOS41IDE5LjUgMCAwIDAgNy4wOS0xNS4wOCIvPjxwYXRoIGZpbGw9IiNlYTQzMzUiIGQ9Im0xMjkuNTIgMjUuODguMDEuNjdjMCA1LjYzLTIuNDEgMTEuMjItNy4wOSAxNS4wOEw5MC41MyA2OC4wMVYyNi41NmExOS41IDE5LjUgMCAwIDEgOC44OS0xNi40bC41LS4zMnEuNDgtLjMuOTQtLjU0bC44Ni0uNDMuNzItLjMzcS40My0uMTguODktLjM1bC45LS4zMXEuODQtLjI2IDEuNzItLjQ1bC41NC0uMTEuMzktLjA2LjY5LS4xYTExIDExIDAgMCAxIDEuNDgtLjE0bC45OC0uMDJoLjAxYTIxIDIxIDAgMCAxIDMuMTUuMjYgMTUgMTUgMCAwIDEgMi4wNi40NnEuNDMuMS44NS4yNi44My4yNyAxLjYyLjYxbC43OC4zNS45OC41YTIwIDIwIDAgMCAxIDIuOTggMi4wNWwuNjkuNi4wMi4wMi42Ni42NC42NS42N2ExNiAxNiAwIDAgMSAxLjkyIDIuNWwuMzIuNXEuMy40OC41NC45NGwuNDMuODYuMzIuNzJhMjQgMjQgMCAwIDEgLjY1IDEuNzkgMjIgMjIgMCAwIDEgLjYzIDIuNjlsLjA5LjY2YTExIDExIDAgMCAxIC4xNCAxLjQ4eiIvPjxwYXRoIGZpbGw9IiNmYmJjMDQiIGQ9Ik05Ny42MSAxMS40NnEuMzYtLjMuNzQtLjU3YTE5LjYgMTkuNiAwIDAgMC03LjgyIDE1LjY3djQxLjQ2TDczLjk3IDgxLjczYy0zLjYyIDMuMDEtOCA0LjQ2LTEyLjM3IDQuNDZhMTkuNCAxOS40IDAgMCAxLTE1LjAyLTcuMTEgMTkuNiAxOS42IDAgMCAxIDIuNjQtMjcuNTJ6Ii8+PC9nPjwvc3ZnPgo=";

export type GoogleOneLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Google One, brand colour #4285F4. */
export function GoogleOneLogo({ size = 48, alt = "Google One", style, ...props }: GoogleOneLogoProps) {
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

export default GoogleOneLogo;
