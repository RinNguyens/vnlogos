// Solayer logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMDg0ZDNlIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtNjUuNCA2NS42LS4xIDU5Ljd2NTkuM2gxMTkuM3YtMjRsLTQ4LjItLjEtNDguMy0uMS0uMS00Ny41LS4xLTQ3LjUtMTEuMi0uMWMtOC45IDAtMTEuMiAwLTExLjMuM200NS43IDB2MjMuOGg3My41di0yNGwtMzYuNy0uMWE1NDUgNTQ1IDAgMCAwLTM2LjguM20wIDQ3LjV2MjRoNzMuNWwuMS0xMS44YzAtOC41IDAtMTItLjItMTIuMi0uNC0uNS03My4yLS41LTczLjQgMCIvPjwvc3ZnPgo=";

export type SolayerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Solayer, brand colour #084D3E. */
export function SolayerLogo({ size = 48, alt = "Solayer", style, ...props }: SolayerLogoProps) {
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

export default SolayerLogo;
