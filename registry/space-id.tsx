// SPACE ID logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InNwYWNlLWlkLWMiPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiIGZpbGw9IiMxZWVmYTQiLz48ZyBjbGlwLXBhdGg9InVybCgjc3BhY2UtaWQtYykiPjxwYXRoIGQ9Ik05My4xIDUwLjdjLTguMyAxLTE0LjYgMy4zLTIwLjggNy42YTQ2IDQ2IDAgMCAwLTE5LjUgMzNjLS40IDMuMy0uNCA2My44IDAgNjcuMWE0NS40IDQ1LjQgMCAwIDAgMzcuNyA0MC40YzIuOC41IDY2IC41IDY4LjggMGE0NSA0NSAwIDAgMCAzNi44LTM1YzEuMS01LjIgMS4yLTYuMiAxLjItMzkgMC0yMC0uMi0zMi0uMy0zMy41YTQ2IDQ2IDAgMCAwLTMyLjctMzkuMmMtNS42LTEuNS0zLjItMS40LTM4LjMtMS41ek0xNTUuOCA2OWEyNyAyNyAwIDAgMSAyMyAyMS4zYy45IDMuNi45IDY1LjUgMCA2OS4xYTI4IDI4IDAgMCAxLTIwLjggMjFjLTIgLjUtNTkuNi44LTYzLjYuNGEyNyAyNyAwIDAgMS0yMy41LTIxLjRjLS44LTMuNi0uOC02NS4xIDAtNjguOWEyNyAyNyAwIDAgMSAyMy43LTIxLjZjMS44LS4yIDU5LjQtLjEgNjEuMi4xbS0xMCAyOS44Yy01IDEuMy04IDUuMi04LjYgMTAuN3EtMS4yIDExLjkgNi41IDE1LjVsMiAuOWg5LjdsMS45LTFxNC43LTIuNCA2LjEtNy4yYy41LTIuMS41LTkuMi0uMS0xMS4yYTExIDExIDAgMCAwLTguNS03LjdjLTEuNy0uNC03LjMtLjMtOSAwbS0uMyA0MS40Yy00LjggMS4yLTcuOCA1LTguMyAxMC41LS42IDYuMS40IDEwIDMuMiAxMyAyLjcgMi45IDUuMyAzLjcgMTEuMSAzLjUgNS4yLS4yIDcuNS0xLjIgMTAtNC42IDItMi40IDIuMS0zLjMgMi4xLTkuMlYxNDhsLS44LTEuN2ExMiAxMiAwIDAgMC03LjQtNi4zYy0yLS41LTgtLjUtOS45IDAiLz48L2c+PC9zdmc+Cg==";

export type SpaceIdLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** SPACE ID, brand colour #1EEFA4. */
export function SpaceIdLogo({ size = 48, alt = "SPACE ID", style, ...props }: SpaceIdLogoProps) {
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

export default SpaceIdLogo;
