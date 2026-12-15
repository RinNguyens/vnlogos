// Elasticsearch logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4OCI+PHRpdGxlPkVsYXN0aWNzZWFyY2g8L3RpdGxlPjxwYXRoIGZpbGw9IiMzNDM3NDEiIGQ9Ik0wIDE0My44MmMwIDEyLjQ0IDEuNzQgMjQuNDQgNC43MSAzNS45NmgxNzUuMDdhMzUuOTYgMzUuOTYgMCAwIDAgMC03MS45Mkg0LjdBMTQ0IDE0NCAwIDAgMCAwIDE0My44MiIvPjxwYXRoIGZpbGw9IiNmZWM1MTQiIGQ9Ik0yNDIuMDEgNjguODZxNy41NS02Ljk0IDEzLjk5LTE0LjkzQzIyOS42NCAyMS4wOCAxODkuMjEgMCAxNDMuODIgMCA4NyAwIDM4LjEgMzMuMDUgMTQuNzggODAuOWgxOTYuNTVhNDUuMyA0NS4zIDAgMCAwIDMwLjY4LTEyLjA0Ii8+PHBhdGggZmlsbD0iIzAwYmZiMyIgZD0iTTIxMS4zMyAyMDYuNzRIMTQuNzdjMjMuMzQgNDcuODQgNzIuMjMgODAuOSAxMjkuMDUgODAuOSA0NS40IDAgODUuODItMjEuMDkgMTEyLjE4LTUzLjkzYTEzNyAxMzcgMCAwIDAtMTQtMTQuOTQgNDUuMiA0NS4yIDAgMCAwLTMwLjY4LTEyLjAzIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4OCI+PHRpdGxlPkVsYXN0aWNzZWFyY2g8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDE0My44MmMwIDEyLjQ0IDEuNzQgMjQuNDQgNC43MSAzNS45NmgxNzUuMDdhMzUuOTYgMzUuOTYgMCAwIDAgMC03MS45Mkg0LjdBMTQ0IDE0NCAwIDAgMCAwIDE0My44MiIvPjxwYXRoIGZpbGw9IiNmZWM1MTQiIGQ9Ik0yNDIuMDEgNjguODZxNy41NS02Ljk0IDEzLjk5LTE0LjkzQzIyOS42NCAyMS4wOCAxODkuMjEgMCAxNDMuODIgMCA4NyAwIDM4LjEgMzMuMDUgMTQuNzggODAuOWgxOTYuNTVhNDUuMyA0NS4zIDAgMCAwIDMwLjY4LTEyLjA0Ii8+PHBhdGggZmlsbD0iIzAwYmZiMyIgZD0iTTIxMS4zMyAyMDYuNzRIMTQuNzdjMjMuMzQgNDcuODQgNzIuMjMgODAuOSAxMjkuMDUgODAuOSA0NS40IDAgODUuODItMjEuMDkgMTEyLjE4LTUzLjkzYTEzNyAxMzcgMCAwIDAtMTQtMTQuOTQgNDUuMiA0NS4yIDAgMCAwLTMwLjY4LTEyLjAzIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuNCAwQTEyIDEyIDAgMCAwIDIuNjMgNi42N0gxOC4zYTQuOCA0LjggMCAwIDAgMy4wNy0xLjExUTIyLjAyIDUgMjIuNiA0LjNBMTIgMTIgMCAwIDAgMTMuMzkgME0xLjggOC44OWExMiAxMiAwIDAgMCAwIDYuMjJoMTQuN2EzLjExIDMuMTEgMCAxIDAgMC02LjIyem0uODQgOC40NGExMiAxMiAwIDAgMCAxOS45NyAyLjM2IDEwIDEwIDAgMCAwLTEuMjUtMS4yNSA0LjggNC44IDAgMCAwLTMuMDctMS4xeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ElasticsearchLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Elasticsearch, brand colour #005571. */
export function ElasticsearchLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Elasticsearch", style, ...props }: ElasticsearchLogoProps) {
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

export default ElasticsearchLogo;
