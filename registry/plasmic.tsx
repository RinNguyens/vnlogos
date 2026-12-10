// Plasmic logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDEzNyI+PHRpdGxlPlBsYXNtaWM8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMDkxZmYiIGQ9Ik0yNTYgMTIwLjU1NUMyNTIuMDM0IDUzLjMwNiAxOTYuMjQ4IDAgMTI4IDAgNTkuNzYgMCAzLjk2NiA1My4zMDYgMCAxMjAuNTU1Yy4yMyAyLjg5Ny43IDUuMDM0IDEuNjQxIDYuODhhMTcuMSAxNy4xIDAgMCAwIDcuNDcxIDcuNDcyYzMuNDM3IDEuNzUyIDcuODY1IDEuODU1IDE2LjMxIDEuODYzdi04LjU0OGMwLTU2LjY0OCA0NS45My0xMDIuNTc4IDEwMi41NzgtMTAyLjU3OHMxMDIuNTc4IDQ1LjkzIDEwMi41NzggMTAyLjU3OHY4LjU0OGM4LjQ0NSAwIDEyLjg3My0uMTEgMTYuMzEtMS44NjNhMTcuMSAxNy4xIDAgMCAwIDcuNDctNy40NzFjLjk0MS0xLjg0NyAxLjQxMS0zLjk4NCAxLjY0Mi02Ljg4MSIvPjxwYXRoIGZpbGw9IiM0NmE3NTgiIGQ9Ik0xMjggNTkuODM3Yy0zNy43NjggMC02OC4zODUgMzAuNjE3LTY4LjM4NSA2OC4zODV2OC41NDhIMzMuOTd2LTguNTQ4YzAtNTEuOTMgNDIuMS05NC4wMyA5NC4wMy05NC4wM3M5NC4wMyA0Mi4xIDk0LjAzIDk0LjAzdjguNTQ4aC0yNS42NDV2LTguNTQ4YzAtMzcuNzY4LTMwLjYxNy02OC4zODUtNjguMzg1LTY4LjM4NSIvPjxwYXRoIGZpbGw9IiNlNTRkMmUiIGQ9Ik0xODcuODM3IDEzNi43N3YtOC41NDhjMC0zMy4wNDctMjYuNzktNTkuODM3LTU5LjgzNy01OS44MzdzLTU5LjgzNyAyNi43OS01OS44MzcgNTkuODM3djguNTQ4aDE3LjA5NmE4LjU1IDguNTUgMCAwIDAgOC41NDgtOC41NDhjMC0xOC44ODQgMTUuMzA5LTM0LjE5MiAzNC4xOTMtMzQuMTkyczM0LjE5MyAxNS4zMDggMzQuMTkzIDM0LjE5MmE4LjU1IDguNTUgMCAwIDAgOC41NDggOC41NDh6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDEzNyI+PHRpdGxlPlBsYXNtaWM8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTI1NiAxMjAuNTU1QzI1Mi4wMzQgNTMuMzA2IDE5Ni4yNDggMCAxMjggMCA1OS43NiAwIDMuOTY2IDUzLjMwNiAwIDEyMC41NTVjLjIzIDIuODk3LjcgNS4wMzQgMS42NDEgNi44OGExNy4xIDE3LjEgMCAwIDAgNy40NzEgNy40NzJjMy40MzcgMS43NTIgNy44NjUgMS44NTUgMTYuMzEgMS44NjN2LTguNTQ4YzAtNTYuNjQ4IDQ1LjkzLTEwMi41NzggMTAyLjU3OC0xMDIuNTc4czEwMi41NzggNDUuOTMgMTAyLjU3OCAxMDIuNTc4djguNTQ4YzguNDQ1IDAgMTIuODczLS4xMSAxNi4zMS0xLjg2M2ExNy4xIDE3LjEgMCAwIDAgNy40Ny03LjQ3MWMuOTQxLTEuODQ3IDEuNDExLTMuOTg0IDEuNjQyLTYuODgxIi8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTI4IDU5LjgzN2MtMzcuNzY4IDAtNjguMzg1IDMwLjYxNy02OC4zODUgNjguMzg1djguNTQ4SDMzLjk3di04LjU0OGMwLTUxLjkzIDQyLjEtOTQuMDMgOTQuMDMtOTQuMDNzOTQuMDMgNDIuMSA5NC4wMyA5NC4wM3Y4LjU0OGgtMjUuNjQ1di04LjU0OGMwLTM3Ljc2OC0zMC42MTctNjguMzg1LTY4LjM4NS02OC4zODUiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xODcuODM3IDEzNi43N3YtOC41NDhjMC0zMy4wNDctMjYuNzktNTkuODM3LTU5LjgzNy01OS44MzdzLTU5LjgzNyAyNi43OS01OS44MzcgNTkuODM3djguNTQ4aDE3LjA5NmE4LjU1IDguNTUgMCAwIDAgOC41NDgtOC41NDhjMC0xOC44ODQgMTUuMzA5LTM0LjE5MiAzNC4xOTMtMzQuMTkyczM0LjE5MyAxNS4zMDggMzQuMTkzIDM0LjE5MmE4LjU1IDguNTUgMCAwIDAgOC41NDggOC41NDh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type PlasmicLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Plasmic, brand colour #0091FF. */
export function PlasmicLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Plasmic", style, ...props }: PlasmicLogoProps) {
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

export default PlasmicLogo;
