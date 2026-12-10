// ElevenLabs logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDQxNiI+PHRpdGxlPkVsZXZlbkxhYnM8L3RpdGxlPjxwYXRoIGQ9Ik0xNzAuNjY3IDBIMjU2djQxNS4yODloLTg1LjMzM3pNMCAwaDg1LjMzM3Y0MTUuMjg5SDB6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDQxNiI+PHRpdGxlPkVsZXZlbkxhYnM8L3RpdGxlPjxwYXRoIGQ9Ik0xNzAuNjY3IDBIMjU2djQxNS4yODloLTg1LjMzM3pNMCAwaDg1LjMzM3Y0MTUuMjg5SDB6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNC42MDQgMHYyNGg0LjkzMVYwem05Ljg2IDB2MjRoNC45MzNWMHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type ElevenlabsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** ElevenLabs, brand colour #000000. */
export function ElevenlabsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "ElevenLabs", style, ...props }: ElevenlabsLogoProps) {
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

export default ElevenlabsLogo;
