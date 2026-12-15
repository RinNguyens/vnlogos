// Bolt logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyNiI+PHRpdGxlPkJvbHQ8L3RpdGxlPjxwYXRoIGQ9Im0xNDcgMC0yMiA5OC44YzE3LjctMTkuNCAzNC4xLTI2LjUgNTUuMi0yNi41IDQ1LjUgMCA3NS44IDI5LjggNzUuOCA4NC41IDAgNTYuMy0zNSAxMjguNi0xMDcuNCAxMjguNi0yMy4yIDAtNDYtOC40LTU5LTI2LjVMODUgMjgwLjIgMCAzMjUuM2w5LjItNDVMNzEgMHptLTMgMTM5LjFjLTExLjggMC0yMiA1LTMwLjggMTRsLTExLjggNTEuNmE0NSA0NSAwIDAgMCAzMy43IDEzLjljMjQgMCA0Mi42LTE5LjggNDIuNi00NS44QTMzIDMzIDAgMCAwIDE0NCAxMzkiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyNiI+PHRpdGxlPkJvbHQ8L3RpdGxlPjxwYXRoIGQ9Im0xNDcgMC0yMiA5OC44YzE3LjctMTkuNCAzNC4xLTI2LjUgNTUuMi0yNi41IDQ1LjUgMCA3NS44IDI5LjggNzUuOCA4NC41IDAgNTYuMy0zNSAxMjguNi0xMDcuNCAxMjguNi0yMy4yIDAtNDYtOC40LTU5LTI2LjVMODUgMjgwLjIgMCAzMjUuM2w5LjItNDVMNzEgMHptLTMgMTM5LjFjLTExLjggMC0yMiA1LTMwLjggMTRsLTExLjggNTEuNmE0NSA0NSAwIDAgMCAzMy43IDEzLjljMjQgMCA0Mi42LTE5LjggNDIuNi00NS44QTMzIDMzIDAgMCAwIDE0NCAxMzkiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMzI2Ij48dGl0bGU+Qm9sdDwvdGl0bGU+PHBhdGggZD0ibTE0NyAwLTIyIDk4LjhjMTcuNy0xOS40IDM0LjEtMjYuNSA1NS4yLTI2LjUgNDUuNSAwIDc1LjggMjkuOCA3NS44IDg0LjUgMCA1Ni4zLTM1IDEyOC42LTEwNy40IDEyOC42LTIzLjIgMC00Ni04LjQtNTktMjYuNUw4NSAyODAuMiAwIDMyNS4zbDkuMi00NUw3MSAwem0tMyAxMzkuMWMtMTEuOCAwLTIyIDUtMzAuOCAxNGwtMTEuOCA1MS42YTQ1IDQ1IDAgMCAwIDMzLjcgMTMuOWMyNCAwIDQyLjYtMTkuOCA0Mi42LTQ1LjhBMzMgMzMgMCAwIDAgMTQ0IDEzOSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type BoltLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bolt. */
export function BoltLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bolt", style, ...props }: BoltLogoProps) {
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

export default BoltLogo;
