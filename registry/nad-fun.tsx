// Nad.fun logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMiAzMiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJuYWQtZnVuLXBhaW50MF9saW5lYXJfODM2XzEwODUiIHgxPSI2LjY2IiB4Mj0iMjUuMzQiIHkxPSI2LjY2IiB5Mj0iMjUuMzUiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9Ii4xOCIgc3RvcC1jb2xvcj0iIzVjMzRlYSIvPjxzdG9wIG9mZnNldD0iLjg4IiBzdG9wLWNvbG9yPSIjYzlhMGZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNuYWQtZnVuLXBhaW50MF9saW5lYXJfODM2XzEwODUpIiBkPSJtMjkuMiAxMC42Ni00LjY1LTMuMi0zLjItNC42NWE2LjQ4IDYuNDggMCAwIDAtMTAuNjggMEw3LjQ2IDcuNDZsLTQuNjUgMy4yYTYuNSA2LjUgMCAwIDAgMCAxMC42OGw0LjY1IDMuMiAzLjIgNC42NWE2LjQ4IDYuNDggMCAwIDAgMTAuNjggMGwzLjE4LTQuNjEgNC42OC0zLjI0YTYuNSA2LjUgMCAwIDAgMC0xMC42N20tNi4zNyA1LjQ3Yy0uNDcgMS4wMS0xLjY2Ljg0LTIuNjEgMS4wNi0yLjI2LjUzLTIuNSA2LjgyLTMuMDUgOC4zNS0uNDIgMS40OS0xLjkyIDEuMjctMi4yNyAwLS42My0xLjUzLS44LTYuOTYtMi4yMS03Ljk5LS43NS0uNTQtMi41LS4yNy0zLjE4LS45NWExLjcgMS43IDAgMCAxLS4wMi0yLjQxbDUuMy01LjNhMS43MyAxLjczIDAgMCAxIDIuNDUgMGw1LjMgNS4zYy41LjUuNTggMS4zLjMgMS45NHoiLz48L3N2Zz4K";

export type NadFunLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Nad.fun, brand colour #5C34EA. */
export function NadFunLogo({ size = 48, alt = "Nad.fun", style, ...props }: NadFunLogoProps) {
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

export default NadFunLogo;
