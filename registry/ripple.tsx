// Ripple logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0yLjIgLTIuMiAxMDQuNCAxMTIuODIiPjx0aXRsZT5SaXBwbGU8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMDZhZmYiIGQ9Ik04OC42OCA2Ni4yNWMtMy44My0yLjIyLTguMTUtMi44Ni0xMi40My0zLTMuNi0uMTItOC45NC0yLjQyLTguOTQtOWE5LjEgOS4xIDAgMCAxIDguOTQtOWM0LjI4LS4xNSA4LjYtLjc5IDEyLjQzLTNhMjIuNjUgMjIuNjUgMCAxIDAtMzQtMTkuNjJjMCA0LjQgMS41NiA4LjQzIDMuNTYgMTIuMTggMS42NyAzLjE1IDIuNTIgOS0zLjIzIDEyLjMxYTkuMSA5LjEgMCAwIDEtMTIuMjctMy4zNmMtMi4yNS0zLjYtNS03LTguNzctOS4xN2EyMi42NSAyMi42NSAwIDEgMCAwIDM5LjI0YzMuOC0yLjIgNi41Mi01LjU3IDguNzctOS4xNyAxLjg1LTMgNi40Ni02LjcyIDEyLjI3LTMuMzZhOS4xIDkuMSAwIDAgMSAzLjIyIDEyLjMxYy0yIDMuNzUtMy41NSA3LjgtMy41NSAxMi4xOGEyMi42NiAyMi42NiAwIDEgMCAzNC0xOS42MnoiLz48L3N2Zz4K";

export type RippleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Ripple, brand colour #006AFF. */
export function RippleLogo({ size = 48, alt = "Ripple", style, ...props }: RippleLogoProps) {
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

export default RippleLogo;
