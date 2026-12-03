// StackBlitz logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM2OCI+PHRpdGxlPlN0YWNrQmxpdHo8L3RpdGxlPjxwYXRoIGZpbGw9IiM0OWEyZjgiIGQ9Ik0xMDkuNTg2IDIxNy4wMTNIMEwyMDAuMzQgMGwtNTMuOTI2IDE1MC4yMzNIMjU2TDU1LjY0NSAzNjcuMjQ2bDUzLjkyNy0xNTAuMjMzeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTAuNzk3IDE0LjE4MkgzLjYzNUwxNi43MjggMGwtMy41MjUgOS44MThoNy4xNjJMNy4yNzIgMjRsMy41MjQtOS44MThaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type StackblitzLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** StackBlitz, brand colour #1269D3. */
export function StackblitzLogo({ size = 48, variant = "icon", color = "currentColor", alt = "StackBlitz", style, ...props }: StackblitzLogoProps) {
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

export default StackblitzLogo;
