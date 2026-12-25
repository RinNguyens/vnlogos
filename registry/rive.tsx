// Rive logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0xLjEyIC0xLjEzIDU1LjI1IDU4LjI3Ij48dGl0bGU+Uml2ZTwvdGl0bGU+PHBhdGggZmlsbD0iIzAwMCIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMCAzLjQ0YzAgMS45IDEuNTYgMy40NCAzLjQ4IDMuNDRIMzIuM3E0Ljk0IDAgOC4xMiAzLjAyIDMuMTkgMyAzLjE5IDcuNzRhOS4xIDkuMSAwIDAgMS0zLjIgNy4xN3EtMy4xOCAyLjczLTguMTEgMi43MkgxOS43OGEzLjQ2IDMuNDYgMCAwIDAtMy40OCAzLjQ1YzAgMS45IDEuNTYgMy40NCAzLjQ4IDMuNDRoMTMuODRMNDYuMDggNTQuMmEzLjcgMy43IDAgMCAwIDMuMjYgMS44cTIuMzMgMCAzLjI3LTEuOC45My0xLjg2LS4zNy0zLjk0TDQxLjE1IDMyLjYycTQuNS0yIDcuMS01Ljg3YTE2IDE2IDAgMCAwIDIuNjItOS4xMXEwLTUuMjQtMi40LTkuMThhMTYgMTYgMCAwIDAtNi41Mi02LjE3QTIwIDIwIDAgMCAwIDMyLjMxIDBIMy40OEEzLjQ2IDMuNDYgMCAwIDAgMCAzLjQ0IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4K";

export type RiveLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Rive, brand colour #000000. */
export function RiveLogo({ size = 48, alt = "Rive", style, ...props }: RiveLogoProps) {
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

export default RiveLogo;
