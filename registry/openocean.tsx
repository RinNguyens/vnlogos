// OpenOcean logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjU4IDc0IDM5OCAzNjQiPjxwYXRoIGQ9Ik00MDMuMyAzMTUuMWM4LjktMiAyMC40LTIuMiAzMC4zLTQgNS42LTEgMTAuMS0yIDE0LjgtNSAuOS0yLjQgMS41LTEuNiAxLjUtNS4yVjI2OWMtOS43LTQtNi45LTEuNy0xNi40LjFsLTQuOC44Yy0yLjMuMy0xMCAxLjQtMTEuOCAxLjMtMi45LS4yLTIuMS0uNi0zLjMtLjggMC0uMi0uNi0uNC0xLTIuNC0uMi0uNy4xLTUuMi4xLTYuM2wuMS02LjNjLjUtMS44IDEtMiAxLjItMi40IDMuOC0xLjEgMi41LS44IDYuNi0xLjQgNi41LS43IDEzLjUtMi4yIDE5LjktMy43IDUuMi0xLjQgMy44LS42IDguMS0zLjYuOS0yLjYgMS4zLTEuNSAxLjMtNS4zdi0yNi42YzAtNC42LTEuMy00LjQtNC02LjctLjYtLjEtMS4yLS43LTIuNi0uNy0uOCAwLTUuNiAxLjUtNi43IDEuOGE5MiA5MiAwIDAgMS0yOSAyLjVjLTQtNy03LjItMTkuNS0xMS4zLTI4LjFhMTczLjUgMTczLjUgMCAwIDAtMzAzLjUtMjEuOSAxNzIgMTcyIDAgMCAwLTI1LjYgNjMuNWMtMS4yIDYuNy0zIDE2LjItMyAyMi45djE2LjFjMCAyOC40IDEwLjUgNjEuNCAyNS4zIDg1LjdhMTczLjggMTczLjggMCAwIDAgMzAxLTUuNmM1LjEtOC44IDguMS0xOC4zIDEyLjgtMjYuOE0zNTUgMjAwLjZjLS42LjItLjEuOS0yLjMgMS4xLS44LjEtNy41LTEuNy04LjgtMi05LjgtMi4zLTI2LjctNS4yLTM2LjYtNS4ySDI5NGExMTMgMTEzIDAgMCAwLTI4LjkgNC40Yy00LjcgMS42LTQuMiAxLjYtOCA0LjVWMjQxYzguNyAyLjggNS44IDEuOSAxNC40LjFsOC45LTEuNmMyMS44LTMuNyA0Ni0yLjYgNjcgMy43bDIxIDYuM2MuNyAzLjcgMS4zIDguOS41IDEyLjgtLjcgMy43LS43IDEuOS0xLjMgMy42LTMuMS4yLTEuNy43LTUuNC0uMmwtMjAuOS00LjktMTMtMi42LTE1LjMtMS44LTIwLjMtLjNjLTEwLjUgMC0yNy4yIDIuNi0zNS43IDguOHYzMi43YzAgMy42IDEuNSAzLjggMy4yIDUuOCA1LjYgMS4yIDMuMiAxLjEgOC44LS4yIDYuNi0xLjYgMjAuOS00LjEgMjcuNS00LjFoMjAuM2M4LjQgMCAyMy4zIDMuNSAzMS40IDUuOSAxLjQuNCA2LjQgMS43IDcuMyAyLjMgMS4zLjkgMS41IDEuNyAxLjggMS45LTYgMjEuMy0zMC44IDQ2LjYtNDkuNCA1OC40cS0xMC44IDYuOS0yMi44IDExLjVhMTMwIDEzMCAwIDAgMS0xNTcuNi01My4zIDEzMyAxMzMgMCAwIDEtOC0xMjQuOSAxMzAuMyAxMzAuMyAwIDAgMSAyMzUuOC00LjFjLjkgNC4xLS4yIDIuNC0uMyAzLjgiLz48L3N2Zz4K";

export type OpenoceanLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** OpenOcean, brand colour #000000. */
export function OpenoceanLogo({ size = 48, alt = "OpenOcean", style, ...props }: OpenoceanLogoProps) {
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

export default OpenoceanLogo;
