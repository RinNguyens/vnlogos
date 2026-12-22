// Midnight logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMTcuMzggNDcuODhjLTkuMTUuODItMTcuNTUgMy4yMi0yNi41IDcuNjItMzQuNzMgMTcuMDUtNTEuNiA1Ny4wNS0zOS41IDkzLjYgMS42NyA1LjA1IDEuNzQgNS4yMyA0LjIyIDEwLjI4YTc3LjMgNzcuMyAwIDAgMCA1NS41MyA0MS44NyA3Ny40IDc3LjQgMCAwIDAgNjguNjItMjEuNSA3Ni43IDc2LjcgMCAwIDAgMjIuNzUtNTQuNjIgNzcgNzcgMCAwIDAtMjIuNzUtNTQuODhjLTE2LjUtMTYuNTUtMzguNjUtMjQuNS02Mi4zNy0yMi4zN20xNy41IDE0Ljc0YTYyIDYyIDAgMCAxIDI5LjYyIDEzLjEzIDYzLjggNjMuOCAwIDAgMSAyMS42IDMzLjEzYzMuNCAxMi43IDIuNCAyOC40Mi0yLjUzIDM5Ljg3LTUuMzUgMTIuNDUtMTMuMzUgMjIuMS0yNC4yIDI5LjIzYTkzIDkzIDAgMCAxLTEwLjI1IDUuNDUgNjQuMiA2NC4yIDAgMCAxLTQ4LjI0IDAgOTMgOTMgMCAwIDEtMTAuMjUtNS40NkE2MyA2MyAwIDAgMSA2MiAxMjEuMWMuNC02LjkgMi4wOC0xNC4zNSA0LjQzLTE5Ljg1IDcuNDQtMTcuMzIgMjAuNTQtMjkuNzcgMzcuNy0zNS44N2E2NCA2NCAwIDAgMSAzMC43NS0yLjc1bS0xNi42OCA5LjRjLS40LjIzLS40NS44My0uNDUgNi45MyAwIDQuODcuMDggNi43Ny4zIDcgLjQzLjQyIDEzLjQ4LjQyIDEzLjkgMCAuMjMtLjIzLjMtMi4xMy4zLTcgMC02LjM1LS4wMi02LjctLjQ3LTYuOTUtLjY1LS4zMy0xMy0uMzMtMTMuNTguMDJtLS4xNSAyMy4wM2MtLjQyLjQyLS40MiAxMy40NyAwIDEzLjkuNDMuNDIgMTMuNDguNDIgMTMuOSAwIC40My0uNDMuNDMtMTMuNDggMC0xMy45LS4yMi0uMjMtMi4xLS4zLTYuOTUtLjNzLTYuNzIuMDctNi45NS4zbTAgMjNjLS40Mi40Mi0uNDIgMTMuNDcgMCAxMy45LjQzLjQzIDEzLjQ4LjQzIDEzLjkgMCAuNDMtLjQzLjQzLTEzLjQ4IDAtMTMuOS0uMjItLjIzLTIuMS0uMy02Ljk1LS4zcy02LjcyLjA3LTYuOTUuMyIvPjwvc3ZnPgo=";

export type MidnightLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Midnight, brand colour #000000. */
export function MidnightLogo({ size = 48, alt = "Midnight", style, ...props }: MidnightLogoProps) {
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

export default MidnightLogo;
