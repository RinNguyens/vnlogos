// OpenVPN logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjIgLTAuNSAyNC40MyAyMy40MiI+PHRpdGxlPk9wZW5WUE48L3RpdGxlPjxwYXRoIGZpbGw9IiMxYTM5NjciIGQ9Ik0xNS44OTUgMTEuNDU2Yy4wMDgtMS44NTUtMS40Ni0zLjQyMy0zLjQxNy0zLjY0OXMtMy43ODQuOTYyLTQuMjUxIDIuNzY1Yy0uNDY4IDEuODAyLjU3MSAzLjY0OSAyLjQxOSA0LjI5N0w5LjE1IDIyLjM2N2g1LjczN2wtMS40Ny03LjUxM2MxLjQ5Mi0uNTQzIDIuNDc1LTEuODkzIDIuNDc4LTMuMzk4Ii8+PHBhdGggZmlsbD0iI2VkN2YyMiIgZD0iTTIzLjY3NSAxMS40MDdDMjMuNTQzIDUuMDcgMTguMzU3IDAgMTIuMDA1IDBTLjQ2NyA1LjA3LjMzNSAxMS40MDdjMCA0LjEwOCAyLjE4OCA3LjkwNiA1Ljc0NiA5Ljk3M2wuNzUtNC45NTdhNi44IDYuOCAwIDAgMS0xLjc4OS00LjYwMmMuMTAxLTMuNzY1IDMuMTg5LTYuNzY1IDYuOTYzLTYuNzY1czYuODYyIDMgNi45NjMgNi43NjVhNi44MiA2LjgyIDAgMCAxLTEuODE0IDQuNjMybC43NDQgNC45NDJhMTEuNTEgMTEuNTEgMCAwIDAgNS43NzctOS45ODgiLz48L3N2Zz4K";

export type OpenvpnLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** OpenVPN, brand colour #ED7F22. */
export function OpenvpnLogo({ size = 48, alt = "OpenVPN", style, ...props }: OpenvpnLogoProps) {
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

export default OpenvpnLogo;
