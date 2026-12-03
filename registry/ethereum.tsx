// Ethereum logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDQxNyI+PHBhdGggZmlsbD0iIzM0MzQzNCIgZD0ibTEyNy45NjEgMC0yLjc5NSA5LjV2Mjc1LjY2OGwyLjc5NSAyLjc5IDEyNy45NjItNzUuNjM4eiIvPjxwYXRoIGZpbGw9IiM4YzhjOGMiIGQ9Ik0xMjcuOTYyIDAgMCAyMTIuMzJsMTI3Ljk2MiA3NS42MzlWMTU0LjE1OHoiLz48cGF0aCBmaWxsPSIjM2MzYzNiIiBkPSJtMTI3Ljk2MSAzMTIuMTg3LTEuNTc1IDEuOTJ2OTguMTk5bDEuNTc1IDQuNkwyNTYgMjM2LjU4N3oiLz48cGF0aCBmaWxsPSIjOGM4YzhjIiBkPSJNMTI3Ljk2MiA0MTYuOTA1di0xMDQuNzJMMCAyMzYuNTg1eiIvPjxwYXRoIGZpbGw9IiMxNDE0MTQiIGQ9Im0xMjcuOTYxIDI4Ny45NTggMTI3Ljk2LTc1LjYzNy0xMjcuOTYtNTguMTYyeiIvPjxwYXRoIGZpbGw9IiMzOTM5MzkiIGQ9Im0wIDIxMi4zMiAxMjcuOTYgNzUuNjM4di0xMzMuOHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDQxNyI+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0ibTEyNy45NjEgMC0yLjc5NSA5LjV2Mjc1LjY2OGwyLjc5NSAyLjc5IDEyNy45NjItNzUuNjM4eiIvPjxwYXRoIGZpbGw9IiM4YzhjOGMiIGQ9Ik0xMjcuOTYyIDAgMCAyMTIuMzJsMTI3Ljk2MiA3NS42MzlWMTU0LjE1OHoiLz48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJtMTI3Ljk2MSAzMTIuMTg3LTEuNTc1IDEuOTJ2OTguMTk5bDEuNTc1IDQuNkwyNTYgMjM2LjU4N3oiLz48cGF0aCBmaWxsPSIjOGM4YzhjIiBkPSJNMTI3Ljk2MiA0MTYuOTA1di0xMDQuNzJMMCAyMzYuNTg1eiIvPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Im0xMjcuOTYxIDI4Ny45NTggMTI3Ljk2LTc1LjYzNy0xMjcuOTYtNTguMTYyeiIvPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Im0wIDIxMi4zMiAxMjcuOTYgNzUuNjM4di0xMzMuOHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOTQ0IDE3Ljk3IDQuNTggMTMuNjIgMTEuOTQzIDI0bDcuMzctMTAuMzgtNy4zNzIgNC4zNXpNMTIuMDU2IDAgNC42OSAxMi4yMjNsNy4zNjUgNC4zNTQgNy4zNjUtNC4zNXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type EthereumLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Ethereum, brand colour #3C3C3D. */
export function EthereumLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Ethereum", style, ...props }: EthereumLogoProps) {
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

export default EthereumLogo;
