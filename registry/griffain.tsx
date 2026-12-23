// GRIFFAIN logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjYTBmYWExIiBkPSJNMTAwLjQgNjdjLS4zLjMtLjQgMS44LS40IDggMCA1LjYgMCA3LjctLjMgOHMtMi40LjMtOCAuM2MtNi42IDAtNy43IDAtOCAuNC0uNy42LS43IDgyIDAgODIuNi40LjQgMS4zLjQgOCAuNCA1LjcgMCA3LjguMSA4IC40LjIuMi4zIDIuMy4zIDggMCA2LjMgMCA3LjcuNCA3LjkuNS40IDQ4LjcuNCA0OS4zIDAgLjMtLjIuMy0xLjcuMy04IDAtNS42IDAtNy43LjMtOHMyLjMtLjIgOC0uMmM2LjYgMCA3LjctLjEgOC0uNS42LS41LjYtNDguOCAwLTQ5LjNzLTMyLjMtLjQtMzIuNy4yLS41IDE1LjEgMCAxNS42IDEuNS40IDggLjRjNyAwIDcuNiAwIDggLjUuNi43LjYgMzIgMCAzMi42LS4zLjMtNC41LjMtMjQuNi4zcy0yNC4yIDAtMjQuNi0uM2MtLjYtLjUtLjYtNzYuMyAwLTc2LjhzLjUtMyAwLTQuNGMtLjQtMS4xIDAtMiAuNi0xLjQuNS41IDUuMy40IDUuOC0uMS4zLS4zIDIuNS0uNCAyMS40LS4zIDE3IDAgMjEuMSAwIDIxLjQtLjMuNi0uNS42LTE1LjUgMC0xNnMtNDguOC0uNS00OS4yIDAiLz48cGF0aCBmaWxsPSIjMWUwODI2IiBkPSJNMTAzLjIgODZxLTEuMiAxLS4yIDJjLjcuNyAxIC42IDItLjJxMS41LTEgMC0xLjhjLTEtLjYtMS0uNi0xLjggMCIvPjwvc3ZnPgo=";

export type GriffainLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** GRIFFAIN, brand colour #000000. */
export function GriffainLogo({ size = 48, alt = "GRIFFAIN", style, ...props }: GriffainLogoProps) {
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

export default GriffainLogo;
