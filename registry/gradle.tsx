// Gradle logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4OCI+PHBhdGggZmlsbD0iIzAyMzAzYSIgZD0iTTI0MiAxMS45YTQwLjYgNDAuNiAwIDAgMC01Ni4zLTEgNCA0IDAgMCAwLTEuMyAyLjggNCA0IDAgMCAwIDEuMiAyLjhsNSA1LjJhNCA0IDAgMCAwIDUuMS40IDIzIDIzIDAgMCAxIDE0LTQuNkEyMy4yIDIzLjIgMCAwIDEgMjI2IDU3LjJDMTk0IDg5LjQgMTUxLTEgNTMuMyA0NS41YTEzLjMgMTMuMyAwIDAgMC02IDE4LjZsMTYuOCAyOWExMy4zIDEzLjMgMCAwIDAgMTggNWwuMy0uMy0uMy4yIDcuNC00LjJBMTcwIDE3MCAwIDAgMCAxMTMgNzYuNGE0IDQgMCAwIDEgNS40IDAgNCA0IDAgMCAxIDEuNCAzIDQgNCAwIDAgMS0xLjMgMyAxNzUgMTc1IDAgMCAxLTI0LjYgMTguMmgtLjJsLTcuNSA0LjFhMjEgMjEgMCAwIDEtMTAuMiAyLjdBMjEgMjEgMCAwIDEgNTcuNCA5N0w0MS42IDY5LjVDMTEuMiA5MS03LjIgMTMyLjMgMi42IDE4NC44YTQgNCAwIDAgMCAzLjkgMy4xaDE4YTQgNCAwIDAgMCAzLjgtMy4zIDI2LjQgMjYuNCAwIDAgMSA1Mi40IDAgNCA0IDAgMCAwIDMuOCAzLjNoMTcuNmE0IDQgMCAwIDAgMy44LTMuMyAyNi40IDI2LjQgMCAwIDEgNTIuNCAwIDQgNCAwIDAgMCAzLjkgMy4zaDE3LjNjMi4xIDAgMy44LTEuNiAzLjgtMy43LjUtMjQuNSA3LTUyLjYgMjUuOS02Ni42IDY1LTQ4LjggNDgtOTAuNSAzMi45LTEwNS43bS02Ni40IDczLjctMTIuNS02LjJhNy44IDcuOCAwIDEgMSAxMi41IDYuMiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4OCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI0MiAxMS45YTQwLjYgNDAuNiAwIDAgMC01Ni4zLTEgNCA0IDAgMCAwLTEuMyAyLjggNCA0IDAgMCAwIDEuMiAyLjhsNSA1LjJhNCA0IDAgMCAwIDUuMS40IDIzIDIzIDAgMCAxIDE0LTQuNkEyMy4yIDIzLjIgMCAwIDEgMjI2IDU3LjJDMTk0IDg5LjQgMTUxLTEgNTMuMyA0NS41YTEzLjMgMTMuMyAwIDAgMC02IDE4LjZsMTYuOCAyOWExMy4zIDEzLjMgMCAwIDAgMTggNWwuMy0uMy0uMy4yIDcuNC00LjJBMTcwIDE3MCAwIDAgMCAxMTMgNzYuNGE0IDQgMCAwIDEgNS40IDAgNCA0IDAgMCAxIDEuNCAzIDQgNCAwIDAgMS0xLjMgMyAxNzUgMTc1IDAgMCAxLTI0LjYgMTguMmgtLjJsLTcuNSA0LjFhMjEgMjEgMCAwIDEtMTAuMiAyLjdBMjEgMjEgMCAwIDEgNTcuNCA5N0w0MS42IDY5LjVDMTEuMiA5MS03LjIgMTMyLjMgMi42IDE4NC44YTQgNCAwIDAgMCAzLjkgMy4xaDE4YTQgNCAwIDAgMCAzLjgtMy4zIDI2LjQgMjYuNCAwIDAgMSA1Mi40IDAgNCA0IDAgMCAwIDMuOCAzLjNoMTcuNmE0IDQgMCAwIDAgMy44LTMuMyAyNi40IDI2LjQgMCAwIDEgNTIuNCAwIDQgNCAwIDAgMCAzLjkgMy4zaDE3LjNjMi4xIDAgMy44LTEuNiAzLjgtMy43LjUtMjQuNSA3LTUyLjYgMjUuOS02Ni42IDY1LTQ4LjggNDgtOTAuNSAzMi45LTEwNS43bS02Ni40IDczLjctMTIuNS02LjJhNy44IDcuOCAwIDEgMSAxMi41IDYuMiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuNjk1IDQuMjk3YTMuODA3IDMuODA3IDAgMCAwLTUuMjktLjA5LjM3LjM3IDAgMCAwIDAgLjUzM2wuNDYuNDdhLjM2LjM2IDAgMCAwIC40NzQuMDMyIDIuMTgyIDIuMTgyIDAgMCAxIDIuODYgMy4yOTFjLTMuMDIzIDMuMDItNy4wNTYtNS40NDctMTYuMjExLTEuMDgzYTEuMjQgMS4yNCAwIDAgMC0uNTM0IDEuNzQ1bDEuNTcxIDIuNzEzYTEuMjQgMS4yNCAwIDAgMCAxLjY4MS40NjFsLjAzNy0uMDItLjAyOS4wMi42ODgtLjM4NGExNiAxNiAwIDAgMCAyLjE5My0xLjYzNS4zODQuMzg0IDAgMCAxIC40OTktLjAxNi4zNTcuMzU3IDAgMCAxIC4wMTYuNTM0IDE2LjQgMTYuNCAwIDAgMS0yLjMxNiAxLjc0MUg4Ljc3bC0uNjk2LjM5YTEuOTYgMS45NiAwIDAgMS0uOTYzLjI1IDEuOTkgMS45OSAwIDAgMS0xLjcyNi0uOTg5TDMuOSA5LjY5NkMxLjA2IDExLjcyLS42ODYgMTUuNjAzLjI2IDIwLjUyMmEuMzYuMzYgMCAwIDAgLjM1NC4yOTZoMS42NzVhLjM2My4zNjMgMCAwIDAgLjM3LS4zMzEgMi40NzggMi40NzggMCAwIDEgNC45MTUgMCAuMzYuMzYgMCAwIDAgLjM1Ny4zMTdoMS42MzhhLjM2LjM2IDAgMCAwIC4zNTctLjMxNyAyLjQ3OCAyLjQ3OCAwIDAgMSA0LjkxNCAwIC4zNi4zNiAwIDAgMCAuMzU4LjMxN2gxLjYyN2EuMzYzLjM2MyAwIDAgMCAuMzYzLS4zNTdjLjAzNy0yLjI5NC42NTYtNC45MyAyLjQyLTYuMjUgNi4xMDgtNC41NyA0LjUwMi04LjQ4NiAzLjA4OC05Ljl6bS02LjIyOSA2LjkwMS0xLjE2NS0uNTg0YS43My43MyAwIDEgMSAxLjE2NS41ODd6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GradleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Gradle, brand colour #02303A. */
export function GradleLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Gradle", style, ...props }: GradleLogoProps) {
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

export default GradleLogo;
