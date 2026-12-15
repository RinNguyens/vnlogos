// Hexo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NSI+PHBhdGggZmlsbD0iIzBlODNjZCIgZD0iTTEyOCAwIC42IDczLjhWMjIxbDEyNy43IDczLjQgMTI3LjUtNzMuN1Y3My41eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik02OC4yIDIxMVY4My43TDc5LjkgNzcgOTEgODMuNGwuMSAyNiAuMiAyNi4xaDc0bC4yLTI2di0yNmwxMS4zLTYuNSAxMS40IDYuN1YyMTFsLTExLjMgNi4zLTExLjMtNi40LS4xLTI1LjktLjItMjUuOWgtNzRMOTEgMTg1djI2bC0xMS4zIDYuN3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDIgMCAxLjU5NiA2LjAybC0uMDIgMTJMMTEuOTc4IDI0bDEwLjQyNi02LjAyLjAyLTEyem00LjgyOCAxNy4xNC0uOTYuNTU4LS45NjktLjU3NFYxMi45OUg5LjA4MXY0LjE1bC0uOTYuNTU4LS45NjktLjU3NFY2Ljg1NGwuOTY0LS41NTIuOTY1LjU2M3Y0LjE0NWg1LjgzOFY2Ljg2bC45NjUtLjU1Mi45NjQuNTYzeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type HexoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Hexo, brand colour #0E83CD. */
export function HexoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Hexo", style, ...props }: HexoLogoProps) {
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

export default HexoLogo;
