// Adobe Audition logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MiA0MiI+PHRpdGxlPkFkb2JlIEF1ZGl0aW9uPC90aXRsZT48cGF0aCBmaWxsPSIjMDAwMDViIiBkPSJNMzQuNDcgMEg3LjUzQTcuNTMgNy41MyAwIDAgMCAwIDcuNTN2MjYuOTRBNy41MyA3LjUzIDAgMCAwIDcuNTMgNDJoMjYuOTRBNy41MyA3LjUzIDAgMCAwIDQyIDM0LjQ3VjcuNTNBNy41MyA3LjUzIDAgMCAwIDM0LjQ3IDAiLz48cGF0aCBmaWxsPSIjOTlmIiBkPSJNMTAuNDUgMTEuMTVoNi4xOGw2Ljk0IDE5LjM2aC01LjY2bC0uOTYtMi45NUg5LjdsLS45NSAyLjk1SDMuM3ptNSAxMS44Mi0yLjEtNi41LTIuMTIgNi41em04LjY1IDEuNzN2LTkuMjdoNS4wNXY5LjA0YzAgMS42Mi43OCAyLjI4IDIuMDggMi4yOC42IDAgMS4xMy0uMDMgMS41Ni0uMlYxNS40M2g1LjA2djEzLjhhMTQgMTQgMCAwIDEtNi42NSAxLjZjLTQuOTQgMC03LjEtMS45Ny03LjEtNi4xMyIvPjwvc3ZnPgo=";

export type AdobeAuditionLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Adobe Audition, brand colour #9999FF. */
export function AdobeAuditionLogo({ size = 48, alt = "Adobe Audition", style, ...props }: AdobeAuditionLogoProps) {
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

export default AdobeAuditionLogo;
