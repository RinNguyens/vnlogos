// Bulma logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM3MyI+PHBhdGggZmlsbD0iIzAwZDFiMiIgZD0iTTAgMjU2IDIzLjI3MyA5My4wOSAxMTYuMzYzIDBsMTE2LjM2NCAxMTYuMzY0LTY5LjgxOCA2OS44MThMMjU2IDI3OS4yNzJsLTEzOS42MzYgOTMuMDkyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTEuMjUgMC02IDYtMS41IDEwLjUgNy41IDcuNSA5LTYtNi02IDQuNS00LjV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type BulmaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bulma, brand colour #00D1B2. */
export function BulmaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bulma", style, ...props }: BulmaLogoProps) {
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

export default BulmaLogo;
