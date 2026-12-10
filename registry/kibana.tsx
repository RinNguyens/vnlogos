// Kibana logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyOCI+PHRpdGxlPktpYmFuYTwvdGl0bGU+PHBhdGggZmlsbD0iI2YwNGU5OCIgZD0iTTI1NiAwSDB2Mjk0Ljc5eiIvPjxwYXRoIGZpbGw9IiMzNDM3NDEiIGQ9Ik0wIDEyMi44OHYxNzEuOTFsMTIyLjE5NC0xNDAuNzFDODUuODYyIDEzNC4yNzcgNDQuMjg4IDEyMi44OCAwIDEyMi44OCIvPjxwYXRoIGZpbGw9IiMwMGJmYjMiIGQ9Ik0xNDguNTkgMTcwLjU0IDIzLjIgMzE0Ljk0NWwtMTEuMDY5IDEyLjczOGgyMzguNzM2QzIzNy43NyAyNjMuMTMgMjAwLjMwMiAyMDcuNDk2IDE0OC41OSAxNzAuNTQiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyOCI+PHRpdGxlPktpYmFuYTwvdGl0bGU+PHBhdGggZmlsbD0iI2YwNGU5OCIgZD0iTTI1NiAwSDB2Mjk0Ljc5eiIvPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0wIDEyMi44OHYxNzEuOTFsMTIyLjE5NC0xNDAuNzFDODUuODYyIDEzNC4yNzcgNDQuMjg4IDEyMi44OCAwIDEyMi44OCIvPjxwYXRoIGZpbGw9IiMwMGJmYjMiIGQ9Ik0xNDguNTkgMTcwLjU0IDIzLjIgMzE0Ljk0NWwtMTEuMDY5IDEyLjczOGgyMzguNzM2QzIzNy43NyAyNjMuMTMgMjAwLjMwMiAyMDcuNDk2IDE0OC41OSAxNzAuNTQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMi42MjUgMHYyMS41OTFMMjEuMzc1IDB6bTEwLjg2NCAxMi40N0wzLjQ3NyAyNGgxNy41MjJhMTguNzYgMTguNzYgMCAwIDAtNy41MS0xMS41MyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type KibanaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Kibana, brand colour #005571. */
export function KibanaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Kibana", style, ...props }: KibanaLogoProps) {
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

export default KibanaLogo;
