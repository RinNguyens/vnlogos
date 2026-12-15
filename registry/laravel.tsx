// Laravel logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2NCI+PHBhdGggZmlsbD0iI2ZmMmQyMCIgZD0iTTI1NS44NiA1OS42MnEuMTQuNTMuMTQgMS4wOHY1Ni41NmMwIDEuNDgtLjc5IDIuODUtMi4wNyAzLjU4bC00Ny40OCAyNy4zNHY1NC4xOGE0LjEgNC4xIDAgMCAxLTIuMDYgMy41OGwtOTkuMTEgNTcuMDVxLS4zNC4xOC0uNzIuM2wtLjI4LjExYTQgNCAwIDAgMS0yLjExIDBsLS4zMy0uMTNxLS4zNS0uMS0uNjgtLjI4TDIuMDcgMjA1Ljk0QTQuMSA0LjEgMCAwIDEgMCAyMDIuMzZWMzIuNjZxMC0uNTcuMTQtMS4wOS4wNi0uMTcuMTUtLjM0LjEtLjMzLjI2LS42NGwuMjgtLjM3cS4xNy0uMjUuMzctLjQ4bC40LS4zcS4yMy0uMi40Ni0uMzZMNTEuNjIuNTVhNC4xIDQuMSAwIDAgMSA0LjEzIDBsNDkuNTQgMjguNTNoLjAxcS4yNC4xNi40Ni4zNWwuNC4zcS4yLjI0LjM3LjUuMTUuMTYuMjguMzZjLjEyLjIuMTguNDIuMjcuNjRxLjA4LjE3LjE0LjM1LjE1LjUyLjE1IDEuMDh2MTA1Ljk5bDQxLjI4LTIzLjc3VjYwLjY5cTAtLjU0LjE1LTEuMDdsLjE0LS4zNXEuMTEtLjMzLjI3LS42NC4xMy0uMTkuMjgtLjM3LjE2LS4yNS4zNy0uNDhsLjQtLjNxLjIzLS4yLjQ2LS4zNmw0OS41NS0yOC41M2E0LjEgNC4xIDAgMCAxIDQuMTMgMGw0OS41NCAyOC41M3EuMjUuMTYuNDcuMzVsLjQuM3EuMi4yNC4zNi41LjE2LjE3LjI4LjM2LjE2LjMuMjcuNjRsLjE1LjM1bS04LjEyIDU1LjI2VjY3Ljg0bC0xNy4zNCA5Ljk4LTIzLjk1IDEzLjh2NDcuMDN6bS00OS41NSA4NS4xVjE1Mi45bC0yMy41NiAxMy40Ni02Ny4yOCAzOC40djQ3LjUxek04LjI2IDM5Ljh2MTYwLjE3bDkwLjgzIDUyLjN2LTQ3LjVMNTEuNjQgMTc3LjlsLS4wMS0uMDEtLjAzLS4wMXEtLjIzLS4xNi0uNDQtLjM0bC0uNC0uM3YtLjAycS0uMi0uMi0uMzQtLjQzLS4xNy0uMi0uMzEtLjR2LS4wMnEtLjE0LS4yNC0uMjItLjUxLS4xMi0uMjMtLjItLjQ3LS4wNi0uMy0uMDgtLjYtLjA1LS4yNC0uMDYtLjQ3VjYzLjU3TDI1LjYgNDkuNzd6TTUzLjY4IDguOSAxMi40IDMyLjY1bDQxLjI3IDIzLjc2IDQxLjI4LTIzLjc3em0yMS40NyAxNDguMyAyMy45NS0xMy44VjM5LjhsLTE3LjM0IDkuOThMNTcuOCA2My41N3YxMDMuNnpNMjAyLjMyIDM2LjkzIDE2MS4wNSA2MC43bDQxLjI3IDIzLjc2IDQxLjI4LTIzLjc3ek0xOTguMiA5MS42bC0yMy45NS0xMy44LTE3LjM0LTkuOTd2NDcuMDRsMjMuOTUgMTMuNzkgMTcuMzUgOS45OHptLTk0Ljk3IDEwNiA2MC41NC0zNC41NiAzMC4yNi0xNy4yNy00MS4yNC0yMy43NS00Ny41IDI3LjM0LTQzLjI3IDI0LjkyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjMuNjQgNS40My4wMi4xdjUuMTVxLS4wMS4yMS0uMi4zMmwtNC4zMiAyLjV2NC45M2EuNC40IDAgMCAxLS4xOC4zMmwtOS4wMyA1LjItLjA3LjAzaC0uMDJhLjQuNCAwIDAgMS0uMiAwaC0uMDJsLS4wNi0uMDMtOS4wMy01LjJhLjQuNCAwIDAgMS0uMTktLjMyVjIuOTdsLjAyLS4xLjAxLS4wMy4wMi0uMDVxMC0uMDMuMDMtLjA0bC4wMy0uMDQuMDQtLjAzLjA0LS4wM0w1LjA0LjA1YS40LjQgMCAwIDEgLjM4IDBsNC41MSAyLjYuMDQuMDMuMDQuMDMuMDMuMDQuMDMuMDMuMDIuMDYuMDEuMDMuMDIuMXY5LjY1bDMuNzYtMi4xNlY1LjUzbC4wMS0uMS4wMS0uMDMuMDMtLjA2LjAyLS4wMy4wNC0uMDUuMDMtLjAzLjA0LS4wMyA0LjUyLTIuNmEuNC40IDAgMCAxIC4zNyAwbDQuNTIgMi42LjA0LjAzLjAzLjAzLjA0LjA0LjAyLjA0LjAzLjA2em0tLjc0IDUuMDNWNi4xOGwtMS41OC45LTIuMTggMS4yNnY0LjI5em0tNC41IDcuNzV2LTQuMjlsLTIuMTUgMS4yMy02LjEzIDMuNXY0LjMyek0xLjEgMy42MnYxNC42bDguMjcgNC43NXYtNC4zMkw1LjA0IDE2LjIgNSAxNi4xN2wtLjA0LS4wMy0uMDMtLjA0LS4wMi0uMDQtLjAzLS4wNC0uMDEtLjA1LS4wMS0uMDVWNS43OGwtMi4yLTEuMjR6TTUuMjIuODEgMS40NyAyLjk3bDMuNzYgMi4xNyAzLjc2LTIuMTd6bTEuOTYgMTMuNSAyLjE4LTEuMjVWMy42MmwtMS41OC45MUw1LjYgNS44djkuNDN6TTE4Ljc3IDMuMzggMTUgNS41M2wzLjc2IDIuMTYgMy43Ni0yLjE2em0tLjM4IDQuOTdMMTYuMjEgNy4xbC0xLjU4LS45MXY0LjI4bDIuMTggMS4yNiAxLjU4Ljl6TTkuNzQgMThsNS41MS0zLjE1IDIuNzYtMS41Ny0zLjc2LTIuMTctNC4zMiAyLjVMNiAxNS44NnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type LaravelLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Laravel, brand colour #FF2D20. */
export function LaravelLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Laravel", style, ...props }: LaravelLogoProps) {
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

export default LaravelLogo;
