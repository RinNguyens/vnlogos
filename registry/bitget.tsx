// Bitget Token logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzAwZjBmZiIvPjxwYXRoIGZpbGw9IiMwYTBhMGEiIGQ9Im0xMDMuNyAzNy43LTEgLjRjLS42LjUtNTcgNTcuMi01Ny40IDU3LjlhOCA4IDAgMCAwLTEuMiA2LjhjLjUgMS42IDEgMi4xIDguOCA5LjlsMTcgMTYuOGMyMS41IDIxLjUgMjAuMyAyMC4zIDIxIDIwLjYgMSAuMiA0MC43LjMgNDEuNCAwcS44LS40LjQtMS4xYzAtLjItOS05LjItMTkuNy0yMC4xLTI4LTI4LjItMjcuNC0yNy43LTI3LjUtMjgtLjItLjggMC0xIDMtNGw1OC41LTU4cS4zLS43LS4xLTEuMWMtLjMtLjItLjgtLjItMjEuNS0uMy0xNyAwLTIxLjMgMC0yMS43LjJtMTUgNjMuMXEtLjguNC0uNCAxLjJsMjMuNCAyMy43YzEyLjggMTIuOCAyMy40IDIzLjUgMjMuNSAyMy44cS42IDEtLjIgMmwtNC41IDQuNi01Mi4yIDUxLjZjLTQuMyA0LjItNC42IDQuNi00LjMgNS4xcy0uMS42IDIyIC41YzIxIDAgMjEgMCAyMS42LS4zLjUtLjIgMy43LTMuMyAxMy41LTEzLjJsMjguNS0yOC42YzkuOC05LjggMTUuOC0xNiAxNi4yLTE2LjUgMi4xLTMgMS45LTYuNi0uNi05LjVsLTMzLjYtMzMuNGE3NyA3NyAwIDAgMC0xMS42LTExYy0xLS4zLTQwLjctLjMtNDEuMyAwIi8+PC9zdmc+Cg==";

export type BitgetLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Bitget Token, brand colour #00F0FF. */
export function BitgetLogo({ size = 48, alt = "Bitget Token", style, ...props }: BitgetLogoProps) {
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

export default BitgetLogo;
