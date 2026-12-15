// htmx logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2OCI+PHRpdGxlPmh0bXg8L3RpdGxlPjxwYXRoIGZpbGw9IiMxMTEiIGQ9Ik0xODEuNCA0Mi44IDI1NiA3NC4ydjIxLjlsLTc0LjYgMzEtNi0yMS41IDU1LjItMjAuN0wxNzUuNSA2NHptLTEwNi44IDBMMCA3NC4xVjk2bDc0LjYgMzEgNi0yMS41LTU1LjItMjAuN0w4MC41IDY0eiIvPjxwYXRoIGZpbGw9IiM0MDY1YzUiIGQ9Ik0xNDQuMyAwSDE3MGwtNTcgMTY3LjFIODZ6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2OCI+PHRpdGxlPmh0bXg8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xODEuNCA0Mi44IDI1NiA3NC4ydjIxLjlsLTc0LjYgMzEtNi0yMS41IDU1LjItMjAuN0wxNzUuNSA2NHptLTEwNi44IDBMMCA3NC4xVjk2bDc0LjYgMzEgNi0yMS41LTU1LjItMjAuN0w4MC41IDY0eiIvPjxwYXRoIGZpbGw9IiM0MDY1YzUiIGQ9Ik0xNDQuMyAwSDE3MGwtNTcgMTY3LjFIODZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAxMy4wMXYtMmw3LjA5LTIuOTguNTggMS45NC01LjEgMi4wNSA1LjE2IDIuMDUtLjYzIDEuOVptMTYuMzcgMS4wMyA1LjE4LTItNS4xNi0yLjA5LjY1LTEuODhMMjQgMTAuOTV2Mi4xMkwxNyAxNnptLTIuODUtOS45OEgxNmwtNS40NyAxNS44OEg4LjA1WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type HtmxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** htmx, brand colour #3366CC. */
export function HtmxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "htmx", style, ...props }: HtmxLogoProps) {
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

export default HtmxLogo;
