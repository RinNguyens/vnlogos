// Resend logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJlc2VuZDwvdGl0bGU+PHBhdGggZD0iTTE1Ni42IDBjNDkuNiAwIDc5IDI5LjUgNzkgNjguNnMtMjkuNCA2OC43LTc5IDY4LjdoLTI1TDI1NiAyNTZoLTg4bC05NC43LTkwYTI4IDI4IDAgMCAxLTkuOS0xOS45YzAtOC44IDYuMy0xNi43IDE4LjMtMjBsNDguOC0xMy4xYzE4LjUtNSAzMS4zLTE5LjMgMzEuMy0zOC4xIDAtMjMtMTguOC0zNi4zLTQyLTM2LjNIMFYweiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJlc2VuZDwvdGl0bGU+PHBhdGggZD0iTTE1Ni42IDBjNDkuNiAwIDc5IDI5LjUgNzkgNjguNnMtMjkuNCA2OC43LTc5IDY4LjdoLTI1TDI1NiAyNTZoLTg4bC05NC43LTkwYTI4IDI4IDAgMCAxLTkuOS0xOS45YzAtOC44IDYuMy0xNi43IDE4LjMtMjBsNDguOC0xMy4xYzE4LjUtNSAzMS4zLTE5LjMgMzEuMy0zOC4xIDAtMjMtMTguOC0zNi4zLTQyLTM2LjNIMFYweiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTQuNjc5IDBjNC42NDggMCA3LjQxMyAyLjc2NSA3LjQxMyA2LjQzNHMtMi43NjUgNi40MzQtNy40MTMgNi40MzRIMTIuMzNMMjQgMjRoLTguMjQ1bC04Ljg4LTguNDRjLS42MzYtLjU4OC0uOTMtMS4yNzMtLjkzLTEuODYgMC0uODMxLjU4Ny0xLjU2NSAxLjcxMy0xLjg4M2w0LjU3NC0xLjIyNGMxLjczNy0uNDY1IDIuOTM2LTEuODEgMi45MzYtMy41NzIgMC0yLjE1My0xLjc2MS0zLjQtMy45MzktMy40SDBWMHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type ResendLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Resend, brand colour #000000. */
export function ResendLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Resend", style, ...props }: ResendLogoProps) {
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

export default ResendLogo;
