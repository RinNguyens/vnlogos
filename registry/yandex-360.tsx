// Yandex 360 logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjIwMi40IDAgNjAgNjAiPjxwYXRoIGZpbGw9InVybCgjeWFuZGV4LTM2MC1hKSIgZD0iTTIzMi40IDYwYTMwIDMwIDAgMSAwIDAtNjAgMzAgMzAgMCAwIDAgMCA2MCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yMzIuNCA0Ny40YzUuNiAwIDEwLjItNy44IDEwLjItMTcuNHMtNC42LTE3LjQtMTAuMi0xNy40LTEwLjIgNy44LTEwLjIgMTcuNCA0LjUgMTcuNCAxMC4yIDE3LjQiLz48cGF0aCBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yMTMuMiAxNi4yYy0zLS4yLTYuNiA2LjItNi42IDEzLjhzMy42IDE0IDYuNiAxMy44UzIxOCAzNy42IDIxOCAzMHMtMS44LTEzLjYtNC44LTEzLjhtMzguMyAyNy42YzMgLjEgNi43LTYuMiA2LjctMTMuOHMtMy43LTE0LTYuNy0xMy44LTQuNyA2LjItNC43IDEzLjggMS43IDEzLjYgNC43IDEzLjgiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjxkZWZzPjxyYWRpYWxHcmFkaWVudCBpZD0ieWFuZGV4LTM2MC1hIiBjeD0iMCIgY3k9IjAiIHI9IjEiIGdyYWRpZW50VHJhbnNmb3JtPSJtYXRyaXgoMCAzOC40IC00OS44NTgyIDAgMjMyLjQgMjEuNikiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjZmY5YTZmIi8+PHN0b3Agb2Zmc2V0PSIuNiIgc3RvcC1jb2xvcj0iI2ZmNjQyNyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ViNTgxZSIvPjwvcmFkaWFsR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjIwMi40IDAgNjAgNjAiPjxkZWZzPjxtYXNrIGlkPSJ5YW5kZXgtMzYwLW1vbm8tY3V0IiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHg9IjIwMi40IiB5PSIwIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48ZyBmaWxsPSJub25lIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjMyLjQgNjBhMzAgMzAgMCAxIDAgMC02MCAzMCAzMCAwIDAgMCAwIDYwIi8+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTIzMi40IDQ3LjRjNS42IDAgMTAuMi03LjggMTAuMi0xNy40cy00LjYtMTcuNC0xMC4yLTE3LjQtMTAuMiA3LjgtMTAuMiAxNy40IDQuNSAxNy40IDEwLjIgMTcuNCIvPjxwYXRoIGZpbGw9IiMwMDAiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTIxMy4yIDE2LjJjLTMtLjItNi42IDYuMi02LjYgMTMuOHMzLjYgMTQgNi42IDEzLjhTMjE4IDM3LjYgMjE4IDMwcy0xLjgtMTMuNi00LjgtMTMuOG0zOC4zIDI3LjZjMyAuMSA2LjctNi4yIDYuNy0xMy44cy0zLjctMTQtNi43LTEzLjgtNC43IDYuMi00LjcgMTMuOCAxLjcgMTMuNiA0LjcgMTMuOCIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9nPjwvbWFzaz48L2RlZnM+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjAyLjQgMGg2MHY2MGgtNjB6IiBtYXNrPSJ1cmwoI3lhbmRleC0zNjAtbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type Yandex360LogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Yandex 360, brand colour #FF9A6F. */
export function Yandex360Logo({ size = 48, variant = "icon", color = "currentColor", alt = "Yandex 360", style, ...props }: Yandex360LogoProps) {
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

export default Yandex360Logo;
