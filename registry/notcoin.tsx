// Notcoin logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTIyIDY5LjJjLTEuNy44LTIuMiAxLjUtNi41IDlsLTE0IDI0LjMtOC45IDE1LjQtNS42IDkuN2MtOC45IDE1LjQtOC41IDE0LjYtOC43IDE5QTE1IDE1IDAgMCAwIDkwIDE2MmwyLjQuNmg2NS4ybDIuNC0uNnE3LjQtMS43IDEwLjMtOC4yYTEyIDEyIDAgMCAwIDEuNC03LjNjLS4xLTMuNy0uNC00LjQtNC0xMC41bC00LjItNy41LTYuNC0xMS00LjgtOC4zLTE3LjktMzEtNC4zLTcuM2E3IDcgMCAwIDAtOC0xLjZtLTIuOCA1Mi42YzAgMjYgMCAyOC0uNCAyOC41LS42LjctMjYuMy42LTI3LjQtLjFzLTEuNy0yLTEuNy0zYzAtMS4yIDAtMS4xIDYuOC0xMy4ybDkuMy0xNi42YTYzNiA2MzYgMCAwIDAgMTIuMi0yMi45bC44LTFjLjMuMi40IDYuNy40IDI4LjNtMTMuMi0yNi41YTc3MiA3NzIgMCAwIDAgMTcuMiAzMS42bDYuMSAxMWM0LjUgOCA0LjYgOC4yIDQuNiA5LjNzLS43IDIuNC0xLjcgMy0yNi43LjgtMjcuNC4yLS43LTU2LjYgMC01Ni42cS40IDAgMS4yIDEuNSIvPjwvc3ZnPgo=";

export type NotcoinLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Notcoin, brand colour #000000. */
export function NotcoinLogo({ size = 48, alt = "Notcoin", style, ...props }: NotcoinLogoProps) {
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

export default NotcoinLogo;
