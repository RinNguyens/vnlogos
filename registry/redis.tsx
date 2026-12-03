// Redis logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZjQ0MzgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIyLjcxIDEzLjE0NWMtMS42NiAyLjA5Mi0zLjQ1MiA0LjQ4My03LjAzOCA0LjQ4My0zLjIwMyAwLTQuMzk3LTIuODI1LTQuNDgtNS4xMi43MDEgMS40ODQgMi4wNzMgMi42ODUgNC4yMTQgMi42MyA0LjExNy0uMTMzIDYuOTQtMy44NTIgNi45NC03LjIzOSAwLTQuMDUtMy4wMjItNi45NzItOC4yNjgtNi45NzItMy43NTIgMC04LjQgMS40MjgtMTEuNDU1IDMuNjg1QzIuNTkgNi45MzcgMy44ODUgOS45NTggNC4zNSA5LjYyNmMyLjY0OC0xLjkwNCA0Ljc0OC0zLjEzIDYuNzg0LTMuNzQ0QzguMTIgOS4yNDQuODg2IDE3LjA1IDAgMTguNDI1Yy4xIDEuMjYxIDEuNjYgNC42NDggMi40MjQgNC42NDguMjMyIDAgLjQzMS0uMTMzLjY2NC0uMzY1YTEwMSAxMDEgMCAwIDAgNS41NC02Ljc2NWMuMjIyIDMuMTA0IDEuNzQ4IDYuODk4IDYuMDE0IDYuODk4IDMuODE5IDAgNy42MDQtMi43NTYgOS4zMy04Ljk2NS4yLS43NjQtLjczLTEuMzYxLTEuMjYxLS43M3ptLTQuMzQ5LTUuMDEzYzAgMS45NTktMS45MjYgMi45MjItMy42ODUgMi45MjJhNC40NSA0LjQ1IDAgMCAxLTIuMjM1LS41NjhjMS4wNTEtMS41OTIgMi4wOTItMy4yMjUgMy4yMS00Ljk3MyAxLjk3Mi4zMzQgMi43MSAxLjQzIDIuNzEgMi42MTkiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuNzEgMTMuMTQ1Yy0xLjY2IDIuMDkyLTMuNDUyIDQuNDgzLTcuMDM4IDQuNDgzLTMuMjAzIDAtNC4zOTctMi44MjUtNC40OC01LjEyLjcwMSAxLjQ4NCAyLjA3MyAyLjY4NSA0LjIxNCAyLjYzIDQuMTE3LS4xMzMgNi45NC0zLjg1MiA2Ljk0LTcuMjM5IDAtNC4wNS0zLjAyMi02Ljk3Mi04LjI2OC02Ljk3Mi0zLjc1MiAwLTguNCAxLjQyOC0xMS40NTUgMy42ODVDMi41OSA2LjkzNyAzLjg4NSA5Ljk1OCA0LjM1IDkuNjI2YzIuNjQ4LTEuOTA0IDQuNzQ4LTMuMTMgNi43ODQtMy43NDRDOC4xMiA5LjI0NC44ODYgMTcuMDUgMCAxOC40MjVjLjEgMS4yNjEgMS42NiA0LjY0OCAyLjQyNCA0LjY0OC4yMzIgMCAuNDMxLS4xMzMuNjY0LS4zNjVhMTAxIDEwMSAwIDAgMCA1LjU0LTYuNzY1Yy4yMjIgMy4xMDQgMS43NDggNi44OTggNi4wMTQgNi44OTggMy44MTkgMCA3LjYwNC0yLjc1NiA5LjMzLTguOTY1LjItLjc2NC0uNzMtMS4zNjEtMS4yNjEtLjczem0tNC4zNDktNS4wMTNjMCAxLjk1OS0xLjkyNiAyLjkyMi0zLjY4NSAyLjkyMmE0LjQ1IDQuNDUgMCAwIDEtMi4yMzUtLjU2OGMxLjA1MS0xLjU5MiAyLjA5Mi0zLjIyNSAzLjIxLTQuOTczIDEuOTcyLjMzNCAyLjcxIDEuNDMgMi43MSAyLjYxOSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type RedisLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Redis, brand colour #FF4438. */
export function RedisLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Redis", style, ...props }: RedisLogoProps) {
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

export default RedisLogo;
