// Upstash logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM0MSI+PHRpdGxlPnVwc3Rhc2g8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMGM5OGQiIGQ9Ik0wIDI5OC40MTdjNTYuNTU0IDU2LjU1MyAxNDguMjQ3IDU2LjU1MyAyMDQuODAxIDAgNTYuNTU0LTU2LjU1NCA1Ni41NTQtMTQ4LjI0NyAwLTIwNC44MDFsLTI1LjYgMjUuNmM0Mi40MTUgNDIuNDE2IDQyLjQxNSAxMTEuMTg1IDAgMTUzLjYtNDIuNDE2IDQyLjQxNi0xMTEuMTg1IDQyLjQxNi0xNTMuNjAxIDB6Ii8+PHBhdGggZmlsbD0iIzAwYzk4ZCIgZD0iTTUxLjIgMjQ3LjIxNmMyOC4yNzcgMjguMjc3IDc0LjEyMyAyOC4yNzcgMTAyLjQgMCAyOC4yNzctMjguMjc2IDI4LjI3Ny03NC4xMjMgMC0xMDIuNGwtMjUuNiAyNS42YzE0LjE0IDE0LjEzOCAxNC4xNCAzNy4wNjEgMCA1MS4yLTE0LjEzOCAxNC4xMzktMzcuMDYxIDE0LjEzOS01MS4yIDB6TTI1NiA0Mi40MTVjLTU2LjU1NC01Ni41NTMtMTQ4LjI0Ny01Ni41NTMtMjA0LjggMC01Ni41NTUgNTYuNTU1LTU2LjU1NSAxNDguMjQ3IDAgMjA0LjgwMWwyNS41OTktMjUuNmMtNDIuNDE1LTQyLjQxNS00Mi40MTUtMTExLjE4NSAwLTE1My42IDQyLjQxNi00Mi40MTYgMTExLjE4NS00Mi40MTYgMTUzLjYgMHoiLz48cGF0aCBmaWxsPSIjMDBjOThkIiBkPSJNMjA0LjggOTMuNjE2Yy0yOC4yNzYtMjguMjc3LTc0LjEyNC0yOC4yNzctMTAyLjQgMC0yOC4yNzggMjguMjc3LTI4LjI3OCA3NC4xMjMgMCAxMDIuNGwyNS42LTI1LjZjLTE0LjE0LTE0LjEzOC0xNC4xNC0zNy4wNjEgMC01MS4yIDE0LjEzOC0xNC4xMzkgMzcuMDYtMTQuMTM5IDUxLjIgMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9Ii40IiBkPSJNMjU2IDQyLjQxNWMtNTYuNTU0LTU2LjU1My0xNDguMjQ3LTU2LjU1My0yMDQuOCAwLTU2LjU1NSA1Ni41NTUtNTYuNTU1IDE0OC4yNDcgMCAyMDQuODAxbDI1LjU5OS0yNS42Yy00Mi40MTUtNDIuNDE1LTQyLjQxNS0xMTEuMTg1IDAtMTUzLjYgNDIuNDE2LTQyLjQxNiAxMTEuMTg1LTQyLjQxNiAxNTMuNiAweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjQiIGQ9Ik0yMDQuOCA5My42MTZjLTI4LjI3Ni0yOC4yNzctNzQuMTI0LTI4LjI3Ny0xMDIuNCAwLTI4LjI3OCAyOC4yNzctMjguMjc4IDc0LjEyMyAwIDEwMi40bDI1LjYtMjUuNmMtMTQuMTQtMTQuMTM4LTE0LjE0LTM3LjA2MSAwLTUxLjIgMTQuMTM4LTE0LjEzOSAzNy4wNi0xNC4xMzkgNTEuMiAweiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuODAzIDBjLTIuNjEgMC01LjIyLjk5NS03LjIxMSAyLjk4Ni0zLjk4MiAzLjk4My0zLjk4MiAxMC40NCAwIDE0LjQyMmE1LjEgNS4xIDAgMCAwIDcuMjEtNy4yMUwxMiAxMmEyLjU1IDIuNTUgMCAwIDEtMy42MDUgMy42MDVBNy42NDkgNy42NDkgMCAwIDEgMTkuMjEgNC43OWwxLjgwMy0xLjgwM0ExMC4xNyAxMC4xNyAwIDAgMCAxMy44MDMgME0xMiAxMmEyLjU1IDIuNTUgMCAwIDEgMy42MDUtMy42MDVBNy42NDkgNy42NDkgMCAwIDEgNC43OSAxOS4yMWwtMS44MDMgMS44MDNjMy45ODMgMy45ODIgMTAuNDQgMy45ODIgMTQuNDIyIDBzMy45ODItMTAuNDQgMC0xNC40MjJBNS4wOCA1LjA4IDAgMCAwIDEzLjgwMyA1LjFhNS4xIDUuMSAwIDAgMC0zLjYwNSA4LjcwM3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type UpstashLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Upstash, brand colour #00E9A3. */
export function UpstashLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Upstash", style, ...props }: UpstashLogoProps) {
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

export default UpstashLogo;
