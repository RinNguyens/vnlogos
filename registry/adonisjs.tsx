// AdonisJS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFkb25pczwvdGl0bGU+PHBhdGggZmlsbD0iIzVhNDZmZiIgZD0iTTEyOCAyNTZDMjQuOCAyNTYgMCAyMzEuMiAwIDEyOFMyNC44IDAgMTI4IDBzMTI4IDI0LjggMTI4IDEyOC0yNC44IDEyOC0xMjggMTI4TTkxLjggNjMuM2wtNDAuMiA5MS4zYTQzIDQzIDAgMCAwLTMuNCAxNS4xIDM3IDM3IDAgMCAwIDM4LjYgMzguNmM3LjQgMCAxMy42LTIgMTkuOS00IDYuNS0yIDEzLTQgMjEuMy00czE0LjggMiAyMS4xIDRjNi4yIDIgMTIuNCA0IDIwIDRhMzcgMzcgMCAwIDAgMzguNy0zOC42YzAtNS0xLjYtMTAuNy0zLjQtMTUuMWwtNDAuMi05MS4zQzE1Ny41IDQ4IDE0NC40IDM5LjYgMTI4IDM5LjZTOTguNSA0OCA5MS44IDYzLjNNODguNCAxNjkgMTI4IDc5LjNsMzkuMSA4OS42YTkxIDkxIDAgMCAwLTM5LjEtOCA5NCA5NCAwIDAgMC0zOS42IDgiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDQwIDQwIj48ZyBjbGlwLXBhdGg9InVybCgjYWRvbmlzanMtZGFyay1jbGlwMF8xNDU1Xzc5MDApIj48cGF0aCBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDIwYzAgMTYuMTMgMy44NyAyMCAyMCAyMHMyMC0zLjg3IDIwLTIwUzM2LjEzIDAgMjAgMCAwIDMuODcgMCAyMG04LjA3IDQuMTVMMTQuMzQgOS45QTUuOSA1LjkgMCAwIDEgMjAgNi4yYTUuOSA1LjkgMCAwIDEgNS42NiAzLjdsNi4yNyAxNC4yNWMuMjkuNy41MyAxLjYuNTMgMi4zN2E1Ljc3IDUuNzcgMCAwIDEtNi4wMiA2LjAzYy0xLjIxIDAtMi4xNy0uMzEtMy4xNC0uNjItMS0uMzItMi0uNjUtMy4zLS42NS0xLjI4IDAtMi4zMS4zMy0zLjMzLjY1LS45OC4zMS0xLjk0LjYyLTMuMS42MmE1Ljc3IDUuNzcgMCAwIDEtNi4wMy02LjAzYzAtLjc4LjI0LTEuNjcuNTMtMi4zN00yMCAxMi4zOCAxMy44IDI2LjRhMTUgMTUgMCAwIDEgNi4yLTEuMjdjMi4xNiAwIDQuMzYuNDEgNi4xMSAxLjI3eiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9nPjxkZWZzPjxjbGlwUGF0aCBpZD0iYWRvbmlzanMtZGFyay1jbGlwMF8xNDU1Xzc5MDAiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoNDB2NDBIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAxMmMwIDkuNjggMi4zMiAxMiAxMiAxMnMxMi0yLjMyIDEyLTEyUzIxLjY4IDAgMTIgMCAwIDIuMzIgMCAxMm00Ljg0IDIuNUw4LjYgNS45M2MuNjQtMS40NCAxLjg2LTIuMjIgMy40LTIuMjJzMi43Ni43OCAzLjQgMi4yMmwzLjc2IDguNTVjLjE3LjQyLjMyLjk2LjMyIDEuNDIgMCAyLjEzLTEuNSAzLjYyLTMuNjIgMy42Mi0uNzIgMC0xLjMtLjE5LTEuODgtLjM3YTYgNiAwIDAgMC0xLjk4LS4zOWMtLjc3IDAtMS4zOS4yLTIgLjM5YTYgNiAwIDAgMS0xLjg2LjM3IDMuNDcgMy40NyAwIDAgMS0zLjYyLTMuNjJjMC0uNDYuMTUtMSAuMzItMS40Mk0xMiA3LjQybC0zLjcxIDguNGE5IDkgMCAwIDEgMy43MS0uNzVjMS4zIDAgMi42MS4yNCAzLjY2Ljc2WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AdonisjsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AdonisJS, brand colour #5A45FF. */
export function AdonisjsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AdonisJS", style, ...props }: AdonisjsLogoProps) {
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

export default AdonisjsLogo;
