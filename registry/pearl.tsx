// Pearl logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjQxNCAzNzIgNDQwIDQ0MCI+PHBhdGggZD0iTTcxMy41IDc2Nkg1NTR2LTI1aDU0VjQxOS4xaDgyYzg0LjYgMCAxMzMuMSA1Mi43IDEzMy4xIDExNVM3NzQuNSA2MzguNCA3MDEgNjQ0bC0xOS40LTE1LjNjNjMuOC0xMS4xIDg2LTQxLjYgODYtOTQuM1M3MzkuNyA0NDQgNjgyLjggNDQ0SDY2MnYyOTdoNTEuNHpNNTU4LjEgNDE5LjJWNjQ4aC01LjVjLTg2IDAtMTM0LjYtNTEuMy0xMzQuNi0xMTMuN3M1MC0xMTUuMSAxMzQuNi0xMTUuMXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjQxNCAzNzIgNDQwIDQ0MCI+PGcgZmlsbD0iI0ZGRkZGRiI+PHBhdGggZD0iTTcxMy40NSw3NjUuOTJoLTE1OS41di0yNC45N2g1NC4wOXYtMzIxLjc4aDgxLjgzYzg0LjYxLDAsMTMzLjE1LDUyLjcxLDEzMy4xNSwxMTUuMTJzLTQ4LjU0LDEwNC4wMi0xMjIuMDUsMTA5LjU3bC0xOS40Mi0xNS4yNmM2My44LTExLjEsODUuOTktNDEuNjEsODUuOTktOTQuMzJzLTI3Ljc0LTkwLjE1LTg0LjYxLTkwLjE1aC0yMC44djI5Ni44Mmg1MS4zMnYyNC45N1oiLz48cGF0aCBkPSJNNTU4LjExLDQxOS4xN3YyMjguODVoLTUuNTVjLTg1Ljk5LDAtMTM0LjU0LTUxLjMyLTEzNC41NC0xMTMuNzNzNDkuOTMtMTE1LjEyLDEzNC41NC0xMTUuMTJoNS41NVoiLz48L2c+PC9zdmc+Cg==";

export type PearlLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "dark" for dark backgrounds. */
  variant?: "icon" | "dark";
};

/** Pearl, brand colour #000000. */
export function PearlLogo({ size = 48, variant = "icon", alt = "Pearl", style, ...props }: PearlLogoProps) {
  return (
    <img
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default PearlLogo;
