// Newrails logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgMzAuOTYzIDMyIj48cGF0aCBmaWxsPSIjMDA3ZDMxIiBkPSJNOS43MzYgMzIgNC4xNyAyOS40NTggNi45OCA5Ljc1bC0zLjEzNSAyLjM2NUwwIDcuMDIyIDkuMzA4IDBsNS4wODIgMi45OTgtMi4zNzQgMTYuNjM2IDEzLjM4LTE1LjQyNSA1LjU2NyAyLjU0My0zLjU0IDI0LjgxLTYuMzE2LS45MDIgMi4wMS0xNC4wODd6Ii8+PC9zdmc+";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgMzAuOTYzIDMyIj48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik05LjczNiAzMiA0LjE3IDI5LjQ1OCA2Ljk4IDkuNzVsLTMuMTM1IDIuMzY1TDAgNy4wMjIgOS4zMDggMGw1LjA4MiAyLjk5OC0yLjM3NCAxNi42MzYgMTMuMzgtMTUuNDI1IDUuNTY3IDIuNTQzLTMuNTQgMjQuODEtNi4zMTYtLjkwMiAyLjAxLTE0LjA4N3oiLz48L3N2Zz4=\") center / contain no-repeat";

export type NewrailsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Newrails, brand colour #007D31. */
export function NewrailsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Newrails", style, ...props }: NewrailsLogoProps) {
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

export default NewrailsLogo;
