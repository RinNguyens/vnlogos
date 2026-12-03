// Applitools logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM1MCI+PHRpdGxlPkFwcGxpdG9vbHM8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMGEyOTgiIGQ9Ik0xOTUuNzI1IDE3NC43MTZhMjM4LjQgMjM4LjQgMCAwIDEtNS4xMjQgNDkuMTc0Yy0yMS44MzUtMTMuNjE3LTUwLjcyLTI5Ljk4Ni04OC44Mi00OS4xNzQgMzguMS0xOS4yIDY2Ljk3Mi0zNS41NyA4OC44Mi00OS4xODZhMjM4LjUgMjM4LjUgMCAwIDEgNS4xMTEgNDkuMTg2TTI1NiA3NC4yNDZWMjEuNDk0YTEwMjMgMTAyMyAwIDAgMS01Ni44MjggNDYuNzVDMTc4Ljg0NSAzNy4yMiAxNTIuODcgMTUuMzIgMTE4LjcwMiAwYzI2Ljc3NSAyMy43NDggNDUuMTc2IDUwLjUxIDU5LjA2OCA4NC4wODhDNzAuMTE3IDE2MS4zMjIgMCAxNzQuNzE2IDAgMTc0LjcxNnM3MC4xMTcgMTMuMzgyIDE3Ny43NyA5MC42MjljLTEzLjg5MiAzMy41OS0zMi4yOCA2MC4zMjctNTkuMDY5IDg0LjA3NSAzNC4xNjgtMTUuMzIxIDYwLjE0NC0zNy4yMjEgODAuNDcxLTY4LjI0M0ExMDIyIDEwMjIgMCAwIDEgMjU2IDMyNy45Mzl2LTUyLjc1MnMtNi40NDgtMTAuNzQ3LTM3LjMtMzIuNjZjNy44NjQtMjEuMTE0IDEyLjE4OS00My45NTggMTIuMTg5LTY3LjgxYTE5NCAxOTQgMCAwIDAtMTIuMTg5LTY3LjgxMWMzMC44NTItMjEuOTI3IDM3LjMtMzIuNjYgMzcuMy0zMi42NiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM1MCI+PHRpdGxlPkFwcGxpdG9vbHM8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTE5NS43MjUgMTc0LjcxNmEyMzguNCAyMzguNCAwIDAgMS01LjEyNCA0OS4xNzRjLTIxLjgzNS0xMy42MTctNTAuNzItMjkuOTg2LTg4LjgyLTQ5LjE3NCAzOC4xLTE5LjIgNjYuOTcyLTM1LjU3IDg4LjgyLTQ5LjE4NmEyMzguNSAyMzguNSAwIDAgMSA1LjExMSA0OS4xODZNMjU2IDc0LjI0NlYyMS40OTRhMTAyMyAxMDIzIDAgMCAxLTU2LjgyOCA0Ni43NUMxNzguODQ1IDM3LjIyIDE1Mi44NyAxNS4zMiAxMTguNzAyIDBjMjYuNzc1IDIzLjc0OCA0NS4xNzYgNTAuNTEgNTkuMDY4IDg0LjA4OEM3MC4xMTcgMTYxLjMyMiAwIDE3NC43MTYgMCAxNzQuNzE2czcwLjExNyAxMy4zODIgMTc3Ljc3IDkwLjYyOWMtMTMuODkyIDMzLjU5LTMyLjI4IDYwLjMyNy01OS4wNjkgODQuMDc1IDM0LjE2OC0xNS4zMjEgNjAuMTQ0LTM3LjIyMSA4MC40NzEtNjguMjQzQTEwMjIgMTAyMiAwIDAgMSAyNTYgMzI3LjkzOXYtNTIuNzUycy02LjQ0OC0xMC43NDctMzcuMy0zMi42NmM3Ljg2NC0yMS4xMTQgMTIuMTg5LTQzLjk1OCAxMi4xODktNjcuODFhMTk0IDE5NCAwIDAgMC0xMi4xODktNjcuODExYzMwLjg1Mi0yMS45MjcgMzcuMy0zMi42NiAzNy4zLTMyLjY2Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ApplitoolsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Applitools, brand colour #00A298. */
export function ApplitoolsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Applitools", style, ...props }: ApplitoolsLogoProps) {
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

export default ApplitoolsLogo;
