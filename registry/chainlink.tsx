// Chainlink logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzNzViZDIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDAgOS43OTggMS4yNjZsLTYgMy40NjhMMS41OTYgNnYxMmwyLjIwMiAxLjI2NiA2LjA1NSAzLjQ2OEwxMi4wNTUgMjRsMi4yMDItMS4yNjYgNS45NDUtMy40NjhMMjIuNDA0IDE4VjZsLTIuMjAyLTEuMjY2LTYtMy40Njh6TTYgMTUuNDY4VjguNTMybDYtMy40NjggNiAzLjQ2OHY2LjkzNmwtNiAzLjQ2OHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMCA5Ljc5OCAxLjI2NmwtNiAzLjQ2OEwxLjU5NiA2djEybDIuMjAyIDEuMjY2IDYuMDU1IDMuNDY4TDEyLjA1NSAyNGwyLjIwMi0xLjI2NiA1Ljk0NS0zLjQ2OEwyMi40MDQgMThWNmwtMi4yMDItMS4yNjYtNi0zLjQ2OHpNNiAxNS40NjhWOC41MzJsNi0zLjQ2OCA2IDMuNDY4djYuOTM2bC02IDMuNDY4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ChainlinkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Chainlink, brand colour #375BD2. */
export function ChainlinkLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Chainlink", style, ...props }: ChainlinkLogoProps) {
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

export default ChainlinkLogo;
