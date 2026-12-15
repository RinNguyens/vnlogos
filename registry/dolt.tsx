// dolt logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE3NC4wNyI+PHRpdGxlPmRvbHQ8L3RpdGxlPjxwYXRoIGZpbGw9IiMyOWUzYzEiIGQ9Ik04OS4xNS4xNWEyMCAyMCAwIDAgMSAyMCAyMHYxMjIuODJhMzEuNCAzMS40IDAgMCAxLTguOTUgMjEuOCAzMSAzMSAwIDAgMS0yMi4wNCA5LjNoLTQ3LjFhMzEgMzEgMCAwIDEtMjIuMDMtOS4yMkEzMS40IDMxLjQgMCAwIDEgMCAxNDIuODdWNzYuMWEzMS40IDMxLjQgMCAwIDEgOS4wMy0yMS44OEEzMSAzMSAwIDAgMSAzMS4wNiA0NUg2OC4xbDEuMDMuMDNWMjAuMTZBMjAgMjAgMCAwIDEgODcuNzkuMTl6TTY5LjEzIDg0Ljk4bC0xLjAzLjA0TDQwLjAyIDg1djQ5LjAzaDI5LjF6TTIyNi4zNiAyLjE2YzE4LjY2IDAgMzMuNjUgMTUuMjUgMzMuNjUgMzMuODh2MTAzLjQ5YzAgMTguNjQtMTQuOTggMzMuODktMzMuNjUgMzMuODloLTQxLjhjLTE4LjY3IDAtMzMuNjUtMTUuMjUtMzMuNjUtMzMuODlWMzYuMDRjMC0xOC42MyAxNC45OC0zMy44OCAzMy42NC0zMy44OHptLTYuMzggNDAuMDJoLTI5LjA1djkxLjIxaDI5LjA1ek0zNDUuMjYgMGwxLjQ3LjA1IDEuNDUuMTZhMjAgMjAgMCAwIDEgMTguNTQgMTkuOTZ2MTEzLjg3aDkuMmEyMC4wMSAyMC4wMSAwIDAgMSAwIDQwLjAzaC02My43NWEyMC4wMSAyMC4wMSAwIDAgMSAwLTQwLjAyaDE0LjUzVjQwLjAxaC0xNi41YTIwLjAxIDIwLjAxIDAgMCAxIDAtNDAuMDJ6bTExMi4wNy4xNmEyMCAyMCAwIDAgMSAyMC4wMSAyMHYyNS43NmgxMy43OGEyMC4wMSAyMC4wMSAwIDEgMSAwIDQwLjAyaC0xMy43OHY0OC4xaDE0LjY1YTIwLjAxIDIwLjAxIDAgMSAxIDAgNDAuMDNoLTM0LjgzYTIwIDIwIDAgMCAxLTIwLjAxLTIwLjAxcTAtMS4zLjE2LTIuNTZWODUuOTRsLTE1LjI3LjAxYTIwLjAxIDIwLjAxIDAgMCAxIDAtNDAuMDJoMTUuMjdWMjAuMTdBMjAgMjAgMCAwIDEgNDU3LjM0LjE2Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE3NC4xIj48dGl0bGU+ZG9sdDwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNODkuMS4xYzExLjEgMCAyMCA5IDIwIDIwVjE0M2EzMSAzMSAwIDAgMS04LjkgMjEuOCAzMSAzMSAwIDAgMS0yMiA5LjNIMzFhMzEgMzEgMCAwIDEtMjItOS4zYy01LjgtNS44LTktMTMuNi05LjEtMjJWNzYuMmEzMSAzMSAwIDAgMSA5LTIxLjlBMzEgMzEgMCAwIDEgMzEgNDVoMzguMVYyMC4yQTIwIDIwIDAgMCAxIDg3LjguMnpNNjkuMSA4NWgtMjl2NDloMjl6TTIyNi40IDIuMkEzNCAzNCAwIDAgMSAyNjAgMzZ2MTAzLjVjMCAxOC43LTE1IDM0LTMzLjYgMzRoLTQxLjhhMzQgMzQgMCAwIDEtMzMuNy0zNFYzNmMwLTE4LjYgMTUtMzMuOCAzMy43LTMzLjh6bS02LjQgNDBoLTI5djkxLjJoMjl6TTM0NS4zIDBoMS40bDEuNS4yYTIwIDIwIDAgMCAxIDE4LjUgMjBWMTM0aDkuMmEyMCAyMCAwIDAgMSAwIDQwaC02My43YTIwIDIwIDAgMCAxIDAtNDBoMTQuNVY0MGgtMTYuNWEyMCAyMCAwIDAgMSAwLTQwem0xMTIgLjJjMTEgMCAyMCA5IDIwIDIwdjI1LjdoMTMuOGEyMCAyMCAwIDEgMSAwIDQwaC0xMy44VjEzNEg0OTJhMjAgMjAgMCAxIDEgMCA0MGgtMzQuOGEyMCAyMCAwIDAgMS0yMC0yMGwuMS0yLjVWODZINDIyYTIwIDIwIDAgMCAxIDAtNDBoMTUuM1YyMC4yYzAtMTEgOS0yMCAyMC0yMCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type DoltLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** dolt, brand colour #29E3C1. */
export function DoltLogo({ size = 48, variant = "icon", color = "currentColor", alt = "dolt", style, ...props }: DoltLogoProps) {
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

export default DoltLogo;
