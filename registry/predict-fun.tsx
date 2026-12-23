// Predict.fun logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InByZWRpY3QtZnVuLWMiPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiIGZpbGw9IiM2ZTU3ZjkiLz48ZyBjbGlwLXBhdGg9InVybCgjcHJlZGljdC1mdW4tYykiPjxwYXRoIGZpbGw9IiMxMTE5MjciIGQ9Ik0xMzQuNSA1Mi44Yy0yIC4yLTcuMSAxLjQtNy43IDEuNy0xLjMuNy01LjYgMS41LTggMS41LTIuNiAwLTIuMi4xLTkuMy0yLjVhMTkgMTkgMCAwIDAtMTMuNCAxLjFxLTE4LjUgNy41LTIyLjQgMTIuOC03LjIgOS44IDEgMTljNS41IDYgNy4yIDkuMSA3LjkgMTQuNy40IDMuMy4zIDYwLjEtLjEgNjQtLjUgNS41LTIuNCA4LjctNyAxMmExNCAxNCAwIDAgMC00LjcgNS45bC0xIDEuOXYzLjVjMCAzLjMuMSAzLjYuOCA1IDIuOCA2LjQgNy43IDkuNCAxNi41IDEwLjEgNCAuMyAyMy45LjMgMjcuOCAwIDUuMi0uNCA4LjUtMS40IDExLjQtMy40IDUuNi00IDgtMTIgNS4xLTE4YTE1IDE1IDAgMCAwLTYuNy02LjZjLTQuMi0yLjYtNS0zLjktNC45LTggMC0xLjkuMi0yLjMuOC0zIDEuMy0xLjggMS43LTEuOSA5LjQtMS45bDguNC0uMmE1MiA1MiAwIDAgMCA0Ni45LTQ3YzMuNS0yNi45LTguMy01MC45LTI5LjQtNTkuM2E0OSA0OSAwIDAgMC0yMS40LTMuNG0xLjIgMzEuOHExMS4zIDMuNyAxMS4zIDI2LjdjMCAxNC44LTQgMjItMTIuNiAyMi42LTcuMi40LTExLjQtMi0xMy43LThsLS44LTJWOTVsLjgtMi4zYy41LTEuMyAxLjEtMi45IDEuNS0zLjQgMi44LTQuNSA4LjItNi41IDEzLjUtNC44Ii8+PC9nPjwvc3ZnPgo=";

export type PredictFunLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Predict.fun, brand colour #6E57F9. */
export function PredictFunLogo({ size = 48, alt = "Predict.fun", style, ...props }: PredictFunLogoProps) {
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

export default PredictFunLogo;
