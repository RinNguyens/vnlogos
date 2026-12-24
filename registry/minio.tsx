// MinIO logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0zLjI5IC0zLjM0IDE2OS4yIDMxLjE0Ij48dGl0bGU+TWluSU88L3RpdGxlPjxwYXRoIGZpbGw9IiNjNzJjNDgiIGQ9Ik01Mi43NS40MWg5LjF2MjMuNjNoLTkuMXpNNDEuNzEuNzRsLTE4LjQ5IDkuOTJhMSAxIDAgMCAxLS44NSAwTDMuODcuNzRhMyAzIDAgMCAwLTEuMy0uMzNoLS4wM0EyLjQgMi40IDAgMCAwIDAgMi42NHYyMS4zOGg5LjFWMTMuODRhLjkyLjkyIDAgMCAxIDEuMzktLjY4bDEwLjM2IDUuNTdhMy42IDMuNiAwIDAgMCAzLjMzLjAzbDEwLjkzLTUuNjRhLjkyLjkyIDAgMCAxIDEuMzguN3YxMC4yaDkuMVYyLjY0QTIuNCAyLjQgMCAwIDAgNDMuMDUuNDFoLS4wMmEzIDMgMCAwIDAtMS4zMi4zM202NS41Ny0uMzNoLTkuMjR2MTAuNzZhLjkuOSAwIDAgMS0xLjM0LjdMNzIuNzYuNjhhMyAzIDAgMCAwLTEuMTktLjI2aC0uMDFhMi40IDIuNCAwIDAgMC0yLjU0IDIuMjN2MjEuMzhoOS4xNlYxMy4yOGEuOS45IDAgMCAxIDEuMzQtLjcxbDI0LjAzIDExLjJhMyAzIDAgMCAwIDEuMTkuMjYgMi40IDIuNCAwIDAgMCAyLjU0LTIuMjN6bTcuMTYgMjMuNjNWLjQxaDQuMTl2MjMuNjN6bTI4Ljg1LjQzYy0xMS4yNyAwLTE5LjI3LTQuNy0xOS4yNy0xMi4yNCAwLTcuNDkgOC4wNS0xMi4yMyAxOS4yNy0xMi4yM3MxOS4zMiA0LjcgMTkuMzIgMTIuMjMtNy45IDEyLjI0LTE5LjMyIDEyLjI0bTAtMjEuMzRjLTguMzggMC0xNC44NCAzLjIyLTE0Ljg0IDkuMSAwIDUuOTMgNi40NiA5LjEgMTQuODQgOS4xczE0Ljg5LTMuMTcgMTQuODktOS4xYzAtNS44OC02LjUtOS4xLTE0Ljg5LTkuMSIvPjwvc3ZnPgo=";

export type MinioLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** MinIO, brand colour #C72C48. */
export function MinioLogo({ size = 48, alt = "MinIO", style, ...props }: MinioLogoProps) {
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

export default MinioLogo;
