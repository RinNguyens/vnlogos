// Adobe Fresco logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MiA0MiI+PHRpdGxlPkFkb2JlIEZyZXNjbzwvdGl0bGU+PHBhdGggZmlsbD0iIzAwMWUzNiIgZD0iTTM0LjQ3IDBINy41M0E3LjUzIDcuNTMgMCAwIDAgMCA3LjUzdjI2Ljk0QTcuNTMgNy41MyAwIDAgMCA3LjUzIDQyaDI2Ljk0QTcuNTMgNy41MyAwIDAgMCA0MiAzNC40N1Y3LjUzQTcuNTMgNy41MyAwIDAgMCAzNC40NyAwIi8+PHBhdGggZmlsbD0iIzMxYThmZiIgZD0iTTkuNDEgMTEuMTVoMTQuMTN2NC42SDE0Ljh2My4zMmg3Ljc0djQuNkgxNC44djYuODRIOS40em0yMS4zOSA0LjAyYzEuMTggMCAyLjEzLjE0IDIuNTcuMjh2My45M2E4IDggMCAwIDAtMS41Ni0uMTRjLTEuMDcgMC0xLjY4LjA5LTIuMjMuMjlWMzAuNWgtNS4wNVYxNi40NGExNC40IDE0LjQgMCAwIDEgNi4yNy0xLjI3Ii8+PC9zdmc+Cg==";

export type AdobeFrescoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Adobe Fresco, brand colour #31A8FF. */
export function AdobeFrescoLogo({ size = 48, alt = "Adobe Fresco", style, ...props }: AdobeFrescoLogoProps) {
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

export default AdobeFrescoLogo;
