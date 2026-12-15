// Zig logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE4MSI+PHRpdGxlPlppZzwvdGl0bGU+PHBhdGggZmlsbD0iI2Y3YTQxZCIgZD0iTTE5My44OSAwIDkxLjAzIDEyMi44aDU4LjkxbC0yNC41NiAyOC40NEg2Ny4yMkwzLjg4IDE4MC45NiAxMDYuOTQgNTYuODdINDcuODNsMjQuNTYtMjguNDNoNTguMTZ6TTU5LjQ2IDI4LjQ0IDM2LjE5IDU2Ljg4aC03Ljc1djY1LjkyaDExLjYzbC0yNC41NiAyOC40NEgwVjI4LjQzem0xMzguMyAwdjEyMi44aC02MC43NGwyNC41Ni0yOC40NGg3Ljc1VjU4LjE3SDE1Ny43bDI0LjU2LTI5LjczeiIvPjxwYXRoIGZpbGw9IiMxMjEyMTIiIGQ9Ik00NjEuNzIgMjcuOTJjMTguNDggMCAzNy43NCA3LjExIDUwLjI4IDE4LjFMNDk1LjIgNjUuNGMtOS4xOC04LjE1LTIxLjcyLTEyLjkzLTMzLjQ4LTEyLjkzLTIxLjk4IDAtMzkuMDQgMTYuNjctMzkuMDQgMzguMTMgMCAyMS43MiAxNy4yIDM4LjI2IDM5LjE3IDM4LjI2IDcuMjUgMCAxNi4yNS0yLjg4IDI0LjE3LTYuOVYxMDQuN2wtMzguNzgtMTguMWg2Mi4wNXY1MC40MmMtMTMuMTkgOS40My0zMS4wMyAxNS41LTQ4Ljc0IDE1LjUtMzcuNDggMC02Ni4wNS0yNi44OC02Ni4wNS02Mi40MyAwLTM1LjI4IDI5LjA5LTYyLjE3IDY3LjIyLTYyLjE3bS0xMjUuNjQuNTJ2MTkuMzlsLTY4LjUxIDgwLjE0aDY5Ljh2MjMuMjdIMjI3LjV2LTE4LjFMMjk2IDUxLjdoLTY3LjJWMjguNDR6bTQzLjk1IDB2MTIyLjhoLTI4LjQ0VjI4LjQzeiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE4MSI+PHRpdGxlPlppZzwvdGl0bGU+PHBhdGggZmlsbD0iI2Y3YTQxZCIgZD0iTTE5My44OSAwIDkxLjAzIDEyMi44aDU4LjkxbC0yNC41NiAyOC40NEg2Ny4yMkwzLjg4IDE4MC45NiAxMDYuOTQgNTYuODdINDcuODNsMjQuNTYtMjguNDNoNTguMTZ6TTU5LjQ2IDI4LjQ0IDM2LjE5IDU2Ljg4aC03Ljc1djY1LjkyaDExLjYzbC0yNC41NiAyOC40NEgwVjI4LjQzem0xMzguMyAwdjEyMi44aC02MC43NGwyNC41Ni0yOC40NGg3Ljc1VjU4LjE3SDE1Ny43bDI0LjU2LTI5LjczeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik00NjEuNzIgMjcuOTJjMTguNDggMCAzNy43NCA3LjExIDUwLjI4IDE4LjFMNDk1LjIgNjUuNGMtOS4xOC04LjE1LTIxLjcyLTEyLjkzLTMzLjQ4LTEyLjkzLTIxLjk4IDAtMzkuMDQgMTYuNjctMzkuMDQgMzguMTMgMCAyMS43MiAxNy4yIDM4LjI2IDM5LjE3IDM4LjI2IDcuMjUgMCAxNi4yNS0yLjg4IDI0LjE3LTYuOVYxMDQuN2wtMzguNzgtMTguMWg2Mi4wNXY1MC40MmMtMTMuMTkgOS40My0zMS4wMyAxNS41LTQ4Ljc0IDE1LjUtMzcuNDggMC02Ni4wNS0yNi44OC02Ni4wNS02Mi40MyAwLTM1LjI4IDI5LjA5LTYyLjE3IDY3LjIyLTYyLjE3bS0xMjUuNjQuNTJ2MTkuMzlsLTY4LjUxIDgwLjE0aDY5Ljh2MjMuMjdIMjI3LjV2LTE4LjFMMjk2IDUxLjdoLTY3LjJWMjguNDR6bTQzLjk1IDB2MTIyLjhoLTI4LjQ0VjI4LjQzeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE4MSI+PHRpdGxlPlppZzwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTkzLjkgMCA5MSAxMjIuOGg1OWwtMjQuNiAyOC40SDY3LjJMNCAxODEgMTA3IDU2LjlINDhsMjQuNS0yOC41aDU4LjJ6TTU5LjUgMjguNCAzNi4yIDU3aC03Ljh2NjUuOWgxMS43bC0yNC42IDI4LjRIMFYyOC40em0xMzguMyAwdjEyMi44SDEzN2wyNC42LTI4LjRoNy43VjU4LjJoLTExLjZsMjQuNi0yOS44em0yNjMuOS0uNGMxOC41IDAgMzcuOCA3IDUwLjMgMThsLTE2LjggMTkuNGE1MiA1MiAwIDAgMC0zMy41LTEzIDM4LjEgMzguMSAwIDEgMCAuMSA3Ni40YzcuMyAwIDE2LjMtMi44IDI0LjItNi44di0xNy4zbC0zOC44LTE4LjFoNjJWMTM3YTg2IDg2IDAgMCAxLTQ4LjYgMTUuNWMtMzcuNSAwLTY2LjEtMjYuOS02Ni4xLTYyLjQgMC0zNS4zIDI5LTYyLjIgNjcuMi02Mi4ybS0xMjUuNi41djE5LjRMMjY3LjYgMTI4aDY5Ljh2MjMuMkgyMjcuNXYtMThMMjk2IDUxLjZoLTY3LjJWMjguNHptNDQgMHYxMjIuOGgtMjguNVYyOC40eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ZigLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Zig, brand colour #F7A41D. */
export function ZigLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Zig", style, ...props }: ZigLogoProps) {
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

export default ZigLogo;
