// MiniMax logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxNCI+PHRpdGxlPk1pbmlNYXg8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0ibWluaW1heC1hIiB4MT0iMCUiIHgyPSIxMDAuMTglIiB5MT0iNTAuMDYlIiB5Mj0iNTAuMDYlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZTIxNjdlIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZmU2MDNjIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNtaW5pbWF4LWEpIiBkPSJNMTczLjYzIDBjMTIuMzMgMCAyMi4zMyA5Ljg5IDIyLjMzIDIyLjA4djEzMy4zNGE3LjkgNy45IDAgMCAwIDcuOTMgNy41NyA3LjkgNy45IDAgMCAwIDcuOTMtNy41N3YtNzkuN2EyMS45NyAyMS45NyAwIDAgMSAyMi4wOS0yMS44NUEyMS45NyAyMS45NyAwIDAgMSAyNTYgNzUuNzN2NjkuOTlhNi45IDYuOSAwIDAgMS02Ljk1IDYuODggNi45IDYuOSAwIDAgMS02Ljk3LTYuODhWNzUuNzNhOC4xMyA4LjEzIDAgMCAwLTguMTctOC4wOCA4LjEzIDguMTMgMCAwIDAtOC4xNyA4LjA4djc5LjdhMjEuNzMgMjEuNzMgMCAwIDEtMjEuODUgMjEuNjEgMjEuNzMgMjEuNzMgMCAwIDEtMjEuODQtMjEuNlYyMi4xYTguMzcgOC4zNyAwIDAgMC04LjQtOC4wMyA4LjM3IDguMzcgMCAwIDAtOC40MiA4LjAybC0uMDEgMTY5LjY0YTIxLjczIDIxLjczIDAgMCAxLTIxLjg1IDIxLjYgMjEuNzMgMjEuNzMgMCAwIDEtMjEuODQtMjEuNnYtMjAuNjRjMC0zLjggMy4xMS02Ljg4IDYuOTUtNi44OHM2Ljk2IDMuMDkgNi45NiA2Ljg4djIwLjYzYzAgMi44IDEuNSA1LjQgMy45NiA2LjhhOCA4IDAgMCAwIDcuOTQgMCA3LjggNy44IDAgMCAwIDMuOTctNi44VjIyLjA4QzE1MS4zIDkuODggMTYxLjMgMCAxNzMuNjMgMG0tNjAuNTIgMGMxMi4zMyAwIDIyLjMzIDkuODkgMjIuMzMgMjIuMDh2MTIyLjkxYTYuOSA2LjkgMCAwIDEtNi45NiA2Ljg4IDYuOSA2LjkgMCAwIDEtNi45NS02Ljg4VjIyLjA4YTguMzcgOC4zNyAwIDAgMC04LjQyLTguMzIgOC4zNyA4LjM3IDAgMCAwLTguNDIgOC4zMnYxNDkuNDdhMjEuOTcgMjEuOTcgMCAwIDEtMjIuMDggMjEuODUgMjEuOTcgMjEuOTcgMCAwIDEtMjIuMDktMjEuODVWNzUuNzNhOC4xMyA4LjEzIDAgMCAwLTguMTctOC4wOCA4LjEzIDguMTMgMCAwIDAtOC4xNyA4LjA4djQwLjU0YTIxLjk3IDIxLjk3IDAgMCAxLTIyLjA5IDIxLjg1QTIxLjk3IDIxLjk3IDAgMCAxIDAgMTE2LjI3di0xNC43YzAtMy44MSAzLjEyLTYuOSA2Ljk2LTYuOXM2Ljk2IDMuMSA2Ljk2IDYuOXYxNC43YTguMSA4LjEgMCAwIDAgOC4xNyA4LjA3IDguMSA4LjEgMCAwIDAgOC4xNy04LjA3Vjc1LjcyYTIxLjk3IDIxLjk3IDAgMCAxIDIyLjA4LTIxLjg0IDIxLjk3IDIxLjk3IDAgMCAxIDIyLjEgMjEuODR2OTUuODNhOC4xMyA4LjEzIDAgMCAwIDguMTcgOC4wOSA4LjEzIDguMTMgMCAwIDAgOC4xNy04LjA5VjIyLjA4YzAtMTIuMiAxMC0yMi4wOCAyMi4zMy0yMi4wOCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxNCI+PHRpdGxlPk1pbmlNYXg8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTE3My42IDBDMTg2IDAgMTk2IDkuOSAxOTYgMjJ2MTMzLjRhOCA4IDAgMCAwIDcuOSA3LjYgOCA4IDAgMCAwIDgtNy42Vjc1LjdhMjIgMjIgMCAwIDEgMjItMjEuOEEyMiAyMiAwIDAgMSAyNTYgNzUuN3Y3MGE3IDcgMCAwIDEtNyA2LjkgNyA3IDAgMCAxLTctNi45di03MGE4IDggMCAwIDAtOC04IDggOCAwIDAgMC04LjMgOHY3OS43QTIxLjcgMjEuNyAwIDAgMSAyMDQgMTc3YTIxLjcgMjEuNyAwIDAgMS0yMS45LTIxLjZWMjIuMWE4LjQgOC40IDAgMCAwLTguNC04IDguNCA4LjQgMCAwIDAtOC40IDh2MTY5LjZjMCAxMi05LjggMjEuNy0yMS44IDIxLjZhMjEuNyAyMS43IDAgMCAxLTIxLjktMjEuNnYtMjAuNmMwLTMuOCAzLjEtNi45IDctNi45czcgMy4xIDcgNi45djIwLjZjMCAyLjggMS40IDUuNCAzLjkgNi44YTggOCAwIDAgMCA4IDAgOCA4IDAgMCAwIDQtNi44VjIyLjFjMC0xMi4yIDkuOS0yMi4xIDIyLjItMjIuMW0tNjAuNSAwYzEyLjMgMCAyMi4zIDkuOSAyMi4zIDIydjEyM2E3IDcgMCAwIDEtNyA2LjkgNyA3IDAgMCAxLTYuOS03VjIyLjJhOC40IDguNCAwIDAgMC04LjQtOC4zIDguNCA4LjQgMCAwIDAtOC40IDguM3YxNDkuNWEyMiAyMiAwIDAgMS0yMiAyMS44IDIyIDIyIDAgMCAxLTIyLjItMjEuOHYtOTZhOCA4IDAgMCAwLTguMS04IDggOCAwIDAgMC04LjIgOHY0MC42QTIyIDIyIDAgMCAxIDIyIDEzOGEyMiAyMiAwIDAgMS0yMi0yMS43di0xNC43YzAtMy44IDMuMS03IDctN3M3IDMuMiA3IDd2MTQuN2E4IDggMCAwIDAgOCA4YzQuNiAwIDguMy0zLjYgOC4zLThWNzUuN2EyMiAyMiAwIDAgMSAyMi0yMS44IDIyIDIyIDAgMCAxIDIyLjEgMjEuOHY5NS45YzAgNC40IDMuNyA4IDguMiA4czguMi0zLjYgOC4yLThWMjJjMC0xMi4xIDEwLTIyIDIyLjItMjIiLz48L3N2Zz4K\") center / contain no-repeat";

export type MinimaxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** MiniMax, brand colour #E2167E. */
export function MinimaxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "MiniMax", style, ...props }: MinimaxLogoProps) {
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

export default MinimaxLogo;
