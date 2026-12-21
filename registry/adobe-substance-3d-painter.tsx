// Adobe Substance 3D Painter logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MiA0MiI+PHRpdGxlPkFkb2JlIFN1YnN0YW5jZSAzRCBQYWludGVyPC90aXRsZT48cGF0aCBmaWxsPSIjMWUzMTAxIiBkPSJNMzQuNDcgMEg3LjUzQTcuNTMgNy41MyAwIDAgMCAwIDcuNTN2MjYuOTRBNy41MyA3LjUzIDAgMCAwIDcuNTMgNDJoMjYuOTRBNy41MyA3LjUzIDAgMCAwIDQyIDM0LjQ3VjcuNTNBNy41MyA3LjUzIDAgMCAwIDM0LjQ3IDAiLz48cGF0aCBmaWxsPSIjOTllODNmIiBkPSJNMTUuMzggMTEuMTVjNS41IDAgOC41OCAyLjU3IDguNTggNi44OCAwIDUuMDItNC4xOSA3LjA1LTguMTIgNy4wNWgtMi42NnY1LjQzSDcuODFWMTEuMTV6bS0yLjIgNC42djQuNzNoMi4zN2MxLjY1IDAgMi44LS42NiAyLjgtMi4zNCAwLTEuNTMtLjk4LTIuNC0yLjY4LTIuNHptMTguNzYtLjE4aDIuNzd2NC4wMmgtMi43N3Y1LjE0YzAgMS4zOS41NyAxLjkgMS41NiAxLjkuMzEgMCAuNzgtLjA1IDEuMjEtLjJsLjAzIDRjLS42NC4yMi0xLjMzLjM3LTIuNjMuMzctMy4zIDAtNS4yMy0xLjU2LTUuMjMtNS4yNnYtNS45NUgyNC43di00LjAyaDIuMTd2LTMuNzloNS4wNnoiLz48L3N2Zz4K";

export type AdobeSubstance3dPainterLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Adobe Substance 3D Painter, brand colour #99E83F. */
export function AdobeSubstance3dPainterLogo({ size = 48, alt = "Adobe Substance 3D Painter", style, ...props }: AdobeSubstance3dPainterLogoProps) {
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

export default AdobeSubstance3dPainterLogo;
