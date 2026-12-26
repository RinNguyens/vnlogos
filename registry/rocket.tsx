// Rocket logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiNlZWUwMTEiIGQ9Ik0xMjYuNCAxMjUuMVYzODVoMTEyLjdWMjc1LjVjMTIuNy0uOCAzNC4zLTIuMSAzNC4zIDE2Ljd2OTIuN0gzODZ2LTc1YzAtMTIuMy0xLjktMjUuNi03LjYtMzYuNC03LjMtMTMuOC0xNy4zLTE0LjQtMjkuMi0xOS43IDI3LjUtOC41IDM2LjgtMjEuOSAzNi44LTUxLjR2LTE4LjJjMC0yMC0zLjktNDIuNS0yNC41LTUxLjJhMTM1IDEzNSAwIDAgMC00Mi4yLTcuOXpNMjM5IDIzMC4ydi02MC40YzEyLjgtLjkgMzQuMy0xLjEgMzQuMyAxNy40djIyLjVjMCAyMi41LTE3LjEgMjItMzQuMyAyMC41Ii8+PC9zdmc+Cg==";

export type RocketLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Rocket, brand colour #EEE011. */
export function RocketLogo({ size = 48, alt = "Rocket", style, ...props }: RocketLogoProps) {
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

export default RocketLogo;
