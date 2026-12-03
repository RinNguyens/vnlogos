// Expo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMSI+PHBhdGggZmlsbD0iIzAwMDAyMCIgZD0iTTEyMS4zMDkgODQuNjczYzIuMDk0LTMuMDg2IDQuMzg1LTMuNDc4IDYuMjQ0LTMuNDc4IDEuODYgMCA0Ljk1Ny4zOTIgNy4wNTEgMy40NzggMTYuNTAyIDIyLjY2NyA0My43NDIgNjcuODE5IDYzLjgzNSAxMDEuMTI2IDEzLjEwNCAyMS43MiAyMy4xNjggMzguNDAzIDI1LjIzMyA0MC41MjYgNy43NTEgNy45NyAxOC4zODIgMy4wMDMgMjQuNTU5LTYuMDM3IDYuMDgxLTguOSA3Ljc3LTE1LjE1IDcuNzctMjEuODE3IDAtNC41NC04OC4xMDYtMTY4LjQtOTYuOTc5LTE4Mi4wMzlDMTUwLjQ5IDMuMzE0IDE0Ny43MSAwIDEzMy4xMDYgMGgtMTAuOTNjLTE0LjU2IDAtMTYuNjY1IDMuMzE0LTI1LjE5OCAxNi40MzJDODguMTA2IDMwLjA3MiAwIDE5My45MyAwIDE5OC40NzJjMCA2LjY2NiAxLjY4OCAxMi45MTYgNy43NyAyMS44MTYgNi4xNzcgOS4wNCAxNi44MDggMTQuMDA3IDI0LjU1OSA2LjAzNyAyLjA2NS0yLjEyMyAxMi4xMy0xOC44MDYgMjUuMjMzLTQwLjUyNiAyMC4wOTMtMzMuMzA3IDQ3LjI0NS03OC40NiA2My43NDctMTAxLjEyNiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMSI+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTEyMS4zMDkgODQuNjczYzIuMDk0LTMuMDg2IDQuMzg1LTMuNDc4IDYuMjQ0LTMuNDc4IDEuODYgMCA0Ljk1Ny4zOTIgNy4wNTEgMy40NzggMTYuNTAyIDIyLjY2NyA0My43NDIgNjcuODE5IDYzLjgzNSAxMDEuMTI2IDEzLjEwNCAyMS43MiAyMy4xNjggMzguNDAzIDI1LjIzMyA0MC41MjYgNy43NTEgNy45NyAxOC4zODIgMy4wMDMgMjQuNTU5LTYuMDM3IDYuMDgxLTguOSA3Ljc3LTE1LjE1IDcuNzctMjEuODE3IDAtNC41NC04OC4xMDYtMTY4LjQtOTYuOTc5LTE4Mi4wMzlDMTUwLjQ5IDMuMzE0IDE0Ny43MSAwIDEzMy4xMDYgMGgtMTAuOTNjLTE0LjU2IDAtMTYuNjY1IDMuMzE0LTI1LjE5OCAxNi40MzJDODguMTA2IDMwLjA3MiAwIDE5My45MyAwIDE5OC40NzJjMCA2LjY2NiAxLjY4OCAxMi45MTYgNy43NyAyMS44MTYgNi4xNzcgOS4wNCAxNi44MDggMTQuMDA3IDI0LjU1OSA2LjAzNyAyLjA2NS0yLjEyMyAxMi4xMy0xOC44MDYgMjUuMjMzLTQwLjUyNiAyMC4wOTMtMzMuMzA3IDQ3LjI0NS03OC40NiA2My43NDctMTAxLjEyNiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAyMC4wODRjLjA0My41My4yMyAxLjA2My43MTggMS43NzguNTguODQ5IDEuNTc2IDEuMzE1IDIuMzAzLjU2Ny40OS0uNTA1IDUuNzk0LTkuNzc2IDguMzUtMTMuMjlhLjc2Ljc2IDAgMCAxIDEuMjQ4IDBjMi41NTYgMy41MTQgNy44NiAxMi43ODUgOC4zNSAxMy4yOS43MjcuNzQ4IDEuNzIzLjI4MiAyLjMwMy0uNTY3LjU3LS44MzUuNzI4LTEuNDIuNzI4LTIuMDQ2IDAtLjQyNi04LjI2LTE1Ljc5OC05LjA5Mi0xNy4wNzgtLjgtMS4yMy0xLjA0NC0xLjQ5OC0yLjM5Ny0xLjU0MmgtMS4wMzJjLTEuMzUzLjA0NC0xLjU5Ny4zMTEtMi4zOTggMS41NDJDOC4yNjcgMy45OTEuMzMgMTguNzU4IDAgMTkuNzdaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ExpoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Expo, brand colour #1C2024. */
export function ExpoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Expo", style, ...props }: ExpoLogoProps) {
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

export default ExpoLogo;
