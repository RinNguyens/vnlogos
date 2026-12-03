// Anthropic logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE3NiI+PHRpdGxlPkFudGhyb3BpYzwvdGl0bGU+PHBhdGggZmlsbD0iIzE4MTgxOCIgZD0ibTE0Ny40ODcgMCA3MC4wODEgMTc1Ljc4SDI1NkwxODUuOTE5IDB6TTY2LjE4MyAxMDYuMjIxbDIzLjk4LTYxLjc3NCAyMy45OCA2MS43NzR6TTcwLjA3IDAgMCAxNzUuNzhoMzkuMThsMTQuMzMtMzYuOTE0aDczLjMwOGwxNC4zMjggMzYuOTE0aDM5LjE3OUwxMTAuMjU1IDB6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE3NiI+PHRpdGxlPkFudGhyb3BpYzwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0ibTE0Ny40ODcgMCA3MC4wODEgMTc1Ljc4SDI1NkwxODUuOTE5IDB6TTY2LjE4MyAxMDYuMjIxbDIzLjk4LTYxLjc3NCAyMy45OCA2MS43NzR6TTcwLjA3IDAgMCAxNzUuNzhoMzkuMThsMTQuMzMtMzYuOTE0aDczLjMwOGwxNC4zMjggMzYuOTE0aDM5LjE3OUwxMTAuMjU1IDB6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuMzA0IDMuNTQxaC0zLjY3Mmw2LjY5NiAxNi45MThIMjRabS0xMC42MDggMEwwIDIwLjQ1OWgzLjc0NGwxLjM3LTMuNTUzaDcuMDA1bDEuMzY5IDMuNTUzaDMuNzQ0TDEwLjUzNiAzLjU0MVptLS4zNzEgMTAuMjIzTDguNjE2IDcuODJsMi4yOTEgNS45NDVaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AnthropicLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Anthropic, brand colour #191919. */
export function AnthropicLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Anthropic", style, ...props }: AnthropicLogoProps) {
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

export default AnthropicLogo;
