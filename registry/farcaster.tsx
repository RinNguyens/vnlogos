// Farcaster logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIgZmlsbD0iIzZBM0NGRiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMDYgMTI0LjVINDA2VjE2MEgzNzAuNVYxOTUuNUg0MDZWMzg3LjVIMzQ2LjRMMzE1LjggMjQyLjhDMzA5LjggMjE0LjkgMjg0LjYgMTk1LjIgMjU2IDE5NS4yUzIwMi4yIDIxNC45IDE5Ni4yIDI0Mi44TDE2NS42IDM4Ny41SDEwNlYxOTUuNUgxNDEuNVYxNjBIMTA2WiIvPjwvc3ZnPg==";

export type FarcasterLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Farcaster, brand colour #6A3CFF. */
export function FarcasterLogo({ size = 48, alt = "Farcaster", style, ...props }: FarcasterLogoProps) {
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

export default FarcasterLogo;
