// Celo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmNmZTUyIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBkPSJNNjIuOCA2Mi44Yy0uNC40LS40IDEyNCAwIDEyNC40czEyNCAuNCAxMjQuNCAwIC40LTQyLjUtLjEtNDNjLS4zLS40LTEuNi0uNC0xMC0uNGgtOS44bC0uNS41LTEuNiAyLjZhNDYgNDYgMCAwIDEtNDYuNyAyMy41QTQ2IDQ2IDAgMCAxIDgwIDExNmE0NiA0NiAwIDAgMSA1My45LTM2IDQ2IDQ2IDAgMCAxIDMxLjUgMjMuNGwxLjggMy4yIDkuOC4xYzcgMCAxMCAwIDEwLjItLjIuNC0uNC41LTQzLjIgMC00My43cy0xMjQtLjQtMTI0LjQgMCIvPjwvc3ZnPgo=";

export type CeloLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Celo, brand colour #FCFE52. */
export function CeloLogo({ size = 48, alt = "Celo", style, ...props }: CeloLogoProps) {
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

export default CeloLogo;
