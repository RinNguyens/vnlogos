// lighttpd logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxMSI+PHBhdGggZmlsbD0iIzMxNjY4MiIgZD0ibTQ2IDE5NSAyMC0xOC42LS4yLS45LTE1LjItMTAuMi00LjYgMjcuOHoiLz48cGF0aCBmaWxsPSIjODE5NGE2IiBkPSJtNDYgMTk1IDUuMS0yOC41IDEuMi0uMkwyNTEuNyA0LjcgMjU2IDBsLTcuNiA0LjJMMzEuNSAxNTEuNGwtLjIgMS4zeiIvPjxwYXRoIGZpbGw9IiNkOWUyZTkiIGQ9Ik0zMS4zIDE1Mi43IDI1NiAwIDAgMTIzLjh6Ii8+PHBhdGggZmlsbD0iI2Q3ZTBlNSIgZD0ibTExNy4yIDIxMC43LTY2LjEtNDQuMkwyNTYgMHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxMSI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtNDYgMTk1IDIwLTE4LjYtLjItLjktMTUuMi0xMC4yLTQuNiAyNy44eiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTQ2IDE5NSA1LjEtMjguNSAxLjItLjJMMjUxLjcgNC43IDI1NiAwbC03LjYgNC4yTDMxLjUgMTUxLjRsLS4yIDEuM3oiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0zMS4zIDE1Mi43IDI1NiAwIDAgMTIzLjh6bTg1LjkgNTgtNjYuMS00NC4yTDI1NiAweiIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
