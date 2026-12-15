// Jasmine logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NSI+PGcgZmlsbD0iIzhhNDE4MiI+PHBhdGggZD0iTTExOC4yNyAxMDUuMzNoMTkuOGw0LjkxLTYuNzNWNDUuODdoLTI5LjYzdjUyLjc0em0tMTIuNzYgMjMuNTIgNi4xMS0xOC43Mi00LjkyLTYuNzMtNTAuNDMtMTYuMjktOS4xNSAyOC4wMiA1MC40NCAxNi4zem0xOC41NSAxOS4zNC0xNi4wMS0xMS41Ny03Ljk2IDIuNTctMzEuMTcgNDIuNjYgMjMuOTcgMTcuMzEgMzEuMTctNDIuNjZ6bTI0LjIzLTExLjU4LTE2LjAyIDExLjU3djguMzJsMzEuMTcgNDIuNjYgMjMuOTctMTcuMzEtMzEuMTctNDIuNjd6bS0zLjU5LTI2LjQ4IDYuMTIgMTguNzIgNy45NiAyLjU3IDUwLjQzLTE2LjMtOS4xNS0yOC4wMS01MC40NCAxNi4zeiIvPjxwYXRoIGQ9Ik0xMjguMTcuMUM1Ny43MS4xLjM4IDU3LjEuMzggMTI3LjE2YzAgNzAuMDggNTcuMzMgMTI3LjA5IDEyNy44IDEyNy4wOSA3MC40NSAwIDEyNy43Ny01Ny4wMSAxMjcuNzctMTI3LjA5QzI1NS45NSA1Ny4xIDE5OC42My4xMSAxMjguMTcuMTFtMCAyNS43MmM1Ni4yNyAwIDEwMS45IDQ1LjM2IDEwMS45IDEwMS4zMiAwIDU1Ljk4LTQ1LjYzIDEwMS4zNi0xMDEuOSAxMDEuMzZTMjYuMjYgMTgzLjEzIDI2LjI2IDEyNy4xNWMwLTU1Ljk2IDQ1LjYyLTEwMS4zMiAxMDEuOTEtMTAxLjMyIi8+PHBhdGggZD0iTTIwNS41NyAxNTUuNCAxNjcuMjMgMTQzbDIuNTMtNy43NiAzOC4zNCAxMi4zOXptLTQ4LjktNjEuMjEtNi42NC00LjggMjMuNjktMzIuNDMgNi42NCA0Ljh6bS01Ni42LS4zTDc2LjM4IDYxLjQ3bDYuNjUtNC44IDIzLjY5IDMyLjQzem0tNDkuNDYgNjEuMDItMi41NC03Ljc3IDM4LjM0LTEyLjM4IDIuNTMgNy43N3ptNzMuMiA1My4yNWg4LjJ2LTQwLjA5aC04LjJ6Ii8+PC9nPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NSI+PGcgZmlsbD0iIzk0NDY4YyI+PHBhdGggZD0iTTExOC4yNyAxMDUuMzNoMTkuOGw0LjkxLTYuNzNWNDUuODdoLTI5LjYzdjUyLjc0em0tMTIuNzYgMjMuNTIgNi4xMS0xOC43Mi00LjkyLTYuNzMtNTAuNDMtMTYuMjktOS4xNSAyOC4wMiA1MC40NCAxNi4zem0xOC41NSAxOS4zNC0xNi4wMS0xMS41Ny03Ljk2IDIuNTctMzEuMTcgNDIuNjYgMjMuOTcgMTcuMzEgMzEuMTctNDIuNjZ6bTI0LjIzLTExLjU4LTE2LjAyIDExLjU3djguMzJsMzEuMTcgNDIuNjYgMjMuOTctMTcuMzEtMzEuMTctNDIuNjd6bS0zLjU5LTI2LjQ4IDYuMTIgMTguNzIgNy45NiAyLjU3IDUwLjQzLTE2LjMtOS4xNS0yOC4wMS01MC40NCAxNi4zeiIvPjxwYXRoIGQ9Ik0xMjguMTcuMUM1Ny43MS4xLjM4IDU3LjEuMzggMTI3LjE2YzAgNzAuMDggNTcuMzMgMTI3LjA5IDEyNy44IDEyNy4wOSA3MC40NSAwIDEyNy43Ny01Ny4wMSAxMjcuNzctMTI3LjA5QzI1NS45NSA1Ny4xIDE5OC42My4xMSAxMjguMTcuMTFtMCAyNS43MmM1Ni4yNyAwIDEwMS45IDQ1LjM2IDEwMS45IDEwMS4zMiAwIDU1Ljk4LTQ1LjYzIDEwMS4zNi0xMDEuOSAxMDEuMzZTMjYuMjYgMTgzLjEzIDI2LjI2IDEyNy4xNWMwLTU1Ljk2IDQ1LjYyLTEwMS4zMiAxMDEuOTEtMTAxLjMyIi8+PHBhdGggZD0iTTIwNS41NyAxNTUuNCAxNjcuMjMgMTQzbDIuNTMtNy43NiAzOC4zNCAxMi4zOXptLTQ4LjktNjEuMjEtNi42NC00LjggMjMuNjktMzIuNDMgNi42NCA0Ljh6bS01Ni42LS4zTDc2LjM4IDYxLjQ3bDYuNjUtNC44IDIzLjY5IDMyLjQzem0tNDkuNDYgNjEuMDItMi41NC03Ljc3IDM4LjM0LTEyLjM4IDIuNTMgNy43N3ptNzMuMiA1My4yNWg4LjJ2LTQwLjA5aC04LjJ6Ii8+PC9nPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNTkxIDE5LjY0OWguNzcxdi0zLjc4NmgtLjc3em0tNi44NzQtNS4wMy0uMjM4LS43MzMgMy42LTEuMTcuMjM4LjczNS0zLjYgMS4xN200LjY0NS01Ljc2Mkw3LjEzOCA1Ljc5NmwuNjI0LS40NTMgMi4yMjQgMy4wNjJ6bTUuMzE1LjAyOC0uNjI0LS40NTQgMi4yMjUtMy4wNjIuNjI0LjQ1M3ptNC41OTIgNS43OC0zLjYtMS4xNy4yMzgtLjczNCAzLjYgMS4xN3pNMTIgLjAwMUM1LjM4My4wMDEgMCA1LjM4NCAwIDExLjk5OCAwIDE4LjYxNyA1LjM4MyAyNCAxMiAyNHMxMi01LjM4MiAxMi0xMmMwLTYuNjE3LTUuMzgzLTEyLTEyLTEyem0wIDIuNDNjNS4yODQgMCA5LjU2OSA0LjI4MyA5LjU2OSA5LjU2NyAwIDUuMjg3LTQuMjg1IDkuNTczLTkuNTY5IDkuNTczLTUuMjg2IDAtOS41Ny00LjI4Ni05LjU3LTkuNTczIDAtNS4yODQgNC4yODUtOS41NjcgOS41Ny05LjU2N20xLjU1MiA3Ljk2LjU3NSAxLjc2OC43NDcuMjQyIDQuNzM2LTEuNTM4LS44Ni0yLjY0NS00LjczNiAxLjUzOXptLjMzNyAyLjUtMS41MDQgMS4wOTN2Ljc4NWwyLjkyNyA0LjAzIDIuMjUtMS42MzYtMi45MjctNC4wMjl6bS0yLjI3NSAxLjA5My0xLjUwNC0xLjA5My0uNzQ3LjI0My0yLjkyNyA0LjAyOSAyLjI1IDEuNjM1IDIuOTI4LTQuMDI5ek05Ljg3MyAxMi4xNmwuNTc0LTEuNzY3LS40NjItLjYzNS00LjczNi0xLjU0LS44NiAyLjY0NiA0LjczNyAxLjU0em0xLjE5OC0yLjIyaDEuODU5bC40NjItLjYzNnYtNC45OEgxMC42MXY0Ljk4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type JasmineLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Jasmine, brand colour #8A4182. */
export function JasmineLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Jasmine", style, ...props }: JasmineLogoProps) {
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

export default JasmineLogo;
