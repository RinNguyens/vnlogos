// Stencil logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5NyI+PHRpdGxlPlN0ZW5jaWw8L3RpdGxlPjxwYXRoIGQ9Im0xOTMuMDY1IDEzOC40OTUtNTMuMzMzIDU4LjQyOEg0MS41OTlMOTQuNCAxMzguNDk1ek0yNTYgNjkuMjQ4bC01My4zMDUgNTguNDI3SDBsNTMuMzA1LTU4LjQyN3pNMjE0LjM5OSAwbC01My4wODcgNTguNDI4aC05OC4zOEwxMTYuMSAweiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5NyI+PHRpdGxlPlN0ZW5jaWw8L3RpdGxlPjxwYXRoIGQ9Im0xOTMuMDY1IDEzOC40OTUtNTMuMzMzIDU4LjQyOEg0MS41OTlMOTQuNCAxMzguNDk1ek0yNTYgNjkuMjQ4bC01My4zMDUgNTguNDI3SDBsNTMuMzA1LTU4LjQyN3pNMjE0LjM5OSAwbC01My4wODcgNTguNDI4aC05OC4zOEwxMTYuMSAweiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC44NSAxNS42Nmg5LjI1bC01IDUuMzRIMy45Wk0yNCA5LjMyOEg0Ljk5N0wwIDE0LjY3MmgxOS4wMDNaTTEwLjg4NCAzSDIwLjFsLTQuOTc3IDUuMzRINS45WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type StenciljsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Stencil, brand colour #5530FF. */
export function StenciljsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Stencil", style, ...props }: StenciljsLogoProps) {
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

export default StenciljsLogo;
