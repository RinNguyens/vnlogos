// Adobe Substance 3D Sampler logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MiA0MiI+PHRpdGxlPkFkb2JlIFN1YnN0YW5jZSAzRCBTYW1wbGVyPC90aXRsZT48cGF0aCBmaWxsPSIjMWUzMTAxIiBkPSJNMzQuNDcgMEg3LjUzQTcuNTMgNy41MyAwIDAgMCAwIDcuNTN2MjYuOTRBNy41MyA3LjUzIDAgMCAwIDcuNTMgNDJoMjYuOTRBNy41MyA3LjUzIDAgMCAwIDQyIDM0LjQ3VjcuNTNBNy41MyA3LjUzIDAgMCAwIDM0LjQ3IDAiLz48cGF0aCBmaWxsPSIjOTllODNmIiBkPSJtMjAuMTIgMTEuOTktLjAzIDUuMDVjLTEuMS0uODMtMy4zLTEuNzYtNS45OC0xLjc2LTEuNTkgMC0yLjIyLjUyLTIuMjIgMS4yNCAwIC43My40OSAxLjAxIDIuNiAxLjYyIDUuNTQgMS42MiA2Ljk2IDMuNTMgNi45NiA2LjQ1IDAgMy44NC0zLjE4IDYuMi04LjE1IDYuMmExMy41IDEzLjUgMCAwIDEtNi45Ni0xLjczbC4wMy01LjI1YTEyIDEyIDAgMCAwIDYuOSAyLjRjMS42IDAgMi4zMS0uNDQgMi4zMS0xLjI4cy0uNzUtMS4yNC0yLjgtMS43OWMtMy45My0xLjEtNi43LTIuNDYtNi43LTYuMjQgMC0zLjY3IDIuOTctNi4yMSA4LjAzLTYuMjEgMi4zNCAwIDQuNjUuNDMgNi4wMSAxLjNtMTUuOCAxNy4zOWExNiAxNiAwIDAgMS02LjcgMS4zM2MtMy43MyAwLTYuNjUtMS41Ni02LjY1LTUuMDMgMC0zLjUgMy00Ljc2IDYuNDctNC43NnExLjIxIDAgMi4wMy4xNHYtLjE3YzAtMS4wMS0uODEtMS43NC0yLjgzLTEuNzQtMS4zNiAwLTIuOS4zNS00LjM0LjkzbC0uMDMtNC4wNWMxLjUtLjU4IDMuMjEtLjk1IDUuMTctLjk1IDQuNCAwIDYuODggMiA2Ljg4IDYuNDF6bS00Ljg1LTUuMDNhNSA1IDAgMCAwLTEuNDgtLjJjLTEuMyAwLTIuMjIuMzgtMi4yMiAxLjQycy45IDEuNTMgMi4xNyAxLjUzcS45MyAwIDEuNTMtLjI2eiIvPjwvc3ZnPgo=";

export type AdobeSubstance3dSamplerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Adobe Substance 3D Sampler, brand colour #99E83F. */
export function AdobeSubstance3dSamplerLogo({ size = 48, alt = "Adobe Substance 3D Sampler", style, ...props }: AdobeSubstance3dSamplerLogoProps) {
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

export default AdobeSubstance3dSamplerLogo;
