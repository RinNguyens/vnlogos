// Refine logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxNDE0MWYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjc4OS40MjJhNCA0IDAgMCAwLTMuNTc4IDBsLTggNEE0IDQgMCAwIDAgMCA4djhjMCAxLjUxNS44NTYgMi45IDIuMjExIDMuNTc4bDggNGE0IDQgMCAwIDAgMy41NzggMGw4LTRBNCA0IDAgMCAwIDI0IDE2VjhjMC0xLjUxNS0uODU2LTIuOS0yLjIxMS0zLjU3OHpNOCA4YTQgNCAwIDAgMSA4IDB2OGE0IDQgMCAwIDEtOCAwem02IDBhMiAyIDAgMSAxLTMuOTk5LjAwMUEyIDIgMCAwIDEgMTQgOCIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjc4OS40MjJhNCA0IDAgMCAwLTMuNTc4IDBsLTggNEE0IDQgMCAwIDAgMCA4djhjMCAxLjUxNS44NTYgMi45IDIuMjExIDMuNTc4bDggNGE0IDQgMCAwIDAgMy41NzggMGw4LTRBNCA0IDAgMCAwIDI0IDE2VjhjMC0xLjUxNS0uODU2LTIuOS0yLjIxMS0zLjU3OHpNOCA4YTQgNCAwIDAgMSA4IDB2OGE0IDQgMCAwIDEtOCAwem02IDBhMiAyIDAgMSAxLTMuOTk5LjAwMUEyIDIgMCAwIDEgMTQgOCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuNzg5LjQyMmE0IDQgMCAwIDAtMy41NzggMGwtOCA0QTQgNCAwIDAgMCAwIDh2OGMwIDEuNTE1Ljg1NiAyLjkgMi4yMTEgMy41NzhsOCA0YTQgNCAwIDAgMCAzLjU3OCAwbDgtNEE0IDQgMCAwIDAgMjQgMTZWOGMwLTEuNTE1LS44NTYtMi45LTIuMjExLTMuNTc4ek04IDhhNCA0IDAgMCAxIDggMHY4YTQgNCAwIDAgMS04IDB6bTYgMGEyIDIgMCAxIDEtMy45OTkuMDAxQTIgMiAwIDAgMSAxNCA4Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type RefineLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Refine, brand colour #14141F. */
export function RefineLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Refine", style, ...props }: RefineLogoProps) {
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

export default RefineLogo;
