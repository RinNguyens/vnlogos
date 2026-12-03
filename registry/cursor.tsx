// Cursor logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MiI+PHRpdGxlPkN1cnNvcjwvdGl0bGU+PHBhdGggZmlsbD0iIzI2MjUxZSIgZD0iTTI1MC44OTQgNjkuMDc1IDEzNC4wNiAxLjYyMmExMi4xNCAxMi4xNCAwIDAgMC0xMi4xMzMgMEw1LjEwMSA2OS4wNzVBMTAuMiAxMC4yIDAgMCAwIDAgNzcuOTExdjEzNi4wMmExMC4yMSAxMC4yMSAwIDAgMCA1LjEgOC44MzVsMTE2LjgzNCA2Ny40NTNhMTIuMTQgMTIuMTQgMCAwIDAgMTIuMTMyIDBMMjUwLjkgMjIyLjc2NmExMC4yIDEwLjIgMCAwIDAgNS4xLTguODM2Vjc3LjkxMWExMC4yMSAxMC4yMSAwIDAgMC01LjEtOC44MzZ6bS03LjM0IDE0LjI4OEwxMzAuNzcgMjc4LjcxMmMtLjc2MyAxLjMxNi0yLjc3NS43NzgtMi43NzUtLjc0NlYxNTAuMDUzYTcuMTcgNy4xNyAwIDAgMC0zLjU4Mi02LjIwM0wxMy42NCA3OS44OTdjLTEuMzE3LS43NjMtLjc3OS0yLjc3Ni43NDYtMi43NzZoMjI1LjU3YzMuMjAzIDAgNS4yMDUgMy40NzIgMy42MDMgNi4yNDhoLS4wMDV6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MiI+PHRpdGxlPkN1cnNvcjwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTI1MC44OTQgNjkuMDc1IDEzNC4wNiAxLjYyMmExMi4xNCAxMi4xNCAwIDAgMC0xMi4xMzMgMEw1LjEwMSA2OS4wNzVBMTAuMiAxMC4yIDAgMCAwIDAgNzcuOTExdjEzNi4wMmExMC4yMSAxMC4yMSAwIDAgMCA1LjEgOC44MzVsMTE2LjgzNCA2Ny40NTNhMTIuMTQgMTIuMTQgMCAwIDAgMTIuMTMyIDBMMjUwLjkgMjIyLjc2NmExMC4yIDEwLjIgMCAwIDAgNS4xLTguODM2Vjc3LjkxMWExMC4yMSAxMC4yMSAwIDAgMC01LjEtOC44MzZ6bS03LjM0IDE0LjI4OEwxMzAuNzcgMjc4LjcxMmMtLjc2MyAxLjMxNi0yLjc3NS43NzgtMi43NzUtLjc0NlYxNTAuMDUzYTcuMTcgNy4xNyAwIDAgMC0zLjU4Mi02LjIwM0wxMy42NCA3OS44OTdjLTEuMzE3LS43NjMtLjc3OS0yLjc3Ni43NDYtMi43NzZoMjI1LjU3YzMuMjAzIDAgNS4yMDUgMy40NzIgMy42MDMgNi4yNDhoLS4wMDV6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNTAzLjEzMSAxLjg5MSA1LjY3OGEuODQuODQgMCAwIDAtLjQyLjcyNnYxMS4xODhjMCAuMy4xNjIuNTc1LjQyLjcyNGw5LjYwOSA1LjU1YTEgMSAwIDAgMCAuOTk4IDBsOS42MS01LjU1YS44NC44NCAwIDAgMCAuNDItLjcyNFY2LjQwNGEuODQuODQgMCAwIDAtLjQyLS43MjZMMTIuNDk3LjEzMWExLjAxIDEuMDEgMCAwIDAtLjk5NiAwTTIuNjU3IDYuMzM4aDE4LjU1Yy4yNjMgMCAuNDMuMjg3LjI5Ny41MTVMMTIuMjMgMjIuOTE4Yy0uMDYyLjEwNy0uMjI5LjA2NC0uMjI5LS4wNlYxMi4zMzVhLjU5LjU5IDAgMCAwLS4yOTUtLjUxbC05LjExLTUuMjU3Yy0uMTA5LS4wNjMtLjA2NC0uMjMuMDYxLS4yMyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CursorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Cursor, brand colour #000000. */
export function CursorLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Cursor", style, ...props }: CursorLogoProps) {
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

export default CursorLogo;
