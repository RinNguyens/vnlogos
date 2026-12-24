// ReadMe logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0xLjIyIC0xLjIgNjIuNDQgNDYuMDQiPjx0aXRsZT5SZWFkTWU8L3RpdGxlPjxtYXNrIGlkPSJyZWFkbWUtYSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTS0zLjc1LTEzLjVoNjcuNVY1NGgtNjcuNXoiLz48ZyBmaWxsPSIjMDAwIj48cmVjdCB3aWR0aD0iMTcuNjI1IiBoZWlnaHQ9IjMuMjUiIHg9IjcuNiIgeT0iMTEuMTUiIHJ4PSIuOSIvPjxyZWN0IHdpZHRoPSIxNy42MjUiIGhlaWdodD0iMy4yNSIgeD0iNy42IiB5PSIxNy41IiByeD0iLjkiLz48cmVjdCB3aWR0aD0iMTcuNjI1IiBoZWlnaHQ9IjMuMjUiIHg9IjcuNiIgeT0iMjMuODUiIHJ4PSIuOSIvPjxyZWN0IHdpZHRoPSIxNy42MjUiIGhlaWdodD0iMy4yNSIgeD0iMzQuNzciIHk9IjExLjE1IiByeD0iLjkiLz48cmVjdCB3aWR0aD0iMTcuNjI1IiBoZWlnaHQ9IjMuMjUiIHg9IjM0Ljc3IiB5PSIxNy41IiByeD0iLjkiLz48cmVjdCB3aWR0aD0iMTcuNjI1IiBoZWlnaHQ9IjMuMjUiIHg9IjM0Ljc3IiB5PSIyMy44NSIgcng9Ii45Ii8+PC9nPjwvbWFzaz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTQwLjQ2IDBoMTQuNTVhNSA1IDAgMCAxIDQuOTcgNXYyNS42YTUgNSAwIDAgMS01IDVoLTkuMzRjLTEwLjYzIDAtMTMuODEgMi41Ni0xNS4zNCA3LjgzYS4yOC4yOCAwIDAgMS0uMjguMjFoLS4wNmEuMjguMjggMCAwIDEtLjI4LS4yMWMtMS41Mi01LjI3LTQuNy03LjgzLTE1LjM0LTcuODNINWE1IDUgMCAwIDEtNS01VjVhNSA1IDAgMCAxIDUtNWgxNC41NEExMC43MiAxMC43MiAwIDAgMSAzMCA4LjM2IDEwLjcyIDEwLjcyIDAgMCAxIDQwLjQ2IDAiIGNsaXAtcnVsZT0iZXZlbm9kZCIgbWFzaz0idXJsKCNyZWFkbWUtYSkiLz48L3N2Zz4K";

export type ReadmeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** ReadMe, brand colour #000000. */
export function ReadmeLogo({ size = 48, alt = "ReadMe", style, ...props }: ReadmeLogoProps) {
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

export default ReadmeLogo;
