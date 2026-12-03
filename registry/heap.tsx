// Heap logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDQxNSI+PHRpdGxlPkhlYXA8L3RpdGxlPjxwYXRoIGQ9Ik0wIDg5LjYxM2g0Ny45OTl2MjM1LjE5Nkgwek0xMDQuMDI1IDBoNDcuOTk5djE3OS4xOTZoLTQ3Ljk5OXoiLz48cGF0aCBmaWxsPSIjMzFkODkxIiBkPSJNMTA0LjAyNSAyMzUuMjI5aDQ3Ljk5OXYxNzkuMTk2aC00Ny45OTl6TTIwOC4wMDEgODkuNjEzSDI1NnYyMzUuMTk2aC00Ny45OTl6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDQxNSI+PHRpdGxlPkhlYXA8L3RpdGxlPjxwYXRoIGQ9Ik0wIDg5LjYxM2g0Ny45OTl2MjM1LjE5Nkgwek0xMDQuMDI1IDBoNDcuOTk5djE3OS4xOTZoLTQ3Ljk5OXoiLz48cGF0aCBmaWxsPSIjMzFkODkxIiBkPSJNMTA0LjAyNSAyMzUuMjI5aDQ3Ljk5OXYxNzkuMTk2aC00Ny45OTl6TTIwOC4wMDEgODkuNjEzSDI1NnYyMzUuMTk2aC00Ny45OTl6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyBmaWxsPSJjdXJyZW50Q29sb3IiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgNDE1Ij48dGl0bGU+SGVhcDwvdGl0bGU+PHBhdGggZD0iTTAgODkuNjEzaDQ3Ljk5OXYyMzUuMTk2SDB6TTEwNC4wMjUgMGg0Ny45OTl2MTc5LjE5NmgtNDcuOTk5eiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTEwNC4wMjUgMjM1LjIyOWg0Ny45OTl2MTc5LjE5NmgtNDcuOTk5ek0yMDguMDAxIDg5LjYxM0gyNTZ2MjM1LjE5NmgtNDcuOTk5eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type HeapLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Heap, brand colour #31D891. */
export function HeapLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Heap", style, ...props }: HeapLogoProps) {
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

export default HeapLogo;
