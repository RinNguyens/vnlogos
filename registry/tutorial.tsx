// Tutorial logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmVhZTAwIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBkPSJNNzguNiA2OWEzMjUgMzI1IDAgMCAwLTQuNyAyMC43Yy0uMS4yLTQuNy4zLTIxLjYuMy0yMi45IDAtMjMuMiAwLTE5LjUgMS4ybDguNiAyLjggMjAuMiA2LjZMODQgMTA4YzEzIDQuMyAxMS44IDQgMTIuMiAzLjYuMi0uMi45LTIuMiAxLjUtNC41IDEuNy02LjMgNC40LTE1LjUgNC42LTE1LjguMS0uMiAyNC0uMyAyNC4xIDAgLjEuMS0uOCA2LjEtMiAxMy40bC01LjQgMzIuNC0zLjQgMjAuNi0uNSAyLjgtLjUgM2MtMiAxMS4zLTUuMyAzMi01LjIgMzIuMi4yLjMgMiAuNCAxMy4yLjRoMTNsLjItLjZjLjItLjYuNy0zLjIgNi0zNWwzLjYtMjIgLjQtMi45LjYtMyAzLjUtMjEuNSAzLjMtMTkuOWgxOS4zYTE3NSAxNzUgMCAwIDAgMTkuNS0uNCAzMTYgMzE2IDAgMCAwIDMuNy0yMS43Yy0uMi0uNC0xMTYuNy0uMy0xMTcgMCIvPjwvc3ZnPgo=";

export type TutorialLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Tutorial, brand colour #FEAE00. */
export function TutorialLogo({ size = 48, alt = "Tutorial", style, ...props }: TutorialLogoProps) {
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

export default TutorialLogo;
