// Arkham logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBkPSJtMTUuNiA3Mi4zIDM2LjIgMjYuMyAxMi41LTkuMS00My45LTMxLjl6bTIxLjYtNyAxNC42IDEwLjYgMTIuNS05LjFMNDIgNTAuNnpNNTUgNzguMmwxMi41IDkuMUwxMDMuNyA2MWwtNC44LTE0Ljd6bS0uMS0yMi43IDEyLjUgOS4xTDgyIDUzLjlsLTQuOC0xNC43ek0yNy4yIDM2LjggMjEuNiA1NGwxMi41IDkgOC41LTI2LjJ6TTEzLjggMTguNCAwIDYxbDEyLjUgOS4xIDE2LjctNTEuNnptMTkuMyAwLTQuOCAxNC43aDI3LjZsLTQuOC0xNC43em0yMS45IDAgOC42IDI2LjIgMTIuNS05LjEtNS42LTE3LjJ6TTE5LjguMSAxNSAxNC44aDU0LjNMNjQuNSAwem02NC0uMUg2OC40bDE2LjggNTEuNiAxMi41LTkuMXoiIHN0eWxlPSJmaWxsOiNmZmYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ3LjQgNTApc2NhbGUoMS41MTIyMikiLz48L3N2Zz4K";

export type ArkhamLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Arkham, brand colour #000000. */
export function ArkhamLogo({ size = 48, alt = "Arkham", style, ...props }: ArkhamLogoProps) {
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

export default ArkhamLogo;
