// Monorail logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIgZmlsbD0iIzAxMDcwRSIvPjxwYXRoIGZpbGw9IiNGMTVFMjciIGQ9Ik0zMTcuNiAyNjdMMzM3LjYgOTkuNjAwQTEyIDEyIDAgMCAxIDM0OS41IDg5SDQyNC40TDQwNC40IDI1Ni40MDBBMTIgMTIgMCAwIDEgMzkyLjUwMCAyNjdaTTk3LjggMzI0LjRMMTE4IDE1NC40MDBBMTIgMTIgMCAwIDEgMTI5LjkwMCAxNDMuOEgyMDQuNzAwTDE4NC41MDAgMzEzLjgwMEExMiAxMiAwIDAgMSAxNzIuNjAwIDMyNC40MDBaTTE5Mi44IDQyMi45MDBMMjEyLjkwMCAyNTUuNjAwQTEyIDEyIDAgMCAxIDIyNC44MDAgMjQ1SDI5OS42MDBMMjc5LjUwMCA0MTIuMzAwQTEyIDEyIDAgMCAxIDI2Ny42MDAgNDIyLjkwMFoiLz48L3N2Zz4=";

export type MonorailLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Monorail, brand colour #F15E27. */
export function MonorailLogo({ size = 48, alt = "Monorail", style, ...props }: MonorailLogoProps) {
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

export default MonorailLogo;
