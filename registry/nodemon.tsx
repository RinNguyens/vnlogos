// Nodemon logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MiI+PHBhdGggZmlsbD0iIzc2ZDA0YiIgZD0iTTEyMC45NDcgMjg5LjE5YTEzLjc2IDEzLjc2IDAgMCAwIDEzLjc3IDBsMTE0LjA4LTY1LjgzYTEzLjc3IDEzLjc3IDAgMCAwIDYuODkzLTExLjkzNVY3OS42NjRhMTMuNzkgMTMuNzkgMCAwIDAtNi44ODYtMTEuOTM0TDEzNC43MjQgMS44NDZhMTMuNzkgMTMuNzkgMCAwIDAtMTMuNzg1IDBMNi44ODkgNjcuNzNBMTMuNzkgMTMuNzkgMCAwIDAgMCA3OS42NjR2MTMxLjc3YzAgNC45MTggMi42MjcgOS40NjUgNi44OTIgMTEuOTI1bDExNC4wNTQgNjUuODMiLz48cGF0aCBmaWxsPSIjNGY0ZDNmIiBkPSJtMjAxLjcwMSAxMTQuMTExLTUuMDg3LTIuOTI4YzcuODIzLTExLjUzOSAxMi40OTgtMjguODg4IDYuNjM2LTU0LjgyNSAwIDAtMTMuMjAyIDM2Ljk5OS0zOS43NCAzNS43NzNMMTMyLjQzNyA3NC4yNWE4LjEgOC4xIDAgMCAwLTMuODEzLTEuMTA5aC0uNzE3YTguMiA4LjIgMCAwIDAtMy44MjQgMS4xMDlMOTMuMDA2IDkyLjEzYy0yNi41MzUgMS4yMy0zOS43NC0zNS43NzMtMzkuNzQtMzUuNzczLTUuODY2IDI1LjkzNi0xLjE4MyA0My4yODUgNi42MzggNTQuODI1bC01LjA4NyAyLjkyOWE4LjM5IDguMzkgMCAwIDAtNC4xOSA3LjI3MWwuMTUzIDEwNy4zMzJjMCAxLjQ5OC43NzUgMi44ODUgMi4wOSAzLjYxNGE0IDQgMCAwIDAgNC4xNTUgMGw0MS4xNjQtMjMuNTcyYzIuNjA1LTEuNTQ3IDQuMTg5LTQuMjc2IDQuMTg5LTcuMjZ2LTUwLjE0MmMwLTIuOTkgMS41ODQtNS43NjIgNC4xNzctNy4yNDNsMTcuNTI5LTEwLjA5NGE4LjI3IDguMjcgMCAwIDEgNC4xOTMtMS4xMyA4LjE2IDguMTYgMCAwIDEgNC4xNjIgMS4xMjlsMTcuNTIzIDEwLjA5NGE4LjMzIDguMzMgMCAwIDEgNC4xODMgNy4yNDJ2NTAuMTQzYzAgMi45ODMgMS42MDUgNS43MzMgNC4xOTQgNy4yNmw0MS4xNTQgMjMuNTdhNC4wNiA0LjA2IDAgMCAwIDQuMTg0IDAgNC4xNyA0LjE3IDAgMCAwIDIuMDc3LTMuNjE0bC4xMzQtMTA3LjMzMmMtLjAwMy0zLjAxOC0xLjU4Ni01Ljc4NC00LjE4Ni03LjI3eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MiI+PHBhdGggZmlsbD0iIzc2ZDA0YiIgZD0iTTEyMC45NDcgMjg5LjE5YTEzLjc2IDEzLjc2IDAgMCAwIDEzLjc3IDBsMTE0LjA4LTY1LjgzYTEzLjc3IDEzLjc3IDAgMCAwIDYuODkzLTExLjkzNVY3OS42NjRhMTMuNzkgMTMuNzkgMCAwIDAtNi44ODYtMTEuOTM0TDEzNC43MjQgMS44NDZhMTMuNzkgMTMuNzkgMCAwIDAtMTMuNzg1IDBMNi44ODkgNjcuNzNBMTMuNzkgMTMuNzkgMCAwIDAgMCA3OS42NjR2MTMxLjc3YzAgNC45MTggMi42MjcgOS40NjUgNi44OTIgMTEuOTI1bDExNC4wNTQgNjUuODMiLz48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJtMjAxLjcwMSAxMTQuMTExLTUuMDg3LTIuOTI4YzcuODIzLTExLjUzOSAxMi40OTgtMjguODg4IDYuNjM2LTU0LjgyNSAwIDAtMTMuMjAyIDM2Ljk5OS0zOS43NCAzNS43NzNMMTMyLjQzNyA3NC4yNWE4LjEgOC4xIDAgMCAwLTMuODEzLTEuMTA5aC0uNzE3YTguMiA4LjIgMCAwIDAtMy44MjQgMS4xMDlMOTMuMDA2IDkyLjEzYy0yNi41MzUgMS4yMy0zOS43NC0zNS43NzMtMzkuNzQtMzUuNzczLTUuODY2IDI1LjkzNi0xLjE4MyA0My4yODUgNi42MzggNTQuODI1bC01LjA4NyAyLjkyOWE4LjM5IDguMzkgMCAwIDAtNC4xOSA3LjI3MWwuMTUzIDEwNy4zMzJjMCAxLjQ5OC43NzUgMi44ODUgMi4wOSAzLjYxNGE0IDQgMCAwIDAgNC4xNTUgMGw0MS4xNjQtMjMuNTcyYzIuNjA1LTEuNTQ3IDQuMTg5LTQuMjc2IDQuMTg5LTcuMjZ2LTUwLjE0MmMwLTIuOTkgMS41ODQtNS43NjIgNC4xNzctNy4yNDNsMTcuNTI5LTEwLjA5NGE4LjI3IDguMjcgMCAwIDEgNC4xOTMtMS4xMyA4LjE2IDguMTYgMCAwIDEgNC4xNjIgMS4xMjlsMTcuNTIzIDEwLjA5NGE4LjMzIDguMzMgMCAwIDEgNC4xODMgNy4yNDJ2NTAuMTQzYzAgMi45ODMgMS42MDUgNS43MzMgNC4xOTQgNy4yNmw0MS4xNTQgMjMuNTdhNC4wNiA0LjA2IDAgMCAwIDQuMTg0IDAgNC4xNyA0LjE3IDAgMCAwIDIuMDc3LTMuNjE0bC4xMzQtMTA3LjMzMmMtLjAwMy0zLjAxOC0xLjU4Ni01Ljc4NC00LjE4Ni03LjI3eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjIuMzMgNy44NTEtLjcxNi0uMzk4YzEuMTAxLTEuNTY5IDEuNzU4LTMuOTI3LjkzNC03LjQ1MyAwIDAtMS44NTcgNS4wMjktNS41OSA0Ljg2M2wtNC4zNy0yLjQzMWExLjIgMS4yIDAgMCAwLS41MzYtLjE1aC0uMTAxYTEuMiAxLjIgMCAwIDAtLjUzOC4xNUw3LjA0MiA0Ljg2M0MzLjMwOSA1LjAzIDEuNDUyIDAgMS40NTIgMGMtLjgyNSAzLjUyNi0uMTY2IDUuODg0LjkzNCA3LjQ1M2wtLjcxNi4zOThhMS4xMyAxLjEzIDAgMCAwLS41ODkuOTg4bC4wMjIgMTQuNTkxYzAgLjIwMy4xMDkuMzkyLjI5NC40OTFhLjU4LjU4IDAgMCAwIC41ODQgMGw1Ljc5LTMuMjA0Yy4zNjYtLjIxMS41ODktLjU4Mi41ODktLjk4N3YtNi44MTdjMC0uNDA2LjIyMy0uNzgzLjU4OC0uOTg0bDIuNDY1LTEuMzcyYTEuMiAxLjIgMCAwIDEgLjU5LS4xNTRjLjIgMCAuNDA3LjA1LjU4NS4xNTRsMi40NjUgMS4zNzJjLjM2NS4yMDEuNTg4LjU3OC41ODguOTg0djYuODE3YzAgLjQwNS4yMjYuNzc5LjU5Ljk4N2w1Ljc4OCAzLjIwNGEuNTkuNTkgMCAwIDAgLjU4OSAwIC41Ni41NiAwIDAgMCAuMjkyLS40OTFsLjAxOS0xNC41OTFhMS4xMyAxLjEzIDAgMCAwLS41ODktLjk4OCIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
