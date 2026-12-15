// BVBank logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1NjUuNSIgaGVpZ2h0PSIxMjcuNSIgdmlld0JveD0iMTU0IDAuNSA1NjUuNSAxMjcuNSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJidmItZyIgeDE9IjAiIHgyPSIwIiB5MT0iNC44IiB5Mj0iNjYuNSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzA3YjJlNSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzJiMzI3OCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiMyYjMyNzgiIGQ9Ik0xNTYuNSAyMy41SDE5NXE2LjcgMCAxMy40IDEgNi44LjggMTIuMiAzLjZ0OC43IDcuOCAzLjQgMTMuMy00LjkgMTQuMnEtNC45IDUuNi0xMi45IDh2LjNxNS4xLjcgOS4zIDIuOHQ3LjEgNS4zIDQuNiA3LjUgMS42IDkuMXEwIDgtMy41IDEzLjN0LTkgOC43LTEyLjUgNC43LTEzLjcgMS40aC00Mi4zem0yMi43IDQwLjRoMTYuNXEyLjYgMCA1LjItLjZ0NC41LTEuOCAzLjMtMy41IDEuMy01cTAtMy4yLTEuNC01LjJ0LTMuNi0zLjItNS0xLjctNS4zLS41aC0xNS41em0wIDQxLjhoMjAuNHEyLjYgMCA1LjMtLjZ0NS0yIDMuNS0zLjcgMS40LTUuNnEwLTMuNS0xLjktNS43dC00LjUtMy40LTYtMS42LTYtLjRoLTE3LjJ6bTE4MC4zLTgyLjJoMzlxNi43IDAgMTMuNiAxdDEyLjMgMy43cTUuNSAyLjggOC44IDcuOHQzLjQgMTMuNHEwIDguNy01IDE0LjR0LTEzIDguMXYuM3E1LjIuNyA5LjQgMi44dDcuMiA1LjNUNDQwIDg4dDEuNiA5LjJxMCA4LTMuNSAxMy41dC05LjIgOC43LTEyLjYgNC44LTE0IDEuNGgtNDIuN3ptMjMgNDAuOGgxNi43cTIuNiAwIDUuMi0uNnQ0LjctMS45IDMuMy0zLjRxMS4yLTIuMiAxLjItNS4yIDAtMy4yLTEuNC01LjN0LTMuNi0zLjItNS0xLjctNS41LS41aC0xNS42em0wIDQyLjJoMjAuNnEyLjcgMCA1LjQtLjZ0NS0yIDMuNi0zLjggMS40LTUuNnEwLTMuNi0xLjktNS44dC00LjYtMy40LTYtMS42LTYtLjRoLTE3LjV6bTExMiAxMC4zaC0uM3EtMy4zIDQuNi04LjcgNi43LTUuNCAyLTExLjQgMi00LjQgMC04LjYtMS4xLTQtMS4yLTcuMi0zLjQtMy4xLTIuMy01LTUuN3QtMS44LTcuN3EwLTUgMi04LjV0NS41LTUuOCA4LTMuNXE0LjMtMS4zIDkuMS0xLjl0OS42LS43IDguOCAwcTAtNC45LTMuOC03Ljd0LTguOC0yLjhxLTQuOCAwLTguOCAxLjl0LTcuMSA1bC0xMC41LTkuOHE1LjUtNC42IDEyLjgtN3QxNS4yLTIuM3E4LjYgMCAxNC4yIDJ0OC45IDUuOCA0LjYgOS40IDEuMyAxMi44djI5LjZoLTE4em0tNC45LTE4LjItNS41LjJxLTMuMy4yLTYuNCAxLTMgLjgtNS4yIDIuNXQtMi4yIDQuN3EwIDMuMiAzIDQuOHQ2LjMgMS41cTIuOSAwIDUuNS0uNyAyLjctLjcgNC44LTJ0My4zLTMuNCAxLjMtNC44di0zLjh6TTUyMi41IDY2aDE4Ljh2Ny45aC4ycTEtMS43IDIuNi0zLjR0NC0zIDUuNC0yLjIgNi41LS44cTcuNSAwIDEyIDIuMXQ3LjEgNS45IDMuNSA4LjguOSAxMXYzMi4ySDU2NFY5NS44bC0uMi01LjJxLS4yLTIuNy0xLjItNXQtMy0zLjctNS44LTEuNS02LjEgMS4zVDU0NCA4NXQtMS43IDQuOC0uMyA1LjV2MjkuMmgtMTkuNnptNzEtMjIuNWgxNS4yVjkzbDE2LjctMjAuNkg2NDRMNjI0LjUgOTZsMjAgMjguNmgtMTlsLTE2LjctMjYuNGgtLjF2MjYuNGgtMTUuMnptLTM0NS0xOS45aDE5LjNxMSAwIDEuNC45bDI2LjggNTggMjcuOC01OHEuNC0uOCAxLjMtLjloMTkuM2MxLjMgMCAyIDEgMS4zIDIuMmwtNDcuNCA5NC43Yy0xLjUgMy0zLjkgMy01LjMgMGwtNDUuOC05NC44Yy0uNS0xLjEgMC0yLjEgMS40LTIuMU02NzggMzcuNWgzOXEwIDMuMS0yLjcgNC43bC01MC4xIDI5cS0yLjcgMS41LTUuNSAweiIvPjxwYXRoIGZpbGw9IiMwM2MyZjMiIGQ9Ik02NzguMSAzNy41IDY1OC43IDMuN3EyLjgtMS41IDUuNSAwbDUwIDI5cTIuNyAxLjYgMi44IDQuOHoiLz48cGF0aCBmaWxsPSJ1cmwoI2J2Yi1nKSIgZD0ibTY3OC4xIDM3LjUtMTkuNCAzMy43YTUgNSAwIDAgMS0yLjctNC43di01OGE1IDUgMCAwIDEgMi43LTQuOHoiLz48L3N2Zz4K";
const mask = color;

export type BvbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
  /** "mono" draws the logo in one colour: `tint`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;
};

/** BVBank wordmark, brand colour #2B3278. The colour logo is made for light backgrounds. */
export function BvbLogo({ height = 24, variant = "color", tint = "currentColor", alt = "BVBank", style, ...props }: BvbLogoProps) {
  if (variant === "mono") {
    const m = `url("${mask}") center / contain no-repeat`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * 4.435), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={color}
      height={height}
      alt={alt}
      draggable={false}
      style={{ height, width: "auto", ...style }}
      {...props}
    />
  );
}

export default BvbLogo;
