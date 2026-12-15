// SurrealDB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5OSI+PHRpdGxlPlN1cnJlYWxEQjwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzdXJyZWFsZGItYSIgeDE9IjMxLjA1JSIgeDI9IjY4Ljk2JSIgeTE9IjExLjcxJSIgeTI9Ijg4LjMlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmYwMGEwIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjOTYwMGZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNzdXJyZWFsZGItYSkiIGQ9Im0xMjggNzguNTcgNzEuMSAzOS4zN3YtMTUuNzhMMTI4IDYyLjg3Yy0xMC41NyA1Ljg1LTYxLjY4IDM0LjEtNzEuMSAzOS4yOWwxNTYuNDMgODYuNDN2MTUuNzJMMTI4IDI1MS40NmE3NjUwMyA3NjUwMyAwIDAgMS04NS4zMy00Ny4xNXYtNDcuMTRMMTI4IDIwNC4zbDE0LjIzLTcuODYtMTEzLjgtNjIuODR2NzguNkwxMjggMjY3LjE4bDk5LjU0LTU1di0zMS40MmwtMTQyLjItNzguNnptLTk5LjU3IDcuODZ2MzEuNDVsMTQyLjIgNzguNi00Mi42NiAyMy41OS03MS4xLTM5LjM4djE1Ljc5bDcxLjEgMzkuMjhjMTAuNTctNS44NSA2MS42OC0zNC4xIDcxLjEtMzkuMjgtOC43NS00Ljg1LTEwMC41Ny01NS41OS0xNTYuNC04Ni40NlY5NC4yOUwxMjggNDcuMTVhNzY1MDEgNzY1MDEgMCAwIDAgODUuMzMgNDcuMTR2NDcuMTVMMTI4IDk0LjI5bC0xNC4yMyA3Ljg3IDExMy43NyA2Mi44N3YtNzguNmwtOTkuNTQtNTVjLTkuODQgNS40NS05Mi4yOCA1MS05OS41NyA1NU0xMjggMCAwIDcwLjc0VjIyNy45bDEyOCA3MC43NCAxMjgtNzAuN1Y3MC43M3ptMTEzLjc0IDIyMC4wNEwxMjggMjgyLjkgMTQuMjMgMjIwLjA0Vjc4LjZMMTI4IDE1LjczIDI0MS43NyA3OC42eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTIgNi4zMSA1LjcxIDMuMTdWOC4yTDEyIDUuMDUgNi4yOSA4LjIxYy43LjQgOC4wOCA0LjQ3IDEyLjU3IDYuOTV2MS4yNkwxMiAyMC4yMWwtNi44Ni0zLjh2LTMuNzhMMTIgMTYuNDJsMS4xNC0uNjNMNCAxMC43NHY2LjMxbDggNC40MiA4LTQuNDJ2LTIuNTJMOC41NyA4LjJabS04IC42NHYyLjUybDExLjQzIDYuMzItMy40MyAxLjktNS43Mi0zLjE3djEuMjdMMTIgMTguOTVsNS43MS0zLjE2TDUuMTQgOC44NFY3LjU4TDEyIDMuNzhsNi44NiAzLjh2My43OUwxMiA3LjU3bC0xLjE0LjY0TDIwIDEzLjI2VjYuOTVsLTgtNC40MmMtLjguNDMtNy40MiA0LjEtOCA0LjQyTTEyIDAgMS43MSA1LjY5djEyLjYzTDEyIDI0bDEwLjI5LTUuNjhWNS42OFptOS4xNCAxNy42OEwxMiAyMi43NGwtOS4xNC01LjA2VjYuMzJMMTIgMS4yNmw5LjE0IDUuMDZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type SurrealdbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** SurrealDB, brand colour #FF00A0. */
export function SurrealdbLogo({ size = 48, variant = "icon", color = "currentColor", alt = "SurrealDB", style, ...props }: SurrealdbLogoProps) {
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

export default SurrealdbLogo;
