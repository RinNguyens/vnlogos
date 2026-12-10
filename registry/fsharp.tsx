// F# logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0MyI+PHBhdGggZmlsbD0iIzM3OGJiYSIgZD0iTTAgMTIxLjQ5MiAxMjEuNDkyIDB2NjAuNzQ2bC02MC43NDYgNjAuNzQ2IDYwLjc0NiA2MC43NDV2NjAuNzQ2eiIvPjxwYXRoIGZpbGw9IiMzNzhiYmEiIGQ9Im03OC4xMDIgMTIxLjQ5MiA0My4zOS00My4zOXY4Ni43OHoiLz48cGF0aCBmaWxsPSIjMzBiOWRiIiBkPSJNMjU2IDEyMS40OTIgMTMwLjE3IDB2NjAuNzQ2bDYwLjc0NSA2MC43NDYtNjAuNzQ2IDYwLjc0NXY2MC43NDZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAxMiAxMS4zOS42MXY1LjY5NUw1LjY5NSAxMmw1LjY5NSA1LjY5NXY1LjY5NXptNy4zMjIgMCA0LjA2OC00LjA2OHY4LjEzNnpNMjQgMTIgMTIuMjAzLjYxdjUuNjk1TDE3Ljg5OCAxMmwtNS42OTUgNS42OTV2NS42OTV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type FsharpLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** F#, brand colour #378BBA. */
export function FsharpLogo({ size = 48, variant = "icon", color = "currentColor", alt = "F#", style, ...props }: FsharpLogoProps) {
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

export default FsharpLogo;
