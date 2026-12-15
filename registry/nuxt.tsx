// Nuxt logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2OCI+PHRpdGxlPk51eHQ8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMGRjODIiIGQ9Ik0xNDMuNjIgMTY3LjAzaDk1LjE2YzMuMDMgMCA2LS43NyA4LjYxLTIuMjRhMTcgMTcgMCAwIDAgNi4zLTYuMTEgMTYuMyAxNi4zIDAgMCAwIDIuMzEtOC4zNmMwLTIuOTMtLjgtNS44LTIuMzEtOC4zNUwxODkuNzggMzQuNmExNyAxNyAwIDAgMC02LjMtNi4xMSAxNy42IDE3LjYgMCAwIDAtOC42MS0yLjI0Yy0zLjAyIDAtNiAuNzctOC42MSAyLjI0YTE3IDE3IDAgMCAwLTYuMyA2LjExbC0xNi4zNCAyNy40Ny0zMS45NS01My43MmExNyAxNyAwIDAgMC02LjMtNi4xMUExNy42IDE3LjYgMCAwIDAgOTYuNzQgMGMtMy4wMiAwLTUuOTkuNzctOC42IDIuMjRhMTcgMTcgMCAwIDAtNi4zIDYuMUwyLjMgMTQxLjk5YTE2LjMgMTYuMyAwIDAgMC0yLjMgOC4zM2MwIDIuOTMuOCA1LjggMi4zIDguMzVhMTcgMTcgMCAwIDAgNi4zIDYuMTEgMTcuNiAxNy42IDAgMCAwIDguNjIgMi4yNGg1OS43M2MyMy42NyAwIDQxLjEzLTEwLjA5IDUzLjE0LTI5Ljc2bDI5LjE2LTQ4Ljk4IDE1LjYxLTI2LjIyIDQ2Ljg4IDc4Ljc0aC02Mi41em0tNjcuNjQtMjYuMjQtNDEuNjktLjAxTDk2Ljc5IDM1LjhsMzEuMTcgNTIuNDktMjAuODcgMzUuMDhjLTcuOTggMTIuNzctMTcuMDQgMTcuNDItMzEuMTEgMTcuNDIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuNDYgMTkuODNoOC45M3EuNDMgMCAuOC0uMjFhMS42IDEuNiAwIDAgMCAuNi0uNTcgMS41IDEuNSAwIDAgMCAuMjEtLjc5IDEuNSAxLjUgMCAwIDAtLjIyLS43OEwxNy44IDcuNDFhMS42IDEuNiAwIDAgMC0uNTktLjU3IDIgMiAwIDAgMC0uOC0uMnEtLjQ0IDAtLjgxLjJhMS42IDEuNiAwIDAgMC0uNi41N0wxMy40NyAxMGwtMi45OS01LjA0YTEuNiAxLjYgMCAwIDAtLjYtLjU3IDIgMiAwIDAgMC0uOC0uMjFxLS40MyAwLS44LjIxYTEuNiAxLjYgMCAwIDAtLjYuNTdMLjIyIDE3LjQ4YTEuNSAxLjUgMCAwIDAtLjIyLjc4cTAgLjQzLjIyLjc5YTEuNiAxLjYgMCAwIDAgLjU5LjU3cS4zNy4yMS44LjIxaDUuNnEzLjMxLS4wMiA0Ljk5LTIuNzlsMi43My00LjZMMTYuMzkgMTBsNC40IDcuMzhoLTUuODZabS02LjM0LTIuNDZoLTMuOWw1Ljg1LTkuODRMMTIgMTIuNDVsLTEuOTYgMy4yOWEzLjEgMy4xIDAgMCAxLTIuOTIgMS42MyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type NuxtLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Nuxt, brand colour #00DC82. */
export function NuxtLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Nuxt", style, ...props }: NuxtLogoProps) {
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

export default NuxtLogo;
