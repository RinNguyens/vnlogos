// Saga logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48ZyBmaWxsPSIjZmZmIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xNDkuNiAyNi41YTM1IDM1IDAgMCAwLTQ5LjIgMGwtNzQgNzMuOWEzNSAzNSAwIDAgMCAwIDQ5LjJsNzQgNzRhMzUgMzUgMCAwIDAgNDkuMiAwbDc0LTc0YTM1IDM1IDAgMCAwIDAtNDkuMnptNDUgNjMuOGEzNSAzNSAwIDAgMC0zNC44LTM0LjhIOTAuMmEzNSAzNSAwIDAgMC0zNC45IDM0LjhWMTYwYTM1IDM1IDAgMCAwIDM0LjkgMzQuOGg2OS42YTM1IDM1IDAgMCAwIDM0LjktMzQuOHoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGQ9Ik0xMTUuMSA2NmExNCAxNCAwIDAgMSAxOS44IDBsNDkuMiA0OS4zYTE0IDE0IDAgMCAxIDAgMTkuN0wxMzUgMTg0LjNhMTQgMTQgMCAwIDEtMTkuOCAwTDY2IDEzNWExNCAxNCAwIDAgMSAwLTE5Ljd6Ii8+PC9nPjwvc3ZnPgo=";

export type SagaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Saga, brand colour #000000. */
export function SagaLogo({ size = 48, alt = "Saga", style, ...props }: SagaLogoProps) {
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

export default SagaLogo;
