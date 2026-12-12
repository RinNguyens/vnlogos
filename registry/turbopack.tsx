// Turbopack logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MyI+PHRpdGxlPlR1cmJvcGFjazwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJ0dXJib3BhY2stYSIgeDE9IjUwJSIgeDI9IjQ5Ljg1NSUiIHkxPSI3Ljg5NiUiIHkyPSI5My4zNDMlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMDA5NmZmIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZmYxZTU2Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCN0dXJib3BhY2stYSkiIGQ9Ik0xMjggMCA0Ni4xNiA0Ni43NjhsLjE2IDM2Ljc1MkwxMjggMzYuODQ4bDk2IDU0Ljg2NEwyNTYgMTEwVjczLjEzNnptLTE0LjQgMjQ3LjQ4OEwzMiAyMDAuODY0VjkxLjc5MmwtLjAzMi0uMDE2LS4xNzYtMzYuOEwwIDczLjEzNnYxNDYuMjg4bDgxLjY4IDQ2LjY3MnpNMjI0IDIwMC44NjR2LTkyLjU2bDMyIDE4LjI4OHY5Mi44MzJsLTEyOCA3My4xNTItMzEuODg4LTE4LjIyNEwxMjggMjU1Ljc2di0uMDQ4eiIvPjxwYXRoIGQ9Ik00Ni40IDEwOC4zNjl2ODQuMTI4bDgxLjYgNDYuNjR2LTg0LjE0NHpNMTI4IDUzLjQ0IDUzLjY0OCA5NS45Mmw4MS42MTYgNDYuNjQgNzQuMzM2LTQyLjQ5NXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MyI+PHRpdGxlPlR1cmJvcGFjazwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJ0dXJib3BhY2stYSIgeDE9IjUwJSIgeDI9IjQ5Ljg1NSUiIHkxPSI3Ljg5NiUiIHkyPSI5My4zNDMlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMDA5NmZmIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZmYxZTU2Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCN0dXJib3BhY2stYSkiIGQ9Ik0xMjggMCA0Ni4xNiA0Ni43NjhsLjE2IDM2Ljc1MkwxMjggMzYuODQ4bDk2IDU0Ljg2NEwyNTYgMTEwVjczLjEzNnptLTE0LjQgMjQ3LjQ4OEwzMiAyMDAuODY0VjkxLjc5MmwtLjAzMi0uMDE2LS4xNzYtMzYuOEwwIDczLjEzNnYxNDYuMjg4bDgxLjY4IDQ2LjY3MnpNMjI0IDIwMC44NjR2LTkyLjU2bDMyIDE4LjI4OHY5Mi44MzJsLTEyOCA3My4xNTItMzEuODg4LTE4LjIyNEwxMjggMjU1Ljc2di0uMDQ4eiIvPjxwYXRoIGQ9Ik00Ni40IDEwOC4zNjl2ODQuMTI4bDgxLjYgNDYuNjR2LTg0LjE0NHpNMTI4IDUzLjQ0IDUzLjY0OCA5NS45Mmw4MS42MTYgNDYuNjQgNzQuMzM2LTQyLjQ5NXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMjkzIj48dGl0bGU+VHVyYm9wYWNrPC90aXRsZT48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xMjggMCA0Ni4xNiA0Ni43NjhsLjE2IDM2Ljc1MkwxMjggMzYuODQ4bDk2IDU0Ljg2NEwyNTYgMTEwVjczLjEzNnptLTE0LjQgMjQ3LjQ4OEwzMiAyMDAuODY0VjkxLjc5MmwtLjAzMi0uMDE2LS4xNzYtMzYuOEwwIDczLjEzNnYxNDYuMjg4bDgxLjY4IDQ2LjY3MnpNMjI0IDIwMC44NjR2LTkyLjU2bDMyIDE4LjI4OHY5Mi44MzJsLTEyOCA3My4xNTItMzEuODg4LTE4LjIyNEwxMjggMjU1Ljc2di0uMDQ4eiIvPjxwYXRoIGQ9Ik00Ni40IDEwOC4zNjl2ODQuMTI4bDgxLjYgNDYuNjR2LTg0LjE0NHpNMTI4IDUzLjQ0IDUzLjY0OCA5NS45Mmw4MS42MTYgNDYuNjQgNzQuMzM2LTQyLjQ5NXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type TurbopackLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Turbopack, brand colour #0096FF. */
export function TurbopackLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Turbopack", style, ...props }: TurbopackLogoProps) {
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

export default TurbopackLogo;
