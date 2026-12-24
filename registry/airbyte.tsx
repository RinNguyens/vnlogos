// Airbyte logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjI2IC0wLjQ2IDIyLjM3IDIzLjU0Ij48dGl0bGU+QWlyYnl0ZTwvdGl0bGU+PHBhdGggZmlsbD0iIzVkNTFkNSIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNy41MiAyLjc0QTguMDYgOC4wNiAwIDAgMSAxNy4wNi43OWE4LjIgOC4yIDAgMCAxIDMuNTIgMTEuNDdsLTUuMjYgOS4xOGEyLjIgMi4yIDAgMCAxLTMuMDMuODJsNi4zNi0xMS4xMmE1Ljk3IDUuOTcgMCAwIDAtMi41NS04LjMzQTUuODYgNS44NiAwIDAgMCA3LjY4IDguMWE2IDYgMCAwIDAgMS45NCA0LjQ5bC0zLjcxIDYuNWEyLjIgMi4yIDAgMCAxLTMuMDMuODFsNC4wMy03LjA1YTggOCAwIDAgMS0xLjIyLTIuOGwtMi40NyA0LjM0YTIuMiAyLjIgMCAwIDEtMy4wMy44Mmw2LjQtMTEuMThxLjQxLS42OC45My0xLjI4TTE0LjkgNi4zYzEuNTQuOSAyLjA3IDIuOSAxLjE4IDQuNDVsLTYuMTMgMTAuN2EyLjIgMi4yIDAgMCAxLTMuMDMuODJsNS43LTkuOTZhMy4yIDMuMiAwIDAgMS0yLjE3LTEuNjMgMy4yNyAzLjI3IDAgMCAxIDEuNzYtNC42MyAzLjMgMy4zIDAgMCAxIDIuNy4yNnptLTIuMjMgMmExIDEgMCAwIDAtLjI2LjMxIDEgMSAwIDAgMCAuMDggMS4xNHEuMTguMjQuNDcuMzQuMy4xLjYuMDJhMSAxIDAgMCAwIC43NC0uODVxLjA0LS4zLS4xLS42YTEgMSAwIDAgMC0uNzctLjU2cS0uMi0uMDItLjQuMDNhMSAxIDAgMCAwLS4zNC4xOHoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPgo=";

export type AirbyteLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Airbyte, brand colour #5D51D5. */
export function AirbyteLogo({ size = 48, alt = "Airbyte", style, ...props }: AirbyteLogoProps) {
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

export default AirbyteLogo;
