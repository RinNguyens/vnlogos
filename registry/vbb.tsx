// VietBank logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAyIiBoZWlnaHQ9IjI0MSIgdmlld0JveD0iMTQuOCAxNC4yIDEwMDIgMjQxIj48cGF0aCBmaWxsPSIjZjY5MzIyIiBkPSJtMTI2IDI3LjUgOTMuNyA1NHExLjQgMSAxLjUgMi43djEwOC4xcS0uMSAxLjctMS41IDIuNkwxMjYgMjQ5Yy0uOC42LTIuMi42LTMgMGwtOTMuNi01NGEzIDMgMCAwIDEtMS42LTIuNlY4NC4ycS4xLTEuNyAxLjUtMi42bDkzLjctNTRjLjgtLjYgMi4yLS42IDMgMCIvPjxwYXRoIGZpbGw9IiNmOWRkNDQiIGQ9Im0yMTMuMiAxODYgOCA4LTk2LjcgNTYuMi04LTguM3oiLz48cGF0aCBmaWxsPSIjZmJjMDE4IiBkPSJtMTE4IDE5LjUgOTMuNyA1NHExLjQgMSAxLjUgMi43djEwOC4xcS0uMSAxLjctMS41IDIuNkwxMTggMjQxYy0uOC42LTIuMi42LTMgMGwtOTMuNi01NGEzIDMgMCAwIDEtMS42LTIuNlY3Ni4ycS4xLTEuNyAxLjUtMi42bDkzLjctNTRjLjgtLjYgMi4yLS42IDMgMCIvPjxwYXRoIGZpbGw9IiNkZDM3MjkiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTUwLjUgOTYuNWgzMGwxMyAzOCAxMi4zLTM4SDE1N2MxLjguMyA3LjQuNiAxMC41IDEuOHM1LjkgMy4zIDggNS43IDQgNi4zIDQuOSA5IC43IDQuNy4yIDctMiA1LTMuMSA3LTQuMSAzLjQtMy45IDQuOCAzLjcgMi4yIDUuMiAzLjcgMyAzLjQgMy44IDUuNSAxIDQuMyAxIDcgMCA2LjMtMSA5LTIuNiA1LjQtNC42IDcuMy01IDMuMi03LjUgMy45LTYuMi4zLTcuNS4zSDc1LjJ6bTgzIDIxaDE1LjhjMS4yIDAgMi4yIDEgMi4yIDIuMnYyLjZjMCAxLjItMSAyLjItMi4yIDIuMmgtMTUuOHptMCAyNWgxNS44YzEuMiAwIDIuMiAxIDIuMiAyLjJ2Mi42YzAgMS4yLTEgMi4yLTIuMiAyLjJoLTE1Ljh6Ii8+PHBhdGggZmlsbD0iIzBjNThhNCIgZD0iTTI2My41IDkyLjVoNDAuMWwxMS44IDMxLjUgMTEuOC0zMS41aDQwLjJsLTI3LjkgODRoLTQ3LjJ6bTEwOCAwaDM3djg0aC0zN3ptNDYgMGg3M3YyN2gtMzd2NmgzN3YxN2gtMzd2N2gzN3YyN2gtNzN6bTgwIDBoODZ2MjdoLTI1djU3aC0zN3YtNTdoLTI0eiIvPjxwYXRoIGZpbGw9IiNkMjI1MmQiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTU4OC41IDkyLjVINjU0YzEuOC43IDggMi4zIDExIDRzNS42IDQgNy41IDYuNSAzIDYuMiAzLjcgOSAuNyA1LjMuMiA4LTEuMyA1LjYtMi45IDgtNi43IDQuNy02LjUgNi41IDUuNSAyLjggNy41IDQuNSAzLjUgMy44IDQuNSA2IDEuNSA0LjMgMS42IDctLjEgNi0xIDktMiA2LjItNC4xIDguNS01LjcgNC4zLTguNSA1LjUtNi43IDEuMy04IDEuNWgtNzAuNXptMzQgMjRoMTVhNCA0IDAgMSAxIDAgOGgtMTV6bTAgMjloMTVhNCA0IDAgMSAxIDAgOGgtMTV6bTg4LjktNTNoNTAuNGwyOS43IDg0aC0zNS43bC00LjYtMTJoLTMxLjdsLTQuNSAxMmgtMzQuMnptMjMuOSAyOCA3LjcgMjFoLTE1em02My4yLTI4aDM2LjhsMjUuMSA0Mi4xVjkyLjVoMzYuMXY4NGgtMzguNmwtMjMuNS0zOS43djM5LjdoLTM1Ljl6bTEwNi41IDBoNDMuNXYzMy43bDE5LjQtMzMuN2g0MC43bC0yNS4yIDM5LjQgMjguNCA0NC42aC00NUw5NDguNSAxNDF2MzUuNUg5MDV6Ii8+PC9zdmc+Cg==";
const mask = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAyIiBoZWlnaHQ9IjI0MC4yIiB2aWV3Qm94PSIxNC44IDE0LjIgMTAwMiAyNDAuMiI+PHBhdGggZmlsbD0iIzBjNThhNCIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJtMTE4IDE5LjUgOTQuOCA1NC44cS40LjEuNi40bDYuOSA2LjlxLjggMSAuOCAydjEwOC43cS0uMSAxLjctMS40IDIuNkwxMjYgMjQ5Yy0uOC42LTIuMi42LTMgMGwtOTQuOC01NC43cS0uNC0uMS0uNi0uNGwtNi45LTYuOXEtLjgtMS0uOS0yVjc2LjFxLjItMS43IDEuNS0yLjZsOTMuNy01NGMuOC0uNiAyLjItLjYgMyAwTTUwLjUgOTYuNGgzMGwxMyAzOCAxMi4zLTM4SDE1N2MxLjguMyA3LjQuNiAxMC41IDEuOHM1LjkgMy4zIDggNS43IDQgNi4zIDQuOSA5IC43IDQuNy4yIDctMiA1LTMuMSA3LTQuMSAzLjQtMy45IDQuOCAzLjcgMi4yIDUuMiAzLjcgMyAzLjQgMy44IDUuNSAxIDQuMyAxIDcgMCA2LjMtMSA5LTIuNiA1LjQtNC42IDcuMy01IDMuMi03LjUgMy45LTYuMi4zLTcuNS4zSDc1LjJ6bTgzIDIxaDE1LjhjMS4yIDAgMi4yIDEgMi4yIDIuMnYyLjZjMCAxLjItMSAyLjItMi4yIDIuMmgtMTUuOHptMCAyNWgxNS44YzEuMiAwIDIuMiAxIDIuMiAyLjJ2Mi42YzAgMS4yLTEgMi4yLTIuMiAyLjJoLTE1Ljh6bTEzMC01MGg0MC4xbDExLjggMzEuNSAxMS44LTMxLjVoNDAuMmwtMjcuOSA4NGgtNDcuMnptMTA4IDBoMzd2ODRoLTM3em00NiAwaDczdjI3aC0zN3Y2aDM3djE3aC0zN3Y3aDM3djI3aC03M3ptODAgMGg4NnYyN2gtMjV2NTdoLTM3di01N2gtMjR6bTkxIDBINjU0YzEuOC43IDggMi4zIDExIDRzNS42IDQgNy41IDYuNSAzIDYuMiAzLjcgOSAuNyA1LjMuMiA4LTEuMyA1LjYtMi45IDgtNi43IDQuNy02LjUgNi41IDUuNSAyLjggNy41IDQuNSAzLjUgMy44IDQuNSA2IDEuNSA0LjMgMS42IDctLjEgNi0xIDktMiA2LjItNC4xIDguNS01LjcgNC4zLTguNSA1LjUtNi43IDEuMy04IDEuNWgtNzAuNXptMzQgMjRoMTVhNCA0IDAgMSAxIDAgOGgtMTV6bTAgMjloMTVhNCA0IDAgMSAxIDAgOGgtMTV6bTg4LjktNTNoNTAuNGwyOS43IDg0aC0zNS43bC00LjYtMTJoLTMxLjdsLTQuNSAxMmgtMzQuMnptMjMuOSAyOCA3LjcgMjFoLTE1em02My4yLTI4aDM2LjhsMjUuMSA0Mi4xdi00MmgzNi4xdjg0aC0zOC42bC0yMy41LTM5Ljd2MzkuN2gtMzUuOXptMTA2LjUgMGg0My41djMzLjdsMTkuNC0zMy43aDQwLjdsLTI1LjIgMzkuNCAyOC40IDQ0LjZoLTQ1TDk0OC41IDE0MXYzNS41SDkwNXoiLz48L3N2Zz4K";

export type VbbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
  /** "mono" draws the logo in one colour: `tint`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;
};

/** VietBank wordmark, brand colour #0C58A4. The colour logo is made for light backgrounds. */
export function VbbLogo({ height = 24, variant = "color", tint = "currentColor", alt = "VietBank", style, ...props }: VbbLogoProps) {
  if (variant === "mono") {
    const m = `url("${mask}") center / contain no-repeat`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * 4.158), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={color}
      height={height}
      alt={alt}
      draggable={false}
      style={{ height, width: "auto", ...style }}
      {...props}
    />
  );
}

export default VbbLogo;
