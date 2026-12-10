// Zig logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE4MSI+PHRpdGxlPlppZzwvdGl0bGU+PHBhdGggZmlsbD0iI2Y3YTQxZCIgZD0iTTE5My44OSAwIDkxLjAzNCAxMjIuNzk3aDU4LjkwOGwtMjQuNTYgMjguNDM4SDY3LjIxNWwtNjMuMzM3IDI5LjczIDEwMy4wNTgtMTI0LjA5aC01OS4xMWwyNC41Ni0yOC40MzhoNTguMTY3ek01OS40NiAyOC40MzcgMzYuMTkzIDU2Ljg3NWgtNy43NTZ2NjUuOTIyaDExLjYzNGwtMjQuNTYgMjguNDM4SDBWMjguNDM3em0xMzguMzA4IDB2MTIyLjc5OGgtNjAuNzUybDI0LjU2LTI4LjQzOGg3Ljc1NXYtNjQuNjNoLTExLjYzM2wyNC41NTktMjkuNzN6Ii8+PHBhdGggZmlsbD0iIzEyMTIxMiIgZD0iTTQ2MS43MTggMjcuOTJjMTguNDg0IDAgMzcuNzQ0IDcuMTEgNTAuMjgyIDE4LjA5N2wtMTYuODA0IDE5LjM4OWMtOS4xNzctOC4xNDQtMjEuNzE2LTEyLjkyNi0zMy40NzgtMTIuOTI2LTIxLjk3NSAwLTM5LjAzNyAxNi42NzQtMzkuMDM3IDM4LjEzMSAwIDIxLjcxNiAxNy4xOTIgMzguMjYyIDM5LjE2NiAzOC4yNjIgNy4yNSAwIDE2LjI1MS0yLjg3OSAyNC4xNzMtNi45MTJsLS4wMDEtMTcuMjYtMzguNzc4LTE4LjA5N2g2Mi4wNDV2NTAuNDEyYy0xMy4xODUgOS40MzYtMzEuMDIzIDE1LjUxMS00OC43MzIgMTUuNTExLTM3LjQ4NSAwLTY2LjA1Mi0yNi44ODYtNjYuMDUyLTYyLjQzMyAwLTM1LjI4OCAyOS4wODQtNjIuMTc0IDY3LjIxNi02Mi4xNzRtLTEyNS42NDEuNTE3djE5LjM5bC02OC41MDggODAuMTRoNjkuOHYyMy4yNjhIMjI3LjV2LTE4LjA5N2w2OC41MDctODEuNDM0aC02Ny4yMTVWMjguNDM3em00My45NDggMHYxMjIuNzk4aC0yOC40MzdWMjguNDM3eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE4MSI+PHRpdGxlPlppZzwvdGl0bGU+PHBhdGggZmlsbD0iI2Y3YTQxZCIgZD0iTTE5My44OSAwIDkxLjAzNCAxMjIuNzk3aDU4LjkwOGwtMjQuNTYgMjguNDM4SDY3LjIxNWwtNjMuMzM3IDI5LjczIDEwMy4wNTgtMTI0LjA5aC01OS4xMWwyNC41Ni0yOC40MzhoNTguMTY3ek01OS40NiAyOC40MzcgMzYuMTkzIDU2Ljg3NWgtNy43NTZ2NjUuOTIyaDExLjYzNGwtMjQuNTYgMjguNDM4SDBWMjguNDM3em0xMzguMzA4IDB2MTIyLjc5OGgtNjAuNzUybDI0LjU2LTI4LjQzOGg3Ljc1NXYtNjQuNjNoLTExLjYzM2wyNC41NTktMjkuNzN6Ii8+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTQ2MS43MTggMjcuOTJjMTguNDg0IDAgMzcuNzQ0IDcuMTEgNTAuMjgyIDE4LjA5N2wtMTYuODA0IDE5LjM4OWMtOS4xNzctOC4xNDQtMjEuNzE2LTEyLjkyNi0zMy40NzgtMTIuOTI2LTIxLjk3NSAwLTM5LjAzNyAxNi42NzQtMzkuMDM3IDM4LjEzMSAwIDIxLjcxNiAxNy4xOTIgMzguMjYyIDM5LjE2NiAzOC4yNjIgNy4yNSAwIDE2LjI1MS0yLjg3OSAyNC4xNzMtNi45MTJsLS4wMDEtMTcuMjYtMzguNzc4LTE4LjA5N2g2Mi4wNDV2NTAuNDEyYy0xMy4xODUgOS40MzYtMzEuMDIzIDE1LjUxMS00OC43MzIgMTUuNTExLTM3LjQ4NSAwLTY2LjA1Mi0yNi44ODYtNjYuMDUyLTYyLjQzMyAwLTM1LjI4OCAyOS4wODQtNjIuMTc0IDY3LjIxNi02Mi4xNzRtLTEyNS42NDEuNTE3djE5LjM5bC02OC41MDggODAuMTRoNjkuOHYyMy4yNjhIMjI3LjV2LTE4LjA5N2w2OC41MDctODEuNDM0aC02Ny4yMTVWMjguNDM3em00My45NDggMHYxMjIuNzk4aC0yOC40MzdWMjguNDM3eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE4MSI+PHRpdGxlPlppZzwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTkzLjg5IDAgOTEuMDM0IDEyMi43OTdoNTguOTA4bC0yNC41NiAyOC40MzhINjcuMjE1bC02My4zMzcgMjkuNzMgMTAzLjA1OC0xMjQuMDloLTU5LjExbDI0LjU2LTI4LjQzOGg1OC4xNjd6TTU5LjQ2IDI4LjQzNyAzNi4xOTMgNTYuODc1aC03Ljc1NnY2NS45MjJoMTEuNjM0bC0yNC41NiAyOC40MzhIMFYyOC40Mzd6bTEzOC4zMDggMHYxMjIuNzk4aC02MC43NTJsMjQuNTYtMjguNDM4aDcuNzU1di02NC42M2gtMTEuNjMzbDI0LjU1OS0yOS43M3oiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik00NjEuNzE4IDI3LjkyYzE4LjQ4NCAwIDM3Ljc0NCA3LjExIDUwLjI4MiAxOC4wOTdsLTE2LjgwNCAxOS4zODljLTkuMTc3LTguMTQ0LTIxLjcxNi0xMi45MjYtMzMuNDc4LTEyLjkyNi0yMS45NzUgMC0zOS4wMzcgMTYuNjc0LTM5LjAzNyAzOC4xMzEgMCAyMS43MTYgMTcuMTkyIDM4LjI2MiAzOS4xNjYgMzguMjYyIDcuMjUgMCAxNi4yNTEtMi44NzkgMjQuMTczLTYuOTEybC0uMDAxLTE3LjI2LTM4Ljc3OC0xOC4wOTdoNjIuMDQ1djUwLjQxMmMtMTMuMTg1IDkuNDM2LTMxLjAyMyAxNS41MTEtNDguNzMyIDE1LjUxMS0zNy40ODUgMC02Ni4wNTItMjYuODg2LTY2LjA1Mi02Mi40MzMgMC0zNS4yODggMjkuMDg0LTYyLjE3NCA2Ny4yMTYtNjIuMTc0bS0xMjUuNjQxLjUxN3YxOS4zOWwtNjguNTA4IDgwLjE0aDY5Ljh2MjMuMjY4SDIyNy41di0xOC4wOTdsNjguNTA3LTgxLjQzNGgtNjcuMjE1VjI4LjQzN3ptNDMuOTQ4IDB2MTIyLjc5OGgtMjguNDM3VjI4LjQzN3oiLz48L3N2Zz4K\") center / contain no-repeat";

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
