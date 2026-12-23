// Gas logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjM1LjYyIDM1Ljc1IDE3OC4yNSAxNzguMjUiPjxwYXRoIGQ9Ik0yNjMuNDEgNDM4Ljg4IDkxLjcgMzc3LjIxVjEzNi4wOWwxNzIuMTYtNjMuMTggMTU0LjQ4IDU1LjMzLjg1IDI1NC4yMi0xNTUuNzgtNTcuNjlaTTEwNy42NiAzNjZsMTM5LjggNTAuMlYxODZMMzg3IDEzNCAyNjMuOTMgODkuODlsLTE1Ni4yOCA1Ny4zNVptMTU1Ljc1LTU4LjI0IDEzOS43NCA1MS43NC0uNzEtMjE0LjIzLTEzOSA1MS44MVoiIHN0eWxlPSJmaWxsOiMwMWUzOTciIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0uMjUgLS4xMilzY2FsZSguNDg4MjUpIi8+PC9zdmc+Cg==";

export type NeoGasLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Gas, brand colour #01E397. */
export function NeoGasLogo({ size = 48, alt = "Gas", style, ...props }: NeoGasLogoProps) {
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

export default NeoGasLogo;
