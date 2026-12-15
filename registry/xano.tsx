// Xano logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgLTQuNSAyNyAyNyI+PHBhdGggZmlsbD0idXJsKCN4YW5vLWEpIiBkPSJNMTkuMy4yNmg2Ljk3Yy4yIDAgLjMuMjUuMTUuMzlsLTcuOTcgNy40OWEuMjMuMjMgMCAwIDEtLjMgMGwtMy41My0zLjMyYS4yMy4yMyAwIDAgMSAwLS4zMkwxOSAuMzhhLjUuNSAwIDAgMSAuMy0uMTIiLz48cGF0aCBmaWxsPSJ1cmwoI3hhbm8tYikiIGQ9Ik0xOS4zIDE3Ljc2aDYuOTdhLjIzLjIzIDAgMCAwIC4xNS0uMzlsLTcuOTctNy40OWEuMjMuMjMgMCAwIDAtLjMgMGwtMy41MyAzLjMyYS4yMy4yMyAwIDAgMCAwIC4zM2w0LjM3IDQuMWEuNS41IDAgMCAwIC4zMS4xMyIvPjxwYXRoIGZpbGw9IiMxMTE4MjciIGQ9Ik04LjM0LjM4YS41LjUgMCAwIDAtLjMtLjEySDEuMDZBLjIzLjIzIDAgMCAwIC45LjY1TDkuODEgOWwtOC45IDguMzZhLjIzLjIzIDAgMCAwIC4xNi40aDYuOTZhLjUuNSAwIDAgMCAuMy0uMTNsOS4wMi04LjQ2YS4yMy4yMyAwIDAgMCAwLS4zM3oiLz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Inhhbm8tYSIgeDE9IjI2LjgzIiB4Mj0iMTguNjMiIHkxPSIuMjYiIHkyPSI4LjI4IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agc3RvcC1jb2xvcj0iIzUwYTVmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzBiNWFmZiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJ4YW5vLWIiIHgxPSIyNi44MyIgeDI9IjE4LjYzIiB5MT0iMTcuNzYiIHkyPSI5Ljc0IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agc3RvcC1jb2xvcj0iIzUwYTVmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzBiNWFmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgLTQuNSAyNyAyNyI+PHBhdGggZmlsbD0idXJsKCN4YW5vLWEpIiBkPSJNMTkuMy4yNmg2Ljk3Yy4yIDAgLjMuMjUuMTUuMzlsLTcuOTcgNy40OWEuMjMuMjMgMCAwIDEtLjMgMGwtMy41My0zLjMyYS4yMy4yMyAwIDAgMSAwLS4zMkwxOSAuMzhhLjUuNSAwIDAgMSAuMy0uMTIiLz48cGF0aCBmaWxsPSJ1cmwoI3hhbm8tYikiIGQ9Ik0xOS4zIDE3Ljc2aDYuOTdhLjIzLjIzIDAgMCAwIC4xNS0uMzlsLTcuOTctNy40OWEuMjMuMjMgMCAwIDAtLjMgMGwtMy41MyAzLjMyYS4yMy4yMyAwIDAgMCAwIC4zM2w0LjM3IDQuMWEuNS41IDAgMCAwIC4zMS4xMyIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik04LjM0LjM4YS41LjUgMCAwIDAtLjMtLjEySDEuMDZBLjIzLjIzIDAgMCAwIC45LjY1TDkuODEgOWwtOC45IDguMzZhLjIzLjIzIDAgMCAwIC4xNi40aDYuOTZhLjUuNSAwIDAgMCAuMy0uMTNsOS4wMi04LjQ2YS4yMy4yMyAwIDAgMCAwLS4zM3oiLz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Inhhbm8tYSIgeDE9IjI2LjgzIiB4Mj0iMTguNjMiIHkxPSIuMjYiIHkyPSI4LjI4IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agc3RvcC1jb2xvcj0iIzUwYTVmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzBiNWFmZiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJ4YW5vLWIiIHgxPSIyNi44MyIgeDI9IjE4LjYzIiB5MT0iMTcuNzYiIHkyPSI5Ljc0IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agc3RvcC1jb2xvcj0iIzUwYTVmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzBiNWFmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgLTQuNSAyNyAyNyI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTkuMy4yNmg2Ljk3Yy4yIDAgLjMuMjUuMTUuMzlsLTcuOTcgNy40OWEuMjMuMjMgMCAwIDEtLjMgMGwtMy41My0zLjMyYS4yMy4yMyAwIDAgMSAwLS4zMkwxOSAuMzhhLjUuNSAwIDAgMSAuMy0uMTJtMCAxNy41aDYuOTdhLjIzLjIzIDAgMCAwIC4xNS0uMzlsLTcuOTctNy40OWEuMjMuMjMgMCAwIDAtLjMgMGwtMy41MyAzLjMyYS4yMy4yMyAwIDAgMCAwIC4zM2w0LjM3IDQuMWEuNS41IDAgMCAwIC4zMS4xM004LjM0LjM4YS41LjUgMCAwIDAtLjMtLjEySDEuMDZBLjIzLjIzIDAgMCAwIC45LjY1TDkuODEgOWwtOC45IDguMzZhLjIzLjIzIDAgMCAwIC4xNi40aDYuOTZhLjUuNSAwIDAgMCAuMy0uMTNsOS4wMi04LjQ2YS4yMy4yMyAwIDAgMCAwLS4zM3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type XanoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Xano, brand colour #50A5FF. */
export function XanoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Xano", style, ...props }: XanoLogoProps) {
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

export default XanoLogo;
