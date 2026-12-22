// NEAR Protocol logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMDFlYzk3IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBkPSJNMTYxLjkgNzAuMyAxMzYgMTA4LjZhMi43IDIuNyAwIDAgMCA0IDMuNmwyNS41LTIyYTEgMSAwIDAgMSAxLjcuOHY2OWExIDEgMCAwIDEtMS44LjdsLTc2LjgtOTJhMTMgMTMgMCAwIDAtMTAtNC43SDc2YTEzIDEzIDAgMCAwLTEzLjIgMTMuMnY5Ny4xYTEzLjIgMTMuMiAwIDAgMCAyNC40IDdsMjUuOC0zOC40YTIuNyAyLjcgMCAwIDAtNC4xLTMuNmwtMjUuNCAyMmExIDEgMCAwIDEtMS43LS44di02OWExIDEgMCAwIDEgMS44LS42bDc2LjggOTJhMTMgMTMgMCAwIDAgMTAgNC42aDIuOGExMyAxMyAwIDAgMCAxMy4xLTEzLjJWNzcuMmExMy4yIDEzLjIgMCAwIDAtMjQuNC03Ii8+PC9zdmc+Cg==";

export type NearLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** NEAR Protocol, brand colour #01EC97. */
export function NearLogo({ size = 48, alt = "NEAR Protocol", style, ...props }: NearLogoProps) {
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

export default NearLogo;
