// VietinBank logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1NjYiIGhlaWdodD0iMTQyIiBmaWxsPSJub25lIiB2aWV3Qm94PSIwIDAgNTY2IDE0MiI+PHBhdGggZmlsbD0iIzAwNjA5NSIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNDkyLjkgNDBINTI2djI5YTEwOSAxMDkgMCAwIDEgMzQuNiAxMS41IDU3IDU3IDAgMCAwLTMuNC01NC40IDU2LjYgNTYuNiAwIDAgMC05NS41IDAgNTcgNTcgMCAwIDAtMy41IDU0LjRBMTA5IDEwOSAwIDAgMSA0OTMgNjkuMXoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGZpbGw9IiNkNzE1M2EiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTUwOS40IDExM2E1NyA1NyAwIDAgMCA0Ny40LTI1LjYgMTAyIDEwMiAwIDAgMC05NC43IDAgNTcgNTcgMCAwIDAgMjAuNSAxOC44IDU3IDU3IDAgMCAwIDI2LjggNi43IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBmaWxsPSIjMDA2MDk1IiBkPSJNNDU4LjMgOTEuNSA0MzcuOCAxMTNsMjAuNSAyNi44aC0xOS4xTDQyNC41IDExOHYyMS44aC0xNC44VjY5LjdoMmExMyAxMyAwIDAgMSA5IDMuNyAxMyAxMyAwIDAgMSAzLjggOXYyNi4zbDE1LjYtMTcuMnpNMzguNyAxMzcuNkExMiAxMiAwIDAgMSAzMiAxNDBoLTQuNEwwIDY5LjloMTcuOGwxNy40IDQ0LjRMNTIuNyA3MGgxNC43UzQ5IDExNi4zIDQzIDEzMS45YTEyIDEyIDAgMCAxLTQuMyA1LjdtMTIzLjctNDYuMnYxMS4zaC03Ljh2MTcuNmE3IDcgMCAwIDAgMiA0LjkgNyA3IDAgMCAwIDQuOSAyaC45djEyLjVsLTQuOC4yYTE3IDE3IDAgMCAxLTE3LjMtMTYuNHYtMjAuOGgtN1Y5MS40aDd2LTEyaDE0LjN2MTJ6Ii8+PHBhdGggZmlsbD0iIzAwNjA5NSIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNOTQgMTIwaDM2LjVxLjQtMS44LjQtMy44YTI2IDI2IDAgMCAwLTcuMS0xOC41IDI1IDI1IDAgMCAwLTM2LjMgMCAyNiAyNiAwIDAgMCAuMiAzNi4xIDI1IDI1IDAgMCAwIDE4IDcuNiAyNCAyNCAwIDAgMCAxNC42LTQuNyAyNyAyNyAwIDAgMCA5LTEyaC0xMy42YTEyIDEyIDAgMCAxLTEwLjEgNkExMS41IDExLjUgMCAwIDEgOTQgMTIwLjFtMTktMTYuNWExMiAxMiAwIDAgMSAzLjkgNi44SDk0LjJhMTEuNSAxMS41IDAgMCAxIDE4LjctNi44IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBmaWxsPSIjMDA2MDk1IiBkPSJNNjAuNiAxMDQuM2ExMyAxMyAwIDAgMSAxMi45LTEyLjloMS40VjE0MEg2MC43em0xMDguNS01YTEzIDEzIDAgMCAwLTEgNWwuMSAzNS42aDE0LjJWOTEuNEgxODFhMTMgMTMgMCAwIDAtOSAzLjggMTMgMTMgMCAwIDAtMi45IDQuMW01MSA0MC42di0yOS4zYTggOCAwIDAgMC0yLjMtNS41IDggOCAwIDAgMC0yLjYtMS43IDggOCAwIDAgMC0zLS42IDggOCAwIDAgMC04IDh2MjloLTE0LjVWOTEuNWgxMy41djUuMmguMmExNyAxNyAwIDAgMSAxOS40LTUuOSAxNyAxNyAwIDAgMSAxMS43IDE2LjRWMTQweiIvPjxwYXRoIGZpbGw9IiMwMDYwOTUiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTMzNi4yIDk2LjZ2LTUuMWgxNC4ydjQ4LjNoLTE0LjN2LTUuMmgtLjFhMTIgMTIgMCAwIDEtNiA1LjMgMjAgMjAgMCAwIDEtOCAxLjZxLTEwLjcgMC0xNy41LTcuNi02LjQtNy4zLTYuNC0xOC4zIDAtMTAuOCA2LjYtMTguMmEyMiAyMiAwIDAgMSAxNy4zLTcuNiAxOSAxOSAwIDAgMSA4IDEuNiAxMyAxMyAwIDAgMSA2IDUuMnptLTcuMyAzMC41YTEyIDEyIDAgMCAwIDMuOC0yLjcgMTIgMTIgMCAwIDAgMy4zLTguNyAxMiAxMiAwIDAgMC0zLjMtOC44IDExIDExIDAgMCAwLTMuOS0yLjcgMTEgMTEgMCAwIDAtNC42LS44IDExIDExIDAgMCAwLTguMyAzLjYgMTMgMTMgMCAwIDAtMy4yIDguOCAxMiAxMiAwIDAgMCAzLjMgOC42IDEyIDEyIDAgMCAwIDEyLjkgMi43IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48cGF0aCBmaWxsPSIjMDA2MDk1IiBkPSJNMzg4IDEzOS45di0yOS4zYTggOCAwIDAgMC0yLjItNS41IDggOCAwIDAgMC0yLjYtMS43IDggOCAwIDAgMC0zLS42IDggOCAwIDAgMC04IDh2MjloLTE0LjVWOTEuNWgxMy41djUuMmguMmExNy40IDE3LjQgMCAwIDEgMzEuMSAxMC41VjE0MHoiLz48cGF0aCBmaWxsPSIjMDA2MDk1IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yODIuNiAxMDIuM2M5LjQtNSA4LjgtMTMuNyA3LjgtMTguNS0xLjItNi03LjUtMTQtMjEuOS0xNGgtMjYuN3Y3MEgyNjljMTcuNiAwIDI1LjYtMTAuMSAyNS40LTIxLjEtLjEtNS0xLjUtMTMuMi0xMS44LTE2LjRtLTI0LjUtMTkuNGgxMC41YTcuNCA3LjQgMCAwIDEgNy43IDcuMmMwIDQuNS00IDcuMy03LjcgNy4zaC0xMC41em0xMy4zIDQ0SDI1OHYtMTYuNmgxMy4yYTguMyA4LjMgMCAxIDEgLjIgMTYuNiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+Cg==";
const mask = color;

export type CtgLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
  /** "mono" draws the logo in one colour: `tint`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;
};

/** VietinBank wordmark, brand colour #006095. The colour logo is made for light backgrounds. */
export function CtgLogo({ height = 24, variant = "color", tint = "currentColor", alt = "VietinBank", style, ...props }: CtgLogoProps) {
  if (variant === "mono") {
    const m = `url("${mask}") center / contain no-repeat`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * 3.986), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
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

export default CtgLogo;
