// Resend logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJlc2VuZDwvdGl0bGU+PHBhdGggZD0iTTE1Ni41NzUgMGM0OS41ODIgMCA3OS4wNyAyOS40ODggNzkuMDcgNjguNjMycy0yOS40ODggNjguNjMyLTc5LjA3IDY4LjYzMmgtMjUuMDUyTDI1NiAyNTZoLTg3Ljk0MmwtOTQuNzI5LTkwLjAzYy02Ljc4NC02LjI2My05LjkxNi0xMy41Ny05LjkxNi0xOS44MzMgMC04Ljg3MyA2LjI2My0xNi43MDEgMTguMjY3LTIwLjA5NGw0OC44LTEzLjA0OGMxOC41MjctNC45NTggMzEuMzE0LTE5LjMxIDMxLjMxNC0zOC4xIDAtMjIuOTY0LTE4Ljc5LTM2LjI3My00Mi4wMTQtMzYuMjczSDBWMHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJlc2VuZDwvdGl0bGU+PHBhdGggZD0iTTE1Ni41NzUgMGM0OS41ODIgMCA3OS4wNyAyOS40ODggNzkuMDcgNjguNjMycy0yOS40ODggNjguNjMyLTc5LjA3IDY4LjYzMmgtMjUuMDUyTDI1NiAyNTZoLTg3Ljk0MmwtOTQuNzI5LTkwLjAzYy02Ljc4NC02LjI2My05LjkxNi0xMy41Ny05LjkxNi0xOS44MzMgMC04Ljg3MyA2LjI2My0xNi43MDEgMTguMjY3LTIwLjA5NGw0OC44LTEzLjA0OGMxOC41MjctNC45NTggMzEuMzE0LTE5LjMxIDMxLjMxNC0zOC4xIDAtMjIuOTY0LTE4Ljc5LTM2LjI3My00Mi4wMTQtMzYuMjczSDBWMHoiLz48L3N2Zz4K";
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
