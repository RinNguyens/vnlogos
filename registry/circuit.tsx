// Circuit logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIgZmlsbD0iI0ZGRTcyOSIvPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Ik04MS45IDI1NkwxNjkgMTA1LjJMMzQzIDEwNS4yTDQzMC4xIDI1NkwzNDMgNDA2LjhMMTY5IDQwNi44Wk0yNTYgMTQ4LjVMMTYzIDIwMi4yTDE2MyAzMDkuOEwyNTYgMzYzLjVMMzQ5IDMwOS44TDM0OSAyMDIuMloiLz48L3N2Zz4=";

export type CircuitLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Circuit, brand colour #FFE729. */
export function CircuitLogo({ size = 48, alt = "Circuit", style, ...props }: CircuitLogoProps) {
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

export default CircuitLogo;
