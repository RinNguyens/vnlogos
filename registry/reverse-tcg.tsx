// RE:VERSE logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iIzE4MTgxOCIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im03MSAxOTQuOCAxODMuNSAxODhoLTY5LjFsLTExNC41LTExNnptMTk1LjIgMTQyLjhoMTI2LjZsNTIuNiA0NS4xSDMwMy44em0wLTk5LjFoMTI2LjZsNTIuNiA0Mi4ySDMwMy44em0wLTEwMC41aDEyNi42bDUyLjYgNDMuN0gzMDMuOHptLTE5OS42LS44czEyNC43LTMyLjcgMTczLjUgMzQuMS0zMC4yIDEwOC0zMC4yIDEwOHoiLz48L3N2Zz4K";

export type ReverseTcgLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** RE:VERSE, brand colour #181818. */
export function ReverseTcgLogo({ size = 48, alt = "RE:VERSE", style, ...props }: ReverseTcgLogoProps) {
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

export default ReverseTcgLogo;
