// Envoy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MSI+PHRpdGxlPmVudm95PC90aXRsZT48cGF0aCBmaWxsPSIjYjMxYWFiIiBkPSJtNjMuODMgOTIuMTcuMzQgMTUuNDIgMTYuMjIgMTAuMS0uMzQtMTUuNDN6bTM5LjU3IDY0LjA2LS4zNC0xNS4wOC0xNC4xNy04Ljg0YTMgMyAwIDAgMS0uNTctLjQ2bC4zNCAxNS4yem0tNTAuNjggMjAuMjktMzcuMDctMjIuOS0uOS0zOC41NSAxOC4xMy03LjgyLS4zNC0xNS40MkwzLjUyIDEwNC4zYTUuNiA1LjYgMCAwIDAtMy41MSA1LjQ1TDEuMTQgMTU2YzAgMi4zOCAxLjQ3IDQuNzYgMy44NSA2LjEybDQ0LjU2IDI3LjU1YTguOCA4LjggMCAwIDAgNi42OSAxLjAyYy4yMi0uMTEuNDUtLjExLjY4LS4yMmwyNy4zMi0xMS44LTE0Ljg1LTkuMTh6Ii8+PHBhdGggZmlsbD0iI2QxNjNjZSIgZD0iTTE3Mi42NyA5MS4yN2E4LjkgOC45IDAgMCAwLTQuNDItNy4xNWwtNTQuMDgtMzMuNDQtMS43LjY4LjM0IDE2LjIxIDQyLjc0IDI2LjUzIDEuMDIgNDMuMyAxNi4zMyAxMC4xLjktLjM0em0tNjQuNzQgNzYuMTgtNTAuMS0zMS4xOC0xLjI1LTUyLjE1IDIyLjktOS44Ni0uNDUtMTguMDItMzUuNiAxNS4zYTYuNSA2LjUgMCAwIDAtNC4wOCA2LjM1bDEuNDcgNjEuMjJjMCAyLjgzIDEuNyA1LjU1IDQuNDIgNy4xNGw1OC44NCAzNi41YTkuNiA5LjYgMCAwIDAgNy44MiAxLjE0Yy4yMy0uMTEuNDYtLjIzLjY4LS4yM2wzNC44LTE0Ljk2LTE3LjIyLTEwLjY2eiIvPjxwYXRoIGZpbGw9IiNlMTNlYWYiIGQ9Im0yNDkuMiA0OC40MS03NS41MS00Ni43YTExIDExIDAgMCAwLTguOTYtMS4yNWMtLjIyLjExLS41Ni4yMi0uOC4zNEw5MC4zNyAzMi41NGE3LjQgNy40IDAgMCAwLTQuNjUgNy4yNmwxLjgyIDc4LjQ1YTEwLjIgMTAuMiAwIDAgMCA1LjEgOC4xNmw3NS4zOSA0Ni43YTExIDExIDAgMCAwIDguOTYgMS4yNmMuMjItLjEyLjU2LS4yMy43OS0uMzRsNzMuNTgtMzEuNzVhNy41IDcuNSAwIDAgMCA0LjY0LTcuMjVsLTEuOC03OC40NWMwLTMuMTgtMS45NC02LjI0LTUtOC4xN20tNzYuNjQgMTA3LjE0LTY1LjUyLTQwLjU5LTEuNy02OC4yNSA2My45NC0yNy41NSA2NS41MiA0MC41OSAxLjYgNjguMTN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MSI+PHRpdGxlPmVudm95PC90aXRsZT48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im02My44IDkyLjIuNCAxNS40IDE2LjIgMTAtLjQtMTUuM3ptMzkuNiA2NC0uMy0xNS0xNC4yLTguOS0uNi0uNC40IDE1LjF6bS01MC43IDIwLjMtMzctMjIuOS0xLTM4LjUgMTguMi03LjgtLjQtMTUuNS0yOSAxMi41UTAgMTA2IDAgMTA5LjdMMS4xIDE1NmMwIDIuNCAxLjUgNC44IDMuOSA2LjFsNDQuNSAyNy42YzIgMS4yIDQuNiAxLjYgNi43IDFsLjctLjIgMjcuMy0xMS44LTE0LjgtOS4yeiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTE3Mi43IDkxLjNhOSA5IDAgMCAwLTQuNS03LjJsLTU0LTMzLjQtMS43LjcuMyAxNi4yTDE1NS42IDk0bDEgNDMuMyAxNi4zIDEwLjEuOS0uM3ptLTY0LjggNzYuMi01MC0zMS4yTDU2LjUgODRsMjIuOS05LjgtLjUtMTgtMzUuNiAxNS4yYTYuNSA2LjUgMCAwIDAtNCA2LjRsMS40IDYxLjJjMCAyLjggMS43IDUuNiA0LjQgNy4ybDU4LjkgMzYuNWE5IDkgMCAwIDAgNy44IDFsLjctLjEgMzQuOC0xNS0xNy4yLTEwLjd6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjQ5LjIgNDguNCAxNzMuNyAxLjdhMTEgMTEgMCAwIDAtOS0xLjJsLS44LjMtNzMuNSAzMS43Yy0zIDEuMy00LjggNC00LjcgNy4zbDEuOCA3OC40YTEwIDEwIDAgMCAwIDUuMSA4LjJsNzUuNCA0Ni43YTExIDExIDAgMCAwIDkgMS4zbC44LS40IDczLjUtMzEuN2MzLTEuMyA0LjgtNC4xIDQuNy03LjNsLTEuOC03OC40YzAtMy4yLTItNi4zLTUtOC4ybS03Ni42IDEwNy4xTDEwNyAxMTVsLTEuNy02OC4zIDY0LTI3LjUgNjUuNSA0MC41IDEuNiA2OC4yeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type EnvoyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Envoy, brand colour #B31AAB. */
export function EnvoyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Envoy", style, ...props }: EnvoyLogoProps) {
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

export default EnvoyLogo;
