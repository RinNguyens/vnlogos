// Incident logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMzQ2Ij48dGl0bGU+aW5jaWRlbnQ8L3RpdGxlPjxwYXRoIGZpbGw9IiNmMjU1MzMiIGQ9Ik05Ni43MyAzNDQuNzM3VjI5OC4xNmg2MC45Njl2NDYuOTlDMjE0LjA2MiAzMzEuNjggMjU2IDI4MC42ODYgMjU2IDIxOS44NDNjMC00OS41MTYtMzUuMTQtMTE5LjE5LTc1Ljg4Ni0xNDAuNzQ4IDUuNDggMTkuMzMzLTIuNzQ5IDQ0LjUyOC0xMy43MSA0Mi4zMi00LjEzLS44MjYtNC41Ni03LjM1NS01LjIyNi0xNy45MDNDMTU5Ljc4IDgxLjQzIDE1Ny4yNyA0MS43MTYgMTE3LjAxNSAwYy0zLjIwOSAyOS4xMzUtNDkuNDA1IDg4LjQ4NC03OS40NiAxMjcuMTE4YTMyMzggMzIzOCAwIDAgMC0xMS4yOCAxNC41MzZBMTI5LjI1IDEyOS4yNSAwIDAgMCAwIDIxOS44NDRjLS4xMiA1OC44NTkgMzkuNzEzIDExMC4yOTYgOTYuNzMgMTI0Ljkxem02NS4xNDctOTguOTUyYTM0LjA5IDM0LjA5IDAgMCAxLTMzLjk5NiAzNC4yMDIgMzQuMDkgMzQuMDkgMCAwIDEtMzMuOTk2LTM0LjIwMmMwLTcuOCAyLjY4NS0xNS4xNCA2Ljk5LTIwLjc2M2wyLjk4Ny0zLjg2YzcuOTktMTAuMjYyIDIwLjI1NC0yNi4wMjEgMjEuMTEyLTMzLjc1NyAyNS4zMDYgMTcuMDkzIDM2LjkwMyA0NS4yMjYgMzYuOTAzIDU4LjM4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMzQ2Ij48dGl0bGU+aW5jaWRlbnQ8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTk2LjczIDM0NC43MzdWMjk4LjE2aDYwLjk2OXY0Ni45OUMyMTQuMDYyIDMzMS42OCAyNTYgMjgwLjY4NiAyNTYgMjE5Ljg0M2MwLTQ5LjUxNi0zNS4xNC0xMTkuMTktNzUuODg2LTE0MC43NDggNS40OCAxOS4zMzMtMi43NDkgNDQuNTI4LTEzLjcxIDQyLjMyLTQuMTMtLjgyNi00LjU2LTcuMzU1LTUuMjI2LTE3LjkwM0MxNTkuNzggODEuNDMgMTU3LjI3IDQxLjcxNiAxMTcuMDE1IDBjLTMuMjA5IDI5LjEzNS00OS40MDUgODguNDg0LTc5LjQ2IDEyNy4xMThhMzIzOCAzMjM4IDAgMCAwLTExLjI4IDE0LjUzNkExMjkuMjUgMTI5LjI1IDAgMCAwIDAgMjE5Ljg0NGMtLjEyIDU4Ljg1OSAzOS43MTMgMTEwLjI5NiA5Ni43MyAxMjQuOTF6bTY1LjE0Ny05OC45NTJhMzQuMDkgMzQuMDkgMCAwIDEtMzMuOTk2IDM0LjIwMiAzNC4wOSAzNC4wOSAwIDAgMS0zMy45OTYtMzQuMjAyYzAtNy44IDIuNjg1LTE1LjE0IDYuOTktMjAuNzYzbDIuOTg3LTMuODZjNy45OS0xMC4yNjIgMjAuMjU0LTI2LjAyMSAyMS4xMTItMzMuNzU3IDI1LjMwNiAxNy4wOTMgMzYuOTAzIDQ1LjIyNiAzNi45MDMgNTguMzgiLz48L3N2Zz4K\") center / contain no-repeat";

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
