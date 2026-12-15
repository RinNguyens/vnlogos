// CentOS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkNlbnRPUzwvdGl0bGU+PHBhdGggZmlsbD0iI2ExNGY4YyIgZD0iTTE2MS4xMiAyNTEuNmM2OC4yNy0xOC4yOCAxMDguNzgtODguNDUgOTAuNDktMTU2LjcyUzE2My4xNS0xMy45IDk0Ljg4IDQuMzktMTMuOSA5Mi44NSA0LjM5IDE2MS4xMnM4OC40NiAxMDguNzggMTU2LjczIDkwLjQ5Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyOCAzMS4xNiA5OS42MyA1OS41MmgtNDAuMWwtLjAxIDQwLjExTDMxLjE2IDEyOGwyOC4zNiAyOC4zNnY0MC4xMmg0MC4xMUwxMjggMjI0Ljg0bDI4LjM2LTI4LjM2aDQwLjEydi00MC4xMkwyMjQuODQgMTI4bC0yOC4zNy0yOC4zNi00MC4xLTQwLjExem04LjYxIDI4LjM2djMwLjZMMTI4IDk4LjczbC04LjYxLTguNnYtMzAuNnpNODUuNjYgNzMuNWwyMS42NCAyMS42NHYxMi4xN0g5NS4xNEw3My40OSA4NS42OHptLTI2LjE0IDQ1LjloMzAuNmw4LjYxIDguNjEtOC42IDguNkg1OS41MXptMTA1LjY3IDBoMzAuNnYxNy4yMmgtMzAuNmwtOC42MS04LjYxem0tNjkuNTcgMjguODJoMTIuMTd2MTIuMTdsLTIxLjY0IDIxLjY0LTEyLjE3LTEyLjE3em01Mi41OSAwaDEyLjE3bDIxLjY0IDIxLjYzLTEyLjE3IDEyLjE4LTIxLjY0LTIxLjY0ek0xMjggMTU2LjU3bDguNiA4LjYxdjMwLjZoLTE3LjJ2LTMwLjZ6Ii8+PHBhdGggZmlsbD0iI2VmYTcyNCIgZD0ibTEzNi42MSAxMDguMjItOC42MSA3LjYtOC42MS03LjZ2MTEuMTdoLTExLjE3bDcuNiA4LjYxLTcuNiA4LjYxaDExLjE3djExLjE3bDguNjEtNy42IDguNjEgNy42di0xMS4xN2gxMS4xN2wtNy42LTguNjEgNy42LTguNmgtMTEuMTd6bTE5Ljc4LTQ4LjY3IDEzLjk0IDEzLjk1LTIxLjY0IDIxLjYzdjEyLjE4aDEyLjE4bDIxLjY0LTIxLjY0IDEzLjk5IDE0LS4wMi00MC4xNXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTIuMDguMDctMy4yIDMuMjFIMy4zNXY1LjQzTDAgMTIuMDFsMy4zNSAzLjN2NS4zOWg1LjM3bDMuMjkgMy4yMyAzLjI4LTMuMjNoNS40M3YtNS4zOGwzLjI4LTMuMy0zLjIzLTMuMjVWMy4zMkgxNS4zem0wIC43NSAyLjQ5IDIuNWgtMS43djYuNDRsLS44LjgtLjgtLjhWMy4yN0g5LjYzek0zLjg4IDMuOGg0LjQ4TDYuNDkgNS42OWw0LjI1IDQuMjh2LjY1aC0uOGwtNC4yNy00LjItMS44IDEuNzd6bTUuMjIgMGgxLjY0djUuNDFMNy4yMyA1Ljd6bTQuMy4wNGgxLjdsMS44MiAxLjg0LTMuNTIgMy41NHptMi40NCAwaDQuNHY0LjRMMTguNDEgNi40bC00LjI0IDQuMjdoLS43NnYtLjdsNC4yNi00LjI4em0yLjU3IDMuMyAxLjgzIDEuODR2MS42OGgtNS4zM3ptLTEyLjczLjAxIDMuNTEgMy40NkgzLjg4VjguOTN6bS0yLjMzIDIuM3YxLjdoNi4zOGwuODcuODUtLjc5Ljc3SDMuMzV2MS43OUwuNzUgMTJ6bTE3LjQyLjA2IDIuNDkgMi41LTIuNTQgMi41NnYtMS44aC02LjRsLS43Ni0uNzUuODMtLjgzaDYuMzh6bS05LjUuOTguOC44Mi4yLS4yLjYtLjYxdi42OGguNzdsLS44Mi44My43NS43NmgtLjcydi44bC0uODQtLjgyLS43NC43M3YtLjcxaC0uN2wuNzgtLjc3LS4xOS0uMTktLjY4LS42N2guNzl6bS03LjQgMi44aDUuNGwtMy42IDMuNTYtMS44LTEuNzd6bTYuMTYgMGguN3YuN2wtNC40IDQuMzUgMS44NiAxLjgySDMuODh2LTQuMzRsMS44IDEuNzd6bTMuMzUgMGguNzFsNC4zMiA0LjM1LjE5LS4xOSAxLjYtMS42djQuM2gtNC4zN2wxLjg1LTEuODItLjE5LS4xOC00LjExLTQuMDZ6bTEuNDYgMGg1LjM2djEuOGwtMS43OSAxLjh6bS0yLjgzLjIuODQuODN2Ni4zN2gxLjdMMTIgMjMuMmwtMi41My0yLjVoMS43OXYtNi40N3ptLTEuMjcgMS4yNXY1LjQyaC0xLjhsLTEuODUtMS44MnptMi42NC4xIDMuNTUgMy41LTEuODUgMS44MmgtMS43eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CentosLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** CentOS, brand colour #262577. */
export function CentosLogo({ size = 48, variant = "icon", color = "currentColor", alt = "CentOS", style, ...props }: CentosLogoProps) {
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

export default CentosLogo;
