// Buildkite logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE3MSI+PHBhdGggZmlsbD0iIzMwZjJhMiIgZD0ibTAgMCA4NS4zMzMgNDEuODEzdjg1LjMzNEwwIDg1LjMzM3ptMTcxLjUyIDBMMjU2IDQxLjgxM2wtODQuNDggNDMuNTJ6Ii8+PHBhdGggZmlsbD0iIzE0Y2M4MCIgZD0iTTE3MS41MiAwIDg1LjMzMyA0MS44MTN2ODUuMzM0bDg2LjE4Ny00MS44MTR6TTI1NiA0MS44MTNsLTg0LjQ4IDQzLjUydjg1LjMzNGw4NC40OC00My41MnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjMuNjEzIDguMTQzLTcuNjY4LTMuODU2djcuNzEyek04LjE2NiAxNS44NTdWOC4xNDNMLjM4NyA0LjI4N1YxMmw3Ljc4IDMuODU3ek0uMTgzIDMuOTU4YS4zOC4zOCAwIDAgMSAuMzc3LS4wMTdsNy42MDYgMy43NzEgNy42MDctMy43NzFhLjM5LjM5IDAgMCAxIC4zNDYgMGw3LjY2OCAzLjg1N2EuMzkuMzkgMCAwIDEgLjIxMy4zNDV2Ny43MWEuMzkuMzkgMCAwIDEtLjIxMy4zNDZsLTcuNjY4IDMuODZhLjM5LjM5IDAgMCAxLS41NjItLjM0NXYtNy4wOWwtNy4yMTkgMy41OGEuNC40IDAgMCAxLS4zNDQgMEwuMjE1IDEyLjM0NkEuMzkuMzkgMCAwIDEgMCAxMlY0LjI4N2EuMzkuMzkgMCAwIDEgLjE4My0uMzI5Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
