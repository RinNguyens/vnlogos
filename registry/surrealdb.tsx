// SurrealDB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5OSI+PHRpdGxlPlN1cnJlYWxEQjwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzdXJyZWFsZGItYSIgeDE9IjMxLjA0NyUiIHgyPSI2OC45NTclIiB5MT0iMTEuNzA1JSIgeTI9Ijg4LjMwMyUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmZjAwYTAiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM5NjAwZmYiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI3N1cnJlYWxkYi1hKSIgZD0ibTEyOCA3OC41NjggNzEuMTAxIDM5LjM3NXYtMTUuNzg3TDEyOCA2Mi44NzJjLTEwLjU3NSA1Ljg1Mi02MS42ODQgMzQuMTAzLTcxLjEwMSAzOS4yODQgOC43NDcgNC44NDYgMTAwLjYwMiA1NS41ODkgMTU2LjQzNCA4Ni40M3YxNS43MjZDMjA1Ljc0NSAyMDguNTE4IDEyOCAyNTEuNDYgMTI4IDI1MS40NmE3NjUwMyA3NjUwMyAwIDAgMS04NS4zMzMtNDcuMTQ3di00Ny4xNDZMMTI4IDIwNC4zMTJsMTQuMjMyLTcuODYyLTExMy43OTgtNjIuODQydjc4LjU5OEwxMjggMjY3LjE4NWM5LjgxMy01LjQyNSA5Mi4yODItNTAuOTg3IDk5LjUzNS01NS4wMXYtMzEuNDJsLTE0Mi4yMDItNzguNnpNMjguNDM0IDg2LjQzdjMxLjQ1MmwxNDIuMjAyIDc4LjU5OC00Mi42NjYgMjMuNTg5LTcxLjEwMS0zOS4zNzZ2MTUuNzg3bDcxLjEgMzkuMjg0YzEwLjU3Ni01Ljg1MiA2MS42ODQtMzQuMTAzIDcxLjEwMS0zOS4yODQtOC43NDYtNC44NDYtMTAwLjU3MS01NS41ODktMTU2LjQwMy04Ni40NjFWOTQuMjkzQzUwLjI1NSA5MC4wODggMTI4IDQ3LjE0NyAxMjggNDcuMTQ3YTc2NTAxIDc2NTAxIDAgMCAwIDg1LjMzMyA0Ny4xNDZ2NDcuMTQ3TDEyOCA5NC4yOTNsLTE0LjIzMiA3Ljg2MyAxMTMuNzY3IDYyLjg3M1Y4Ni40M0wxMjggMzEuNDIxYy05Ljg0NCA1LjQ1NS05Mi4yODIgNTEuMDE3LTk5LjU2NiA1NS4wMU0xMjggMCAwIDcwLjczNXYxNTcuMTY2bDEyOCA3MC43MzUgMTI4LTcwLjcwNVY3MC43MzV6bTExMy43MzcgMjIwLjAzOEwxMjggMjgyLjkxIDE0LjIzMiAyMjAuMDM4Vjc4LjU5OEwxMjggMTUuNzI2bDExMy43NjggNjIuODcyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTIgNi4zMTQgNS43MTQgMy4xNjV2LTEuMjdMMTIgNS4wNTRjLS44NS40Ny00Ljk1NyAyLjc0LTUuNzE0IDMuMTU3LjcwMy4zOSA4LjA4NSA0LjQ2NyAxMi41NzIgNi45NDZ2MS4yNjRMMTIgMjAuMjA5Yy0xLjcxLS45NDMtNS4xNS0yLjg0NC02Ljg1OC0zLjc5di0zLjc4OEwxMiAxNi40MmwxLjE0NC0uNjMyLTkuMTQ2LTUuMDV2Ni4zMTZMMTIgMjEuNDcybDgtNC40MnYtMi41MjZMOC41NyA4LjIxWm0tOC4wMDIuNjMydjIuNTI4bDExLjQyOCA2LjMxNi0zLjQyOCAxLjg5Ni01LjcxNC0zLjE2NXYxLjI3bDUuNzE0IDMuMTU2Yy44NS0uNDcgNC45NTctMi43NCA1LjcxNC0zLjE1Ny0uNzAzLS4zOS04LjA4My00LjQ2Ny0xMi41Ny02Ljk0OFY3LjU3OEwxMiAzLjc4OWMxLjcwNy45NDUgNS4xNDggMi44NDYgNi44NTggMy43ODl2My43ODlMMTIgNy41NzdsLTEuMTQ0LjYzM0wyMCAxMy4yNjNWNi45NDZsLTgtNC40MmMtLjc5MS40MzgtNy40MTYgNC4xLTguMDAyIDQuNDJNMTIgMCAxLjcxMyA1LjY4NXYxMi42M0wxMiAyNGwxMC4yODctNS42ODJWNS42ODVabTkuMTQgMTcuNjgzTDEyIDIyLjczNmwtOS4xNDMtNS4wNTNWNi4zMTdMMTIgMS4yNjRsOS4xNDMgNS4wNTN6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
