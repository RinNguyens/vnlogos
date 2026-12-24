// AnyDesk logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHZpZXdCb3g9Ii0xLjUxIC0xLjYzIDc0LjQxIDUyLjU5Ij48dGl0bGU+QW55RGVzazwvdGl0bGU+PHBhdGggZmlsbD0iI2VmNDQzYiIgZD0ibTQ2LjYgMC01LjUgNS41IDE5LjMgMTkuMkw0MS4xIDQ0bDUuNSA1LjQgMjQuNy0yNC43eiIvPjxwYXRoIGZpbGw9IiNlZjQ0M2IiIGQ9Ik0yNC43MSA0OS40OC0uMDMgMjQuNzMgMjQuNyAwbDI0Ljc1IDI0Ljc0eiIvPjwvc3ZnPgo=";

export type AnydeskLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** AnyDesk, brand colour #EF443B. */
export function AnydeskLogo({ size = 48, alt = "AnyDesk", style, ...props }: AnydeskLogoProps) {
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

export default AnydeskLogo;
