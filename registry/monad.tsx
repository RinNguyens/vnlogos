// Monad logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9Im1vbmFkLWMiPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiIGZpbGw9IiM2ZTU0ZmYiLz48ZyBjbGlwLXBhdGg9InVybCgjbW9uYWQtYykiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMjAuMyA0Ny42Yy01LjIgMS40LTEzIDUuNC0xOC4yIDkuMWwtMi43IDJBMTg4IDE4OCAwIDAgMCA1My42IDEwN2MtNy45IDEzLTguNSAxOS41LTIuOSAzMC43IDEwLjYgMjEuNCA0MS40IDUxLjkgNjIuNCA2MiA4LjYgNCAxMy41IDQuMyAyMS4yIDEuMiAyMC41LTguMyA1NC00MC44IDY1LjEtNjMuMSA0LjUtOS4yIDQuOS0xNCAxLjYtMjIuMi02LjgtMTYuOC0zMS40LTQ0LjItNTMuMi01OS0xMi4xLTguMi0yMC41LTExLTI3LjYtOW0xOCAzMy4yYzkuMiA0LjcgMzAuNCA0MC43IDMxLjYgNTMuOS4yIDEuNi4xIDEuOS0uNSAzLjItNC40IDkuNS00Mi43IDMxLjgtNTQuNyAzMS44LTIuNSAwLTMuNy0uNy03LTQtMTEuNC0xMS40LTI3LjQtNDEuMy0yNy40LTUxLjEgMC0yLjQuNy0zLjcgNC4yLTcuMWExMjggMTI4IDAgMCAxIDMwLjgtMjAuMnExOC05IDIzLTYuNSIvPjwvZz48L3N2Zz4K";

export type MonadLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Monad, brand colour #6E54FF. */
export function MonadLogo({ size = 48, alt = "Monad", style, ...props }: MonadLogoProps) {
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

export default MonadLogo;
