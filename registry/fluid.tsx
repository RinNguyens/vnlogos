// Fluid logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMzY2ZWZmIiBkPSJNNTkuMjUuNGE2NyA2NyAwIDAgMC00Ny4xNyAyNy45OEE3NCA3NCAwIDAgMCA0IDQzLjg4QzMuMDMgNDYuMDUgMS40IDUyLjUuNTggNTcuNWMtLjYzIDMuOS0uODMgMTI3LjM1LS4yIDEzMi44OGE2Ni44IDY2LjggMCAwIDAgMjggNDcuNTVjMy41NSAyLjUyIDEwLjMgNi4xNCAxMy42MiA3LjMyLjkuMzIgMS43NS42NSAxLjg4Ljc1Ljk1LjY4IDguNzIgMi42MiAxMy42MiAzLjQzIDMuOS42MiAxMjcuMzUuODIgMTMyLjg4LjE5YTY2LjggNjYuOCAwIDAgMCA0Ny41NS0yOCA3NCA3NCAwIDAgMCA4LjA3LTE1LjVjLjk4LTIuMTcgMi42LTguNjIgMy40My0xMy42Mi42Mi0zLjkuODItMTI3LjM1LjE5LTEzMi44OGE2Ni44IDY2LjggMCAwIDAtMjgtNDcuNTUgNzQgNzQgMCAwIDAtMTMuMjQtNy4xN2wtMi4yNi0uOWMtMi4xNy0uOTgtOC42Mi0yLjYtMTMuNjItMy40M0MxODguODgtLjAzIDY0LjEtLjE4IDU5LjI1LjQiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTc3LjQzIDUxLjA3QzE2Mi43MyA2NS44OCAxNDcgNzIuMjIgMTIwLjc1IDc0Yy0xOC42IDEuMjUtMjcuMjcgMi44Mi0zNC40IDYuMjItOS4zNyA0LjQ4LTEzLjY4IDEwLjk4LTE0LjAyIDIxLjE2LS4xNiA0LjYyLjI1IDYuOTQgMS43NyAxMC4yNCAxLjg1IDQgMi4zNSA0LjAzIDcuNDUuNiA2Ljg4LTQuNjUgMTcuODgtOC4zNyAyOC45NS05LjgyIDMuMDUtLjQgOS4yMy0uOTUgMTYtMS40IDI1LjE1LTEuNyAzOC4xLTUuNjIgNDcuNTMtMTQuNDUgOS45Ny05LjM1IDE1Ljg3LTI2LjAzIDEyLjQ1LTM1LjE3LS44My0yLjIzLTMuMS00LjM4LTQuNi00LjM4LS4yIDAtMi4yIDEuODItNC40NSA0LjA3TTE2NiAxMDguNzVjLTYuOTIgNC4wNy0xNS4xNSA1LjgyLTMzLjUgNy4xMy0xMC40Mi43Mi0xNi42NSAxLjUtMjMuMiAyLjktMjYuNTUgNS42Mi00Mi4wNSAxOS43OS00Ni4yIDQyLjIyLS43IDMuNy0uNjUgMTAuNzUuMSAxNC40NyAyLjc1IDEzLjYzIDEwLjcgMjMuMjEgMjIuNzUgMjcuMjggMy4xIDEuMDUgMy4zMy40NSAxLjctNC4yLTMuODUtMTEuMDgtNC41Ny0yMi4wNS0xLjk3LTMwLjAzIDMuNi0xMS4yIDExLjcyLTE4LjkyIDIzLjItMjIuMDkgNi42Mi0xLjg2IDExLjU1LTIuNDEgMjMuNzQtMi42OCAxMC4wNi0uMjMgMTMuNDYtLjUgMTcuNDMtMS41MyAxMi41Ny0zLjE3IDIwLjI4LTEwLjU3IDIxLjgzLTIwLjk0LjQ1LTIuOTguNDUtMy45NiAwLTcuMzgtLjktNi43My0xLjgtNy41Mi01Ljg4LTUuMTUiLz48L3N2Zz4K";

export type FluidLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Fluid, brand colour #366EFF. */
export function FluidLogo({ size = 48, alt = "Fluid", style, ...props }: FluidLogoProps) {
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

export default FluidLogo;
