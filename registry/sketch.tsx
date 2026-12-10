// Sketch logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMiI+PHBhdGggZmlsbD0iI2ZkYjMwMCIgZD0iTTEyOCAwIDU1Ljg1NSA3LjYyOCAwIDgyLjYwOGwxMjggMTQ5LjA1NEwyNTYgODIuNjA3IDIwMC4xNDYgNy42Mjh6Ii8+PHBhdGggZmlsbD0iI2ViNmMwMCIgZD0ibTAgODIuNjA4IDEyOCAxNDkuMDU0TDUxLjg0NiA4Mi42MDh6bTIwNC4xNTMgMEwxMjggMjMxLjY2MiAyNTYgODIuNjA4eiIvPjxwYXRoIGZpbGw9IiNmZGFkMDAiIGQ9Ik01MS44NDYgODIuNjA4IDEyOCAyMzEuNjYybDc2LjE1NC0xNDkuMDU0eiIvPjxwYXRoIGZpbGw9IiNmZGQyMzEiIGQ9Im01NS44NTUgNy42MjgtNC4wMSA3NC45OEwxMjggMHptMTQ4LjI5OCA3NC45OC00LjAwOC03NC45OEwxMjggMHoiLz48cGF0aCBmaWxsPSIjZmRhZDAwIiBkPSJNMjA0LjE1NCA4Mi42MDhIMjU2bC01NS44NTQtNzQuOTh6TTAgODIuNjA4aDUxLjg0Nmw0LjAwOS03NC45OHoiLz48cGF0aCBmaWxsPSIjZmVlZWI3IiBkPSJNMTI4IDAgNTEuODQ2IDgyLjYwN2gxNTIuMzA4eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTIgMS4yNSA2Ljc1IDYuNjM3VjJ6bTAgMC02LjA1IDdoMTIuMXptMCAwTDUuMjUgMnY1Ljg4N3pNNS4yNSAyIDAgOWw0LjQxNi0uNjh6TTAgOWwxMS45NTkgMTMuNzAzLjAwOC0uMDE0TDQuNDQzIDl6bTE4Ljc1LTcgLjgzNCA2LjMyTDI0IDl6TTI0IDloLTQuNTA2bC03LjUyMyAxMy42OS4wMjkuMDZ6TTEyIDIyLjc1bC0uMDMxLS4wNTctLjAwOC4wMTJ6TTUuNDM2IDlsNi41MzMgMTMuNjg2TDE4LjU2NCA5eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SketchLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Sketch, brand colour #F7B500. */
export function SketchLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Sketch", style, ...props }: SketchLogoProps) {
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

export default SketchLogo;
