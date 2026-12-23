// Wormhole logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjguMyA4LjMgMjMzLjUgMjMzLjUiPjxkZWZzPjxjbGlwUGF0aCBpZD0id29ybWhvbGUtYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMTYuOCIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTE2LjgiIGZpbGw9IiM3MTY4YmUiLz48ZyBjbGlwLXBhdGg9InVybCgjd29ybWhvbGUtYykiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0yMjYuNCA2OC40LS43LjJxLS42LS4xLS44IDEuNGMtLjQgMS44LS4xIDEuMy05LjUgMTcuNkwyMDQuOSAxMDZsLTQuOSA4LTE0LjcgMjUuN2E2MyA2MyAwIDAgMS03IDExLjRzLS4yLTE0LjItLjItMzYuMVY3OC45bC0yMS41LS4xaC0yMS40bC0uNy45LTIwLjggMzZMOTMuMyAxNTFjLS4yLjEtLjMtMTAuMS0uMy0zNmwtLjEtMzZoLTQzdjEwNy43bDEwLjYuMWE3NSA3NSAwIDAgMCAxOS45LTEuMiAzNyAzNyAwIDAgMCAxOC4xLTEwLjcgNTkgNTkgMCAwIDAgOS0xMy40bDguMS0xNC4yIDgtMTMuOCAxMS4yLTE5LjIuMyAzNi4ydjM2LjJsMTAuMy4xYzE2LjYuMSAyMC4zLS40IDI3LjUtMy44IDQtMiA3LTQgMTAuMi03LjNhNDkgNDkgMCAwIDAgOS4zLTEzLjNsMjkuNS01MS4zIDguOC0xNS4yYzEuMy0yLjQgMi0zIDMuMi0zLjJsMy0uN2MuMi0uMi0zLjItOS41LTQuNi0xMi43YTc3IDc3IDAgMCAwLTUuNS0xMC45eiIvPjwvZz48L3N2Zz4K";

export type WormholeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Wormhole, brand colour #7168BE. */
export function WormholeLogo({ size = 48, alt = "Wormhole", style, ...props }: WormholeLogoProps) {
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

export default WormholeLogo;
