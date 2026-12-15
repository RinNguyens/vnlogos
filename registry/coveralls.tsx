// Coveralls logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzZjU3NjciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMTJ2MTJoMjRWMEgwem0xMy4yLTYuMTkgMS4xNiAzLjUyaDIuMjZjMS4yMyAwIDIuOTEuMDIgMy43Mi4wNGwxLjQ4LjAzLTIuOTcgMi4xNWExMDQgMTA0IDAgMCAwLTMgMi4yMWMwIC4wNC41IDEuNjMgMS4xMSAzLjU0bDEuMTIgMy41LTIuOTktMi4xMy0zLjAzLTIuMTZBNzMgNzMgMCAwIDAgOSAxOC42NUw1Ljk3IDIwLjhsMS4xMS0zLjQ5YTY4IDY4IDAgMCAwIDEuMS0zLjU0YzAtLjAzLTEuMzUtMS4wMy0yLjk4LTIuMjFMMi4yMyA5LjRsMS40Ny0uMDNjLjgxLS4wMiAyLjUtLjAzIDMuNzMtLjA0aDIuMjVsMS4xNy0zLjUyIDEuMTctMy41MXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMTJ2MTJoMjRWMEgwem0xMy4yLTYuMTkgMS4xNiAzLjUyaDIuMjZjMS4yMyAwIDIuOTEuMDIgMy43Mi4wNGwxLjQ4LjAzLTIuOTcgMi4xNWExMDQgMTA0IDAgMCAwLTMgMi4yMWMwIC4wNC41IDEuNjMgMS4xMSAzLjU0bDEuMTIgMy41LTIuOTktMi4xMy0zLjAzLTIuMTZBNzMgNzMgMCAwIDAgOSAxOC42NUw1Ljk3IDIwLjhsMS4xMS0zLjQ5YTY4IDY4IDAgMCAwIDEuMS0zLjU0YzAtLjAzLTEuMzUtMS4wMy0yLjk4LTIuMjFMMi4yMyA5LjRsMS40Ny0uMDNjLjgxLS4wMiAyLjUtLjAzIDMuNzMtLjA0aDIuMjVsMS4xNy0zLjUyIDEuMTctMy41MXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAxMnYxMmgyNFYwSDB6bTEzLjItNi4xOSAxLjE2IDMuNTJoMi4yNmMxLjIzIDAgMi45MS4wMiAzLjcyLjA0bDEuNDguMDMtMi45NyAyLjE1YTEwNCAxMDQgMCAwIDAtMyAyLjIxYzAgLjA0LjUgMS42MyAxLjExIDMuNTRsMS4xMiAzLjUtMi45OS0yLjEzLTMuMDMtMi4xNkE3MyA3MyAwIDAgMCA5IDE4LjY1TDUuOTcgMjAuOGwxLjExLTMuNDlhNjggNjggMCAwIDAgMS4xLTMuNTRjMC0uMDMtMS4zNS0xLjAzLTIuOTgtMi4yMUwyLjIzIDkuNGwxLjQ3LS4wM2MuODEtLjAyIDIuNS0uMDMgMy43My0uMDRoMi4yNWwxLjE3LTMuNTIgMS4xNy0zLjUxeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CoverallsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Coveralls, brand colour #3F5767. */
export function CoverallsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Coveralls", style, ...props }: CoverallsLogoProps) {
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

export default CoverallsLogo;
