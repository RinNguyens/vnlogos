// Cordova logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NSI+PHBhdGggZmlsbD0iIzQ0NCIgZD0iTTIzMi43MjcgMjQ0LjM2NGgtNDEuNDU0bDIuOTA5LTM0LjkxaC0yMC4zNjRsLTIuOTA5IDM0LjkxSDg1LjA5MWwtMi45MS0zNC45MUg2MS44MTlsMi45MSAzNC45MUgyMy4yNzJMMCA5My4wOSA1OC4xODIgMGgxMzkuNjM2TDI1NiA5My4wOXpNMTg2LjE4MiA0Ni41NDVoLTM3LjQwM0wxNTEuMjczIDY0aC00Ni41NDZsMi40OTQtMTcuNDU1SDY5LjgxOEw0Ni41NDUgOTMuMDkxbDExLjYzNyA5My4wOWgxMzkuNjM2bDExLjYzNy05My4wOXptLTIwLjM2NCAxMDguNzQyYy0zLjIxMyAwLTUuODE4LTkuNjktNS44MTgtMjEuNjQzUzE2Mi42MDUgMTEyIDE2NS44MTggMTEyczUuODE4IDkuNjkgNS44MTggMjEuNjQ0LTIuNjA1IDIxLjY0My01LjgxOCAyMS42NDNtLTczLjQ1NCAxLjgwNGMtMy4yMTMgMC01LjgxOS05LjY5LTUuODE5LTIxLjY0NHMyLjYwNi0yMS42NDMgNS44MTktMjEuNjQzIDUuODE4IDkuNjkgNS44MTggMjEuNjQzLTIuNjA1IDIxLjY0NC01LjgxOCAyMS42NDQiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NSI+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTIzMi43MjcgMjQ0LjM2NGgtNDEuNDU0bDIuOTA5LTM0LjkxaC0yMC4zNjRsLTIuOTA5IDM0LjkxSDg1LjA5MWwtMi45MS0zNC45MUg2MS44MTlsMi45MSAzNC45MUgyMy4yNzJMMCA5My4wOSA1OC4xODIgMGgxMzkuNjM2TDI1NiA5My4wOXpNMTg2LjE4MiA0Ni41NDVoLTM3LjQwM0wxNTEuMjczIDY0aC00Ni41NDZsMi40OTQtMTcuNDU1SDY5LjgxOEw0Ni41NDUgOTMuMDkxbDExLjYzNyA5My4wOWgxMzkuNjM2bDExLjYzNy05My4wOXptLTIwLjM2NCAxMDguNzQyYy0zLjIxMyAwLTUuODE4LTkuNjktNS44MTgtMjEuNjQzUzE2Mi42MDUgMTEyIDE2NS44MTggMTEyczUuODE4IDkuNjkgNS44MTggMjEuNjQ0LTIuNjA1IDIxLjY0My01LjgxOCAyMS42NDNtLTczLjQ1NCAxLjgwNGMtMy4yMTMgMC01LjgxOS05LjY5LTUuODE5LTIxLjY0NHMyLjYwNi0yMS42NDMgNS44MTktMjEuNjQzIDUuODE4IDkuNjkgNS44MTggMjEuNjQzLTIuNjA1IDIxLjY0NC01LjgxOCAyMS42NDQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NSI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjMyLjcyNyAyNDQuMzY0aC00MS40NTRsMi45MDktMzQuOTFoLTIwLjM2NGwtMi45MDkgMzQuOTFIODUuMDkxbC0yLjkxLTM0LjkxSDYxLjgxOWwyLjkxIDM0LjkxSDIzLjI3MkwwIDkzLjA5IDU4LjE4MiAwaDEzOS42MzZMMjU2IDkzLjA5ek0xODYuMTgyIDQ2LjU0NWgtMzcuNDAzTDE1MS4yNzMgNjRoLTQ2LjU0NmwyLjQ5NC0xNy40NTVINjkuODE4TDQ2LjU0NSA5My4wOTFsMTEuNjM3IDkzLjA5aDEzOS42MzZsMTEuNjM3LTkzLjA5em0tMjAuMzY0IDEwOC43NDJjLTMuMjEzIDAtNS44MTgtOS42OS01LjgxOC0yMS42NDNTMTYyLjYwNSAxMTIgMTY1LjgxOCAxMTJzNS44MTggOS42OSA1LjgxOCAyMS42NDQtMi42MDUgMjEuNjQzLTUuODE4IDIxLjY0M20tNzMuNDU0IDEuODA0Yy0zLjIxMyAwLTUuODE5LTkuNjktNS44MTktMjEuNjQ0czIuNjA2LTIxLjY0MyA1LjgxOS0yMS42NDMgNS44MTggOS42OSA1LjgxOCAyMS42NDMtMi42MDUgMjEuNjQ0LTUuODE4IDIxLjY0NCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CordovaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Cordova, brand colour #444444. */
export function CordovaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Cordova", style, ...props }: CordovaLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default CordovaLogo;
