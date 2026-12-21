// Google Messages logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOTIgMTkyIj48dGl0bGU+R29vZ2xlIE1lc3NhZ2VzPC90aXRsZT48cGF0aCBmaWxsPSJub25lIiBkPSJNMCAwaDE5MnYxOTJIMHoiLz48Y2lyY2xlIGN4PSI5NiIgY3k9Ijk2IiByPSI4OCIgZmlsbD0iIzFhNzNlOCIvPjxwYXRoIGZpbGw9IiMxODVhYmMiIGQ9Ik0xMjggMTM0SDY4Yy04LjYgMC0xNi02LjUtMTYtMTV2NWMwIDguNSA3LjQgMTYgMTYgMTZoNjBjOC42IDAgMTYtNy41IDE2LTE2di01YzAgOC41LTcuNCAxNS0xNiAxNU01MiA5MXYtNi44TDQwLjggNjUuOFE0MCA2NC4yIDQwIDYzdjcuOHEwIDEuMS44IDIuMnoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTI4IDYwSDQ0Yy0zLjQgMC01LjMgMy0zIDZsMTEgMTl2MzRjMCA4LjcgNi40IDE2IDE1IDE2aDYxYzguNiAwIDE2LTcuMyAxNi0xNlY3NmMwLTguNy03LjQtMTYtMTYtMTYiLz48cGF0aCBmaWxsPSIjOGFiNGY4IiBkPSJNMTI3IDg0SDY5Yy0yLjUgMC01LTEuNS01LTRzMi41LTQgNS00aDU4YzIuNSAwIDUgMS41IDUgNHMtMi41IDQtNSA0bTAgMTZINjljLTIuNSAwLTUtMS41LTUtNHMyLjUtNCA1LTRoNThjMi41IDAgNSAxLjUgNSA0cy0yLjUgNC01IDRtLTE2IDE2SDY5Yy0yLjUgMC01LTEuNS01LTRzMi41LTQgNS00aDQyYzIuNSAwIDUgMS41IDUgNHMtMi41IDQtNSA0Ii8+PC9zdmc+Cg==";

export type GoogleMessagesLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Google Messages, brand colour #1A73E8. */
export function GoogleMessagesLogo({ size = 48, alt = "Google Messages", style, ...props }: GoogleMessagesLogoProps) {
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

export default GoogleMessagesLogo;
