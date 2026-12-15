// Java logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM0NiI+PHBhdGggZmlsbD0iIzUzODJhMSIgZD0iTTgyLjYgMjY3LjVzLTEzLjIgNy42IDkuMyAxMC4yYzI3LjQgMy4yIDQxLjQgMi43IDcxLjYtMyAwIDAgNy45IDUgMTkgOS4zLTY3LjYgMjktMTUzLTEuNy0xMDAtMTYuNW0tOC4yLTM3LjhzLTE0LjggMTEgNy44IDEzLjNhMjc5IDI3OSAwIDAgMCA5Mi4zLTQuNXM1LjUgNS42IDE0LjIgOC43QzEwNi44IDI3MSAxNS44IDI0OSA3NC4zIDIyOS43Ii8+PHBhdGggZmlsbD0iI2U3NmYwMCIgZD0iTTE0NCAxNjUuNWMxNi42IDE5LjItNC40IDM2LjUtNC40IDM2LjVzNDIuMy0yMS45IDIyLjgtNDkuMmMtMTguMS0yNS41LTMyLTM4LjIgNDMuMy04MS45IDAgMC0xMTguMiAyOS41LTYxLjggOTQuNiIvPjxwYXRoIGZpbGw9IiM1MzgyYTEiIGQ9Ik0yMzMuNCAyOTUuNHM5LjcgOC0xMC44IDE0LjNjLTM5IDExLjgtMTYyLjQgMTUuNC0xOTYuNy41LTEyLjMtNS40IDEwLjgtMTIuOCAxOC0xNC40IDcuNi0xLjYgMTItMS4zIDEyLTEuMy0xMy43LTkuNy04OC42IDE5LTM4IDI3LjEgMTM3LjggMjIuNCAyNTEuMi0xMCAyMTUuNS0yNi4ybS0xNDQuNS0xMDVzLTYyLjggMTUtMjIuMiAyMC40YTQ2NyA0NjcgMCAwIDAgODMtLjljMjYtMi4yIDUyLTYuOCA1Mi02LjhzLTkuMSAzLjktMTUuNyA4LjRjLTYzLjggMTYuOC0xODcgOS0xNTEuNS04LjIgMzAtMTQuNSA1NC40LTEyLjggNTQuNC0xMi44bTExMi42IDYzYzY0LjgtMzMuNyAzNC44LTY2LjEgMTQtNjEuNy01LjIgMS03LjUgMi03LjUgMnMyLTMgNS42LTQuM2M0MS4zLTE0LjYgNzMuMSA0Mi45LTEzLjQgNjUuNiAwIDAgMS0uOSAxLjMtMS43Ii8+PHBhdGggZmlsbD0iI2U3NmYwMCIgZD0iTTE2Mi40LjRzMzYgMzUuOS0zNCA5MWMtNTYgNDQuNC0xMi44IDY5LjYgMCA5OC40LTMyLjgtMjkuNS01Ni44LTU1LjUtNDAuNy03OS43QzExMS40IDc0LjYgMTc3IDU3LjQgMTYyLjQuNCIvPjxwYXRoIGZpbGw9IiM1MzgyYTEiIGQ9Ik05NS4zIDM0NC43YzYyLjIgNCAxNTcuNy0yLjIgMTYwLTMxLjcgMCAwLTQuNCAxMS4yLTUxLjUgMjAtNTMgMTAtMTE4LjUgOC45LTE1Ny40IDIuNSAwIDAgOCA2LjUgNDguOSA5LjIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM0NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNODIuNiAyNjcuNXMtMTMuMiA3LjYgOS4zIDEwLjJjMjcuNCAzLjIgNDEuNCAyLjcgNzEuNi0zIDAgMCA3LjkgNSAxOSA5LjMtNjcuNiAyOS0xNTMtMS43LTEwMC0xNi41bS04LjItMzcuOHMtMTQuOCAxMSA3LjggMTMuM2EyNzkgMjc5IDAgMCAwIDkyLjMtNC41czUuNSA1LjYgMTQuMiA4LjdDMTA2LjggMjcxIDE1LjggMjQ5IDc0LjMgMjI5LjdtNjkuNi02NC4yYzE2LjcgMTkuMi00LjMgMzYuNS00LjMgMzYuNXM0Mi4zLTIxLjkgMjIuOC00OS4yYy0xOC4xLTI1LjUtMzItMzguMiA0My4zLTgxLjkgMCAwLTExOC4yIDI5LjUtNjEuOCA5NC42Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjMzLjQgMjk1LjRzOS43IDgtMTAuOCAxNC4zYy0zOSAxMS44LTE2Mi40IDE1LjQtMTk2LjcuNS0xMi4zLTUuNCAxMC44LTEyLjggMTgtMTQuNCA3LjYtMS42IDEyLTEuMyAxMi0xLjMtMTMuNy05LjctODguNiAxOS0zOCAyNy4xIDEzNy44IDIyLjQgMjUxLjItMTAgMjE1LjUtMjYuMm0tMTQ0LjUtMTA1cy02Mi44IDE1LTIyLjIgMjAuNGE0NjcgNDY3IDAgMCAwIDgzLS45YzI2LTIuMiA1Mi02LjggNTItNi44cy05LjEgMy45LTE1LjcgOC40Yy02My44IDE2LjgtMTg3IDktMTUxLjUtOC4yIDMwLTE0LjUgNTQuNC0xMi44IDU0LjQtMTIuOG0xMTIuNiA2M2M2NC44LTMzLjcgMzQuOC02Ni4xIDE0LTYxLjctNS4yIDEtNy41IDItNy41IDJzMi0zIDUuNi00LjNjNDEuMy0xNC42IDczLjEgNDIuOS0xMy40IDY1LjYgMCAwIDEtLjkgMS4zLTEuN20tMzktMjUzczM1LjggMzUuOS0zNC4xIDkxYy01NiA0NC40LTEyLjggNjkuNiAwIDk4LjQtMzIuOC0yOS41LTU2LjgtNTUuNS00MC43LTc5LjdDMTExLjQgNzQuNiAxNzcgNTcuNCAxNjIuNC40Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNOTUuMyAzNDQuN2M2Mi4yIDQgMTU3LjctMi4yIDE2MC0zMS43IDAgMC00LjQgMTEuMi01MS41IDIwLTUzIDEwLTExOC41IDguOS0xNTcuNCAyLjUgMCAwIDggNi41IDQ4LjkgOS4yIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type JavaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Java, brand colour #5382A1. */
export function JavaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Java", style, ...props }: JavaLogoProps) {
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

export default JavaLogo;
