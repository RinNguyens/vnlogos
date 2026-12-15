// Unity logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MyI+PHBhdGggZmlsbD0iIzIyMmMzNyIgZD0iTTE2Ni45IDEzMS4yIDIxMi44IDUybDIyLjIgNzkuMi0yMi4yIDc5LjN6bS0yMi40IDEzIDQ2IDc5LjItODAtMjAuNUw1Mi42IDE0NHpNMTkwLjQgMzlsLTQ1LjkgNzkuM0g1Mi43bDU3LjctNTguOHptNjUuNSA2NS4yTDIyOCAwIDEyMy40IDI4bC0xNS41IDI3LjItMzEuNC0uMkwwIDEzMS4ybDc2LjUgNzYuMyAzMS40LS4yIDE1LjUgMjcuMkwyMjggMjYyLjRsMjgtMTA0LjItMTUuOS0yN3oiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MyI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE2Ni45IDEzMS4yIDIxMi44IDUybDIyLjIgNzkuMi0yMi4yIDc5LjN6bS0yMi40IDEzIDQ2IDc5LjItODAtMjAuNUw1Mi42IDE0NHpNMTkwLjQgMzlsLTQ1LjkgNzkuM0g1Mi43bDU3LjctNTguOHptNjUuNSA2NS4yTDIyOCAwIDEyMy40IDI4bC0xNS41IDI3LjItMzEuNC0uMkwwIDEzMS4ybDc2LjUgNzYuMyAzMS40LS4yIDE1LjUgMjcuMkwyMjggMjYyLjRsMjgtMTA0LjItMTUuOS0yN3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTIuOTMgNC4zIDMuOCAyLjE5Yy4xMy4wNy4xNC4yOSAwIC4zNkwxMi4yIDkuNDZhLjQuNCAwIDAgMS0uNDIgMGwtNC41Mi0yLjZjLS4xMy0uMDgtLjE0LS4zIDAtLjM3bDMuOC0yLjJWMGwtOS43IDUuNnYxMS4ybDMuNzItMi4xNXYtNC4zOWMwLS4xNi4xOC0uMjcuMzItLjE4bDQuNTIgMi42YS40LjQgMCAwIDEgLjIxLjM3djUuMjJjMCAuMTUtLjE4LjI2LS4zMi4xOGwtMy44LTIuMkwyLjMgMTguNCAxMiAyNGw5LjctNS42LTMuNzItMi4xNC0zLjggMi4xOWMtLjE0LjA4LS4zMi0uMDItLjMyLS4xOHYtNS4yMmMwLS4xNS4wOS0uMy4yMS0uMzZsNC41Mi0yLjYxYy4xMy0uMDguMzIuMDIuMzIuMTh2NC4zOWwzLjcxIDIuMTRWNS42TDEyLjkzIDBaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type UnityLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Unity, brand colour #FFFFFF. */
export function UnityLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Unity", style, ...props }: UnityLogoProps) {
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

export default UnityLogo;
