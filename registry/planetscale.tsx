// PlanetScale logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlBsYW5ldFNjYWxlPC90aXRsZT48cGF0aCBkPSJNMjU2IDEyOGExMjggMTI4IDAgMCAxLTEyOCAxMjhaTTEyOCAwYzUyIDAgOTYuNyAzMSAxMTYuOCA3NS41TDc1LjUgMjQ0LjhBMTI4IDEyOCAwIDAgMSA1NC44IDIzM0wxNjAgMTI4aC0zMmwtOTAuNSA5MC41QTEyOCAxMjggMCAwIDEgMTI4IDAiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlBsYW5ldFNjYWxlPC90aXRsZT48cGF0aCBkPSJNMjU2IDEyOGExMjggMTI4IDAgMCAxLTEyOCAxMjhaTTEyOCAwYzUyIDAgOTYuNyAzMSAxMTYuOCA3NS41TDc1LjUgMjQ0LjhBMTI4IDEyOCAwIDAgMSA1NC44IDIzM0wxNjAgMTI4aC0zMmwtOTAuNSA5MC41QTEyOCAxMjggMCAwIDEgMTI4IDAiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAxMmExMiAxMiAwIDAgMSAyMi45NS00LjkyTDcuMDggMjIuOTVhMTIgMTIgMCAwIDEtMS45NC0xLjFMMTUgMTJoLTNsLTguNDggOC40OUExMiAxMiAwIDAgMSAwIDEybTEyIDEyIDEyLTEyYTEyIDEyIDAgMCAxLTEyIDEyIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type PlanetscaleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** PlanetScale, brand colour #000000. */
export function PlanetscaleLogo({ size = 48, variant = "icon", color = "currentColor", alt = "PlanetScale", style, ...props }: PlanetscaleLogoProps) {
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

export default PlanetscaleLogo;
