// Aztec logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMmUwNzAwIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZDRmZjI5IiBkPSJNODAgODBhMTIzNyAxMjM3IDAgMCAwLTQ0LjUgNDVjMCAxIDg4LjYgODkuNSA4OS41IDg5LjVzODkuNS04OC42IDg5LjUtODkuNS04OC42LTg5LjUtODkuNS04OS41Yy0uNSAwLTkuNyA5LTQ1IDQ0LjVtNzguOCAxMS40QzE3NyAxMDkuNyAxOTIgMTI0LjggMTkyIDEyNWMwIC42LTY2LjQgNjYuOS02NyA2Ni45LS43IDAtNjctNjYuNC02Ny02NyAuMi0uNyA2Ni42LTY3IDY3LTY2LjkuMy4xIDE1LjUgMTUgMzMuOCAzMy40bS01Ni40IDExQTM2NyAzNjcgMCAwIDAgODAuNSAxMjVjMCAxIDQzLjYgNDQuNSA0NC41IDQ0LjUgMSAwIDQ0LjUtNDMuNiA0NC41LTQ0LjUgMC0xLTQzLjYtNDQuNS00NC41LTQ0LjUtLjUgMC01LjIgNC41LTIyLjYgMjJtMzMuOCAxMS4zYzYuNyA2LjggMTAuNyAxMSAxMC43IDExLjMgMCAuNi0yMS4zIDIyLTIxLjkgMjJzLTIxLjktMjEuNC0yMS45LTIyIDIxLjMtMjIgMjEuOS0yMmMuMiAwIDUuMyA0LjggMTEuMiAxMC44Ii8+PC9zdmc+Cg==";

export type AztecLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Aztec, brand colour #D4FF29. */
export function AztecLogo({ size = 48, alt = "Aztec", style, ...props }: AztecLogoProps) {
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

export default AztecLogo;
