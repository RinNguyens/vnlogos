// Laragon logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0xNi4yIC0xNS44IDgzMi40IDc2NyI+PHRpdGxlPkxhcmFnb248L3RpdGxlPjxsaW5lYXJHcmFkaWVudCBpZD0ibGFyYWdvbi1hIiB4MT0iNDAwLjEiIHgyPSI0MDAuMSIgeTE9IjIyLjMiIHkyPSI3MTUiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMzYmI2ZmYiLz48c3RvcCBvZmZzZXQ9Ii4zIiBzdG9wLWNvbG9yPSIjMzlhZmZmIi8+PHN0b3Agb2Zmc2V0PSIuNiIgc3RvcC1jb2xvcj0iIzM2YTNmZiIvPjxzdG9wIG9mZnNldD0iLjciIHN0b3AtY29sb3I9IiMzNTlmZmYiLz48c3RvcCBvZmZzZXQ9Ii44IiBzdG9wLWNvbG9yPSIjMzM5OGZmIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMzI5N2ZmIi8+PC9saW5lYXJHcmFkaWVudD48cGF0aCBmaWxsPSJ1cmwoI2xhcmFnb24tYSkiIGQ9Ik0yNS4zIDI1Mi43YzEuMy00LjEgNTktMjAxLjcgMjg3LTIwNC40IDAgMCA5NS43LTEwOC4yIDIyNiAwIDAgMCAzNS40IDI5IDU0LjggODkuNCAwIDAgMTcxLjIgMjYgMTk4LjkgMTY3LjQgMCAwIDU3LjcgMjMyLjktMTM3LjggMzk2LjUgMCAwLTI3LjUgMjItNDUuOSAzMi4zaC00OWMtMTgtLjItMjkuMiAwLTQ1LjUgMCAwIDAtMjUtOS0yNi0zNy41IDAgMC0yLjEtOTkuNC0xLjYtMTE2LjUgMCAwIC41LTE2LjEtMjIuOS0xNS4xIDAgMC0yMi4zLTIuNi0yNS41IDE2LjYgMCAwLS41IDEwMi41LTEgMTIwLjcgMCAwLTEuNiAzMC4yLTM1LjQgMzEuNyAwIDAtMTIxLjEgMy42LTEzNy4yLTIuMSAwIDAtMjguMS01LjItMzAuMi0zMS43IDAgMC0yMi45LTEzNS4yLTI3LTE3Ny4zIDAgMC03Ny00Mi43LTkyLjYtNTQuMSAwIDAgNS4yIDEzNy44IDUzIDE5NiAwIDAgOC40IDcuMy04LjMgMTcuNyAwIDAtNi4yIDUuMi0xMi41IDIuMSAwIDAtMjA1LjItMTE0LjYtMTI5LjYtNDA3Ii8+PHBhdGggZmlsbD0iIzA2OSIgZD0iTTI1NSA0NDEuMnMxNzkgMTAyIDI4Ny4yLTYxLjhjMCAwIDg3LjctMTE0LjUgNTIuOC0yMzYuNyAwIDAgNjEuNSAxMDIuNy01Ny41IDI2MiAwIDAtMTAwLjkgMTQyLTI4Mi42IDM2LjUiLz48cGF0aCBmaWxsPSIjY2VlNmZmIiBkPSJNMTg0LjEgNDE3LjFzMTIuOCA1OS4xLTI2LjUgNzcuN2MwIDAtODkuMy0zNi44LTgwLjMtMTA0LjggMCAwIDIuOC0xNyAxOS40LTYuNSAwIDAgMzkuNiAyMS41IDcwLjggMjcuNyAwIDAgMTUuOCAxLjQgMTYuNiA1LjkiLz48cGF0aCBmaWxsPSIjMDY5IiBkPSJNMTU5LjMgMzE3LjJzMTMuNS01Ny42IDY0LjMtNTRjMCAwIDQzLjIgMS4yIDQ0LjcgNjAuNiAwIDAtMzQtODguOC0xMDktNi42Ii8+PC9zdmc+Cg==";

export type LaragonLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Laragon, brand colour #39AFFF. */
export function LaragonLogo({ size = 48, alt = "Laragon", style, ...props }: LaragonLogoProps) {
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

export default LaragonLogo;
