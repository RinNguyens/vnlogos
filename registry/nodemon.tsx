// Nodemon logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MiI+PHBhdGggZmlsbD0iIzc2ZDA0YiIgZD0iTTEyMSAyODkuMmExNCAxNCAwIDAgMCAxMy43IDBsMTE0LjEtNjUuOGExNCAxNCAwIDAgMCA2LjktMTJWNzkuN2ExNCAxNCAwIDAgMC02LjktMTJsLTExNC02NS45YTE0IDE0IDAgMCAwLTEzLjkgMEw3IDY3LjhhMTQgMTQgMCAwIDAtNyAxMS44djEzMS43YzAgNSAyLjYgOS41IDYuOSAxMnoiLz48cGF0aCBmaWxsPSIjNGY0ZDNmIiBkPSJtMjAxLjcgMTE0LjEtNS0zYzcuNy0xMS41IDEyLjQtMjguOCA2LjYtNTQuNyAwIDAtMTMuMyAzNy0zOS44IDM1LjdsLTMxLTE3LjhhOCA4IDAgMCAwLTMuOS0xLjJoLS43YTggOCAwIDAgMC0zLjggMS4yTDkzIDkyYy0yNi42IDEuMy0zOS44LTM1LjctMzkuOC0zNS43LTUuOSAyNS45LTEuMiA0My4yIDYuNiA1NC44bC01IDNhOCA4IDAgMCAwLTQuMyA3LjJsLjIgMTA3LjNxLjEgMi40IDIgMy42YTQgNCAwIDAgMCA0LjIgMGw0MS4yLTIzLjVhOCA4IDAgMCAwIDQuMi03LjN2LTUwLjFjMC0zIDEuNi01LjggNC4yLTcuM2wxNy41LTEwYTggOCAwIDAgMSA0LjItMS4yIDggOCAwIDAgMSA0LjEgMS4xbDE3LjYgMTAuMWE4IDggMCAwIDEgNC4xIDcuM3Y1MGMwIDMgMS42IDUuOCA0LjIgNy40bDQxLjIgMjMuNWE0IDQgMCAwIDAgNC4yIDAgNCA0IDAgMCAwIDItMy42bC4yLTEwNy4zYzAtMy0xLjYtNS44LTQuMi03LjMiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MiI+PHBhdGggZmlsbD0iIzc2ZDA0YiIgZD0iTTEyMSAyODkuMmExNCAxNCAwIDAgMCAxMy43IDBsMTE0LjEtNjUuOGExNCAxNCAwIDAgMCA2LjktMTJWNzkuN2ExNCAxNCAwIDAgMC02LjktMTJsLTExNC02NS45YTE0IDE0IDAgMCAwLTEzLjkgMEw3IDY3LjhhMTQgMTQgMCAwIDAtNyAxMS44djEzMS43YzAgNSAyLjYgOS41IDYuOSAxMnoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMjAxLjcgMTE0LjEtNS0zYzcuNy0xMS41IDEyLjQtMjguOCA2LjYtNTQuNyAwIDAtMTMuMyAzNy0zOS44IDM1LjdsLTMxLTE3LjhhOCA4IDAgMCAwLTMuOS0xLjJoLS43YTggOCAwIDAgMC0zLjggMS4yTDkzIDkyYy0yNi42IDEuMy0zOS44LTM1LjctMzkuOC0zNS43LTUuOSAyNS45LTEuMiA0My4yIDYuNiA1NC44bC01IDNhOCA4IDAgMCAwLTQuMyA3LjJsLjIgMTA3LjNxLjEgMi40IDIgMy42YTQgNCAwIDAgMCA0LjIgMGw0MS4yLTIzLjVhOCA4IDAgMCAwIDQuMi03LjN2LTUwLjFjMC0zIDEuNi01LjggNC4yLTcuM2wxNy41LTEwYTggOCAwIDAgMSA0LjItMS4yIDggOCAwIDAgMSA0LjEgMS4xbDE3LjYgMTAuMWE4IDggMCAwIDEgNC4xIDcuM3Y1MGMwIDMgMS42IDUuOCA0LjIgNy40bDQxLjIgMjMuNWE0IDQgMCAwIDAgNC4yIDAgNCA0IDAgMCAwIDItMy42bC4yLTEwNy4zYzAtMy0xLjYtNS44LTQuMi03LjMiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjIuMzMgNy44NS0uNzItLjRjMS4xLTEuNTcgMS43Ni0zLjkyLjk0LTcuNDUgMCAwLTEuODYgNS4wMy01LjYgNC44NkwxMi42IDIuNDNhMSAxIDAgMCAwLS41NC0uMTVoLS4xYTEgMSAwIDAgMC0uNTQuMTVMNy4wNCA0Ljg2QzMuMzEgNS4wMyAxLjQ1IDAgMS40NSAwYy0uODIgMy41My0uMTYgNS44OC45NCA3LjQ1bC0uNzIuNGExLjEgMS4xIDAgMCAwLS41OS45OWwuMDIgMTQuNTljMCAuMi4xMS40LjMuNWEuNi42IDAgMCAwIC41OCAwbDUuOC0zLjIxYy4zNi0uMjEuNTgtLjU5LjU4LS45OXYtNi44MmMwLS40LjIyLS43OC41OS0uOThsMi40Ni0xLjM3YTEgMSAwIDAgMSAuNi0uMTZxLjMgMCAuNTguMTZsMi40NiAxLjM3Yy4zNy4yLjYuNTguNi45OHY2LjgyYzAgLjQuMjIuNzguNTguOTlsNS43OSAzLjJhLjYuNiAwIDAgMCAuNTkgMCAuNi42IDAgMCAwIC4yOS0uNDlsLjAyLTE0LjZhMS4xIDEuMSAwIDAgMC0uNTktLjk4Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type NodemonLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Nodemon, brand colour #76D04B. */
export function NodemonLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Nodemon", style, ...props }: NodemonLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default NodemonLogo;
