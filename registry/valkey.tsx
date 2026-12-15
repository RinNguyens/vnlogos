// Valkey logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NSI+PHRpdGxlPlZhbGtleTwvdGl0bGU+PHBhdGggZmlsbD0iIzY5ODNmZiIgZD0iTTUzLjEgMjQ4LjcgMCAyMTUuM1Y3NEwxMzAgMGwxMjYgNzR2MTQ4LjdMMTI3LjcgMjk1bC00NC42LTI3Ljd2LTY3LjhsLTI0LjMtMTUuM3YtNzYuOGw3MC00MC4yIDY4LjQgNDAuMnY4MC4yTDE0MyAyMTguMVYxODZjMTYuNC02LjIgMjcuNy0yMiAyNy43LTQxLjJzLTE5LjItNDQuMS00My00NC4xLTQzIDE5LjgtNDMgNDQgMTIgMzUuMSAyNy44IDQxLjN2NjEuNmwxNS4yIDkuNiA5NS01My43VjkyLjFsLTkzLjktNTUuNC05Ni42IDU1LjR2MTA0LjZsMjAuNCAxM1YyNDh6bTc1LjItMTIzLjhjMTAuNyAwIDE5LjIgOSAxOS4yIDIwLjNzLTguNSAyMC40LTE5LjIgMjAuNGMtMTAuOCAwLTE5LjItOS0xOS4yLTIwLjRzOC40LTIwLjMgMTkuMi0yMC4zIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NSI+PHRpdGxlPlZhbGtleTwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNTMuMSAyNDguNyAwIDIxNS4zVjc0TDEzMCAwbDEyNiA3NHYxNDguN0wxMjcuNyAyOTVsLTQ0LjYtMjcuN3YtNjcuOGwtMjQuMy0xNS4zdi03Ni44bDcwLTQwLjIgNjguNCA0MC4ydjgwLjJMMTQzIDIxOC4xVjE4NmMxNi40LTYuMiAyNy43LTIyIDI3LjctNDEuMnMtMTkuMi00NC4xLTQzLTQ0LjEtNDMgMTkuOC00MyA0NCAxMiAzNS4xIDI3LjggNDEuM3Y2MS42bDE1LjIgOS42IDk1LTUzLjdWOTIuMWwtOTMuOS01NS40LTk2LjYgNTUuNHYxMDQuNmwyMC40IDEzVjI0OHptNzUuMi0xMjMuOGMxMC43IDAgMTkuMiA5IDE5LjIgMjAuM3MtOC41IDIwLjQtMTkuMiAyMC40Yy0xMC44IDAtMTkuMi05LTE5LjItMjAuNHM4LjQtMjAuMyAxOS4yLTIwLjMiLz48L3N2Zz4K\") center / contain no-repeat";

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
