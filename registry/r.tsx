// R logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MyI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJyLWEiIHgxPSIzOCUiIHgyPSI5MS4xJSIgeTE9IjE3JSIgeTI9Ijc2LjMlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjYzljYmNlIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjN2I3YTgxIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNyLWEpIiBkPSJNMTQ5LjMgMTQ5LjNjLTUzLjMgMC05OC42LTI2LjctOTguNi01OC43UzkwLjcgMzIgMTQ0IDMyYzY3LjQgMCA5OC42IDI2IDk4LjYgNThzLTM0LjQgNTkuMy05My4zIDU5LjNNMTI4IDBDNTguNyAwIDAgMzcuMyAwIDg1LjNjMCA0NS40IDU4LjMgODMgMTI3LjYgODMgNjkuNCAwIDEyOC40LTM1IDEyOC40LTgzUzE5Ny4zIDAgMTI4IDAiLz48cGF0aCBmaWxsPSIjMjE2NWI2IiBkPSJNMTA2IDUxLjhWMTkzaDQyLjZ2LTU0LjhjMTAuNyAwIDE3LTIuNCAyNCAxMC40IDEwLjYgMTguMyAyNCA0NC40IDI0IDQ0LjRoNTAuNnMtMzItNTIuMi0zNC42LTU0LjhjLTUtNS4zLTEwLjctNS4zLTE4LjctNy45IDE2LTIuNiAzMC45LTkuMiAzNi0yMy40IDQuNi0xMy4xIDQtMjkuNy01LjYtNDAuOS04LjQtOC44LTE3LTE0LTM4LjQtMTR6bTQyLjYgMjkuNGgyOGM2LjYgMCAxMiA2LjUgMTIgMTNzLTUuNCAxMy4xLTEyIDEzLjFoLTI4eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MyI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTQ5LjMgMTQ5LjNjLTUzLjMgMC05OC42LTI2LjctOTguNi01OC43UzkwLjcgMzIgMTQ0IDMyYzY3LjQgMCA5OC42IDI2IDk4LjYgNThzLTM0LjQgNTkuMy05My4zIDU5LjNNMTI4IDBDNTguNyAwIDAgMzcuMyAwIDg1LjNjMCA0NS40IDU4LjMgODMgMTI3LjYgODMgNjkuNCAwIDEyOC40LTM1IDEyOC40LTgzUzE5Ny4zIDAgMTI4IDAiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xMDYgNTEuOFYxOTNoNDIuNnYtNTQuOGMxMC43IDAgMTctMi40IDI0IDEwLjQgMTAuNiAxOC4zIDI0IDQ0LjQgMjQgNDQuNGg1MC42cy0zMi01Mi4yLTM0LjYtNTQuOGMtNS01LjMtMTAuNy01LjMtMTguNy03LjkgMTYtMi42IDMwLjktOS4yIDM2LTIzLjQgNC42LTEzLjEgNC0yOS43LTUuNi00MC45LTguNC04LjgtMTctMTQtMzguNC0xNHptNDIuNiAyOS40aDI4YzYuNiAwIDEyIDYuNSAxMiAxM3MtNS40IDEzLjEtMTIgMTMuMWgtMjh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type RLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** R, brand colour #C9CBCE. */
export function RLogo({ size = 48, variant = "icon", color = "currentColor", alt = "R", style, ...props }: RLogoProps) {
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

export default RLogo;
