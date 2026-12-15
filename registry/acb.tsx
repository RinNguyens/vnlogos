// ACB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMzIuMTYiIGhlaWdodD0iNTMuMTciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjEuNzUgMC40IDEzMi4xNiA1My4xNyI+PHBhdGggZmlsbD0iIzAwMzhhOCIgZD0iTTEzMy41OSAzNC4zYy0uNy0zLjUxLTIuOS02LjQ1LTYuMDUtOC4wNC0uOTQtLjUxLTIuMDEtLjktMi43Ny0xLjI4IDEuMi0uOTYgMi43LTEuNzkgMy43Mi0zYTExLjQgMTEuNCAwIDAgMCAyLjU4LTEwLjE2IDExIDExIDAgMCAwLTUuNzMtNy45OGMtMy4xNS0xLjc5LTYuNjEtMi4zNi0xMC4xNC0yLjQyLTUuOC0uMDctMTEuNjUgMC0xNy40NCAwLTEuNDUgMC0xLjc2LjMyLTEuNzYgMS43OHY0Ni41YzAgMS4zMy4zOCAxLjc4IDEuNyAxLjc4IDIuNTIgMCA1LjA0LjA2IDcuNTUgMCA1LjA0LS4xMyAxMC4wMS0uMiAxNS4wNS0uNDVhMTYgMTYgMCAwIDAgNy44LTIuNDkgMTEgMTEgMCAwIDAgNC43My01LjYyIDE0LjQgMTQuNCAwIDAgMCAuNzYtOC42Mm0tMjYuNjQtMjMuODJjMy4yOC4zMiA2LjQ5LS41IDkuNjQuNTEgMi4zOS43NyAzLjY1IDIuNjIgMy40NiA1LjMtLjE5IDIuMTEtMS4xMyA0LjIyLTMuOSA0LjYtMi45Ni40NS02LjA1LjQ1LTkuMi43em0xNS4zIDI2Ljc2YTUuMzQgNS4zNCAwIDAgMS00LjcyIDQuODVjLTMuNDYuNDUtNi45OS40NS0xMC41OC43VjI5Ljc4YzMuNzguMjUgNy41LS41MSAxMS4xNS43IDIuNjQuOSA0LjQ3IDIuNjggNC4xNSA2Ljc3TTczLjk2LjQ2YzUuOTguMTkgMTEuNDYgMS45OCAxNi4wNiA2bDEuMDcuOWMxIC44MiAxLjEzIDEuNi4xMiAyLjY4YTY4IDY4IDAgMCAxLTQuNzIgNC44NXEtLjQ3LjUtMS4xMy41MWMtLjY2LjAxLS44OC0uMi0xLjE0LS41MWExNSAxNSAwIDAgMC03LjMtMy41OCAxMy43IDEzLjcgMCAwIDAtMTAuMjYgMi41Yy00LjIyIDMuMDYtNi40OSA3LjUzLTYuNjEgMTMuMDguMDYgNy4xIDQuMDkgMTIuOTcgMTAuMzIgMTUuMDcgNS4zIDEuOCA5Ljk1LjQ1IDE0LjEtMy4yNS44OS0uNzcgMS40NS0uODMgMi4yIDAgMS42NSAxLjY2IDMuMjIgMy4zMiA0Ljg2IDQuOTguODIuOS44MiAxLjcyLS4wNyAyLjU1YTI1LjEgMjUuMSAwIDAgMS0yNC45MyA2LjEzIDI1IDI1IDAgMCAxLTkuMzgtNS40MiAyNS41IDI1LjUgMCAwIDEtOC4zMS0xNS4zM2MtMS4yLTcuODUuMzgtMTUuMTMgNS4zNS0yMS4zMyAzLjc4LTQuNzkgOC42OS04LjA0IDE0LjczLTkuMTNhMTkgMTkgMCAwIDEgNS4wNC0uNyIvPjxwYXRoIGZpbGw9IiMwMGFmZmYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTg0LjQ3IDI3LjA5YTkuMiA5LjIgMCAwIDEtNC42NSA3Ljg1IDguOSA4LjkgMCAwIDEtOS0uMTMgOS4zIDkuMyAwIDAgMS00LjQxLTcuOThjMC0yLjQyLjk0LTQuNzIgMi42NC02LjQ1YTguNSA4LjUgMCAwIDEgNi4zNi0yLjU1YzQuOTcgMCA5LjEzIDMuNyA5LjA2IDkuMjYiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGZpbGw9IiMwMDM4YTgiIGQ9Ik0yNS44NiAxMy44QzIzLjg0IDIwIDIxLjg5IDI2IDE5Ljg4IDMyLjA4aDExLjc3em03LjI0LTkuOXE0LjQ2IDEyLjQ2IDkgMjQuOTFsNy45NCAyMS43MWMuNTYgMS42LjMxIDEuOTItMS4zOSAxLjkySDM5LjlhMi4yIDIuMiAwIDAgMS0yLjI3LTEuNjZjLTEtMy4wNy0yLjA3LTYuMDctMy4wMi05LjEzYS43LjcgMCAwIDAtLjMxLS41OCAxIDEgMCAwIDAtLjYzLS4xOUgxNy45M2MtLjYzIDAtLjgyLjI1LTEuMDEuNzctMSAzLjA2LTIuMDggNi4xMy0zLjAyIDkuMjZhMS45IDEuOSAwIDAgMS0yLjA4IDEuNDZIMy4xM2MtMS4yNiAwLTEuNTctLjQ0LTEuMTMtMS42NmExOTQyIDE5NDIgMCAwIDAgNi40OC0xNy4zN3EyLjY0LTYuOTkgNS4xNy0xMy45OGMxLjg4LTUuMDQgMy43LTEwLjE1IDUuNi0xNS4yLjU3LTEuNCAxLjItMS43OSAyLjctMS43OWg4Ljg4YTIuMiAyLjIgMCAwIDEgMi4yNyAxLjU0Ii8+PC9zdmc+Cg==";
const mask = color;

export type AcbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
  /** "mono" draws the logo in one colour: `tint`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;
};

/** ACB wordmark, brand colour #0038A8. The colour logo is made for light backgrounds. */
export function AcbLogo({ height = 24, variant = "color", tint = "currentColor", alt = "ACB", style, ...props }: AcbLogoProps) {
  if (variant === "mono") {
    const m = `url("${mask}") center / contain no-repeat`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * 2.486), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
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

export default AcbLogo;
