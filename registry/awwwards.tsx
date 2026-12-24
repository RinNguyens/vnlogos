// Awwwards logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjQ5IDQuNSAyNC45NyAxNSI+PHRpdGxlPkF3d3dhcmRzPC90aXRsZT48cGF0aCBkPSJtMTkuNzIgNC45OC00LjQ0IDEzLjg2aC0zLjAybC0yLjQtOC45Ny0yLjQgOS4wMkg0LjQ0TDAgNS4wM2gzLjQ3bDIuNDggOS41IDIuMzYtOS41aDMuMTVsMi4zNSA5LjUgMi41LTkuNXptMS45NyA5LjQyYzEuMzMgMCAyLjMxLjk4IDIuMzEgMi4zMXMtLjk4IDIuMy0yLjMxIDIuM2EyLjI0IDIuMjQgMCAwIDEtMi4zMS0yLjMgMi4yNyAyLjI3IDAgMCAxIDIuMy0yLjMxIi8+PC9zdmc+Cg==";

export type AwwwardsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Awwwards, brand colour #000000. */
export function AwwwardsLogo({ size = 48, alt = "Awwwards", style, ...props }: AwwwardsLogoProps) {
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

export default AwwwardsLogo;
