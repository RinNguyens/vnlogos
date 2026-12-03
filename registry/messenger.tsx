// Messenger logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk1lc3NlbmdlcjwvdGl0bGU+PGRlZnM+PHJhZGlhbEdyYWRpZW50IGlkPSJtZXNzZW5nZXItYSIgY3g9IjE5LjI0NyUiIGN5PSI5OS40NjUlIiByPSIxMDguOTYlIiBmeD0iMTkuMjQ3JSIgZnk9Ijk5LjQ2NSUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMwOWYiLz48c3RvcCBvZmZzZXQ9IjYwLjk3NSUiIHN0b3AtY29sb3I9IiNhMDMzZmYiLz48c3RvcCBvZmZzZXQ9IjkzLjQ4MiUiIHN0b3AtY29sb3I9IiNmZjUyODAiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmZjcwNjEiLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI21lc3Nlbmdlci1hKSIgZD0iTTEyOCAwQzU1Ljg5NCAwIDAgNTIuODE4IDAgMTI0LjE2YzAgMzcuMzE3IDE1LjI5MyA2OS41NjIgNDAuMiA5MS44MzUgMi4wOSAxLjg3MSAzLjM1MiA0LjQ5MyAzLjQzOCA3LjI5OGwuNjk3IDIyLjc3Yy4yMjMgNy4yNjIgNy43MjQgMTEuOTg4IDE0LjM3IDkuMDU0TDg0LjExMSAyNDMuOWExMC4yMiAxMC4yMiAwIDAgMSA2LjgzNy0uNTAxYzExLjY3NSAzLjIxIDI0LjEgNC45MiAzNy4wNTIgNC45MiA3Mi4xMDYgMCAxMjgtNTIuODE4IDEyOC0xMjQuMTZTMjAwLjEwNiAwIDEyOCAwIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTUxLjEzNyAxNjAuNDcgMzcuNi01OS42NTNjNS45OC05LjQ5IDE4Ljc4OC0xMS44NTMgMjcuNzYyLTUuMTIzbDI5LjkwNSAyMi40M2E3LjY4IDcuNjggMCAwIDAgOS4yNTItLjAyN2w0MC4zODgtMzAuNjUyYzUuMzktNC4wOTEgMTIuNDI4IDIuMzYgOC44MiA4LjA4NWwtMzcuNiA1OS42NTRjLTUuOTgxIDkuNDg5LTE4Ljc5IDExLjg1Mi0yNy43NjMgNS4xMjJsLTI5LjkwNi0yMi40M2E3LjY4IDcuNjggMCAwIDAtOS4yNS4wMjdsLTQwLjM5IDMwLjY1MmMtNS4zOSA0LjA5LTEyLjQyNy0yLjM2LTguODE4LTguMDg1Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjI0IDAgMCA0Ljk1MiAwIDExLjY0YzAgMy40OTkgMS40MzQgNi41MjEgMy43NjkgOC42MWEuOTYuOTYgMCAwIDEgLjMyMy42ODNsLjA2NSAyLjEzNWEuOTYuOTYgMCAwIDAgMS4zNDcuODVsMi4zODEtMS4wNTNhLjk2Ljk2IDAgMCAxIC42NDEtLjA0NkExMyAxMyAwIDAgMCAxMiAyMy4yOGM2Ljc2IDAgMTItNC45NTIgMTItMTEuNjRTMTguNzYgMCAxMiAwbTYuODA2IDcuNDRjLjUyMi0uMDMuOTcxLjU2Ny42MyAxLjA5NGwtNC4xNzggNi40NTdhLjcwNy43MDcgMCAwIDEtLjk3Ny4yMDhsLTMuODctMi41MDRhLjQ0LjQ0IDAgMCAwLS40OS4wMDdsLTQuMzYzIDMuMDFjLS42MzcuNDM4LTEuNDE1LS4zMTctLjk5NS0uOTY2bDQuMTc5LTYuNDU3YS43MDYuNzA2IDAgMCAxIC45NzctLjIxbDMuODcgMi41MDVjLjE1LjA5Ny4zNDQuMDk0LjQ5MS0uMDA3bDQuMzYyLTMuMDA4YS43LjcgMCAwIDEgLjM2NC0uMTMiLz48L3N2Zz4K\") center / contain no-repeat";

export type MessengerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Messenger, brand colour #0866FF. */
export function MessengerLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Messenger", style, ...props }: MessengerLogoProps) {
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

export default MessengerLogo;
