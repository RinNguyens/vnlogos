// Bamboo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiYW1ib28tYSIgeDE9IjUwLjAxNiUiIHgyPSI1MC4wMTYlIiB5MT0iLTk4LjI5OSUiIHkyPSIzOC4yMTclIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMDA1MmNjIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMjY4NGZmIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImJhbWJvby1iIiB4MT0iNTAuMDE2JSIgeDI9IjUwLjAxNiUiIHkxPSIuNzYzJSIgeTI9IjEzOC41ODElIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMDA1MmNjIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMjY4NGZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0iIzI2ODRmZiIgZD0iTTI0Ny4yMDYgMTY3Ljg5NmgtNjEuNGE4LjAzIDguMDMgMCAwIDAtOC4wMzIgNi44MjdjLTMuNDg3IDI0Ljk1Mi0yNC44NCA0My41MTEtNTAuMDM1IDQzLjQ5bDE2LjYyNSA3NS45MzZjNjAuMjMyLTcuODcgMTA2LjU5Mi01Ny4wNjcgMTEwLjg3My0xMTcuNjZhOC4wMyA4LjAzIDAgMCAwLTguMDMxLTguNTkzbS0xMDYuMjU2LTEuOTI4IDg4LjM0Ni03NS45MzZhOC4wMyA4LjAzIDAgMCAwIDAtMTIuMDQ3TDE0MC45NSAxLjkyOGE4LjAzMSA4LjAzMSAwIDAgMC0xMy4yMTIgNi4xMDN2MTUxLjgzM2E4LjAzMSA4LjAzMSAwIDAgMCAxMy4yMTIgNi4xMDQiLz48cGF0aCBmaWxsPSJ1cmwoI2JhbWJvby1hKSIgZD0iTTEuMjA1IDE4NC40OGM4LjQ1IDYzLjQzNyA2Mi41MzcgMTEwLjgzIDEyNi41MzQgMTEwLjg3NHYtNzcuMTQyYy0yNy44MDkgMC01MC4zNy0yMi41MDgtNTAuNDM3LTUwLjMxNnoiLz48cGF0aCBmaWxsPSJ1cmwoI2JhbWJvby1iKSIgZD0iTTAgMTY2LjY5MXYxLjIwNWg3Ny4zMDJjLjA2Ni0yNy44MDkgMjIuNjI4LTUwLjMxNyA1MC40MzctNTAuMzE3bC0xNi41ODUtNzUuOTM2QzQ4LjE0NSA0OS44NTMuNzY3IDEwMy4xNTMgMCAxNjYuNjkiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiYW1ib28tYSIgeDE9IjUwLjAxNiUiIHgyPSI1MC4wMTYlIiB5MT0iLTk4LjI5OSUiIHkyPSIzOC4yMTclIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMDA1OGRiIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMjY4NGZmIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImJhbWJvby1iIiB4MT0iNTAuMDE2JSIgeDI9IjUwLjAxNiUiIHkxPSIuNzYzJSIgeTI9IjEzOC41ODElIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMDA1OGRiIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMjY4NGZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0iIzI2ODRmZiIgZD0iTTI0Ny4yMDYgMTY3Ljg5NmgtNjEuNGE4LjAzIDguMDMgMCAwIDAtOC4wMzIgNi44MjdjLTMuNDg3IDI0Ljk1Mi0yNC44NCA0My41MTEtNTAuMDM1IDQzLjQ5bDE2LjYyNSA3NS45MzZjNjAuMjMyLTcuODcgMTA2LjU5Mi01Ny4wNjcgMTEwLjg3My0xMTcuNjZhOC4wMyA4LjAzIDAgMCAwLTguMDMxLTguNTkzbS0xMDYuMjU2LTEuOTI4IDg4LjM0Ni03NS45MzZhOC4wMyA4LjAzIDAgMCAwIDAtMTIuMDQ3TDE0MC45NSAxLjkyOGE4LjAzMSA4LjAzMSAwIDAgMC0xMy4yMTIgNi4xMDN2MTUxLjgzM2E4LjAzMSA4LjAzMSAwIDAgMCAxMy4yMTIgNi4xMDQiLz48cGF0aCBmaWxsPSJ1cmwoI2JhbWJvby1hKSIgZD0iTTEuMjA1IDE4NC40OGM4LjQ1IDYzLjQzNyA2Mi41MzcgMTEwLjgzIDEyNi41MzQgMTEwLjg3NHYtNzcuMTQyYy0yNy44MDkgMC01MC4zNy0yMi41MDgtNTAuNDM3LTUwLjMxNnoiLz48cGF0aCBmaWxsPSJ1cmwoI2JhbWJvby1iKSIgZD0iTTAgMTY2LjY5MXYxLjIwNWg3Ny4zMDJjLjA2Ni0yNy44MDkgMjIuNjI4LTUwLjMxNyA1MC40MzctNTAuMzE3bC0xNi41ODUtNzUuOTM2QzQ4LjE0NSA0OS44NTMuNzY3IDEwMy4xNTMgMCAxNjYuNjkiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNzE0IDEzLjY0M2gtNC45ODlhLjY1LjY1IDAgMCAwLS42NTUuNTU1IDQuMTE0IDQuMTE0IDAgMCAxLTQuMDYyIDMuNTNsMS4zNSA2LjE3M2ExMC4zNzQgMTAuMzc0IDAgMCAwIDkuMDA4LTkuNTQ1LjY1LjY1IDAgMCAwLS42NTItLjcxM20tOC42MzItLjE1OCA3LjItNi4xNzFhLjY0NS42NDUgMCAwIDAgMC0uOTg0bC03LjItNi4xN2EuNjQ4LjY0OCAwIDAgMC0xLjA3NS40ODN2MTIuMzQyYS42NTEuNjUxIDAgMCAwIDEuMDc0LjV6TTEuNzI3IDE0Ljk5QTEwLjM4NSAxMC4zODUgMCAwIDAgMTIuMDEyIDI0di02LjI3YTQuMDkzIDQuMDkzIDAgMCAxLTQuMS00LjA4N3ptLS4wOTYtMS40NDd2LjFoNi4yOGE0LjA5MyA0LjA5MyAwIDAgMSA0LjA5OC00LjA4OGwtMS4zNDgtNi4xN2ExMC4zNyAxMC4zNyAwIDAgMC05LjAzIDEwLjE1OCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type BambooLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bamboo, brand colour #0052CC. */
export function BambooLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bamboo", style, ...props }: BambooLogoProps) {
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

export default BambooLogo;
