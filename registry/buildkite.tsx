// Buildkite logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE3MSI+PHBhdGggZmlsbD0iIzMwZjJhMiIgZD0ibTAgMCA4NS4zMzMgNDEuODEzdjg1LjMzNEwwIDg1LjMzM3ptMTcxLjUyIDBMMjU2IDQxLjgxM2wtODQuNDggNDMuNTJ6Ii8+PHBhdGggZmlsbD0iIzE0Y2M4MCIgZD0iTTE3MS41MiAwIDg1LjMzMyA0MS44MTN2ODUuMzM0bDg2LjE4Ny00MS44MTR6TTI1NiA0MS44MTNsLTg0LjQ4IDQzLjUydjg1LjMzNGw4NC40OC00My41MnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuNjEgOC4xNCAxNS45NSA0LjNWMTJ6TTguMTcgMTUuODZWOC4xNEwuMzkgNC4zVjEyek0uMTggMy45NmEuNC40IDAgMCAxIC4zOC0uMDJsNy42IDMuNzcgNy42MS0zLjc3YS40LjQgMCAwIDEgLjM1IDBsNy42NyAzLjg2YS40LjQgMCAwIDEgLjIxLjM0djcuNzFhLjQuNCAwIDAgMS0uMjEuMzVsLTcuNjcgMy44NmEuNC40IDAgMCAxLS41Ni0uMzV2LTcuMDlMOC4zNCAxNi4yYS40LjQgMCAwIDEtLjM1IDBMLjIyIDEyLjM1QS40LjQgMCAwIDEgMCAxMlY0LjI5YS40LjQgMCAwIDEgLjE4LS4zMyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type BuildkiteLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Buildkite, brand colour #14CC80. */
export function BuildkiteLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Buildkite", style, ...props }: BuildkiteLogoProps) {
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

export default BuildkiteLogo;
