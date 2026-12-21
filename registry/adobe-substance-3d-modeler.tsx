// Adobe Substance 3D Modeler logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MiA0MiI+PHRpdGxlPkFkb2JlIFN1YnN0YW5jZSAzRCBNb2RlbGVyPC90aXRsZT48cGF0aCBmaWxsPSIjMWUzMTAxIiBkPSJNMzQuNDcgMEg3LjUzQTcuNTMgNy41MyAwIDAgMCAwIDcuNTN2MjYuOTRBNy41MyA3LjUzIDAgMCAwIDcuNTMgNDJoMjYuOTRBNy41MyA3LjUzIDAgMCAwIDQyIDM0LjQ3VjcuNTNBNy41MyA3LjUzIDAgMCAwIDM0LjQ3IDAiLz48cGF0aCBmaWxsPSIjOTllODNmIiBkPSJtMTAuNSAxMS4xNSAyLjU3IDkuMjUgMi43Ny05LjI1aDYuMDRMMjMuMSAzMC41aC01LjE3bC0uMjYtNy4zNy0uMTgtNS41OEwxNC41NyAyOWgtMy40Nkw4LjUzIDE4LjE0cS0uMTIgMi41Mi0uMiA1bC0uMzUgNy4zN0gzLjEzTDQuNCAxMS4xNXptMTMuODQgMTEuOWMwLTUuMjYgMy45Mi03Ljg4IDgtNy44OC41NSAwIDEuMTMuMDUgMS40Ny4xMXYtNC43NGg1LjA2djE4Ljk5Yy0xLjIxLjYtMy42MSAxLjI0LTYuMjEgMS4yNC00LjQ1IDAtOC4zMi0yLjUxLTguMzItNy43Mm05LjQ3IDMuNXYtNy4wOGE0IDQgMCAwIDAtMS4zNi0uMmMtMS41OCAwLTMuMDYuOTItMy4wNiAzLjcgMCAyLjU0IDEuMzMgMy43IDMuMSAzLjcuNCAwIC45NS0uMDMgMS4zMi0uMTIiLz48L3N2Zz4K";

export type AdobeSubstance3dModelerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Adobe Substance 3D Modeler, brand colour #99E83F. */
export function AdobeSubstance3dModelerLogo({ size = 48, alt = "Adobe Substance 3D Modeler", style, ...props }: AdobeSubstance3dModelerLogoProps) {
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

export default AdobeSubstance3dModelerLogo;
