// Renzo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMGEwYTA5IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjM2VkOTIzIiBkPSJNOTYuOSA1OWE0MiA0MiAwIDAgMC0zNy40IDM0bC0uNiAyLjktLjEgMjYuM2MwIDI3LjYgMCAzMS4xIDEgMzUuN2E0MyA0MyAwIDAgMCAzMyAzMi41bDMgLjcgMjYuNi4xYzE3LjEgMCAyNy42IDAgMjkuNy0uMmE0MiA0MiAwIDAgMCAzOC4zLTMzLjdsLjctMy4yLjEtMjYuNWMuMS0zMiAwLTMzLjgtMi4zLTQwLjRhNDMgNDMgMCAwIDAtMzEuNy0yNy42bC0zLS43aC0yNy43em01Ny45IDE0LjRhMjggMjggMCAwIDEgMjAuNiAxOGMxLjggNS4yIDEuNyAzLjUgMS43IDMzLjMgMCAyNC42IDAgMjcuMS0uNCAyOS4yLTIgMTAtOSAxOC40LTE4IDIxLjUtNS4zIDEuOC0zLjUgMS43LTMzLjQgMS43LTIxLjYgMC0yNy4zIDAtMjguOC0uM2EyOCAyOCAwIDAgMS0yMy4yLTIyLjZjLS40LTIuMi0uNC0zLjgtLjQtMjkuMnMwLTI3IC40LTI5LjJhMjggMjggMCAwIDEgMjIuNS0yMi40YzMuNS0uNiAyLjUtLjYgMzAuNi0uNSAyNS4zIDAgMjYuMyAwIDI4LjMuNSIvPjxwYXRoIGZpbGw9IiNmNmY2ZjQiIGQ9Ik0xMjEgOTQuNnEtNiAyLjQtNy41IDguM2MtLjggMy0uOCA0MSAwIDQzLjhxMS4yIDQuNSA1IDdjNi40IDQuMiAxNC42IDEuNyAxOC4xLTUuN2wuOC0xLjZ2LTIwLjljLjEtMjIgLjEtMjIuMi0xLTI0LjdhMTIgMTIgMCAwIDAtMTUuMy02LjIiLz48L3N2Zz4K";

export type RenzoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Renzo, brand colour #0A0A09. */
export function RenzoLogo({ size = 48, alt = "Renzo", style, ...props }: RenzoLogoProps) {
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

export default RenzoLogo;
