// Momentum logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMDI0NmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTk5LjYgNzUuMS0xNi44IDUwaC0zMC4ybDE2LjgtNTB6bS02OCA3NC44IDI1LjItNzQuOGgtMzAuMUwxMDEuNSAxNTB6bS0xOC03NC44LS45IDIuOS0zMi42IDk3LjNINDkuOWwyOC04My41YTYuNiA2LjYgMCAwIDAtNi4zLTguN0g0OS45di04eiIvPjwvc3ZnPgo=";

export type MomentumLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Momentum, brand colour #0246FF. */
export function MomentumLogo({ size = 48, alt = "Momentum", style, ...props }: MomentumLogoProps) {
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

export default MomentumLogo;
