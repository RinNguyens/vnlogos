// Perplexity logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5OCI+PHRpdGxlPlBlcnBsZXhpdHk8L3RpdGxlPjxwYXRoIGZpbGw9IiMzZjdlOGIiIGQ9Im0zNC44IDAgODQuNyA3OFYuMkgxMzZ2NzguMkwyMjEgMHY4OWgzNXYxMjguM2gtMzQuOHY3OS4yTDEzNiAyMjEuN3Y3NS43aC0xNi41di03NC41TDM1IDI5Ny40di04MC4xSDBWODloMzQuOHptNzIuMyAxMDUuMkgxNi41VjIwMWgxOC40di0zMC4yek01MS40IDE3OHY4M2w2OC4xLTYwdi04NC44em04NSAyMi4zVjExNmw2OC4yIDYxLjh2MzkuNGguMXY0M3ptODQuOC43aDE4LjN2LTk1LjhoLTkwbDcxLjcgNjV6TTIwNC42IDg5VjM3LjVsLTU2IDUxLjV6bS05Ny40IDBINTEuM1YzNy41eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuMzk4IDcuMDloLTIuMzFWLjA2OGwtNy41MSA2LjM1NFYuMTU4aC0xLjE1NnY2LjE5Nkw0LjQ5IDB2Ny4wOUgxLjYwMnYxMC4zOTdINC40OVYyNGw2LjkzMy02LjM2djYuMjAxaDEuMTU1di02LjA0N2w2LjkzMiA2LjE4MXYtNi40ODhoMi44ODh6bS0zLjQ2Ni00LjUzMXY0LjUzaC01LjM1NXptLTEzLjI4Ni4wNjcgNC44NjkgNC40NjRoLTQuODd6TTIuNzU4IDE2LjMzMlY4LjI0NWg3Ljg0N0w0LjQ5IDE0LjM2djEuOTcyem0yLjg4OCA1LjA0di02LjUzNGw1Ljc3Ni01Ljc3NnY3LjAxMXptMTIuNzA4LjAyNS01Ljc3Ni01LjE1VjkuMDYxbDUuNzc2IDUuNzc2em0yLjg4OS01LjA2NUgxOS41MVYxNC4zNmwtNi4xMTUtNi4xMTVoNy44NDh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type PerplexityLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Perplexity, brand colour #1FB8CD. */
export function PerplexityLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Perplexity", style, ...props }: PerplexityLogoProps) {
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

export default PerplexityLogo;
