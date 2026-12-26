// Upshift logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MDAgNjAwIj48cmVjdCB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCIgcng9IjEzMS4yNSIgZmlsbD0iIzAwRkY5NiIvPjxwYXRoIGQ9Ik00OTAsNTQwaC0xMzBjLTE2NS42OSwwLTMwMC0xMzQuMzEtMzAwLTMwMFYxMTBjMC0yNy42MSwyMi4zOS01MCw1MC01MGgzODBjMjcuNjEsMCw1MCwyMi4zOSw1MCw1MHYzODBjMCwyNy42MS0yMi4zOSw1MC01MCw1MFoiLz48L3N2Zz4=";

export type UpshiftLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Upshift, brand colour #00FF96. */
export function UpshiftLogo({ size = 48, alt = "Upshift", style, ...props }: UpshiftLogoProps) {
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

export default UpshiftLogo;
