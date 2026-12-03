// lighttpd logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxMSI+PHBhdGggZmlsbD0iIzMxNjY4MiIgZD0ibTQ2LjA4MSAxOTQuOTk4IDE5Ljg0Ny0xOC41ODUtLjEzOC0uODctMTUuMTY0LTEwLjIyNy00LjY0MyAyNy43NDJ6Ii8+PHBhdGggZmlsbD0iIzgxOTRhNiIgZD0ibTQ2LjA4MSAxOTQuOTk4IDUuMDE1LTI4LjUyNiAxLjE3Ni0uMjE2TDI1MS43MzIgNC42NjQgMjU2IDBsLTcuNTYxIDQuMTkzTDMxLjUyNCAxNTEuNDQ1bC0uMTc3IDEuMjM0eiIvPjxwYXRoIGZpbGw9IiNkOWUyZTkiIGQ9Ik0zMS4zNDcgMTUyLjY3OSAyNTYgMCAwIDEyMy44Mzl6Ii8+PHBhdGggZmlsbD0iI2Q3ZTBlNSIgZD0ibTExNy4yMzkgMjEwLjY3Mi02Ni4xNDMtNDQuMkwyNTYgMHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxMSI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtNDYuMDgxIDE5NC45OTggMTkuODQ3LTE4LjU4NS0uMTM4LS44Ny0xNS4xNjQtMTAuMjI3LTQuNjQzIDI3Ljc0MnoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im00Ni4wODEgMTk0Ljk5OCA1LjAxNS0yOC41MjYgMS4xNzYtLjIxNkwyNTEuNzMyIDQuNjY0IDI1NiAwbC03LjU2MSA0LjE5M0wzMS41MjQgMTUxLjQ0NWwtLjE3NyAxLjIzNHoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0zMS4zNDcgMTUyLjY3OSAyNTYgMCAwIDEyMy44Mzl6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTE3LjIzOSAyMTAuNjcyLTY2LjE0My00NC4yTDI1NiAweiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type LighttpdLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** lighttpd, brand colour #316682. */
export function LighttpdLogo({ size = 48, variant = "icon", color = "currentColor", alt = "lighttpd", style, ...props }: LighttpdLogoProps) {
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

export default LighttpdLogo;
