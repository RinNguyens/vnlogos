// Incident logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMzQ2Ij48dGl0bGU+aW5jaWRlbnQ8L3RpdGxlPjxwYXRoIGZpbGw9IiNmMjU1MzMiIGQ9Ik05Ni43IDM0NC43di00Ni41aDYxdjQ3QTEyOSAxMjkgMCAwIDAgMjU2IDIxOS44YzAtNDkuNS0zNS4xLTExOS4xLTc1LjktMTQwLjcgNS41IDE5LjMtMi43IDQ0LjUtMTMuNyA0Mi4zLTQuMS0uOC00LjYtNy4zLTUuMi0xNy45LTEuNC0yMi00LTYxLjgtNDQuMi0xMDMuNS0zLjIgMjkuMS00OS40IDg4LjUtNzkuNCAxMjcuMWwtMTEuMyAxNC42QTEyOSAxMjkgMCAwIDAgMCAyMTkuOGExMjkgMTI5IDAgMCAwIDk2LjcgMTI1em02NS4yLTk5YTM0IDM0IDAgMCAxLTM0IDM0LjMgMzQgMzQgMCAwIDEtMzQtMzQuMmMwLTcuOCAyLjctMTUuMiA3LTIwLjhsMy0zLjhjOC0xMC4zIDIwLjItMjYgMjEtMzMuOCAyNS40IDE3LjEgMzcgNDUuMiAzNyA1OC40Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMzQ2Ij48dGl0bGU+aW5jaWRlbnQ8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTk2LjcgMzQ0Ljd2LTQ2LjVoNjF2NDdBMTI5IDEyOSAwIDAgMCAyNTYgMjE5LjhjMC00OS41LTM1LjEtMTE5LjEtNzUuOS0xNDAuNyA1LjUgMTkuMy0yLjcgNDQuNS0xMy43IDQyLjMtNC4xLS44LTQuNi03LjMtNS4yLTE3LjktMS40LTIyLTQtNjEuOC00NC4yLTEwMy41LTMuMiAyOS4xLTQ5LjQgODguNS03OS40IDEyNy4xbC0xMS4zIDE0LjZBMTI5IDEyOSAwIDAgMCAwIDIxOS44YTEyOSAxMjkgMCAwIDAgOTYuNyAxMjV6bTY1LjItOTlhMzQgMzQgMCAwIDEtMzQgMzQuMyAzNCAzNCAwIDAgMS0zNC0zNC4yYzAtNy44IDIuNy0xNS4yIDctMjAuOGwzLTMuOGM4LTEwLjMgMjAuMi0yNiAyMS0zMy44IDI1LjQgMTcuMSAzNyA0NS4yIDM3IDU4LjQiLz48L3N2Zz4K\") center / contain no-repeat";

export type IncidentLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Incident, brand colour #F25533. */
export function IncidentLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Incident", style, ...props }: IncidentLogoProps) {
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

export default IncidentLogo;
