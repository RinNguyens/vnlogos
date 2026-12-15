// CouchDB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2OCI+PHBhdGggZmlsbD0iI2U0MjUyOCIgZD0iTTIwOCAxMTJxLS4yIDE1LjgtMTYgMTZINjRjLTEwLjQtLjItMTYtNS40LTE2LTE2czUuNi0xNS44IDE2LTE2aDEyOHExNS44LjIgMTYgMTZtLTE2IDI0SDY0Yy0xMC40LjItMTYgNS40LTE2IDE2czUuNiAxNS44IDE2IDE2aDEyOHExNS44LS4yIDE2LTE2Yy4yLTE1LjgtNS42LTE1LjgtMTYtMTZtNDAtODhxLTE1LjguMi0xNiAxNnY4OHEuMiAxNS44IDE2IDE2YzE1LjYtLjYgMjQtMTYuMiAyNC00OFY4MGMwLTIxLjItOC40LTMxLjYtMjQtMzJNMjQgNDhDOC40IDQ4LjQgMCA1OC44IDAgODB2NDBjMCAzMS44IDguNCA0Ny40IDI0IDQ4IDEwLjQtLjIgMTYtNS40IDE2LTE2VjY0YzAtMTAuNi01LjYtMTUuOC0xNi0xNm0yMDgtOGMwLTI2LjUtMTQtMzkuNS00MC00MEg2NEMzOCAuNSAyNCAxMy41IDI0IDQwYzE1LjYuMyAyNCA4IDI0IDI0czguNCAyMy43IDI0IDI0aDExMmMxNS42LS4zIDI0LTggMjQtMjRzOC40LTIzLjcgMjQtMjQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2OCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjA4IDExMnEtLjIgMTUuOC0xNiAxNkg2NGMtMTAuNC0uMi0xNi01LjQtMTYtMTZzNS42LTE1LjggMTYtMTZoMTI4cTE1LjguMiAxNiAxNm0tMTYgMjRINjRjLTEwLjQuMi0xNiA1LjQtMTYgMTZzNS42IDE1LjggMTYgMTZoMTI4cTE1LjgtLjIgMTYtMTZjLjItMTUuOC01LjYtMTUuOC0xNi0xNm00MC04OHEtMTUuOC4yLTE2IDE2djg4cS4yIDE1LjggMTYgMTZjMTUuNi0uNiAyNC0xNi4yIDI0LTQ4VjgwYzAtMjEuMi04LjQtMzEuNi0yNC0zMk0yNCA0OEM4LjQgNDguNCAwIDU4LjggMCA4MHY0MGMwIDMxLjggOC40IDQ3LjQgMjQgNDggMTAuNC0uMiAxNi01LjQgMTYtMTZWNjRjMC0xMC42LTUuNi0xNS44LTE2LTE2bTIwOC04YzAtMjYuNS0xNC0zOS41LTQwLTQwSDY0QzM4IC41IDI0IDEzLjUgMjQgNDBjMTUuNi4zIDI0IDggMjQgMjRzOC40IDIzLjcgMjQgMjRoMTEyYzE1LjYtLjMgMjQtOCAyNC0yNHM4LjQtMjMuNyAyNC0yNCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CouchdbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** CouchDB, brand colour #E42528. */
export function CouchdbLogo({ size = 48, variant = "icon", color = "currentColor", alt = "CouchDB", style, ...props }: CouchdbLogoProps) {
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

export default CouchdbLogo;
