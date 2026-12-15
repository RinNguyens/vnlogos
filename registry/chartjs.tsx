// Chart.js logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NiI+PHRpdGxlPkNoYXJ0anM8L3RpdGxlPjxwYXRoIGZpbGw9IiMzNmEyZWIiIGQ9Ik0yNDguNiAxNDguOGMtNDEuMy44LTMyLjcgMjctNjEuOSAzMy42QzE1Ny4yIDE4OSAxNTIuNSAxMTAgMTIzIDExMHMtMzYuMiA3Ny03My4zIDEyOS41bC0xIDEuNSA3OS40IDQ1LjggMTIwLjUtNjkuNXoiLz48cGF0aCBmaWxsPSIjZmZjZTU2IiBkPSJNMjQ4LjYgMTQ2LjRjLTEzLjktMTcuNy0yMy4yLTM4LjEtNDMuNC0zOC4xLTM1LjcgMC0yNi4zIDU4LjItNjUuOCA1OC4yUzk1LjcgMTA0IDUxIDE2Mi44YTMxNCAzMTQgMCAwIDAtMzQuNyA1OS41TDEyOCAyODYuOGwxMjAuNS02OS41eiIvPjxwYXRoIGZpbGw9IiNmZTYxODQiIGQ9Ik03LjYgMTcwLjZjMTMuNi0zNy42IDE5LjQtNjggNDUuMy02OCAzOS41IDAgNDguOSAxMTEgODIuNyA5OS42IDMzLjktMTEuMiAzMC03MS40IDgyLjctNzEuNCAxMCAwIDIwLjMgNi4yIDMwLjMgMTZ2NzAuNUwxMjggMjg2LjggNy42IDIxNy4zeiIgb3BhY2l0eT0iLjgiLz48cGF0aCBmaWxsPSIjZTdlOWVkIiBkPSJtMTI4IDI5NS42LTEyOC03NFY3NEwxMjggMGwxMjggNzMuOXYxNDcuOHpNMTUgMjEzbDExMyA2NS4yTDI0MSAyMTNWODIuNkwxMjggMTcuNCAxNSA4Mi42eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMCAxLjYgNnYxMkwxMiAyNGwxMC40LTZWNnptMCAxLjQxIDkuMTcgNS4zVjE3LjNMMTIgMjIuNTlsLTkuMTctNS4zVjYuNzJ6TTUuOSA4LjMzYy0xLjMgMC0xLjk4Ljk2LTIuNTcgMi40MXY2LjI3TDEyIDIybDguNjctNXYtNS45OHEtLjY4LS40LTEuMzMtLjRjLTQuMjggMC0zLjk3IDQuODgtNi43MiA1LjhTOS4xIDguMzIgNS45IDguMzJtMTIuMzcuNDZjLTIuOSAwLTIuMTQgNC43My01LjM1IDQuNzMtMS42MyAwLTIuNTItMS4zMS0zLjQ3LTEuOThsLjQ0Ljk4Yy40NyAxLjA3LjkyIDIuMSAxLjM4IDIuNzRxLjM1LjQ4LjY0LjY0YS42LjYgMCAwIDAgLjU1LjA1Yy41Ni0uMTkuOTctLjU3IDEuMzYtMS4xMXMuNzQtMS4yMyAxLjE2LTEuOTIuODktMS4zOCAxLjU5LTEuOTJjLjY5LS41MyAxLjYtLjg4IDIuNzctLjg4cS42OS4wMiAxLjMzLjM2di0uMTNjLS42My0uODQtMS4zNS0xLjU2LTIuNC0xLjU2bS02LjY4LjE1Yy0uODcgMC0xLjUuODItMi4wOCAyLjA2bC4yOC4xN2MxLjA2Ljc2IDEuOCAxLjg1IDMuMTMgMS44NS42OCAwIDEuMDctLjIxIDEuNDItLjU4LS43Mi0xLjU1LTEuNDMtMy41LTIuNzUtMy41Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ChartjsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Chart.js, brand colour #FF6384. */
export function ChartjsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Chart.js", style, ...props }: ChartjsLogoProps) {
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

export default ChartjsLogo;
