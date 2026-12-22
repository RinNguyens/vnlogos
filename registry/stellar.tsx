// Stellar logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxODYuNzggMTYwLjY4Ij48cGF0aCBkPSJNOTMuMjkgMGE3OC4zIDc4LjMgMCAwIDEgNDUuNDIgMTQuNDZsLS45OC41Mi0xMi42NSA2LjQ4YTY1IDY1IDAgMCAwLTMxLjc5LTguMjRoLS41MWE2NiA2NiAwIDAgMC0yNC44NyA1LjExIDY1Ljg1IDY1Ljg1IDAgMCAwLTQwLjMgNjAuODZxLS4wMSA0LjMxLjU2IDguNjNsLjEzLjkuODEtLjQzTDEzOC4zIDMyLjM3bDIyLjYxLTExLjU5IDI1LjYtMTMuMTNWMjIuNWwtMjYuMzcgMTMuNTItMTIuOTUgNi42MUwzMi4xIDEwMS42NWwtLjUxLjMtNS45IDMuMDEtNS45OCAzLjA1di0uMDRsLS41Ni4yNkwwIDExOC4wM3YtMTQuODVsNi41LTMuM2ExNS4yIDE1LjIgMCAwIDAgOC4yMS0xNC42OCA5NCA5NCAwIDAgMS0uMjEtNi4wNUE3OS4zIDc5LjMgMCAwIDEgNjIuNjIgNi4xIDgwIDgwIDAgMCAxIDkzLjI5IDBtOTMuMjUgNDIuMzZ2MTQuODVsLTYuNSAzLjNhMTUuMiAxNS4yIDAgMCAwLTguMjEgMTQuNjhjLjE3IDIuMDIuMjEgNC4wOC4yMSA2LjA5YTc5LjMgNzkuMyAwIDAgMS0yMy4wOCA1Ni4wNSA3OC4yIDc4LjIgMCAwIDEtNTUuNzIgMjMuMjIgNzguMyA3OC4zIDAgMCAxLTQ1LjQ3LTE0LjVsMTMuMDgtNi43LjUxLS4yNmE2NS40IDY1LjQgMCAwIDAgMzEuODggOC4yOGguNDdhNjQgNjQgMCAwIDAgMjQuODctNS4xMWM3LjkxLTMuMzUgMTUtOC4xMSAyMS4wNy0xNC4yMWE2NS44IDY1LjggMCAwIDAgMTkuMjMtNDYuNjVxLjAxLTQuMzQtLjU2LTguNjdsLS4xMy0uOS0uODEuNDNMNDguMTEgMTI4LjEgMjUuNSAxMzkuNjkgMCAxNTIuNzVWMTM3LjlsMjYuMjgtMTMuNDggMTIuOTUtNi42MXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxODYuNzggMTYwLjY4Ij48cGF0aCBmaWxsPSIjZmZmIiBkPSJNOTMuMjkgMGE3OC4zIDc4LjMgMCAwIDEgNDUuNDIgMTQuNDZsLS45OC41Mi0xMi42NSA2LjQ4YTY1IDY1IDAgMCAwLTMxLjc5LTguMjRoLS41MWE2NiA2NiAwIDAgMC0yNC44NyA1LjExIDY1Ljg1IDY1Ljg1IDAgMCAwLTQwLjMgNjAuODZxLS4wMSA0LjMxLjU2IDguNjNsLjEzLjkuODEtLjQzTDEzOC4zIDMyLjM3bDIyLjYxLTExLjU5IDI1LjYtMTMuMTNWMjIuNWwtMjYuMzcgMTMuNTItMTIuOTUgNi42MUwzMi4xIDEwMS42NWwtLjUxLjMtNS45IDMuMDEtNS45OCAzLjA1di0uMDRsLS41Ni4yNkwwIDExOC4wM3YtMTQuODVsNi41LTMuM2ExNS4yIDE1LjIgMCAwIDAgOC4yMS0xNC42OCA5NCA5NCAwIDAgMS0uMjEtNi4wNUE3OS4zIDc5LjMgMCAwIDEgNjIuNjIgNi4xIDgwIDgwIDAgMCAxIDkzLjI5IDBtOTMuMjUgNDIuMzZ2MTQuODVsLTYuNSAzLjNhMTUuMiAxNS4yIDAgMCAwLTguMjEgMTQuNjhjLjE3IDIuMDIuMjEgNC4wOC4yMSA2LjA5YTc5LjMgNzkuMyAwIDAgMS0yMy4wOCA1Ni4wNSA3OC4yIDc4LjIgMCAwIDEtNTUuNzIgMjMuMjIgNzguMyA3OC4zIDAgMCAxLTQ1LjQ3LTE0LjVsMTMuMDgtNi43LjUxLS4yNmE2NS40IDY1LjQgMCAwIDAgMzEuODggOC4yOGguNDdhNjQgNjQgMCAwIDAgMjQuODctNS4xMWM3LjkxLTMuMzUgMTUtOC4xMSAyMS4wNy0xNC4yMWE2NS44IDY1LjggMCAwIDAgMTkuMjMtNDYuNjVxLjAxLTQuMzQtLjU2LTguNjdsLS4xMy0uOS0uODEuNDNMNDguMTEgMTI4LjEgMjUuNSAxMzkuNjkgMCAxNTIuNzVWMTM3LjlsMjYuMjgtMTMuNDggMTIuOTUtNi42MXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDE4Ni43OCAxNjAuNjgiPjxwYXRoIGQ9Ik05My4yOSAwYTc4LjMgNzguMyAwIDAgMSA0NS40MiAxNC40NmwtLjk4LjUyLTEyLjY1IDYuNDhhNjUgNjUgMCAwIDAtMzEuNzktOC4yNGgtLjUxYTY2IDY2IDAgMCAwLTI0Ljg3IDUuMTEgNjUuODUgNjUuODUgMCAwIDAtNDAuMyA2MC44NnEtLjAxIDQuMzEuNTYgOC42M2wuMTMuOS44MS0uNDNMMTM4LjMgMzIuMzdsMjIuNjEtMTEuNTkgMjUuNi0xMy4xM1YyMi41bC0yNi4zNyAxMy41Mi0xMi45NSA2LjYxTDMyLjEgMTAxLjY1bC0uNTEuMy01LjkgMy4wMS01Ljk4IDMuMDV2LS4wNGwtLjU2LjI2TDAgMTE4LjAzdi0xNC44NWw2LjUtMy4zYTE1LjIgMTUuMiAwIDAgMCA4LjIxLTE0LjY4IDk0IDk0IDAgMCAxLS4yMS02LjA1QTc5LjMgNzkuMyAwIDAgMSA2Mi42MiA2LjEgODAgODAgMCAwIDEgOTMuMjkgMG05My4yNSA0Mi4zNnYxNC44NWwtNi41IDMuM2ExNS4yIDE1LjIgMCAwIDAtOC4yMSAxNC42OGMuMTcgMi4wMi4yMSA0LjA4LjIxIDYuMDlhNzkuMyA3OS4zIDAgMCAxLTIzLjA4IDU2LjA1IDc4LjIgNzguMiAwIDAgMS01NS43MiAyMy4yMiA3OC4zIDc4LjMgMCAwIDEtNDUuNDctMTQuNWwxMy4wOC02LjcuNTEtLjI2YTY1LjQgNjUuNCAwIDAgMCAzMS44OCA4LjI4aC40N2E2NCA2NCAwIDAgMCAyNC44Ny01LjExYzcuOTEtMy4zNSAxNS04LjExIDIxLjA3LTE0LjIxYTY1LjggNjUuOCAwIDAgMCAxOS4yMy00Ni42NXEuMDEtNC4zNC0uNTYtOC42N2wtLjEzLS45LS44MS40M0w0OC4xMSAxMjguMSAyNS41IDEzOS42OSAwIDE1Mi43NVYxMzcuOWwyNi4yOC0xMy40OCAxMi45NS02LjYxeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type StellarLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Stellar, brand colour #000000. */
export function StellarLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Stellar", style, ...props }: StellarLogoProps) {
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

export default StellarLogo;
