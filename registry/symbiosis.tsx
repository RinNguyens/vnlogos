// Symbiosis logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNi42MSAzNyI+PHBhdGggZmlsbD0iIzhiZjkzNCIgZD0iTTEwLjAxIDM3QTEwLjA3IDEwLjA3IDAgMCAxIDAgMjYuODhWMTAuMTJDMCA0LjUzIDQuNDggMCAxMC4wMSAwSDI2LjZjNS41MyAwIDEwIDQuNTMgMTAgMTAuMTJ2MTYuNzZBMTAuMDUgMTAuMDUgMCAwIDEgMjYuNiAzN1oiLz48cGF0aCBkPSJNMTkuODkgMjQuN2E1IDUgMCAwIDAgMS45OCAyLjI3Yy45Ni42MyAyLjEuOTkgMy4xNS45MiAxLjMyLS4wOCAxLjk1LS41NCAyLjY2LTEuMDJhNCA0IDAgMCAxIDMuMzMtLjc5aC4wMnEtLjQ4LjktMS4wNyAxLjctLjIxIDAtLjQxLjA3Yy0uMjkuMS0uNTQuMjUtLjkuNS0uNzUuNS0xLjcxIDEuMTgtMy41MiAxLjMtMS41LjEtMy0uNC00LjItMS4yYTcgNyAwIDAgMS0yLjY3LTMuMTFsLS4zMy0uNzZjLjYgMCAxLjI3LS4xIDEuOC0uMjh6bS0zLjcxLS40M3EuODQuMyAxLjc1LjMxbC0uMjcuNzNhNyA3IDAgMCAxLTIuNiAzLjEyIDYuOCA2LjggMCAwIDEtNC4xNiAxLjIyYy0xLjgxLS4xMi0yLjc3LS44LTMuNTItMS4zYTQgNCAwIDAgMC0uOS0uNSAyIDIgMCAwIDAtLjQxLS4wOHEtLjYtLjgtMS4wOC0xLjY4aC4wM2E0IDQgMCAwIDEgMy4zMy43OWMuNy40NyAxLjMzLjkzIDIuNjYgMS4wMWE1IDUgMCAwIDAgMy4wOC0uOTIgNSA1IDAgMCAwIDEuOTMtMi4zem0xLjc1LTE2LjFjMi4wOCAwIDQuNSAxLjA0IDUuODggMi45NyAxLjQgMS45OCAxLjc5IDQuNzcuMzEgOC4wNy0xLjg4IDMuMzktLjkxIDQuMDktLjQ1IDQuNjYuNDYuNTUgMS41NyAxLjA0IDIuODIuMzguNS0uMjYuOC0uNDUgMS4xNy0uNjguMzYtLjIxLjc4LS41IDEuMjctLjdhNS41IDUuNSAwIDAgMSAzLjQ2LS4yMnEtLjIyLjg2LS41NSAxLjY5YTMuNyAzLjcgMCAwIDAtMi4yMy4xNWMtLjM0LjE1LS42My4zNC0xLjA0LjU5YTggOCAwIDAgMS0xLjQ1Ljc0Yy0xLjY4LjYxLTMuNjUuNTctNC44LS44My0xLjEzLTEuMzktMS4wNi0zLjY0LjIxLTYuNXMuOC00LjktLjE4LTYuM2E1LjcgNS43IDAgMCAwLTQuNDItMi4yNiA1LjQgNS40IDAgMCAwLTQuMyAyLjI0Yy0uOTggMS40LTEuNTMgMy4zOC0uMTQgNi4zMiAxLjI3IDIuODYgMS4zNCA1LjExLjIgNi41LTEuMTQgMS40LTMuMSAxLjQ1LTQuNzguODMtLjYtLjIyLTEuMDctLjUtMS40Ni0uNzQtLjQtLjI1LS43LS40NC0xLjA0LS41OWEzLjcgMy43IDAgMCAwLTIuMjMtLjE1cS0uMzMtLjgzLS41NS0xLjdhNS42IDUuNiAwIDAgMSAzLjQ3LjIzYy40OC4yLjkuNDkgMS4yNi43LjM3LjIzLjkuNjMgMS4zNC44IDEuMzcuNSAyLjE4LS4wMyAyLjY3LS41Ni43LS43Ny45My0xLjctLjQ3LTQuNi0xLjQ3LTMuMy0xLjA4LTYuMDkuMzItOC4wN2E3LjEgNy4xIDAgMCAxIDUuNzEtMi45OFptLTEuOCA5LjkxYS44OC44OCAwIDAgMSAwIDEuNzYuOS45IDAgMCAxLS44Ny0uODhjMC0uNDguMzktLjg4Ljg3LS44OG0zLjYgMGEuODguODggMCAwIDEgMCAxLjc2LjkuOSAwIDAgMS0uODctLjg4YzAtLjQ4LjM5LS44OC44Ny0uODgiLz48L3N2Zz4K";

export type SymbiosisLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Symbiosis, brand colour #8BF934. */
export function SymbiosisLogo({ size = 48, alt = "Symbiosis", style, ...props }: SymbiosisLogoProps) {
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

export default SymbiosisLogo;
