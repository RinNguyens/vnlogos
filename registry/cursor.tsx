// Cursor logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MiI+PHRpdGxlPkN1cnNvcjwvdGl0bGU+PHBhdGggZmlsbD0iIzI2MjUxZSIgZD0iTTI1MC45IDY5IDEzNCAxLjdhMTIgMTIgMCAwIDAtMTIuMiAwTDUuMSA2OS4xQTEwIDEwIDAgMCAwIDAgNzcuOXYxMzZhMTAgMTAgMCAwIDAgNS4xIDguOWwxMTYuOCA2Ny40YTEyIDEyIDAgMCAwIDEyLjIgMGwxMTYuOC02Ny40YTEwIDEwIDAgMCAwIDUuMS04LjlWNzhhMTAgMTAgMCAwIDAtNS4xLTguOG0tNy4zIDE0LjRMMTMwLjggMjc4LjdjLS44IDEuMy0yLjguOC0yLjgtLjdWMTUwYTcgNyAwIDAgMC0zLjYtNi4yTDEzLjYgODBjLTEuMy0uOC0uNy0yLjguOC0yLjhIMjQwYzMuMiAwIDUuMiAzLjUgMy42IDYuMyIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MiI+PHRpdGxlPkN1cnNvcjwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI1MC45IDY5LjA4IDEzNC4wNSAxLjYyYTEyLjEgMTIuMSAwIDAgMC0xMi4xMyAwTDUuMSA2OS4wOEExMC4yIDEwLjIgMCAwIDAgMCA3Ny45djEzNi4wMmExMC4yIDEwLjIgMCAwIDAgNS4xIDguODRsMTE2LjgzIDY3LjQ1YTEyLjEgMTIuMSAwIDAgMCAxMi4xNCAwbDExNi44My02Ny40NWExMC4yIDEwLjIgMCAwIDAgNS4xLTguODRWNzcuOTFhMTAuMiAxMC4yIDAgMCAwLTUuMS04LjgzbS03LjM1IDE0LjI4TDEzMC43NyAyNzguNzFjLS43NiAxLjMyLTIuNzcuNzgtMi43Ny0uNzRWMTUwLjA1YTcuMiA3LjIgMCAwIDAtMy41OS02LjJMMTMuNjQgNzkuOWMtMS4zMi0uNzctLjc4LTIuNzguNzUtMi43OGgyMjUuNTdjMy4yIDAgNS4yIDMuNDcgMy42IDYuMjV6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNS4xMyAxLjkgNS42OGEuOC44IDAgMCAwLS40My43MnYxMS4yYzAgLjMuMTYuNTcuNDIuNzJsOS42MSA1LjU1YTEgMSAwIDAgMCAxIDBsOS42LTUuNTVhLjguOCAwIDAgMCAuNDMtLjczVjYuNGEuOC44IDAgMCAwLS40Mi0uNzJMMTIuNS4xM2ExIDEgMCAwIDAtMSAwbS04Ljg0IDYuMkgyMS4yYy4yNiAwIC40My4zLjMuNTJsLTkuMjggMTYuMDdjLS4wNi4xLS4yMy4wNi0uMjMtLjA2VjEyLjM0YS42LjYgMCAwIDAtLjMtLjUxTDIuNiA2LjU3Yy0uMTEtLjA2LS4wNy0uMjMuMDYtLjIzIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CursorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Cursor, brand colour #000000. */
export function CursorLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Cursor", style, ...props }: CursorLogoProps) {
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

export default CursorLogo;
