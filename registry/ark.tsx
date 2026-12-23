// ARK logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjUuMyA0LjMgMjQwLjUgMjQwLjUiPjxnIGZpbGw9IiNiZDAyMDIiPjxwYXRoIGQ9Im0xMjMuOSAzMC00LjggNy42LTUuOSA5LjUtNi40IDEwLjQtNi4yIDEwLjEtOCAxM3EtMTQgMjIuMy0xNy40IDI4LjFsLTkuNiAxNS41LTQ3IDc2LjEtNSA4LTQgNi40LTMuNiA2Yy0uNS43IDMuOS0zLjYgOS05LjFsNS45LTYuMiAxNS0xNS44IDYuOC03LjJjMy4yLTMuNSA2LjQtNi42IDYuOS03LjFsNi4xLTYuNSA2LjUtNi44TDc1IDE0OC41bDE5LjgtMjAuOCA2LjUtNi45IDYuMy02LjYgMTIuNy0xMy40YzQuMi00LjQgNS4xLTUuMiA1LjQtNC40bDQuMyA0LjcgMTEuMiAxMS45IDUuNSA1LjggMTEuNiAxMi4zIDI4IDI5LjcgMTEuNiAxMi4zIDUuMyA1LjYgMTIuMiAxMyA2IDYuNCAxMC43IDExLjNjOC4xIDguNiAxMS4zIDEyIDExLjMgMTEuN2wtMS44LTMtMi4xLTMuNS0xLjctMi44LTEuNy0yLjgtMy00LjgtNi05LjktNi4zLTEwLjItNi40LTEwLjQtMzAuNi00OS44LTExLjktMTkuNGMtNC45LTcuOC05LTE0LjgtOS4zLTE1LjNsLTItMy0xNC0yMy4yLTIwLjktMzQtLjYtMXoiLz48cGF0aCBkPSJtMTIzLjYgMTI3LTE5LjQgMTkuOWMwIC4xIDkuMy4yIDIwLjcuMiAxOC4yIDAgMjAuOCAwIDIwLjUtLjVsLTEuOC0xLjktMTctMTcuNi0xLjYtMS42em0tMzMuOCAzNC42LTMgMy4zYTMyNyAzMjcgMCAwIDAtMTUuNCAxNi41YzAgLjEgMjQuMS4yIDUzLjYuMiAyOS40IDAgNTMuNS0uMSA1My41LS4ybC0xMS0xMS44LTUtNS4yLTIuOS0zLjFoLTM0LjljLTIwLjcgMC0zNC45LjEtMzUgLjMiLz48L2c+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjUuMyA0LjMgMjQwLjUgMjQwLjUiPjxnIGZpbGw9ImN1cnJlbnRDb2xvciI+PHBhdGggZD0ibTEyMy45IDMwLTQuOCA3LjYtNS45IDkuNS02LjQgMTAuNC02LjIgMTAuMS04IDEzcS0xNCAyMi4zLTE3LjQgMjguMWwtOS42IDE1LjUtNDcgNzYuMS01IDgtNCA2LjQtMy42IDZjLS41LjcgMy45LTMuNiA5LTkuMWw1LjktNi4yIDE1LTE1LjggNi44LTcuMmMzLjItMy41IDYuNC02LjYgNi45LTcuMWw2LjEtNi41IDYuNS02LjhMNzUgMTQ4LjVsMTkuOC0yMC44IDYuNS02LjkgNi4zLTYuNiAxMi43LTEzLjRjNC4yLTQuNCA1LjEtNS4yIDUuNC00LjRsNC4zIDQuNyAxMS4yIDExLjkgNS41IDUuOCAxMS42IDEyLjMgMjggMjkuNyAxMS42IDEyLjMgNS4zIDUuNiAxMi4yIDEzIDYgNi40IDEwLjcgMTEuM2M4LjEgOC42IDExLjMgMTIgMTEuMyAxMS43bC0xLjgtMy0yLjEtMy41LTEuNy0yLjgtMS43LTIuOC0zLTQuOC02LTkuOS02LjMtMTAuMi02LjQtMTAuNC0zMC42LTQ5LjgtMTEuOS0xOS40Yy00LjktNy44LTktMTQuOC05LjMtMTUuM2wtMi0zLTE0LTIzLjItMjAuOS0zNC0uNi0xeiIvPjxwYXRoIGQ9Im0xMjMuNiAxMjctMTkuNCAxOS45YzAgLjEgOS4zLjIgMjAuNy4yIDE4LjIgMCAyMC44IDAgMjAuNS0uNWwtMS44LTEuOS0xNy0xNy42LTEuNi0xLjZ6bS0zMy44IDM0LjYtMyAzLjNhMzI3IDMyNyAwIDAgMC0xNS40IDE2LjVjMCAuMSAyNC4xLjIgNTMuNi4yIDI5LjQgMCA1My41LS4xIDUzLjUtLjJsLTExLTExLjgtNS01LjItMi45LTMuMWgtMzQuOWMtMjAuNyAwLTM0LjkuMS0zNSAuMyIvPjwvZz48L3N2Zz4K\") center / contain no-repeat";

export type ArkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** ARK, brand colour #BD0202. */
export function ArkLogo({ size = 48, variant = "icon", color = "currentColor", alt = "ARK", style, ...props }: ArkLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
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

export default ArkLogo;
