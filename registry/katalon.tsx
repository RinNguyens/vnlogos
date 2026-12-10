// Katalon logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM5MyI+PHRpdGxlPkthdGFsb248L3RpdGxlPjxwYXRoIGZpbGw9IiMxOWQ4OWYiIGQ9Ik0yNTYgMjYxLjQwN0gxMjcuOTk4djEzMC43MjVIMjU2eiIvPjxwYXRoIGQ9Ik0xMjguMDAxIDAgMCAxMzAuNzI1djEzMC43MjZoMTI4LjAwMUwyNTUuOTYgMTMwLjcyNVYweiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM5MyI+PHRpdGxlPkthdGFsb248L3RpdGxlPjxwYXRoIGZpbGw9IiMxOWQ4OWYiIGQ9Ik0yNTYgMjYxLjQwN0gxMjcuOTk4djEzMC43MjVIMjU2eiIvPjxwYXRoIGQ9Ik0xMjguMDAxIDAgMCAxMzAuNzI1djEzMC43MjZoMTI4LjAwMUwyNTUuOTYgMTMwLjcyNVYweiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyBmaWxsPSJjdXJyZW50Q29sb3IiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMzkzIj48dGl0bGU+S2F0YWxvbjwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjU2IDI2MS40MDdIMTI3Ljk5OHYxMzAuNzI1SDI1NnoiLz48cGF0aCBkPSJNMTI4LjAwMSAwIDAgMTMwLjcyNXYxMzAuNzI2aDEyOC4wMDFMMjU1Ljk2IDEzMC43MjVWMHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type KatalonLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Katalon, brand colour #19D89F. */
export function KatalonLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Katalon", style, ...props }: KatalonLogoProps) {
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

export default KatalonLogo;
