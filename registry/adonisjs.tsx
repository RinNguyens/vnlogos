// AdonisJS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFkb25pczwvdGl0bGU+PHBhdGggZmlsbD0iIzVhNDZmZiIgZD0iTTEyOCAyNTZDMjQuOCAyNTYgMCAyMzEuMiAwIDEyOFMyNC44IDAgMTI4IDBzMTI4IDI0LjggMTI4IDEyOC0yNC44IDEyOC0xMjggMTI4TTkxLjggNjMuM2wtNDAuMiA5MS4zYTQzIDQzIDAgMCAwLTMuNCAxNS4xIDM3IDM3IDAgMCAwIDM4LjYgMzguNmM3LjQgMCAxMy42LTIgMTkuOS00IDYuNS0yIDEzLTQgMjEuMy00czE0LjggMiAyMS4xIDRjNi4yIDIgMTIuNCA0IDIwIDRhMzcgMzcgMCAwIDAgMzguNy0zOC42YzAtNS0xLjYtMTAuNy0zLjQtMTUuMWwtNDAuMi05MS4zQzE1Ny41IDQ4IDE0NC40IDM5LjYgMTI4IDM5LjZTOTguNSA0OCA5MS44IDYzLjNNODguNCAxNjkgMTI4IDc5LjNsMzkuMSA4OS42YTkxIDkxIDAgMCAwLTM5LjEtOCA5NCA5NCAwIDAgMC0zOS42IDgiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAxMmMwIDkuNjggMi4zMiAxMiAxMiAxMnMxMi0yLjMyIDEyLTEyUzIxLjY4IDAgMTIgMCAwIDIuMzIgMCAxMm00Ljg0IDIuNUw4LjYgNS45M2MuNjQtMS40NCAxLjg2LTIuMjIgMy40LTIuMjJzMi43Ni43OCAzLjQgMi4yMmwzLjc2IDguNTVjLjE3LjQyLjMyLjk2LjMyIDEuNDIgMCAyLjEzLTEuNSAzLjYyLTMuNjIgMy42Mi0uNzIgMC0xLjMtLjE5LTEuODgtLjM3YTYgNiAwIDAgMC0xLjk4LS4zOWMtLjc3IDAtMS4zOS4yLTIgLjM5YTYgNiAwIDAgMS0xLjg2LjM3IDMuNDcgMy40NyAwIDAgMS0zLjYyLTMuNjJjMC0uNDYuMTUtMSAuMzItMS40Mk0xMiA3LjQybC0zLjcxIDguNGE5IDkgMCAwIDEgMy43MS0uNzVjMS4zIDAgMi42MS4yNCAzLjY2Ljc2WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AdonisjsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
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

export default AdonisjsLogo;
