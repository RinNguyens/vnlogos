// Substack logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZjY3MTkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIyLjUzOSA4LjI0MkgxLjQ2VjUuNDA2aDIxLjA4ek0xLjQ2IDEwLjgxMlYyNEwxMiAxOC4xMSAyMi41NCAyNFYxMC44MTJ6TTIyLjU0IDBIMS40NnYyLjgzNmgyMS4wOHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuNTM5IDguMjQySDEuNDZWNS40MDZoMjEuMDh6TTEuNDYgMTAuODEyVjI0TDEyIDE4LjExIDIyLjU0IDI0VjEwLjgxMnpNMjIuNTQgMEgxLjQ2djIuODM2aDIxLjA4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SubstackLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Substack, brand colour #FF6719. */
export function SubstackLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Substack", style, ...props }: SubstackLogoProps) {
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

export default SubstackLogo;
