// Spring logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzZkYjMzZiIgZD0iTTM4Ljk0NCAzNS44NzljNTAuNTgtNDguOTk5IDEzMS40NTQtNDcuNjgyIDE4MC40NTMgMy4xNjEgNS41MzItNy4zNzYgMTAuMjc0LTE1LjU0MiAxMy42OTktMjMuOTcyIDE2LjA3IDQ4Ljk5OSAyNS44MTcgOTAuMDk1IDIyLjEyOCAxMjEuOTctMS44NDQgMjYuODctMTIuMzgxIDUyLjY4Ny0yOS43NjggNzMuMjM1LTQ1LjMxIDUzLjc0MS0xMjUuOTIyIDYwLjU5LTE3OS42NjMgMTUuMjhsLTEuMDI4LS45MTUtLjA1NS0uMDM2cS0uMjUyLS4xNzYtLjQ5OC0uMzY3LS43MzUtLjU3My0xLjMzNi0xLjI0bC0uMTQ0LS4xNjQtMS42OC0xLjQ5M2MtMS42NC0xLjQwNS0zLjI3OS0yLjgxLTQuNzMzLTQuNGwtLjUzNi0uNjA2Yy00OS01MC41OC00Ny40MTktMTMxLjQ1NCAzLjE2LTE4MC40NTNNNTcuOTEgMjA3LjM3NmMtNC43NDItMy42ODgtMTEuNTkxLTMuMTYyLTE1LjI4IDEuNTgtMy4yNDIgNC4xNy0zLjIyNiA5Ljk2OS4wNDkgMTMuODE1bC4wNTIuMDYgMi4wMzMgMS44MDcuMi4xMzZjNC42MDQgMy4wMjggMTAuOCAyLjQwMiAxNC4zMzMtMS44NzhsLjE5NC0uMjQxYzMuNjg4LTQuNzQyIDIuODk4LTExLjU5MS0xLjU4LTE1LjI4TTIzMS43OCAyOC4yMzljLTEzLjE3MyAyNy42NjEtNDUuODQgNDguNzM2LTc0LjAyNyA1NS4zMjItMjYuNjA3IDYuMzIyLTQ5Ljc5IDEuMDU0LTc0LjI4OSAxMC41MzctNTUuODQ4IDIxLjMzOS01NC43OTQgODcuNzI0LTI0LjIzNiAxMDIuNzRsMS44NDQgMS4wNTRzMjIuMDc0LTQuMzg5IDQzLjkwMi0xMC4xODVsMS44Ny0uNWM4LjcxOC0yLjM1IDE3LjI5NS00LjkxIDI0LjMwMi03LjQ5MiAzNi4zNTQtMTMuNDM1IDc2LjM5Ny00Ni42MjggODkuNTY4LTg1LjA5LTYuODQ5IDQwLjA0Mi00MS4zNTkgNzguNzY3LTc1Ljg3IDk2LjQxOC0xOC40NCA5LjQ4My0zMi42NjUgMTEuNTktNjIuOTYgMjIuMTI4LTMuNjg4IDEuMzE3LTYuNTg2IDIuNjM1LTYuNTg2IDIuNjM1bDEuMTA4LS4xNS43MzYtLjA5NS43MzMtLjA5MmM2LjY5LS44MyAxMi43MDItMS4yNDQgMTIuNzAyLTEuMjQ0IDQyLjk0LTIuMTA4IDExMC4zOCAxMi4xMTggMTQxLjcyOS0yOS43NjggMzIuMTM5LTQyLjY3NyAxNC4yMjUtMTExLjY5Ny0uNTI3LTE1Ni4yMTgiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNTcuOTExIDIwNy4zNzZjNC40NzkgMy42ODggNS4yNjkgMTAuNTM3IDEuNTggMTUuMjc5LTMuNjg3IDQuNzQyLTEwLjUzNyA1LjI2OS0xNS4yNzkgMS41OHMtNS4yNjgtMTAuNTM3LTEuNTgtMTUuMjc5IDEwLjUzNy01LjI2OCAxNS4yOC0xLjU4TTIzMS43OCAyOC4yMzljMTQuNzUyIDQ0LjUyMSAzMi42NjYgMTEzLjU0MS41MjcgMTU2LjIxOC0zMS4zNSA0MS44ODYtOTguNzg5IDI3LjY2LTE0MS43MjkgMjkuNzY4IDAgMC02LjAxMi40MTUtMTIuNzAyIDEuMjQ0bC0uNzMzLjA5MnEtLjkxOS4xMTctMS44NDQuMjQ1czIuODk4LTEuMzE4IDYuNTg2LTIuNjM1YzMwLjI5NS0xMC41MzcgNDQuNTItMTIuNjQ1IDYyLjk2LTIyLjEyOCAzNC41MTEtMTcuNjUgNjkuMDIxLTU2LjM3NiA3NS44Ny05Ni40MTgtMTMuMTcxIDM4LjQ2Mi01My4yMTQgNzEuNjU1LTg5LjU2OCA4NS4wOS0yNS4wMjYgOS4yMi03MC4wNzQgMTguMTc3LTcwLjA3NCAxOC4xNzdsLTEuODQ0LTEuMDU0Yy0zMC41NTgtMTUuMDE2LTMxLjYxMi04MS40MDEgMjQuMjM2LTEwMi43NCAyNC41LTkuNDgzIDQ3LjY4Mi00LjIxNSA3NC4yOS0xMC41MzcgMjguMTg3LTYuNTg2IDYwLjg1My0yNy42NiA3NC4wMjUtNTUuMzIyIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuODU0IDEuNDE2YTEwLjUgMTAuNSAwIDAgMS0xLjI4NCAyLjI0N0ExMS45NjcgMTEuOTY3IDAgMSAwIDMuODUyIDIwLjc3NmwuNDQ0LjM5NWExMS45NTQgMTEuOTU0IDAgMCAwIDE5LjYzMi04LjI5N2MuMzQ2LTMuMDEzLS41NjgtNi44NjUtMi4wNzQtMTEuNDU4TTUuNTggMjAuODc1YTEuMDE3IDEuMDE3IDAgMSAxLS4xNDktMS40MzMgMS4wNCAxLjA0IDAgMCAxIC4xNDkgMS40MzJtMTYuMTk5LTMuNTgxYy0yLjkzOSAzLjkyNi05LjI2IDIuNTkzLTEzLjI4NiAyLjc5IDAgMC0uNzE2LjA1LTEuNDMyLjE0OCAwIDAgLjI3Mi0uMTIzLjYxOC0uMjQ3IDIuODQtLjk4NyA0LjE3My0xLjE4NSA1LjkwMS0yLjA3NCAzLjIzNS0xLjY1NCA2LjQ3LTUuMjg0IDcuMTEyLTkuMDM4LTEuMjM1IDMuNjA2LTQuOTg4IDYuNzE3LTguMzk2IDcuOTc2LTIuMzQ2Ljg2NS02LjU2OCAxLjcwNC02LjU2OCAxLjcwNGwtLjE3My0uMDk5Yy0yLjg2NS0xLjQwNy0yLjk2My03LjYzIDIuMjcyLTkuNjMgMi4yOTYtLjg5IDQuNDctLjM5NSA2Ljk2My0uOTg4IDIuNjQzLS42MTcgNS43MDUtMi41OTMgNi45NC01LjE4NiAxLjM4MiA0LjE3NCAzLjA2MSAxMC42NDMuMDQ5IDE0LjY0NCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SpringLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Spring, brand colour #6DB33F. */
export function SpringLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Spring", style, ...props }: SpringLogoProps) {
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

export default SpringLogo;
