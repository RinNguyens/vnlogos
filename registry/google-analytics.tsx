// Google Analytics logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NCI+PHBhdGggZmlsbD0iI2Y5YWIwMCIgZD0iTTI1NiAyNDhhMzUuMiAzNS4yIDAgMCAxLTM5LjQgMzUgMzYgMzYgMCAwIDEtMzAuOC0zNi41VjM2LjhBMzYgMzYgMCAwIDEgMjE2LjcuMiAzNS4yIDM1LjIgMCAwIDEgMjU2IDM1LjR6Ii8+PHBhdGggZmlsbD0iI2UzNzQwMCIgZD0iTTM1LjEgMjEzLjJhMzUuMSAzNS4xIDAgMSAxIDAgNzAuMiAzNS4xIDM1LjEgMCAwIDEgMC03MC4ybTkyLjQtMTA2LjRhMzYgMzYgMCAwIDAtMzQuMiAzN1YyMzhjMCAyNS42IDExLjMgNDEuMSAyNy44IDQ0LjRhMzUuMiAzNS4yIDAgMCAwIDQyLjEtMzQuNVYxNDJhMzUgMzUgMCAwIDAtMzUuNy0zNS4zIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuODQgMi45OTh2MTcuOTk5YTIuOTgzIDIuOTgzIDAgMCAxLTIuOTY3IDIuOTk4IDMgMyAwIDAgMS0uMzY4LS4wMiAzLjA2IDMuMDYgMCAwIDEtMi42MS0zLjFWMy4xMkEzLjA2IDMuMDYgMCAwIDEgMTkuNTEuMDJhMi45ODMgMi45ODMgMCAwIDEgMy4zMjkgMi45Nzh6TTQuMTMzIDE4LjA1NWEyLjk3MyAyLjk3MyAwIDEgMCAwIDUuOTQ1IDIuOTczIDIuOTczIDAgMCAwIDAtNS45NDVtNy44NzItOS4wMWgtLjA1YTMuMDYgMy4wNiAwIDAgMC0yLjg5MiAzLjEyNnY3Ljk4NWMwIDIuMTY3Ljk1NCAzLjQ4MiAyLjM1IDMuNzYzYTIuOTc4IDIuOTc4IDAgMCAwIDMuNTctMi45Mjd2LTguOTU5YTIuOTgzIDIuOTgzIDAgMCAwLTIuOTc4LTIuOTg4Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GoogleAnalyticsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Analytics, brand colour #E37400. */
export function GoogleAnalyticsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Analytics", style, ...props }: GoogleAnalyticsLogoProps) {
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

export default GoogleAnalyticsLogo;
