// Hyperlane logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9Imh5cGVybGFuZS1jIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSIjZDYzMmI5Ii8+PGcgY2xpcC1wYXRoPSJ1cmwoI2h5cGVybGFuZS1jKSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTcwLjQgNjMuNy0uNSAxYy0uMi42LjQgMi4yIDEzLjEgMzQuNmw1LjggMTQuOSAzLjcgOS4zLTYuMyAxNi44Yy0xMy44IDM3LTE2LjUgNDQuMi0xNi41IDQ0LjYgMCAuOCAxLjIgMiAxLjYgMS43cS4zLS4zLjggMGMuMyAwIDUuMy4yIDE0LjEuMWgxMy43bDEuMy0uN3EyLjUtMS40IDMuOC0zbDguOC0yMi4yIDguNS0yMS45Yy4yLS40LjktLjQgOC4zLS40IDggMCA4LjIgMCA4LjIuNXMuMS41IDYuNi41bDYuNi4xLTEyIDMyLjRjLTUgMTMtNSAxMy4yLTMuOSAxNC4yLjUuNS43LjUgMTQuOS41aDE0LjRsMS41LS44YTkgOSAwIDAgMCAzLjgtMy40bDEwLTI1LjFjNS4xLTEzLjQgMTAtMjYuMSAxMS0yOC4zLjgtMi4zIDEuNi00LjQgMS42LTQuOCAwLS41LTUuMS0xMy41LTExLjMtMjktMTIuNi0zMS41LTExLjctMjkuNy0xNC45LTMxLjJsLTEuNS0uN2gtMTQuNWwtMTQuNC0uMS0uNi41Yy0xIC45LS44IDEuNiAyLjYgMTAuM2w0LjcgMTEuOSA3LjggMTkuOCAxLjggNC45aC02LjdjLTYuNyAwLTYuNyAwLTYuNi41czAgLjUtOC4zLjVoLTguNWwtOC43LTIxLjljLTQuNy0xMi05LTIyLjItOS4zLTIyLjlhOSA5IDAgMCAwLTQuNi0zLjNjLTItLjYtMjkuMy0uNS0yOS45LjEiLz48cGF0aCBmaWxsPSIjMjc2NGMxIiBkPSJNNTcuMiA2My42Yy0xLjQuOC0xLjYuMSA1IDE2LjhsNC42IDEyIDEuNiA0IDEuMyAzLjMgNC4zIDExIDQuMiAxMC42LjggMi4zLTEuMyAzLjQtNC43IDEyLjUtMTYuNyA0NXEtLjIuOC43IDEuNWwuNy44aDYuOGE0OSA0OSAwIDAgMCA2LjgtLjNxLjEtLjEtLjItLjdjLS42LS44LTIgMyAxNi4xLTQ1LjVsNi4zLTE2LjgtMy43LTkuMy05LjEtMjMuNUw3NS4yIDc3Yy01LTEzLTQuNi0xMS43LTQuMS0xMi43bC40LS45YzAtLjMtMTMuNyAwLTE0LjMuM202NS41LjJjLTEgLjctLjkgMS41LjMgNC43bDIuNyA2LjggNS4xIDEzIDEuNiA0IDEuMyAzLjUgNS44IDE0LjguMyAxLjJoNy4xYzQuMyAwIDcuMS0uMSA3LjItLjNzLS43LTIuNS0xLjgtNS4zbC04LTIwLjItNC42LTExLjljLTMuMi04LjItMy41LTkuNS0yLjgtMTAuMXMtLjItLjctNi43LS43LTYuOSAwLTcuNS41bTE2IDc1cTAgLjYtLjggMi42bC01LjcgMTUuM2ExMDMyIDEwMzIgMCAwIDAtMTAuMyAyOC4ycTAgLjcuNyAxLjNjLjcuNi43LjYgNy41LjYgNi42IDAgNy42LS4yIDYuOC0uOC0uOS0uNy0uNy0xLjMgNC0xNCAxMC45LTI4LjkgMTIuNC0zMyAxMi4yLTMzLjItLjItLjUtMTQuMy0uNC0xNC4zIDAiLz48L2c+PC9zdmc+Cg==";

export type HyperlaneLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Hyperlane, brand colour #D632B9. */
export function HyperlaneLogo({ size = 48, alt = "Hyperlane", style, ...props }: HyperlaneLogoProps) {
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

export default HyperlaneLogo;
