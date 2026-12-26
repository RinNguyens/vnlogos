// UR logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik05OS44IDE4OC43SDEyMlYyNjJjMCAyOSAxNyA0Mi41IDQ2LjggNDIuNXM0Ni0xMy41IDQ2LTQyLjV2LTczLjNoMjIuN1YyNjJjMCA0MS0yNS41IDYxLjMtNjguOCA2MS4zUzk5LjggMzAzIDk5LjggMjYyWm0xODIgMEgzNTFjMzcgMCA1OSAxNS4zIDU5IDQ0LjMgMCAyMy0xNCAzNy0zOCA0Mmw0MC41IDQ3SDM4NWwtNDQuNi00MnYtMjAuNWg3LjZjMjYgMCAzOS05LjUgMzktMjYgMC0xNy41LTEzLTI1LjctMzgtMjUuN2gtNDQuOFYzMjJoLTIyLjRaIi8+PC9zdmc+Cg==";

export type UrLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** UR, brand colour #000000. */
export function UrLogo({ size = 48, alt = "UR", style, ...props }: UrLogoProps) {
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

export default UrLogo;
