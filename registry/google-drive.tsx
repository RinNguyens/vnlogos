// Google Drive logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCIgdmlld0JveD0iMCAwIDI1NiAyMzgiPjx0aXRsZT5Hb29nbGUgRHJpdmU8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZ29vZ2xlLWRyaXZlLWMiIHgxPSI4Ni45MiUiIHgyPSI3LjYzJSIgeTE9Ijk0LjI5JSIgeTI9IjQ1Ljk1JSI+PHN0b3Agb2Zmc2V0PSI5JSIgc3RvcC1jb2xvcj0iI2ZmZTkyMSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZlYzcwMCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJnb29nbGUtZHJpdmUtZCIgeDE9Ijk5LjU0JSIgeDI9IjIzLjQ0JSIgeTE9IjkzLjklIiB5Mj0iNTQuMDMlIj48c3RvcCBvZmZzZXQ9IjE1JSIgc3RvcC1jb2xvcj0iI2E5YThmZiIvPjxzdG9wIG9mZnNldD0iMzMlIiBzdG9wLWNvbG9yPSIjNmQ5N2ZmIi8+PHN0b3Agb2Zmc2V0PSI0OCUiIHN0b3AtY29sb3I9IiMzMTg2ZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iZ29vZ2xlLWRyaXZlLWUiIHgxPSI4Ny4xMyUiIHgyPSItLjY0JSIgeTE9IjUxLjUyJSIgeTI9IjkzLjA4JSI+PHN0b3Agb2Zmc2V0PSI1NSUiIHN0b3AtY29sb3I9IiMwZWJjNWYiLz48c3RvcCBvZmZzZXQ9Ijg1JSIgc3RvcC1jb2xvcj0iIzc4YzlmZiIvPjwvbGluZWFyR3JhZGllbnQ+PHBhdGggaWQ9Imdvb2dsZS1kcml2ZS1hIiBkPSJNNzcuMyAyOS4yN2MyMi41My0zOS4wMyA3OC44Ny0zOS4wMyAxMDEuNCAwbDY5LjM3IDEyMC4xNmMyMi41MyAzOS4wMi01LjYzIDg3LjgtNTAuNyA4Ny44SDU4LjYzYy00NS4wNyAwLTczLjIzLTQ4Ljc3LTUwLjctODcuOHoiLz48L2RlZnM+PG1hc2sgaWQ9Imdvb2dsZS1kcml2ZS1iIiBmaWxsPSIjZmZmIj48dXNlIHhsaW5rOmhyZWY9IiNnb29nbGUtZHJpdmUtYSIvPjwvbWFzaz48ZyBtYXNrPSJ1cmwoI2dvb2dsZS1kcml2ZS1iKSI+PHBhdGggZmlsbD0idXJsKCNnb29nbGUtZHJpdmUtYykiIGQ9Ik0zNDEuNzIgMjk1Ljk0SDIwMC4xNmwtMjkuMjktNTAuNzQgNzAuNzgtMTIyLjU5eiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTQyLjg3IC01OC42NykiLz48cGF0aCBmaWxsPSJ1cmwoI2dvb2dsZS1kcml2ZS1kKSIgZD0ibTAgMjk1LjkyIDEwMC4wNy0xNzMuMzMtMjkuMjggNTAuNzNoNTguNTdsNzAuNzggMTIyLjZ6IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtNDIuODcgLTU4LjY3KSIvPjxwYXRoIGZpbGw9InVybCgjZ29vZ2xlLWRyaXZlLWUpIiBkPSJtMTcwLjg4IDAgNzAuNzggMTIyLjYtMjkuMjggNTAuNzNINzAuOHoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC00Mi44NyAtNTguNjcpIi8+PC9nPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBmaWxsPSIjZmZmIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCIgdmlld0JveD0iMCAwIDI1NiAyMzgiPjx0aXRsZT5Hb29nbGUgRHJpdmU8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZ29vZ2xlLWRyaXZlLWMiIHgxPSI4Ni45MiUiIHgyPSI3LjYzJSIgeTE9Ijk0LjI5JSIgeTI9IjQ1Ljk1JSI+PHN0b3Agb2Zmc2V0PSI5JSIgc3RvcC1jb2xvcj0iI2ZmZTkyMSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZlYzcwMCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJnb29nbGUtZHJpdmUtZCIgeDE9Ijk5LjU0JSIgeDI9IjIzLjQ0JSIgeTE9IjkzLjklIiB5Mj0iNTQuMDMlIj48c3RvcCBvZmZzZXQ9IjE1JSIgc3RvcC1jb2xvcj0iI2E5YThmZiIvPjxzdG9wIG9mZnNldD0iMzMlIiBzdG9wLWNvbG9yPSIjNmQ5N2ZmIi8+PHN0b3Agb2Zmc2V0PSI0OCUiIHN0b3AtY29sb3I9IiMzMTg2ZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iZ29vZ2xlLWRyaXZlLWUiIHgxPSI4Ny4xMyUiIHgyPSItLjY0JSIgeTE9IjUxLjUyJSIgeTI9IjkzLjA4JSI+PHN0b3Agb2Zmc2V0PSI1NSUiIHN0b3AtY29sb3I9IiMwZWJjNWYiLz48c3RvcCBvZmZzZXQ9Ijg1JSIgc3RvcC1jb2xvcj0iIzc4YzlmZiIvPjwvbGluZWFyR3JhZGllbnQ+PHBhdGggaWQ9Imdvb2dsZS1kcml2ZS1hIiBkPSJNNzcuMyAyOS4yN2MyMi41My0zOS4wMyA3OC44Ny0zOS4wMyAxMDEuNCAwbDY5LjM3IDEyMC4xNmMyMi41MyAzOS4wMi01LjYzIDg3LjgtNTAuNyA4Ny44SDU4LjYzYy00NS4wNyAwLTczLjIzLTQ4Ljc3LTUwLjctODcuOHoiLz48L2RlZnM+PG1hc2sgaWQ9Imdvb2dsZS1kcml2ZS1iIiBmaWxsPSIjZmZmIj48dXNlIHhsaW5rOmhyZWY9IiNnb29nbGUtZHJpdmUtYSIvPjwvbWFzaz48ZyBtYXNrPSJ1cmwoI2dvb2dsZS1kcml2ZS1iKSI+PHBhdGggZmlsbD0idXJsKCNnb29nbGUtZHJpdmUtYykiIGQ9Ik0zNDEuNzIgMjk1Ljk0SDIwMC4xNmwtMjkuMjktNTAuNzQgNzAuNzgtMTIyLjU5eiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTQyLjg3IC01OC42NykiLz48cGF0aCBmaWxsPSJ1cmwoI2dvb2dsZS1kcml2ZS1kKSIgZD0ibTAgMjk1LjkyIDEwMC4wNy0xNzMuMzMtMjkuMjggNTAuNzNoNTguNTdsNzAuNzggMTIyLjZ6IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtNDIuODcgLTU4LjY3KSIvPjxwYXRoIGZpbGw9InVybCgjZ29vZ2xlLWRyaXZlLWUpIiBkPSJtMTcwLjg4IDAgNzAuNzggMTIyLjYtMjkuMjggNTAuNzNINzAuOHoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC00Mi44NyAtNTguNjcpIi8+PC9nPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDEgMS40OWMtMi4wOCAwLTMuNzUuMDItMy43NC4wNGwzLjc3IDYuNjIgMy43NiA2LjU4aDMuNzZjMi4wOCAwIDMuNzUtLjAyIDMuNzQtLjA1bC0zLjc3LTYuNjItMy43Ni02LjU3ek03LjI1IDMuMjJhNzg5LjgzIDc4OS44NiAwIDAgMC0zLjYzIDYuMzFMMCAxNS44N2wxLjg5IDMuMyAxLjg5IDMuMyAzLjYyLTYuMzRMMTEgOS44IDkuMTMgNi41em0yLjI2IDEyLjY1LS4yLjM1LTEuODggMy4yOGE0MjMuOTMgNDIzLjk1IDAgMCAxLTEuNyAyLjk3Yy0uMDEuMDMgMy4yNC4wNSA3LjIyLjA1aDcuMjRsMS44LTMuMTYgMS45LTMuMzIuMTEtLjE3aC03LjI1eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GoogleDriveLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Drive, brand colour #4285F4. */
export function GoogleDriveLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Drive", style, ...props }: GoogleDriveLogoProps) {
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

export default GoogleDriveLogo;
