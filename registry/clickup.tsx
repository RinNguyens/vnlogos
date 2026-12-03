// ClickUp logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxMSI+PHRpdGxlPkNsaWNrVXA8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iY2xpY2t1cC1hIiB4MT0iMCUiIHgyPSIxMDAlIiB5MT0iMTE4LjAxJSIgeTI9IjExOC4wMSUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiM3NjEyZmEiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM0MGRkZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iY2xpY2t1cC1iIiB4MT0iMCUiIHgyPSIxMDAlIiB5MT0iMTE4LjAxJSIgeTI9IjExOC4wMSUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmYTEyZTMiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9ImdvbGQiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI2NsaWNrdXAtYSkiIGQ9Im0wIDIzOC4zODggNDcuMjQtMzYuNTUzYzI1LjA5OCAzMy4wODcgNTEuNzY0IDQ4LjMzNyA4MS40NDQgNDguMzM3IDI5LjUyMyAwIDU1LjQzNS0xNS4wNyA3OS40MDEtNDcuODk2TDI1NiAyMzcuOTQ3Yy0zNC41ODIgNDcuMzM2LTc3LjU1NiA3Mi4zNDYtMTI3LjMxNiA3Mi4zNDYtNDkuNiAwLTkyLjk5MS0yNC44NS0xMjguNjg0LTcxLjkwNSIvPjxwYXRoIGZpbGw9InVybCgjY2xpY2t1cC1iKSIgZD0iTTEyOC41MzQgNzkuNTIgNDQuNDUgMTUyLjcwNyA1LjU4MyAxMDcuMTc2IDEyOC43MTMgMGwxMjIuMTU2IDEwNy4yNTUtMzkuMDQ2IDQ1LjM3MnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMiAxOC40MzkgMy42OS0yLjgyOGMxLjk2MSAyLjU2IDQuMDQ0IDMuNzM5IDYuMzYzIDMuNzM5IDIuMzA3IDAgNC4zMy0xLjE2NiA2LjIwMy0zLjcwNEwyMiAxOC40MDVDMTkuMjk4IDIyLjA2NSAxNS45NDEgMjQgMTIuMDUzIDI0IDguMTc4IDI0IDQuNzg4IDIyLjA3OCAyIDE4LjQzOU0xMi4wNCA2LjE1bC02LjU2OCA1LjY2LTMuMDM2LTMuNTJMMTIuMDU1IDBsOS41NDMgOC4yOTYtMy4wNSAzLjUwOXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type ClickupLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** ClickUp, brand colour #7B68EE. */
export function ClickupLogo({ size = 48, variant = "icon", color = "currentColor", alt = "ClickUp", style, ...props }: ClickupLogoProps) {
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

export default ClickupLogo;
