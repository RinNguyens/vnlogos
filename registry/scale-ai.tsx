// Scale AI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjMuNTIgMy41IDI0Ljk2IDI0Ljk2Ij48dGl0bGU+U2NhbGUgQUk8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Ik0yNi42MiA0SDUuMzhhMS4zOCAxLjM4IDAgMCAwLS45NyAyLjM0bDIxLjI0IDIxLjIzYy44Ny44NyAyLjM1LjI1IDIuMzUtLjk3VjUuMzdjMC0uNzYtLjYyLTEuMzgtMS4zOC0xLjM4TTEzLjkgMTcuNDdINC42NGEuNi42IDAgMCAwLS40MiAxLjAzbDkuMjcgOS4yNmEuNi42IDAgMCAwIDEuMDMtLjQydi05LjI3YS42LjYgMCAwIDAtLjYtLjYiLz48L3N2Zz4K";

export type ScaleAiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Scale AI, brand colour #000000. */
export function ScaleAiLogo({ size = 48, alt = "Scale AI", style, ...props }: ScaleAiLogoProps) {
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

export default ScaleAiLogo;
