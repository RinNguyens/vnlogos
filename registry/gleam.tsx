// Gleam logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2YzNmEyMiIgZD0iTTI1NiA3NXYxMDZsLTMuNC40LTEyMy40LTUxLjktMS4yLTEuNXoiLz48cGF0aCBmaWxsPSIjZjM4NTJmIiBkPSJtMjU2IDE4MS03NSA3NS0xLjEtLjktNTIuMy0xMjMuNi40LTMuNXoiLz48cGF0aCBmaWxsPSIjZjJjMzJlIiBkPSJtMTI4IDEyOC0yLjggMi01MC43IDEyMy44LjUgMi4yaDEwNnoiLz48cGF0aCBmaWxsPSIjY2JkYzM4IiBkPSJtMCAxODEgMy4yLTIuNCAxMjItNTEgMi44LjQtNTMgMTI4eiIvPjxwYXRoIGZpbGw9IiNiNWQ2NmQiIGQ9Im0wIDc1IDMuMi0uMiAxMjMgNTAuNCAxLjggMi44TDAgMTgxeiIvPjxwYXRoIGZpbGw9IiM2OWM1ZTUiIGQ9Ik03NSAwIDAgNzVsMTI4IDUzIC4yLTMuM0w4MC41IDN6Ii8+PHBhdGggZmlsbD0iIzZkOWZkNSIgZD0iTTc1IDBoMTA2bC01MyAxMjh6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjU2IDc1djEwNmwtMy40LjQtMTIzLjQtNTEuOS0xLjItMS41eiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTI1NiAxODEtNzUgNzUtMS4xLS45LTUyLjMtMTIzLjYuNC0zLjV6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTI4IDEyOC0yLjggMi01MC43IDEyMy44LjUgMi4yaDEwNnoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0wIDE4MSAzLjItMi40IDEyMi01MSAyLjguNC01MyAxMjh6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMCA3NSAzLjItLjIgMTIzIDUwLjQgMS44IDIuOEwwIDE4MXoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik03NSAwIDAgNzVsMTI4IDUzIC4yLTMuM0w4MC41IDN6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNzUgMGgxMDZsLTUzIDEyOHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type GleamLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Gleam, brand colour #F36A22. */
export function GleamLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Gleam", style, ...props }: GleamLogoProps) {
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

export default GleamLogo;
