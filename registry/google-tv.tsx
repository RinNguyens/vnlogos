// Google TV logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjEzIC0wLjgxIDQyLjI2IDMxLjcxIj48dGl0bGU+R29vZ2xlIFRWPC90aXRsZT48cGF0aCBmaWxsPSIjNDI4NWY0IiBkPSJNMzYuMDQgMGgtMjRhMy44IDMuOCAwIDAgMC0zLjc5IDMuODR2My44M2gyOS4yN2EzLjggMy44IDAgMCAxIDMuNzggMy44NFY1LjM0QTUuMyA1LjMgMCAwIDAgMzYuMDQgMCIvPjxwYXRoIGZpbGw9IiMzNGE4NTMiIGQ9Ik01Ljk2IDBDMy4wNiAwIC43IDIuNC43IDUuMzR2MTMuMjNjMCAyLjExIDEuNyAzLjgzIDMuNzggMy44M2gzLjc4VjMuODRDOC4yNiAxLjcyIDkuOTYgMCAxMi4wMyAweiIvPjxwYXRoIGZpbGw9IiNmYmJjMDQiIGQ9Ik01Ljk2IDMwLjA3aDI0YTMuOCAzLjggMCAwIDAgMy43OS0zLjgzVjIyLjRINC40OEEzLjggMy44IDAgMCAxIC43IDE4LjU3djYuMmMwIDIuOSAyLjMzIDUuMyA1LjI2IDUuMyIvPjxwYXRoIGZpbGw9IiNlYTQzMzUiIGQ9Ik0zNi4wNCAzMC4wN2MyLjkgMCA1LjI2LTIuNCA1LjI2LTUuMzRWMTEuNWMwLTIuMTEtMS43LTMuODMtMy43OC0zLjgzaC0zLjc4djE4LjU2YzAgMi4xMi0xLjcgMy44NC0zLjc3IDMuODR6Ii8+PC9zdmc+Cg==";

export type GoogleTvLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Google TV, brand colour #4285F4. */
export function GoogleTvLogo({ size = 48, alt = "Google TV", style, ...props }: GoogleTvLogoProps) {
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

export default GoogleTvLogo;
