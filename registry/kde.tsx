// KDE logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzFkOTlmMyIgZD0iTTI1NiAwdjI1NkgwVjB6Ii8+PHBhdGggZmlsbD0iI2ZjZmNmYyIgZD0ibTE0MyAzMi4zLTMxLjkgM3YxMzEuM2wzMS42LTQuN3YtNTZsNDIuNCA2MiAzMy4yLTEwLjRMMTc1IDk3LjhsNDMuOC01Ni4zLTM0LTcuOC00MiA1Ni4zem0tNzIuMiAzMnEtLjYgMC0xIC41TDU3LjMgNzcuM2EyIDIgMCAwIDAtLjMgMmwxNC43IDI0YTYzIDYzIDAgMCAwLTYuMiAxNC4xTDM4LjYgMTIzYTIgMiAwIDAgMC0xLjMgMS42djE3LjdxMCAxLjMgMS4zIDEuNmwyNiA2LjRhNjMgNjMgMCAwIDAgNi41IDE2LjJsLTE1LjEgMjNhMiAyIDAgMCAwIC4yIDJsMTIuNSAxMi42YTIgMiAwIDAgMCAyIC4ybDIzLjYtMTQuNGE2MyA2MyAwIDAgMCAxNSA2LjNsNS41IDI2LjVxLjQgMS4zIDEuNiAxLjNoMTcuN3ExLjMgMCAxLjYtMS4ybDYuNS0yNi43YTYyIDYyIDAgMCAwIDE1LjQtNi40bDIzLjMgMTUuM3ExLjIuNiAyLS4ybDEyLjYtMTIuNXEuOC0xIC4yLTJsLTguNS0xNC0yLjguOGExIDEgMCAwIDEtMS0uNGwtMTIuNS0xOC4yYTUwLjcgNTAuNyAwIDEgMS02Ni02OS4zdi0xM2E2MyA2MyAwIDAgMC05LjIgNEw3MS44IDY0LjV6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuODggMCA5LjkuMzh2MTYuNDRsMy45NS0uNnYtN2w1LjMgNy43NyA0LjE3LTEuMzItNS40NC03LjQ3IDUuNDgtNy4wNUwxOS4xLjE3bC01LjI2IDcuMDV6TTQuODMgNGEuMi4yIDAgMCAwLS4xMi4wNkwzLjE1IDUuNjNhLjIuMiAwIDAgMC0uMDMuMjVMNC45NSA4LjlhOCA4IDAgMCAwLS43NyAxLjc2bC0zLjM3LjdhLjIuMiAwIDAgMC0uMTYuMnYyLjIxcTAgLjE2LjE1LjJsMy4yNy44YTggOCAwIDAgMCAuOCAyLjAzbC0xLjg5IDIuODhhLjIuMiAwIDAgMCAuMDMuMjZsMS41NiAxLjU2YS4yLjIgMCAwIDAgLjI1LjAzbDIuOTctMS44cS44Ny41MSAxLjg3Ljc4bC43IDMuMzNxLjA0LjE2LjE5LjE2aDIuMjJhLjIuMiAwIDAgMCAuMi0uMTVsLjgtMy4zNGE4IDggMCAwIDAgMS45My0uOGwyLjkzIDEuOWEuMi4yIDAgMCAwIC4yNS0uMDJsMS41Ny0xLjU2YS4yLjIgMCAwIDAgLjAzLS4yNWwtMS4wNy0xLjc2LS4zNC4xYS4xLjEgMCAwIDEtLjE0LS4wNGwtMS41Ni0yLjI4YTYuMzUgNi4zNSAwIDEgMS04LjI1LTguNjdWNS40OXEtLjYxLjItMS4xNi41bC0zLTEuOTVBLjIuMiAwIDAgMCA0Ljg0IDQiLz48L3N2Zz4K\") center / contain no-repeat";

export type KdeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** KDE, brand colour #1D99F3. */
export function KdeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "KDE", style, ...props }: KdeLogoProps) {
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

export default KdeLogo;
