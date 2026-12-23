// eCash logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAuMSAwLjIgMjQ5LjkgMjQ5LjkiPjxkZWZzPjxjbGlwUGF0aCBpZD0iZWNhc2gtYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1LjEiIHI9IjEyNC45Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1LjEiIHI9IjEyNC45IiBmaWxsPSIjMDA3NGMyIi8+PGcgY2xpcC1wYXRoPSJ1cmwoI2VjYXNoLWMpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTIyLjggNTYuNWMtMiAuMy0zLjUgMS04LjcgNGwtMjQgMTMuOC0yMC43IDEyLjFhMTMgMTMgMCAwIDAtNS4zIDcuNGMtLjUgMi0uNSA2MC41IDAgNjIuNCAxIDMuOSAzLjIgNi4zIDguMiA5LjIgNDcuNyAyNy41IDQ3LjMgMjcuMyA0OS4zIDI3LjggMi4zLjYgMy45LjcgNi4yLjIgMi4xLS41IDEuNCAwIDE4LTkuN2wyNC42LTE0LjFjMTIuNy03LjQgMTMuOC04LjQgMTUuMi0xMyAuNC0xLjYuNi0yNy4yLjItMjcuNC0uMS0uMS0xMi41IDctMjcuNSAxNS42LTMyLjkgMTktMzEgMTgtMzMuNCAxOHMtMiAuMi0xNy41LTguOGMtMTMuNi03LjgtMTQuNS04LjUtMTUuNi0xMC43bC0uNy0xLjR2LTMzLjVsLjktMS43cS44LTEuNiAxLjctMi41Yy44LS43IDI1LjMtMTUgMjgtMTYuNGE5IDkgMCAwIDEgNS43LS4xYzIuMi44IDE0LjQgNy44IDE0LjcgOC41LjQuOS0uMSAxLjItMTIgOGwtMTUuMyA4LjhhMzYgMzYgMCAwIDAtNC44IDMuMmMtLjUuNi0uNSAxLS41IDguOHY4LjNsLjcuN2MuNy44IDEzLjMgOC4xIDE0LjMgOC40LjguMi43LjMgOS00LjVsNDIuNC0yNC41YzIuNy0xLjUgNS40LTMuMiA2LTMuOGExNiAxNiAwIDAgMCAuMy0yMS43IDk4IDk4IDAgMCAwLTE2LjMtMTBsLTI0LjUtMTRjLTUuMy0zLjEtMTAuMi02LTExLTYuM2ExMyAxMyAwIDAgMC03LjctMS4xIi8+PC9nPjwvc3ZnPgo=";

export type EcashLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** eCash, brand colour #0074C2. */
export function EcashLogo({ size = 48, alt = "eCash", style, ...props }: EcashLogoProps) {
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

export default EcashLogo;
