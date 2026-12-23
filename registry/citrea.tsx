// Citrea logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iI2YxN2MxOSIvPjxwYXRoIGZpbGw9IiNmYWZhZmEiIGQ9Ik0xNTMuMyA3Mi42IDEzNiAxMDIuMmMtNC44IDguNC0xNyA4LjQtMjEuOSAwbC0xNy0yOS42LTEwLjYtMTguOUgxNjR6bS01OS44IDEuOCAxNyAyOS42YTEyLjYgMTIuNiAwIDAgMS0xMC45IDE5SDQzLjhsMzguOC02Ny40em02My4zIDBMMTM5LjcgMTA0YTEyLjYgMTIuNiAwIDAgMCAxMSAxOWg1NS43bC0zOC44LTY3LjR6TTk3IDE3Ny40bDE3LTI5LjRjNC45LTguNCAxNy04LjQgMjIgMGwxNyAyOS41IDEwLjYgMTguOUg4Ni4zem01OS44LTEuOEwxMzkuNyAxNDZhMTIuNiAxMi42IDAgMCAxIDExLTE4LjloNTUuN2wtMzguOCA2Ny4zem0tNjMuMyAwIDE3LTI5LjZhMTIuNiAxMi42IDAgMCAwLTEwLjgtMTlINDMuOGwzOC44IDY3LjN6Ii8+PC9zdmc+Cg==";

export type CitreaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Citrea, brand colour #F17C19. */
export function CitreaLogo({ size = 48, alt = "Citrea", style, ...props }: CitreaLogoProps) {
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

export default CitreaLogo;
