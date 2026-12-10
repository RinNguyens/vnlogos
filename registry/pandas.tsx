// pandas logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDQwOCI+PHRpdGxlPnBhbmRhczwvdGl0bGU+PHBhdGggZmlsbD0iIzEzMDc1NCIgZD0iTTcxLjQ3OCAyNC4wNzJoNDQuNTA0djkyLjQxSDcxLjQ3OHptMCAxODkuODI1aDQ0LjUwNHY5Mi40MDlINzEuNDc4ek0wIDEwMC4wNTdoNDQuNTA1djMwNy4xNzVIMHptMTQxLjQ5NiAxOTAuMDg0SDE4NnY5Mi40MDloLTQ0LjUwNHptMC0xODkuOTczSDE4NnY5Mi40MWgtNDQuNTA0ek0yMTEuNDk2IDBIMjU2djMwNy4xNzRoLTQ0LjUwNXoiLz48cGF0aCBmaWxsPSIjZmZjYTAwIiBkPSJNNzEuNDc4IDE0My40NTRoNDQuNTA1djQzLjZINzEuNDc4eiIvPjxwYXRoIGZpbGw9IiNlNzA0ODgiIGQ9Ik0xNDEuNDk2IDIxOS41NWg0NC41MDV2NDMuNmgtNDQuNTA1eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDQwOCI+PHRpdGxlPnBhbmRhczwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTcxLjQ3OCAyNC4wNzJoNDQuNTA0djkyLjQxSDcxLjQ3OHptMCAxODkuODI1aDQ0LjUwNHY5Mi40MDlINzEuNDc4ek0wIDEwMC4wNTdoNDQuNTA1djMwNy4xNzVIMHptMTQxLjQ5NiAxOTAuMDg0SDE4NnY5Mi40MDloLTQ0LjUwNHptMC0xODkuOTczSDE4NnY5Mi40MWgtNDQuNTA0ek0yMTEuNDk2IDBIMjU2djMwNy4xNzRoLTQ0LjUwNXoiLz48cGF0aCBmaWxsPSIjZmZjYTAwIiBkPSJNNzEuNDc4IDE0My40NTRoNDQuNTA1djQzLjZINzEuNDc4eiIvPjxwYXRoIGZpbGw9IiNlNzA0ODgiIGQ9Ik0xNDEuNDk2IDIxOS41NWg0NC41MDV2NDMuNmgtNDQuNTA1eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuOTIyIDBoMi42MjN2MTguMTA0aC0yLjYyM3ptLTQuMTI2IDEyLjk0aDIuNjIzdjIuNTdoLTIuNjIzem0wLTcuMDM3aDIuNjIzdjUuNDQ2aC0yLjYyM3ptMCAxMS4xOTdoMi42MjN2NS40NDZoLTIuNjIzek00LjQ1NiA1Ljg5NmgyLjYyMlYyNEg0LjQ1NXptNC4yMTMgMi41NTloMi42MjN2Mi41N0g4LjY3em0wIDQuMTUxaDIuNjIzdjUuNDQ3SDguNjd6bTAtMTEuMTg3aDIuNjIzdjUuNDQ2SDguNjdaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type PandasLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** pandas, brand colour #150458. */
export function PandasLogo({ size = 48, variant = "icon", color = "currentColor", alt = "pandas", style, ...props }: PandasLogoProps) {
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

export default PandasLogo;
