// Cloudsmith logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyYTZmZTEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTI0IDEwLjY2N3YyLjY2N0wxMy4zMzMgMjRoLTIuNjY2TDAgMTMuMzM0di0yLjY2N0wxMC42NjcgMGgyLjY2NkwyNCAxMC42NjdabS0xMiA2Ljg2OWE1LjUzNSA1LjUzNSAwIDEgMCAwLTExLjA3IDUuNTM1IDUuNTM1IDAgMCAwIDAgMTEuMDdaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMTAuNjY3djIuNjY3TDEzLjMzMyAyNGgtMi42NjZMMCAxMy4zMzR2LTIuNjY3TDEwLjY2NyAwaDIuNjY2TDI0IDEwLjY2N1ptLTEyIDYuODY5YTUuNTM1IDUuNTM1IDAgMSAwIDAtMTEuMDcgNS41MzUgNS41MzUgMCAwIDAgMCAxMS4wN1oiLz48L3N2Zz4K\") center / contain no-repeat";

export type CloudsmithLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Cloudsmith, brand colour #2A6FE1. */
export function CloudsmithLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Cloudsmith", style, ...props }: CloudsmithLogoProps) {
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

export default CloudsmithLogo;
