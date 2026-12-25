// CNCF logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHJvbGU9ImltZyIgdmlld0JveD0iMTguMDEgMTkuMjYgMzUxIDM1MSI+PHRpdGxlPkNOQ0Y8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMDg2ZmYiIGQ9Ik03Mi44IDI1MC43aC00OHYxMTIuNkgxMzd2LTQ4LjRINzIuOHptMjQxLjMuNXY2My43aC02NC4zdjQ4LjRIMzYyVjI1MC43aC00OC41ek0yNC45IDEzOC42aDQ4LjVsLS41LS41Vjc0LjVoNjQuM1YyNkgyNC45ek0yNDkuOSAyNnY0OC40aDY0LjN2NjQuMmg0OFYyNnoiLz48cGF0aCBmaWxsPSIjOTNlYWZmIiBkPSJtMjQzLjUgMTM4LjYtNjQuMy02NC4yaDcwLjZWMjZIMTM3LjF2NDguNGw2NC4zIDY0LjJ6bS01Ny45IDExMi4xaC00Mi4ybDUzLjIgNTMuMiAxMC41IDExSDEzN3Y0OC40aDExMi44di00OWwtMzIuMS0zMS42em0xMjguNS0xMTIuMXY3MEwzMDMgMTk3LjVsLTUzLjItNTMuMlYxODdsMzEuNiAzMS42IDMyLjEgMzIuMUgzNjJWMTM4LjZ6bS0xNzcgNjMuNy02My44LTYzLjdIMjQuOXYxMTJoNDh2LTcwbDY0LjMgNjQuMnYtNDIuNXoiLz48L3N2Zz4K";

export type CncfLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** CNCF, brand colour #0086FF. */
export function CncfLogo({ size = 48, alt = "CNCF", style, ...props }: CncfLogoProps) {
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

export default CncfLogo;
