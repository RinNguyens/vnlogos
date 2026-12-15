// Builder logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MyI+PHRpdGxlPkJ1aWxkZXI8L3RpdGxlPjxwYXRoIGZpbGw9IiMxOGI0ZjQiIGQ9Ik0yNTYgODIuM2E4MiA4MiAwIDAgMS0zMC41IDY0TDUuOCAyMS43IDMuNSAyMEExMiAxMiAwIDAgMSAwIDExLjYgMTEuNiAxMS42IDAgMCAxIDExLjYgMGgxNjIuMUE4MiA4MiAwIDAgMSAyMzIgMjQuMWE4MiA4MiAwIDAgMSAyNCA1OC4yIi8+PHBhdGggZmlsbD0iI2ZkNmIzYyIgZD0iTTI1NiAyMTAuNGE4MiA4MiAwIDAgMS02LjMgMzEuNSA4MiA4MiAwIDAgMS0xNy44IDI2LjcgODIgODIgMCAwIDEtNTguMiAyNC4xaC0xNjJhMTIgMTIgMCAwIDEtNi41LTIgMTIgMTIgMCAwIDEtNC4yLTUuMyAxMiAxMiAwIDAgMS0uNi02LjcgMTIgMTIgMCAwIDEgMy4yLTUuOWwyLjItMS43IDg2LjQtNDkgMTMzLjItNzUuN2E4MiA4MiAwIDAgMSAzMC42IDY0Ii8+PHBhdGggZmlsbD0iI2E5N2ZmMiIgZD0iTTIyNS41IDE0Ni40IDkyLjIgMjIyIDUuOCAyNzEuMWwtMi4zIDEuN0ExODEgMTgxIDAgMCAwIDU1IDE0Ni40IDE4MSAxODEgMCAwIDAgMy41IDE5LjlMNiAyMS42eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MyI+PHRpdGxlPkJ1aWxkZXI8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTI1NiA4Mi4zYTgyIDgyIDAgMCAxLTMwLjUgNjRMNS44IDIxLjcgMy41IDIwQTEyIDEyIDAgMCAxIDAgMTEuNiAxMS42IDExLjYgMCAwIDEgMTEuNiAwaDE2Mi4xQTgyIDgyIDAgMCAxIDIzMiAyNC4xYTgyIDgyIDAgMCAxIDI0IDU4LjJtMCAxMjguMWE4MiA4MiAwIDAgMS02LjMgMzEuNSA4MiA4MiAwIDAgMS0xNy44IDI2LjcgODIgODIgMCAwIDEtNTguMiAyNC4xaC0xNjJhMTIgMTIgMCAwIDEtNi41LTIgMTIgMTIgMCAwIDEtNC4yLTUuMyAxMiAxMiAwIDAgMS0uNi02LjcgMTIgMTIgMCAwIDEgMy4yLTUuOWwyLjItMS43IDg2LjQtNDkgMTMzLjItNzUuN2E4MiA4MiAwIDAgMSAzMC42IDY0Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjI1LjUgMTQ2LjQgOTIuMiAyMjIgNS44IDI3MS4xbC0yLjMgMS43QTE4MSAxODEgMCAwIDAgNTUgMTQ2LjQgMTgxIDE4MSAwIDAgMCAzLjUgMTkuOUw2IDIxLjZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type BuilderIoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Builder, brand colour #18B4F4. */
export function BuilderIoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Builder", style, ...props }: BuilderIoLogoProps) {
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

export default BuilderIoLogo;
