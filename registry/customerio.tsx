// Customer.io logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4MCI+PHBhdGggZmlsbD0iI2ZmY2QwMCIgZD0iTTEyNy44NDMgMTAyLjQyM2E1MS4yMSA1MS4yMSAwIDEgMC01MS4yMS01MS4xODYgNTEuMTg2IDUxLjE4NiAwIDAgMCA1MS4yMSA1MS4xODYiLz48cGF0aCBmaWxsPSIjMDBlY2JiIiBkPSJNMTI4LjE2MSAxMjguMDE2aC0uMTcxYy0zNS4xMjctLjAwOS02NS43NzctMjMuODM0LTc0LjQ1My01Ny44NzItMi41NzEtMTAuMjM4LTEwLjg5OC0xOC45MDctMjEuNDU0LTE4LjkwN0gwYzAgNzAuNjg2IDU3LjMwMyAxMjcuOTkgMTI3Ljk5IDEyNy45OWguMTcxeiIvPjxwYXRoIGZpbGw9IiNhZjY0ZmYiIGQ9Ik0xMjcuODQzIDEyOC4wMTZoLjE0N2MzNS4xMyAwIDY1Ljc4NS0yMy44MjkgNzQuNDUyLTU3Ljg3MiAyLjU5Ny0xMC4yMzggMTAuOTIzLTE4LjkwNyAyMS40OC0xOC45MDdoMzIuMDgyYy0uMDEzIDcwLjY5LTU3LjMyMyAxMjcuOTktMTI4LjAxNCAxMjcuOTloLS4xNDd6Ii8+PHBhdGggZmlsbD0iIzcxMzFmZiIgZD0iTTIxOC41MDkgMTQxLjczYTEyNy45OSAxMjcuOTkgMCAwIDEtMTgxLjAxMyAwbDM2LjE5Ny0zNi4xOTdjMzAgMjkuOTggNzguNjE4IDI5Ljk4IDEwOC42MTggMHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4MCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTI3Ljg0MyAxMDIuNDIzYTUxLjIxIDUxLjIxIDAgMSAwLTUxLjIxLTUxLjE4NiA1MS4xODYgNTEuMTg2IDAgMCAwIDUxLjIxIDUxLjE4NiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTEyOC4xNjEgMTI4LjAxNmgtLjE3MWMtMzUuMTI3LS4wMDktNjUuNzc3LTIzLjgzNC03NC40NTMtNTcuODcyLTIuNTcxLTEwLjIzOC0xMC44OTgtMTguOTA3LTIxLjQ1NC0xOC45MDdIMGMwIDcwLjY4NiA1Ny4zMDMgMTI3Ljk5IDEyNy45OSAxMjcuOTloLjE3MXoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xMjcuODQzIDEyOC4wMTZoLjE0N2MzNS4xMyAwIDY1Ljc4NS0yMy44MjkgNzQuNDUyLTU3Ljg3MiAyLjU5Ny0xMC4yMzggMTAuOTIzLTE4LjkwNyAyMS40OC0xOC45MDdoMzIuMDgyYy0uMDEzIDcwLjY5LTU3LjMyMyAxMjcuOTktMTI4LjAxNCAxMjcuOTloLS4xNDd6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjE4LjUwOSAxNDEuNzNhMTI3Ljk5IDEyNy45OSAwIDAgMS0xODEuMDEzIDBsMzYuMTk3LTM2LjE5N2MzMCAyOS45OCA3OC42MTggMjkuOTggMTA4LjYxOCAweiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CustomerioLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Customer.io, brand colour #FFCD00. */
export function CustomerioLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Customer.io", style, ...props }: CustomerioLogoProps) {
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

export default CustomerioLogo;
