// CircleCI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OSI+PGcgZmlsbD0iIzM0MzQzNCI+PGNpcmNsZSBjeD0iMTI2LjE1NyIgY3k9IjEyOS4wMDgiIHI9IjMwLjU5MyIvPjxwYXRoIGQ9Ik0xLjIwNCA5Ni41NzJjMCAuMzY4LS4zNjkgMS4xMDUtLjM2OSAxLjQ3NCAwIDMuMzE3IDIuNTggNi4yNjYgNi4yNjYgNi4yNjZoNTEuOTcyYzIuNTggMCA0LjQyMy0xLjQ3NCA1LjUyOS0zLjY4NiAxMC42OS0yMy41OSAzNC4yOC0zOS40NCA2MS4xODYtMzkuNDQgMzcuMjI4IDAgNjcuNDUzIDMwLjIyNSA2Ny40NTMgNjcuNDUzcy0zMC4yMjUgNjcuNDUzLTY3LjQ1MyA2Ny40NTNjLTI3LjI3NiAwLTUwLjQ5Ny0xNi4yMTgtNjEuMTg2LTM5LjA3MS0xLjEwNi0yLjU4LTIuOTQ5LTQuMDU1LTUuNTMtNC4wNTVINy4xMDNjLTMuMzE4IDAtNi4yNjcgMi41OC02LjI2NyA2LjI2NyAwIC4zNjggMCAxLjEwNS4zNjkgMS40NzQgMTQuMzc1IDU2LjAyNiA2NC44NzIgOTcuMzA5IDEyNC45NTMgOTcuMzA5IDcxLjEzOSAwIDEyOS4wMDgtNTcuODcgMTI5LjAwOC0xMjkuMDA4UzE5Ny4yOTUgMCAxMjYuMTU3IDBDNjYuMDc3IDAgMTUuNTc5IDQxLjI4MyAxLjIwNCA5Ni41NzIiLz48L2c+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OSI+PGcgZmlsbD0iI2ZmZmZmZiI+PGNpcmNsZSBjeD0iMTI2LjE1NyIgY3k9IjEyOS4wMDgiIHI9IjMwLjU5MyIvPjxwYXRoIGQ9Ik0xLjIwNCA5Ni41NzJjMCAuMzY4LS4zNjkgMS4xMDUtLjM2OSAxLjQ3NCAwIDMuMzE3IDIuNTggNi4yNjYgNi4yNjYgNi4yNjZoNTEuOTcyYzIuNTggMCA0LjQyMy0xLjQ3NCA1LjUyOS0zLjY4NiAxMC42OS0yMy41OSAzNC4yOC0zOS40NCA2MS4xODYtMzkuNDQgMzcuMjI4IDAgNjcuNDUzIDMwLjIyNSA2Ny40NTMgNjcuNDUzcy0zMC4yMjUgNjcuNDUzLTY3LjQ1MyA2Ny40NTNjLTI3LjI3NiAwLTUwLjQ5Ny0xNi4yMTgtNjEuMTg2LTM5LjA3MS0xLjEwNi0yLjU4LTIuOTQ5LTQuMDU1LTUuNTMtNC4wNTVINy4xMDNjLTMuMzE4IDAtNi4yNjcgMi41OC02LjI2NyA2LjI2NyAwIC4zNjggMCAxLjEwNS4zNjkgMS40NzQgMTQuMzc1IDU2LjAyNiA2NC44NzIgOTcuMzA5IDEyNC45NTMgOTcuMzA5IDcxLjEzOSAwIDEyOS4wMDgtNTcuODcgMTI5LjAwOC0xMjkuMDA4UzE5Ny4yOTUgMCAxMjYuMTU3IDBDNjYuMDc3IDAgMTUuNTc5IDQxLjI4MyAxLjIwNCA5Ni41NzIiLz48L2c+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC45NjMgMTJhMi44NTQgMi44NTQgMCAwIDEgMi44NTUtMi44NTVBMi44NjMgMi44NjMgMCAwIDEgMTQuNjc0IDEyYTIuODYzIDIuODYzIDAgMCAxLTIuODU2IDIuODU2QTIuODYzIDIuODYzIDAgMCAxIDguOTYzIDEybTIuODU1LTEyQzYuMjE1IDAgMS41MjIgMy44NC4xOSA5LjAyNWMtLjAxLjAzNi0uMDEuMDctLjAxLjEyIDAgLjMxMy4yNTIuNTc2LjU3NS41NzZINS41OWMuMjMgMCAuNDMzLS4xMy41MTctLjMzMy45OTctMi4xNiAzLjE4LTMuNjcyIDUuNzEyLTMuNjcyYTYuMjkzIDYuMjkzIDAgMCAxIDYuMjg2IDYuMjg3YzAgMy40Ny0yLjgyIDYuMjktNi4yOSA2LjI5YTYuMjggNi4yOCAwIDAgMS01LjcxLTMuNjczLjU5LjU5IDAgMCAwLS41MTctLjMzNkguNzU1YS41NzYuNTc2IDAgMCAwLS41NzUuNTc2YzAgLjAzNy4wMTQuMDcyLjAxNC4xMkMxLjUxNCAyMC4xNiA2LjIxNCAyNCAxMS44MTggMjRjNi42MjQgMCAxMi01LjM3NSAxMi0xMiAwLTYuNjIzLTUuMzc2LTEyLTEyLTEyIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CircleciLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** CircleCI, brand colour #343434. */
export function CircleciLogo({ size = 48, variant = "icon", color = "currentColor", alt = "CircleCI", style, ...props }: CircleciLogoProps) {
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

export default CircleciLogo;
