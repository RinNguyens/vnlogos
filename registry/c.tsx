// C logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4OCI+PHBhdGggZmlsbD0iI2E5YjljYiIgZD0iTTI1NS45ODcgODUuNjcyYy0uMDAyLTQuODQzLTEuMDM3LTkuMTIyLTMuMTI5LTEyLjc5NC0yLjA1NS0zLjYxMi01LjEzNC02LjYzOC05LjI2Mi05LjAzMi0zNC4wODEtMTkuNjctNjguMTk1LTM5LjI4LTEwMi4yNjQtNTguOTctOS4xODUtNS4zMDctMTguMDkxLTUuMTE0LTI3LjIwOC4yNy0xMy41NjUgOC4wMDgtODEuNDgxIDQ2Ljk1Ni0xMDEuNzE5IDU4LjY4OUM0LjA3MSA2OC42NjUuMDE1IDc2LjA1Ni4wMTMgODUuNjYzIDAgMTI1LjIyMS4wMTMgMTY0Ljc3NyAwIDIwNC4zMzZjLjAwMiA0LjczNi45OTMgOC45MzIgMi45OTMgMTIuNTUgMi4wNTYgMy43MiA1LjE3NyA2LjgzIDkuNDAxIDkuMjc4IDIwLjIzOSAxMS43MzMgODguMTY0IDUwLjY3OCAxMDEuNzI2IDU4LjY4OCA5LjEyMSA1LjM4NyAxOC4wMjcgNS41NzkgMjcuMjE1LjI3IDM0LjA3LTE5LjY5MSA2OC4xODYtMzkuMyAxMDIuMjcyLTU4Ljk3IDQuMjI0LTIuNDQ3IDcuMzQ1LTUuNTU5IDkuNDAxLTkuMjc2IDEuOTk3LTMuNjE4IDIuOTktNy44MTQgMi45OTItMTIuNTUxIDAgMCAwLTc5LjA5NC0uMDEzLTExOC42NTMiLz48cGF0aCBmaWxsPSIjN2Y4Yjk5IiBkPSJNMTQxLjEwMSA1LjEzNGMtOS4xNy01LjI5NC0xOC4wNjEtNS4xMDEtMjcuMTYzLjI2OUMxMDAuMzk1IDEzLjM5IDMyLjU5IDUyLjIzNyAxMi4zODUgNjMuOTQgNC4wNjQgNjguNzU3LjAxNSA3Ni4xMjkuMDEzIDg1LjcxMSAwIDEyNS4xNjYuMDEzIDE2NC42MiAwIDIwNC4wNzZjLjAwMiA0LjcyNC45OTEgOC45MDkgMi45ODggMTIuNTE3IDIuMDUzIDMuNzExIDUuMTY5IDYuODEzIDkuMzg2IDkuMjU0YTkwMDkgOTAwOSAwIDAgMCAyMC4xNTkgMTEuNjJMMjE5LjYyNSA1MC4zNzVjLTI2LjE3OC0xNS4wNzQtNTIuMzYzLTMwLjEzNi03OC41MjQtNDUuMjQxIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTE1NC40NTYgMTI2Ljk2OCAzOS44MzkuMjgxYzAtMTYuNTk5LTE2LjgwMi01Ny4yNDktNjQuOTczLTU3LjI0OS0zMC42OTEgMC03MS45NTEgMTkuNTEyLTcxLjk1MSA3NS42MVM5Ny44MTggMjIwIDEyOS4zMjIgMjIwYzUxLjAxNyAwIDYzLjIxLTM1LjMwMiA2My4yMS01NS4yNTJsLTM4LjAwNy0yLjE3M3MxLjAxNyAyMy4wNzUtMjUuNDA2IDIzLjA3NWMtMjQuMzkgMC0yOC40Ni0yOS44NzgtMjguNDYtNDAuMDQgMC0xNS40NDcgNS40OTMtNDAuMjQ0IDI4LjQ2LTQwLjI0NCAyMi45NjggMCAyNS4zMzcgMjEuNjAyIDI1LjMzNyAyMS42MDIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuNTkyIDkuMTk2cy0uMzU0LTMuMjk4LTMuNjI3LTMuMzljLTMuMjc0LS4wOS00Ljk1NSAyLjQ3NC00Ljk1NSA2LjE0czEuODU4IDYuNTk3IDUuMDQ1IDYuNTk3YzMuMTg0IDAgMy41MzgtMy42NjUgMy41MzgtMy42NjVsNi4xMDQuMzY1cy4zNiAzLjMxLTIuMTk2IDUuODM2Yy0yLjU1MiAyLjUyNC01LjY5IDIuOTM3LTcuODc2IDIuOTItMi4xOS0uMDE2LTUuMjI2LjAzNS04LjE2LTIuOTctMi45MzgtMy4wMS0zLjQzNi01LjkzLTMuNDM2LTguOHMuNTU2LTYuNjcgNC4wNDctOS41NUM3LjQ0NC43MiA5Ljg0OSAwIDEyLjI1NCAwYzEwLjA0MiAwIDEwLjcxNyA5LjI2IDEwLjcxNyA5LjI2eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** C, brand colour #A8B9CC. */
export function CLogo({ size = 48, variant = "icon", color = "currentColor", alt = "C", style, ...props }: CLogoProps) {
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

export default CLogo;
