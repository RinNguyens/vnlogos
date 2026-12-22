// Sui logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNiAzMyI+PHBhdGggZmlsbD0iIzRkYTJmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMjAuNjM0IDEzLjc0NmE5LjgzIDkuODMgMCAwIDEgMi4xNDggNi4xNDUgOS45IDkuOSAwIDAgMS0yLjIwOCA2LjIybC0uMTIuMTQ2LS4wMy0uMTg2YTkgOSAwIDAgMC0uMDk2LS40NzhjLS42OTEtMy4wMzYtMi45NDMtNS42NC02LjY0OS03Ljc0OC0yLjUwMi0xLjQyMS0zLjkzNS0zLjEzLTQuMzExLTUuMDczLS4yNDMtMS4yNTYtLjA2My0yLjUxNy4yODYtMy41OTguMzUtMS4wOC44NjgtMS45ODYgMS4zMS0yLjUzbDEuNDQyLTEuNzYzYS42MzIuNjMyIDAgMCAxIC45NzkgMHptMi4yOC0xLjc2MUwxMy4yNS4xN2EuNDYyLjQ2MiAwIDAgMC0uNzE0IDBMMi44NzQgMTEuOTg1bC0uMDMyLjAzOUExMi44IDEyLjggMCAwIDAgMCAyMC4wODhjMCA3LjExIDUuNzczIDEyLjg3MyAxMi44OTMgMTIuODczczEyLjg5My01Ljc2NCAxMi44OTMtMTIuODczYzAtMy4wNTMtMS4wNjUtNS44NTctMi44NDItOC4wNjNsLS4wMzEtLjAzOXpNNS4xODYgMTMuNzA4bC44NjQtMS4wNTguMDI2LjE5NnEuMDMuMjMyLjA3Ni40NjVjLjU2IDIuOTM1IDIuNTU3IDUuMzggNS44OTYgNy4yNzUgMi45MDQgMS42NTMgNC41OTUgMy41NTMgNS4wOCA1LjYzNi4yMDQuODcuMjQgMS43MjUuMTUxIDIuNDczbC0uMDA1LjA0Ni0uMDQyLjAyYy0xLjMxLjY0LTIuNzg0IDEtNC4zNCAxLTUuNDYgMC05Ljg4OC00LjQxOS05Ljg4OC05Ljg3MSAwLTIuMzQxLjgxNi00LjQ5MSAyLjE4LTYuMTg1eiIvPjwvc3ZnPgo=";

export type SuiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Sui, brand colour #4DA2FF. */
export function SuiLogo({ size = 48, alt = "Sui", style, ...props }: SuiLogoProps) {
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

export default SuiLogo;
