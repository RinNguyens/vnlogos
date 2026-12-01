// HSBC Vietnam logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZlcnNpb249IjEuMSIgaWQ9IkhTQkNfeDVGX01BU1RFUkJSQU5EX3g1Rl9MT0dPX3g1Rl9XV194NUZfQ01ZSyIgeD0iMHB4IiB5PSIwcHgiIHZpZXdCb3g9IjMuODkgMC4zNSAxMzcuNzEgMzcuMjkiIHhtbDpzcGFjZT0icHJlc2VydmUiPgo8Zz4KCTxwYXRoIGQ9Ik05NC4zLDIwLjFoLTYuN3Y2LjZoLTMuNFYxMS4yaDMuNHY2LjNoNi43di02LjNoMy40djE1LjVoLTMuNFYyMC4xeiIgLz4KCTxwYXRoIGQ9Ik0xMDUuOCwyN2MtMy4zLDAtNi4xLTEuMy02LjItNWgzLjRjMCwxLjcsMSwyLjYsMi45LDIuNmMxLjQsMCwyLjktMC43LDIuOS0yLjJjMC0xLjItMS4xLTEuNi0yLjgtMi4xbC0xLjEtMC4zICAgYy0yLjQtMC43LTQuOS0xLjctNC45LTQuNGMwLTMuNSwzLjItNC42LDYuMi00LjZjMywwLDUuNiwxLjEsNS42LDQuNWgtMy40Yy0wLjEtMS40LTAuOS0yLjItMi41LTIuMmMtMS4yLDAtMi41LDAuNy0yLjUsMiAgIGMwLDEuMSwxLDEuNSwzLjIsMi4ybDEuMywwLjRjMi43LDAuOCw0LjMsMS44LDQuMyw0LjNDMTEyLjIsMjUuNywxMDguOCwyNywxMDUuOCwyN3oiIC8+Cgk8cGF0aCBkPSJNMTE0LjEsMTEuMmg1LjRjMS43LDAsMi40LDAsMywwLjJjMS45LDAuNCwzLjMsMS43LDMuMywzLjdjMCwyLTEuMywzLTMuMSwzLjVjMi4xLDAuNCwzLjYsMS41LDMuNiwzLjggICBjMCwzLjUtMy41LDQuMy02LjIsNC4zaC02LjFWMTEuMnogTTExOS41LDE3LjdjMS41LDAsMy0wLjMsMy0yLjFjMC0xLjYtMS40LTItMi44LTJoLTIuNHY0LjFIMTE5LjV6IE0xMTkuOSwyNC40ICAgYzEuNiwwLDMuMS0wLjQsMy4xLTIuM2MwLTEuOC0xLjMtMi4zLTIuOS0yLjNoLTIuN3Y0LjVIMTE5Ljl6IiAvPgoJPHBhdGggZD0iTTEzNS4yLDI3Yy01LDAtNy4zLTMuMi03LjMtNy45YzAtNC43LDIuNS04LjIsNy40LTguMmMzLjEsMCw2LjEsMS40LDYuMiw0LjloLTMuNWMtMC4yLTEuNS0xLjItMi40LTIuNy0yLjQgICBjLTMsMC0zLjksMy4zLTMuOSw1LjdjMCwyLjUsMC45LDUuMywzLjgsNS4zYzEuNSwwLDIuNi0wLjgsMi45LTIuNGgzLjVDMTQxLjIsMjUuNywxMzguNCwyNywxMzUuMiwyN3oiIC8+Cgk8Zz4KCQk8cmVjdCB4PSIyMi41IiB5PSIwLjUiIHdpZHRoPSIzNyIgaGVpZ2h0PSIzNyIgZmlsbD0iI0ZGRkZGRiIgLz4KCQk8cG9seWdvbiBwb2ludHM9IjU5LjYsMzcuNSA3OC4xLDE5IDU5LjYsMC41IDU5LjYsMC41ICAgIiBmaWxsPSIjREIwMDExIiAvPgoJCTxwb2x5Z29uIHBvaW50cz0iMjIuNSwzNy41IDQsMTkgMjIuNSwwLjUgMjIuNSwwLjUgICAiIGZpbGw9IiNEQjAwMTEiIC8+CgkJPHBvbHlnb24gcG9pbnRzPSI1OS42LDAuNSA0MSwxOSAyMi41LDAuNSAyMi41LDAuNSAgICIgZmlsbD0iI0RCMDAxMSIgLz4KCQk8cG9seWdvbiBwb2ludHM9IjIyLjUsMzcuNSA0MSwxOSA1OS42LDM3LjUgNTkuNiwzNy41ICAgIiBmaWxsPSIjREIwMDExIiAvPgoJPC9nPgo8L2c+Cjwvc3ZnPg==";
const mask = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZlcnNpb249IjEuMSIgaWQ9IkhTQkNfeDVGX01BU1RFUkJSQU5EX3g1Rl9MT0dPX3g1Rl9XV194NUZfQ01ZSyIgeD0iMHB4IiB5PSIwcHgiIHZpZXdCb3g9IjMuODkgMC4zNSAxMzcuNzEgMzcuMjkiIHhtbDpzcGFjZT0icHJlc2VydmUiPgo8Zz4KCTxwYXRoIGQ9Ik05NC4zLDIwLjFoLTYuN3Y2LjZoLTMuNFYxMS4yaDMuNHY2LjNoNi43di02LjNoMy40djE1LjVoLTMuNFYyMC4xeiIgLz4KCTxwYXRoIGQ9Ik0xMDUuOCwyN2MtMy4zLDAtNi4xLTEuMy02LjItNWgzLjRjMCwxLjcsMSwyLjYsMi45LDIuNmMxLjQsMCwyLjktMC43LDIuOS0yLjJjMC0xLjItMS4xLTEuNi0yLjgtMi4xbC0xLjEtMC4zICAgYy0yLjQtMC43LTQuOS0xLjctNC45LTQuNGMwLTMuNSwzLjItNC42LDYuMi00LjZjMywwLDUuNiwxLjEsNS42LDQuNWgtMy40Yy0wLjEtMS40LTAuOS0yLjItMi41LTIuMmMtMS4yLDAtMi41LDAuNy0yLjUsMiAgIGMwLDEuMSwxLDEuNSwzLjIsMi4ybDEuMywwLjRjMi43LDAuOCw0LjMsMS44LDQuMyw0LjNDMTEyLjIsMjUuNywxMDguOCwyNywxMDUuOCwyN3oiIC8+Cgk8cGF0aCBkPSJNMTE0LjEsMTEuMmg1LjRjMS43LDAsMi40LDAsMywwLjJjMS45LDAuNCwzLjMsMS43LDMuMywzLjdjMCwyLTEuMywzLTMuMSwzLjVjMi4xLDAuNCwzLjYsMS41LDMuNiwzLjggICBjMCwzLjUtMy41LDQuMy02LjIsNC4zaC02LjFWMTEuMnogTTExOS41LDE3LjdjMS41LDAsMy0wLjMsMy0yLjFjMC0xLjYtMS40LTItMi44LTJoLTIuNHY0LjFIMTE5LjV6IE0xMTkuOSwyNC40ICAgYzEuNiwwLDMuMS0wLjQsMy4xLTIuM2MwLTEuOC0xLjMtMi4zLTIuOS0yLjNoLTIuN3Y0LjVIMTE5Ljl6IiAvPgoJPHBhdGggZD0iTTEzNS4yLDI3Yy01LDAtNy4zLTMuMi03LjMtNy45YzAtNC43LDIuNS04LjIsNy40LTguMmMzLjEsMCw2LjEsMS40LDYuMiw0LjloLTMuNWMtMC4yLTEuNS0xLjItMi40LTIuNy0yLjQgICBjLTMsMC0zLjksMy4zLTMuOSw1LjdjMCwyLjUsMC45LDUuMywzLjgsNS4zYzEuNSwwLDIuNi0wLjgsMi45LTIuNGgzLjVDMTQxLjIsMjUuNywxMzguNCwyNywxMzUuMiwyN3oiIC8+Cgk8Zz4KCQkKCQk8cG9seWdvbiBwb2ludHM9IjU5LjYsMzcuNSA3OC4xLDE5IDU5LjYsMC41IDU5LjYsMC41ICAgIiBmaWxsPSIjREIwMDExIiAvPgoJCTxwb2x5Z29uIHBvaW50cz0iMjIuNSwzNy41IDQsMTkgMjIuNSwwLjUgMjIuNSwwLjUgICAiIGZpbGw9IiNEQjAwMTEiIC8+CgkJPHBvbHlnb24gcG9pbnRzPSI1OS42LDAuNSA0MSwxOSAyMi41LDAuNSAyMi41LDAuNSAgICIgZmlsbD0iI0RCMDAxMSIgLz4KCQk8cG9seWdvbiBwb2ludHM9IjIyLjUsMzcuNSA0MSwxOSA1OS42LDM3LjUgNTkuNiwzNy41ICAgIiBmaWxsPSIjREIwMDExIiAvPgoJPC9nPgo8L2c+Cjwvc3ZnPg==";

export type HsbcLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
  /** "mono" draws the logo in one colour: `tint`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;
};

/** HSBC Vietnam wordmark, brand colour #DB0011. The colour logo is made for light backgrounds. */
export function HsbcLogo({ height = 24, variant = "color", tint = "currentColor", alt = "HSBC Vietnam", style, ...props }: HsbcLogoProps) {
  if (variant === "mono") {
    const m = `url("${mask}") center / contain no-repeat`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * 3.693), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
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

export default HsbcLogo;
