// Across logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48Y2lyY2xlIGN4PSIxMDAiIGN5PSIxMDAiIHI9IjgwIiBmaWxsPSIjMmQyZTMzIi8+PHBhdGggZmlsbD0iIzZjZjlkOCIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMTAwIDBhMTAwIDEwMCAwIDEgMSAwIDIwMCAxMDAgMTAwIDAgMCAxIDAtMjAwTTgxLjIgMTA3LjNxLS43LS42LTEuNS0uMy0uNC4xLTEuMiAxbC0zMy43IDMzLjctLjYuN3EtLjMuNyAwIDEuMmwuNC44YTcxIDcxIDAgMCAwIDExLjggMTEuNWgxLjJsLjctLjcgMzMuNi0zMy43cTEtLjggMS0xLjIuNC0uNy0uMi0xLjVsLTEuNS0uOGEyMCAyMCAwIDAgMS05LjEtOS4ycS0uNy0xLjMtMS0xLjVtMzkuMS0uM3EtLjgtLjMtMS41LjNsLS44IDEuNWEyMCAyMCAwIDAgMS05LjIgOS4ybC0xLjUuOHEtLjYuNy0uMyAxLjUuMS40IDEgMS4ybDMzLjcgMzMuNy43LjZxLjcuMyAxLjIgMGwuOC0uNHE2LTUgMTEtMTFsLjUtLjh2LTEuMmwtLjctLjctMzMuNy0zMy42cS0uOC0xLTEuMi0xbTIzLjMtNjIuOWgtMS4ybC0uNy43TDEwOCA3OC42cS0xIC44LTEgMS4yLS40LjguMiAxLjVsMS41LjlxNi4xIDMgOS4yIDlsLjggMS42cS43LjYgMS41LjMuNC0uMSAxLjItMWwzMy43LTMzLjcuNi0uN3EuMy0uNyAwLTEuMmwtLjQtLjhhNzEgNzEgMCAwIDAtMTEuOC0xMS41bS04NiAwaC0xLjJsLS44LjVBNzEgNzEgMCAwIDAgNDQgNTYuNXYxLjJsLjcuN0w3OC40IDkycS44IDEgMS4yIDEgLjguNCAxLjUtLjJsLjktMS41cTMtNi4xIDktOS4xIDEuNC0uNiAxLjYtMSAuNi0uNi4zLTEuNC0uMS0uNC0xLTEuMkw1OC4yIDQ0Ljh6IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4K";

export type AcrossLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Across, brand colour #6CF9D8. */
export function AcrossLogo({ size = 48, alt = "Across", style, ...props }: AcrossLogoProps) {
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

export default AcrossLogo;
