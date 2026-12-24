// VirtualBox logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0zLjA0IDcuOTkgMTU2LjA4IDEzNC4xNCI+PHRpdGxlPlZpcnR1YWxCb3g8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMDc1OGEiIGQ9Ik0xNDkuOTcgODAuMUg3Ni43NWwtMTEuOTkgNDEuMzZINTAuMjJhLjguOCAwIDAgMS0uNzYtLjU3TDIzLjIgMjguNTRoMTguM2w5LjY2IDM0LjAySDY5LjRMNTQuNzIgMTFIMGwzMi41OSAxMTQuN2ExOC40IDE4LjQgMCAwIDAgMTcuNjMgMTMuMzNoMjcuNzVsMTEuOTktNDEuMzZoNDIuNXYyMy4wMnEuMDEuMzQtLjIyLjU4YS44LjggMCAwIDEtLjU4LjIyaC0zMC4zOGwtNS4xIDE3LjU0aDM1LjQ4YzQuOTEgMCA5LjUtMS45MSAxMi45OC01LjM5YTE4LjIgMTguMiAwIDAgMCA1LjM2LTEyLjk4VjgwLjF6Ii8+PHBhdGggZmlsbD0iI2YyOTExMSIgZD0iTTE0NSA2Mi41Nmg0Ljk3di0zMy4yQTE4LjMgMTguMyAwIDAgMCAxMzEuNjMgMTFIOTYuODRMODEuODYgNjIuNTZ6bS0zNS0zNC4wMmgyMS42NXEuMzQtLjAxLjU4LjIydC4yMi41OHYxNS42OGgtMjcuMjNsNC44MS0xNi41MXoiLz48L3N2Zz4K";

export type VirtualboxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** VirtualBox, brand colour #00758A. */
export function VirtualboxLogo({ size = 48, alt = "VirtualBox", style, ...props }: VirtualboxLogoProps) {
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

export default VirtualboxLogo;
