// TOML logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPnRvbWw8L3RpdGxlPjxwYXRoIGZpbGw9IiM5YzQyMjEiIGQ9Ik0xOTguNDcyIDB2MjguNzY0aDI1Ljg4OHYxOTguNDcyaC0yNS44ODhWMjU2SDI1NlYweiIvPjxwYXRoIGQ9Ik02NC43MiA4My40MTZ2LTMxLjY0aDEyNi41NnYzMS42NGgtNDcuNDZ2MTM4LjA2N2gtMzEuNjRWODMuNDE2eiIvPjxwYXRoIGZpbGw9IiM5YzQyMjEiIGQ9Ik01Ny41MjggMHYyOC43NjRIMzEuNjR2MTk4LjQ3MmgyNS44ODhWMjU2SDBWMHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPnRvbWw8L3RpdGxlPjxwYXRoIGZpbGw9IiM5YzQyMjEiIGQ9Ik0xOTguNDcyIDB2MjguNzY0aDI1Ljg4OHYxOTguNDcyaC0yNS44ODhWMjU2SDI1NlYweiIvPjxwYXRoIGQ9Ik02NC43MiA4My40MTZ2LTMxLjY0aDEyNi41NnYzMS42NGgtNDcuNDZ2MTM4LjA2N2gtMzEuNjRWODMuNDE2eiIvPjxwYXRoIGZpbGw9IiM5YzQyMjEiIGQ9Ik01Ny41MjggMHYyOC43NjRIMzEuNjR2MTk4LjQ3MmgyNS44ODhWMjU2SDBWMHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjAxNCAwaDUuMzR2Mi42NTJIMi44ODh2MTguNjgxaDIuNDY4VjI0SC4wMTV6bTE3LjYyMiA1LjA0OXYyLjc4aC00LjI3NHYxMi45MzVoLTMuMDA4VjcuODNINi4wNTlWNS4wNXpNMjMuOTg2IDI0aC01LjM0di0yLjY1MmgyLjQ2N1YyLjY2N2gtMi40NjhWMGg1LjM0djI0WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type TomlLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** TOML, brand colour #9C4121. */
export function TomlLogo({ size = 48, variant = "icon", color = "currentColor", alt = "TOML", style, ...props }: TomlLogoProps) {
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

export default TomlLogo;
