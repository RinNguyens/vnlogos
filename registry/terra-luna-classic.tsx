// Terra Luna Classic logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAuMjUgMCAyNDkuNzUgMjQ5Ljc1Ij48cGF0aCBmaWxsPSIjZWY3NzMwIiBkPSJtMjQ4LjA2IDEwNC4xNy0xMC0xMi45NS01Ny4wOC0zNi44NXEuMjcgMS42My42MiAzLjI0YTEzNCAxMzQgMCAwIDAgMS41IDUuOTVxLjQ5IDEuOCAxIDMuNTMuMTguNTMuMzIgMS4wNWMxMS4yOCAzNi4yNiAzMy44IDUzLjQ4IDY0LjAyIDc2LjU2YTEyNiAxMjYgMCAwIDAgLjM3LTM3LjIzWiIvPjxwYXRoIGZpbGw9IiNmOWQ4NWUiIGQ9Ik0xMzcuMTIgMTU2LjFDODIuOCAxMzEuOCA0OC44NCA4Mi40OCA0Ni44NiAzMi44NWEyLjUgMi41IDAgMCAwLTQuMTUtMS43NkExMjQuOTMgMTI0LjkzIDAgMSAwIDI0MiAxNjkuNGEyLjUgMi41IDAgMCAwLTIuOS0zLjM0IDE1NyAxNTcgMCAwIDEtMTAyLTkuOTdtMTExLjY4LTQ4LjUyYy00LjQyLTEwLjIxLTQuNDItMTAuMjEtMTIyLjg3LTUzLTU5LjYtMjEuNTEtNzAuNjgtNDIuMy0yNy41MS01MS43MXEzLjE1LS42OCA2LjM2LTEuMkExMjUuMSAxMjUuMSAwIDAgMSAyNDguOCAxMDcuNTciLz48cGF0aCBmaWxsPSIjZWY3NzMwIiBkPSJtMTM1LjA4LjQyLTEuNDQtLjEzYzEuOTYuMTMgMy44OC4zOCA1LjgxLjZsLTEuMDItLjEzcS0xLjY0LS4yLTMuMzUtLjM0Ii8+PC9zdmc+Cg==";

export type TerraLunaClassicLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Terra Luna Classic, brand colour #F9D85E. */
export function TerraLunaClassicLogo({ size = 48, alt = "Terra Luna Classic", style, ...props }: TerraLunaClassicLogoProps) {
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

export default TerraLunaClassicLogo;
