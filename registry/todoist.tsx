// Todoist logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2U0NDMzMiIgZD0iTTIyNCAwSDMyQTMyIDMyIDAgMCAwIDAgMzJ2MTkyYTMyIDMyIDAgMCAwIDMyIDMyaDE5MmEzMiAzMiAwIDAgMCAzMi0zMlYzMmEzMiAzMiAwIDAgMC0zMi0zMiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im01NC4xIDEyMC44IDEwMi42LTU5LjZjMi4yLTEuMyAyLjMtNS4yLS4yLTYuNmwtOC44LTUuMWE4IDggMCAwIDAtOCAwYy0xLjIuOC04My4xIDQ4LjMtODUuOCA1MGExMSAxMSAwIDAgMS0xMC42IDBMMCA3NHYyMS42bDQzIDI1LjJxNS43IDMuMiAxMS4xIDAiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNTQuMSAxNjEuNiAxNTYuNyAxMDJjMi4yLTEuMyAyLjMtNS4yLS4yLTYuNmwtOC44LTUuMWE4IDggMCAwIDAtOCAwbC04NS44IDUwYTExIDExIDAgMCAxLTEwLjYgMEwwIDExNC43djIxLjZsNDMgMjUuMnE1LjcgMy4yIDExLjEgMCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im01NC4xIDIwNSAxMDIuNi01OS42YzIuMi0xLjMgMi4zLTUuMi0uMi02LjdsLTguOC01YTggOCAwIDAgMC04IDBMNTQgMTgzLjZhMTEgMTEgMCAwIDEtMTAuNiAwTDAgMTU4LjJ2MjEuNkw0MyAyMDVxNS43IDMuMSAxMS4xIDAiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEgMEgzYTMgMyAwIDAgMC0zIDN2My44Nmw0LjEgMi4zOGExIDEgMCAwIDAgMSAwbDguMTQtNC42OGEuOC44IDAgMCAxIC43NSAwbC44NC40N2MuMjMuMTQuMjIuNSAwIC42MmwtOS43IDUuNnEtLjUzLjMtMS4wNSAwTDAgOC44OHYyLjAybDQuMSAyLjM4YTEgMSAwIDAgMCAxIDBsOC4xNC00LjY3YS44LjggMCAwIDEgLjc1LS4wMWwuODQuNDhjLjIzLjEzLjIyLjUgMCAuNjJsLTkuNyA1LjU5cS0uNTMuMy0xLjA1IDBMMCAxMi45M3YyLjAybDQuMSAyLjM4YTEgMSAwIDAgMCAxIDBsOC4xNC00LjY4YS44LjggMCAwIDEgLjc1IDBsLjg0LjQ3Yy4yMy4xMy4yMi41IDAgLjYybC05LjcgNS42cS0uNTMuMy0xLjA1IDBMMCAxNi45NlYyMWEzIDMgMCAwIDAgMyAzaDE4YTMgMyAwIDAgMCAzLTNWM2EzIDMgMCAwIDAtMy0zIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type TodoistLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Todoist, brand colour #E44332. */
export function TodoistLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Todoist", style, ...props }: TodoistLogoProps) {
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

export default TodoistLogo;
