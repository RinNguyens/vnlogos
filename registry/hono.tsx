// Hono logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMzMCI+PHRpdGxlPkhvbm88L3RpdGxlPjxwYXRoIGZpbGw9IiNmZjViMTEiIGQ9Ik0xMzQuMSAwcTEuMy0uMSAyLjMuN0ExMjU2IDEyNTYgMCAwIDEgMjA2IDk0cTI0LjIgMzYuNCA0MS4xIDc2LjkgMjcgNzIuMS0yOC4yIDEyNS41LTQ4LjMgNDAuOS0xMTEuMyAzMS44LTc1LjMtMTUuMy0xMDIuMy04Ny03LjEtMjMuNS00LjctNDcuOCA0LTQxLjkgMTkuOS04MC44IDYuNi0xNiAxNy4yLTI5LjJhMzgyIDM4MiAwIDAgMSAxNi42IDIxLjJxMy42IDMuOCA3LjYgNy4zUTkyLjEgNTIgMTM0LjEgMCIvPjxwYXRoIGZpbGw9IiNmZjk3NTgiIGQ9Ik0xMjkuNSA1My43cTM2LjUgNDIuMyA2NiA5MC4xYTE4NyAxODcgMCAwIDEgMTUuMiAzMy4xcTEyLjUgNDkuMy0yNi45IDgxLjItMzggMjYuOC04My41IDE2LTQ5LTE1LjMtNTYuNi02Ni0xLjktMTYgMy4zLTMxLjJhMjI1IDIyNSAwIDAgMSAxNy45LTM1LjdMODQuOCAxMTJhNTUxMCA1NTEwIDAgMCAwIDQ0LjctNTguMyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuNDUgMGE0NiA0NiAwIDAgMC01LjI2IDguMTVsLS41NS0uNTNhMjggMjggMCAwIDAtMS4yLTEuNTRBOSA5IDAgMCAwIDQuMTcgOC4yYTIxIDIxIDAgMCAwLTEuNDUgNS44OCA5IDkgMCAwIDAgLjM0IDMuNDZxMS45NyA1LjIyIDcuNDUgNi4zNCA0LjU4LjY2IDguMS0yLjMxIDQtMy44OSAyLjA0LTkuMTNhMzMgMzMgMCAwIDAtMi45OS01LjZBOTEgOTEgMCAwIDAgMTIuNjEuMDZhLjIuMiAwIDAgMC0uMTYtLjA1bS0uMzQgMy45YTUxIDUxIDAgMCAxIDQuOCA2LjU2cS42NiAxLjE1IDEuMSAyLjQxLjkxIDMuNTgtMS45NSA1LjktMi43NyAxLjk1LTYuMDcgMS4xNi0zLjU3LTEuMS00LjEyLTQuOGE1IDUgMCAwIDEgLjI0LTIuMjZxLjUzLTEuMzYgMS4zLTIuNmwxLjQ0LTIuMTJ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type HonoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Hono, brand colour #E36002. */
export function HonoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Hono", style, ...props }: HonoLogoProps) {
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

export default HonoLogo;
