// Valkey logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NSI+PHRpdGxlPlZhbGtleTwvdGl0bGU+PHBhdGggZmlsbD0iIzY5ODNmZiIgZD0iTTUzLjEyMSAyNDguNjUzIDAgMjE1LjMxMVY3NC4wMzFMMTI5Ljk3OCAwIDI1NiA3NC4wM3YxNDguNjI4bC0xMjguMjgzIDcyLjMzNS00NC42NDQtMjcuNjl2LTY3LjgxNWwtMjQuMy0xNS4yNTh2LTc2Ljg1N2w3MC4wNzUtNDAuMTI0IDY4LjM4IDQwLjEyNHY4MC4yNDdsLTU0LjI1MiAzMC41MTd2LTMyLjIxMmMxNi4zODgtNi4yMTYgMjcuNjktMjIuMDQgMjcuNjktNDEuMjU0cy0xOS4yMTMtNDQuMDgtNDIuOTQ5LTQ0LjA4LTQyLjk0OSAxOS43OC00Mi45NDkgNDQuMDggMTEuODY4IDM1LjAzOCAyNy42OTEgNDEuMjU0djYxLjU5OGwxNS4yNTggOS42MDcgOTQuOTQtNTMuNjg2VjkyLjExNGwtOTMuODEtNTUuMzgxLTk2LjYzNSA1NS4zODJ2MTA0LjU0N2wyMC4zNDQgMTIuOTk4djM4LjQyOHptNzUuMTYyLTEyMy43NjFjMTAuNzM3IDAgMTkuMjE0IDkuMDQyIDE5LjIxNCAyMC4zNDRzLTguNDc3IDIwLjM0NS0xOS4yMTQgMjAuMzQ1Yy0xMC43MzggMC0xOS4yMTUtOS4wNDItMTkuMjE1LTIwLjM0NXM4LjQ3Ny0yMC4zNDQgMTkuMjE1LTIwLjM0NCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NSI+PHRpdGxlPlZhbGtleTwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNTMuMTIxIDI0OC42NTMgMCAyMTUuMzExVjc0LjAzMUwxMjkuOTc4IDAgMjU2IDc0LjAzdjE0OC42MjhsLTEyOC4yODMgNzIuMzM1LTQ0LjY0NC0yNy42OXYtNjcuODE1bC0yNC4zLTE1LjI1OHYtNzYuODU3bDcwLjA3NS00MC4xMjQgNjguMzggNDAuMTI0djgwLjI0N2wtNTQuMjUyIDMwLjUxN3YtMzIuMjEyYzE2LjM4OC02LjIxNiAyNy42OS0yMi4wNCAyNy42OS00MS4yNTRzLTE5LjIxMy00NC4wOC00Mi45NDktNDQuMDgtNDIuOTQ5IDE5Ljc4LTQyLjk0OSA0NC4wOCAxMS44NjggMzUuMDM4IDI3LjY5MSA0MS4yNTR2NjEuNTk4bDE1LjI1OCA5LjYwNyA5NC45NC01My42ODZWOTIuMTE0bC05My44MS01NS4zODEtOTYuNjM1IDU1LjM4MnYxMDQuNTQ3bDIwLjM0NCAxMi45OTh2MzguNDI4em03NS4xNjItMTIzLjc2MWMxMC43MzcgMCAxOS4yMTQgOS4wNDIgMTkuMjE0IDIwLjM0NHMtOC40NzcgMjAuMzQ1LTE5LjIxNCAyMC4zNDVjLTEwLjczOCAwLTE5LjIxNS05LjA0Mi0xOS4yMTUtMjAuMzQ1czguNDc3LTIwLjM0NCAxOS4yMTUtMjAuMzQ0Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ValkeyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Valkey, brand colour #6983FF. */
export function ValkeyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Valkey", style, ...props }: ValkeyLogoProps) {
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

export default ValkeyLogo;
