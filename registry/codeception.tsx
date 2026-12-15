// Codeception logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MCI+PHRpdGxlPkNvZGVjZXB0aW9uPC90aXRsZT48cGF0aCBmaWxsPSIjMjM2YmZkIiBkPSJtMTEyLjUzIDkyLjM4LTQxLjM2LTMwLjIgMzkgNjUuMTFMMjU2IDd6TTk0LjggMTcyLjIyYy00Mi45NSAwLTc3Ljc3LTM0Ljc1LTc3Ljc3LTc3LjYyIDAtNDIuODYgMzQuODItNzcuNjIgNzcuNzctNzcuNjJhNzcuNSA3Ny41IDAgMCAxIDQ5Ljk1IDE4LjE0bDEwLjktMTIuOThBOTQuNSA5NC41IDAgMCAwIDk0Ljc5IDBDNDIuNTIgMCAwIDQyLjQ0IDAgOTQuNnM0Mi41MiA5NC42IDk0Ljc5IDk0LjZhOTQuNiA5NC42IDAgMCAwIDY4Ljg2LTI5LjY5bC0xMi4zNC0xMS42M2E3Ny42IDc3LjYgMCAwIDEtNTYuNTIgMjQuMzRtMC0yMi41Yy0zMC41IDAtNTUuMjMtMjQuNjctNTUuMjMtNTUuMTJzMjQuNzMtNTUuMTIgNTUuMjMtNTUuMTJjMTMuNSAwIDI1Ljg2IDQuODYgMzUuNDYgMTIuOWw4LjE5LTkuNzZhNjcuOCA2Ny44IDAgMCAwLTQzLjY1LTE1Ljg4Yy0zNy41IDAtNjggMzAuNDQtNjggNjcuODZzMzAuNSA2Ny44NiA2OCA2Ny44NmMxOS40NCAwIDM2Ljk5LTguMiA0OS40LTIxLjNsLTkuMjktOC43NWE1NSA1NSAwIDAgMS00MC4xMSAxNy4zMSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MCI+PHRpdGxlPkNvZGVjZXB0aW9uPC90aXRsZT48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xMTIuNSA5Mi40IDcxLjIgNjIuMmwzOSA2NUwyNTYgN3ptLTE3LjcgNzkuOGE3Ny43IDc3LjcgMCAxIDEgNTAtMTM3bDEwLjgtMTNBOTQuOCA5NC44IDAgMCAwIDAgOTQuNmE5NC44IDk0LjggMCAwIDAgMTYzLjcgNjQuOEwxNTEuMyAxNDhhNzggNzggMCAwIDEtNTYuNSAyNC4zbTAtMjIuNWE1NS4yIDU1LjIgMCAxIDEgMzUuNS05Ny4zbDguMS05LjhhNjggNjggMCAwIDAtMTExLjYgNTIgNjggNjggMCAwIDAgMTE3LjQgNDYuNmwtOS4zLTguOGE1NSA1NSAwIDAgMS00MC4xIDE3LjMiLz48L3N2Zz4K\") center / contain no-repeat";

export type CodeceptionLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Codeception, brand colour #236BFD. */
export function CodeceptionLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Codeception", style, ...props }: CodeceptionLogoProps) {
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

export default CodeceptionLogo;
