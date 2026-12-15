// PayPal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwMiI+PHBhdGggZmlsbD0iIzI3MzQ2YSIgZD0iTTIxNy4yIDIzLjVDMjAzLjIgNy42IDE3OCAuOCAxNDUuOC44SDUyLjNhMTMuNCAxMy40IDAgMCAwLTEzLjIgMTEuM2wtMzkgMjQ3YTggOCAwIDAgMCA4IDkuM2g1Ny43bDE0LjUtOTItLjQgMi45YzEtNi41IDYuNS0xMS4zIDEzLjEtMTEuM2gyNy41YzUzLjkgMCA5Ni0yMiAxMDguNC04NS4zbDEtNS40cS0yLjQtMS4zIDAgMGMzLjYtMjMuNCAwLTM5LjQtMTIuNy01My44Ii8+PHBhdGggZmlsbD0iIzI3MzQ2YSIgZD0iTTEwMi40IDY4LjhhMTIgMTIgMCAwIDEgNS0xLjFoNzMuNHExMyAwIDI0LjEgMS44bDYuMiAxLjFhOTAgOTAgMCAwIDEgOC42IDIuNHE1LjUgMS44IDEwLjIgNC4zYzMuNi0yMy40IDAtMzkuNC0xMi43LTUzLjhDMjAzLjIgNy42IDE3OCAuOCAxNDUuOC44SDUyLjNDNDUuNy44IDQwIDUuNiAzOSAxMi4xbC0zOSAyNDdhOCA4IDAgMCAwIDggOS4yaDU3LjdsMzAtMTkwLjdhMTIgMTIgMCAwIDEgNi42LTguOCIvPjxwYXRoIGZpbGw9IiMyNzkwYzMiIGQ9Ik0yMjguOSA4Mi43Yy0xMi4zIDYzLjQtNTQuNSA4NS4zLTEwOC40IDg1LjNIOTNjLTYuNiAwLTEyLjEgNC44LTEzLjEgMTEuM2wtMTggMTE0LjNhNyA3IDAgMCAwIDYuOSA4LjFoNDguNkExMiAxMiAwIDAgMCAxMjkgMjkybC41LTIuNSA5LjEtNTguMi42LTMuMmExMiAxMiAwIDAgMSAxMS42LTkuOGg3LjNjNDcuMSAwIDg0LTE5LjIgOTQuOC03NC42IDQuNS0yMy4xIDIuMi00Mi41LTkuNy01NmE0NyA0NyAwIDAgMC0xMy4zLTEwLjN6Ii8+PHBhdGggZmlsbD0iIzFmMjY0ZiIgZD0ibTIxNyA3Mi4xLTUuOS0xLjUtNi4xLTEuMXEtMTEuMi0xLjgtMjQuMi0xLjhoLTczLjNhMTIgMTIgMCAwIDAtNS4xIDEuMSAxMiAxMiAwIDAgMC02LjUgOC44bC0xNS42IDk4LjgtLjQgMi45YzEtNi41IDYuNS0xMS4zIDEzLjEtMTEuM2gyNy41YzUzLjkgMCA5Ni0yMiAxMDguNC04NS4zbDEtNS40cS00LjctMi41LTEwLjItNC4zeiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwMiI+PHBhdGggZmlsbD0iIzQ0NWFiOCIgZD0iTTIxNy4yIDIzLjVDMjAzLjIgNy42IDE3OCAuOCAxNDUuOC44SDUyLjNhMTMuNCAxMy40IDAgMCAwLTEzLjIgMTEuM2wtMzkgMjQ3YTggOCAwIDAgMCA4IDkuM2g1Ny43bDE0LjUtOTItLjQgMi45YzEtNi41IDYuNS0xMS4zIDEzLjEtMTEuM2gyNy41YzUzLjkgMCA5Ni0yMiAxMDguNC04NS4zbDEtNS40cS0yLjQtMS4zIDAgMGMzLjYtMjMuNCAwLTM5LjQtMTIuNy01My44Ii8+PHBhdGggZmlsbD0iIzQ0NWFiOCIgZD0iTTEwMi40IDY4LjhhMTIgMTIgMCAwIDEgNS0xLjFoNzMuNHExMyAwIDI0LjEgMS44bDYuMiAxLjFhOTAgOTAgMCAwIDEgOC42IDIuNHE1LjUgMS44IDEwLjIgNC4zYzMuNi0yMy40IDAtMzkuNC0xMi43LTUzLjhDMjAzLjIgNy42IDE3OCAuOCAxNDUuOC44SDUyLjNDNDUuNy44IDQwIDUuNiAzOSAxMi4xbC0zOSAyNDdhOCA4IDAgMCAwIDggOS4yaDU3LjdsMzAtMTkwLjdhMTIgMTIgMCAwIDEgNi42LTguOCIvPjxwYXRoIGZpbGw9IiMyNzkwYzMiIGQ9Ik0yMjguOSA4Mi43Yy0xMi4zIDYzLjQtNTQuNSA4NS4zLTEwOC40IDg1LjNIOTNjLTYuNiAwLTEyLjEgNC44LTEzLjEgMTEuM2wtMTggMTE0LjNhNyA3IDAgMCAwIDYuOSA4LjFoNDguNkExMiAxMiAwIDAgMCAxMjkgMjkybC41LTIuNSA5LjEtNTguMi42LTMuMmExMiAxMiAwIDAgMSAxMS42LTkuOGg3LjNjNDcuMSAwIDg0LTE5LjIgOTQuOC03NC42IDQuNS0yMy4xIDIuMi00Mi41LTkuNy01NmE0NyA0NyAwIDAgMC0xMy4zLTEwLjN6Ii8+PHBhdGggZmlsbD0iIzQ2NTZiMiIgZD0ibTIxNyA3Mi4xLTUuOS0xLjUtNi4xLTEuMXEtMTEuMi0xLjgtMjQuMi0xLjhoLTczLjNhMTIgMTIgMCAwIDAtNS4xIDEuMSAxMiAxMiAwIDAgMC02LjUgOC44bC0xNS42IDk4LjgtLjQgMi45YzEtNi41IDYuNS0xMS4zIDEzLjEtMTEuM2gyNy41YzUzLjkgMCA5Ni0yMiAxMDguNC04NS4zbDEtNS40cS00LjctMi41LTEwLjItNC4zeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuNiA0LjY1SDguOTVsLTIuMyAxNC42SDEuODJMNC44NiAwaDhjMy43NSAwIDYuMzcgMi4zIDYuNDcgNS41MS0uNjUtLjQ3LTIuMS0uODYtMy43Mi0uODZtNi41NyA1LjU1YTcuMSA3LjEgMCAwIDEtNi45NiA2Ljg1aC0yLjVMMTEuNiAyNEg2Ljc0bDEuODUtMTEuNTRoMy41OWM0LjIgMCA3LjM0LTMuNjMgNy4xNS02Ljk1YTUuMiA1LjIgMCAwIDEgMi44NSA0LjY5TTkuNjUgNS41NWg2LjQxYy45IDAgMS45NC4yMiAyLjM2LjU0LS4yIDIuNzQtMi42NSA1LjQ4LTYuNDQgNS40OEg4LjcxWiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type PaypalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** PayPal, brand colour #002991. */
export function PaypalLogo({ size = 48, variant = "icon", color = "currentColor", alt = "PayPal", style, ...props }: PaypalLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default PaypalLogo;
