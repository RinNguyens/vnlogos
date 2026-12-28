// Glider logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjUwIDE2MCA0MTIgMTkwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImdsaWRlci1hIiB4MT0iMjU2IiB4Mj0iMjU2IiB5MT0iMTcwIiB5Mj0iMzM2IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjNGE1MDRiIi8+PHN0b3Agb2Zmc2V0PSIuNiIgc3RvcC1jb2xvcj0iIzMwMzUzMSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzIyMjUyMiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjZ2xpZGVyLWEpIiBkPSJNNjQuMSAyNTQuM2M1LjguNCAyLjYuNSA4LjEtMiA4LjUtNCAxNC40LTYuNCAyMy42LTkuMiAzMy42LTEwLjEgNzEtNC4xIDEwMC41IDE0LjdhMTI3IDEyNyAwIDAgMSA0NCA0Ny41YzQuMyA4IDkuOSAyNy44IDEzIDMyLjEuOC0uNy40IDEuMyAyLjctMi40LjgtMS4zIDMuMS0xMC4xIDMuOC0xMi4zIDQuNy0xNCAxNS43LTMzLjQgMjYuNC00NGw5LTguOGMyMC44LTIwLjMgNTYuNS0zMi4yIDg1LjEtMzEuN2ExMzMgMTMzIDAgMCAxIDU4LjEgMTUuN2M1LjIgMi45IDMuMSAyLjggOS4xIDMuMyAwLTIuMiAxLjYuOC0uNC00LjJhOTAgOTAgMCAwIDAtOC4zLTEyLjFsLTEwLjEtMTIuMy0xLjktMi4xLTE0LjYtMTQuOGEyMDAgMjAwIDAgMCAwLTIxLjktMTguM2wtMTYuNi0xMC44YTcxIDcxIDAgMCAwLTE5LjUtOS4yTDM0MCAxODQuMWMtNDAuMiAzMC40LTk2LjggMzUuMi0xNDIuMyAxNS41LTkuMS0zLjktMTkuMy0xMC0yNy4zLTE1LjgtNS40LTMuOC03LjktNy0xNC05LjgtNy4xLjgtMjAgOC40LTI2LjEgMTIuN2wtMTUuOCAxMS4yYTIxMiAyMTIgMCAwIDAtMzMuMiAzMWwtOC43IDEwLjZjLTQuNCA1LjMtNy4yIDguMy04LjUgMTQuOCIvPjwvc3ZnPgo=";

export type GliderLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Glider, brand colour #222522. */
export function GliderLogo({ size = 48, alt = "Glider", style, ...props }: GliderLogoProps) {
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

export default GliderLogo;
