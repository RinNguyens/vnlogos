// AMP logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDVhZjAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBhMTIgMTIgMCAxIDEgMCAyNCAxMiAxMiAwIDAgMSAwLTI0bS0uOTIgMTkuMjggNS4wMy04LjM4YS40LjQgMCAwIDAgLjEtLjI3LjQ2LjQ2IDAgMCAwLS40NS0uNDVIMTIuOWwuOTItNS40N2gtLjkzbC01LjAyIDguMzdzLS4xLjE4LS4xLjI5YzAgLjI1LjIuNDUuNDYuNDVoMi44M2wtLjkgNS40NnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDEgMSAwIDI0IDEyIDEyIDAgMCAxIDAtMjRtLS45MiAxOS4yOCA1LjAzLTguMzhhLjQuNCAwIDAgMCAuMS0uMjcuNDYuNDYgMCAwIDAtLjQ1LS40NUgxMi45bC45Mi01LjQ3aC0uOTNsLTUuMDIgOC4zN3MtLjEuMTgtLjEuMjljMCAuMjUuMi40NS40Ni40NWgyLjgzbC0uOSA1LjQ2eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AmpLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AMP, brand colour #005AF0. */
export function AmpLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AMP", style, ...props }: AmpLogoProps) {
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

export default AmpLogo;
