// Strapi logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPnN0cmFwaTwvdGl0bGU+PHBhdGggZmlsbD0iIzQ5NDVmZiIgZD0iTTAgODguNzQ3YzAtNDEuODM2IDAtNjIuNzU0IDEyLjk5Ny03NS43NVM0Ni45MSAwIDg4Ljc0NyAwaDc4LjUwN2M0MS44MzUgMCA2Mi43NTIgMCA3NS43NSAxMi45OTdDMjU2IDI1Ljk5MyAyNTYgNDYuOTEgMjU2IDg4Ljc0N3Y3OC41MDdjMCA0MS44MzUgMCA2Mi43NTItMTIuOTk3IDc1Ljc1QzIzMC4wMDYgMjU2IDIwOS4wOSAyNTYgMTY3LjI1MyAyNTZIODguNzQ4Yy00MS44MzYgMC02Mi43NTQgMC03NS43NS0xMi45OTdTMCAyMDkuMDkgMCAxNjcuMjUzeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNzYuNjQgNzcuNjUzSDkwLjQ1M1YxMjEuNkgxMzQuNHY0My45NDZoNDMuOTQ2Vjc5LjM2YzAtLjk0My0uNzY0LTEuNzA3LTEuNzA2LTEuNzA3Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEzMi42OTMgMTIxLjZoMS43MDd2MS43MDdoLTEuNzA3eiIvPjxwYXRoIGZpbGw9IiM5NTkzZmYiIGQ9Ik05MC40NTMgMTIxLjZoNDIuMjRjLjk0MyAwIDEuNzA3Ljc2NCAxLjcwNyAxLjcwNnY0Mi4yNEg5Mi4xNmExLjcwNiAxLjcwNiAwIDAgMS0xLjcwNy0xLjcwNnptNDMuOTQ3IDQzLjk0Nmg0My45NDZsLTQyLjQ5IDQyLjQ5Yy0uNTM3LjUzOC0xLjQ1Ni4xNTctMS40NTYtLjYwMnpNOTAuNDUzIDEyMS42SDQ4LjU2NmMtLjc2IDAtMS4xNC0uOTItLjYwMy0xLjQ1N2w0Mi40OS00Mi40OXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC4zMiAwYy0zLjkyMiAwLTUuODgyIDAtNy4xIDEuMjE5QzAgMi40MzggMCA0LjM5OSAwIDguMzJ2Ny4zNmMwIDMuOTIyIDAgNS44ODIgMS4yMTkgNy4xMDFTNC4zOTkgMjQgOC4zMiAyNGg3LjM2YzMuOTIyIDAgNS44ODIgMCA3LjEwMS0xLjIxOVMyNCAxOS42MDEgMjQgMTUuNjhWOC4zMmMwLTMuOTIyIDAtNS44ODItMS4yMTktNy4xMDFTMTkuNjAxIDAgMTUuNjggMHptLjQxIDcuMjhoNy44M2EuMTYuMTYgMCAwIDEgLjE2LjE2djcuODNoLTMuODd2LTMuNzFhLjQxLjQxIDAgMCAwLS4zMTMtLjM5OGwtLjA4Ni0uMDEyaC0zLjcyem0tLjUuMjV2My44N0g0LjU1M2EuMDguMDggMCAwIDEtLjA1Ny0uMTM2TDguMjMgNy41Mjl6bS4yNSA0LjEyaDMuODd2My44N0g4LjY0YS4xNi4xNiAwIDAgMS0uMTYtLjE2em00LjEyIDQuMTJoMy44N2wtMy43MzQgMy43MzRhLjA4LjA4IDAgMCAxLS4xMzYtLjA1N3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type StrapiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Strapi, brand colour #4945FF. */
export function StrapiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Strapi", style, ...props }: StrapiLogoProps) {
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

export default StrapiLogo;
