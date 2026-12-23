// Optimism logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9Im9wdGltaXNtLWMiPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiIGZpbGw9IiNmZjA0MjEiLz48ZyBjbGlwLXBhdGg9InVybCgjb3B0aW1pc20tYykiPjxwYXRoIGZpbGw9IiNmYWZhZjkiIGQ9Ik04MC40IDg2LjRxLTI1LjMgMi0zNS4xIDE3LjNjLTcuNiAxMi0xMCAzMy4xLTUgNDQgNC44IDEwLjQgMTUgMTUuNyAzMS42IDE2LjYgMjQuNSAxLjIgMzkuNy01LjIgNDcuNy0yMC4zYTU4IDU4IDAgMCAwIDQuNC0zNy43IDIxIDIxIDAgMCAwLTYtMTAuMWMtNC45LTUtMTEuNi04LTIxLjUtOS4zYTE0MiAxNDIgMCAwIDAtMTYuMS0uNW04LjggMTguM2MxMS41IDEuMyAxNS42IDYuOSAxNCAxOS41LTIgMTUtOC43IDIxLjQtMjMuMiAyMnEtMTcuNy42LTIwLTEwLjZjLS41LTIuNy0uMS0xMC41LjYtMTMuNiAyLjgtMTEuMiA4LjQtMTUuOSAyMC44LTE3LjMgMS42LS4yIDUuNC0uMiA3LjggME0xMzkgODguNGwtLjggNS42YzAgLjgtMS4yIDguOC0yLjUgMTcuOGwtNS4xIDM2LjJjLTEuMSA3LjgtMiAxNC4zLTEuOSAxNC41LjEuMyAxLjguMyAxMC41LjNoMTAuNGwuMy0uNSAxLjMtOC44Yy43LTQuNiAxLjMtOC40IDEuNS04LjZzMy40LS4zIDE0LjctLjNjMTUuMiAwIDE3LS4xIDIyLjUtMS4yIDE0LjYtMyAyMi42LTE0LjQgMjIuNS0zMi4yIDAtNC42IDAtNS4yLS42LTcuNC0yLjMtOC41LTguMy0xMy4yLTE5LjYtMTUuMS0zLjMtLjYtNTMtLjgtNTMuMi0uM200My43IDE3LjVjNS40LjYgNy42IDIuNSA3LjggN3EuNiAxMS04LjggMTMuOGMtMS45LjUtMi41LjUtMTQuMi42bC0xMi40LS4xYy0uMi0uMyAyLjctMjAuOCAzLTIxLjMuNC0uNCAyMS4yLS40IDI0LjYgMCIvPjwvZz48L3N2Zz4K";

export type OptimismLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Optimism, brand colour #FF0421. */
export function OptimismLogo({ size = 48, alt = "Optimism", style, ...props }: OptimismLogoProps) {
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

export default OptimismLogo;
