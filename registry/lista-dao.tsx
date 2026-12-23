// Lista DAO logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9Imxpc3RhLWRhby1jIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSIjZmZmIi8+PGcgY2xpcC1wYXRoPSJ1cmwoI2xpc3RhLWRhby1jKSI+PHBhdGggZmlsbD0iIzFmMTk4YSIgZD0iTTExOCA0OS44Yy03LjguOS0xMy40IDIuMi0yMS4yIDVhODkgODkgMCAwIDAtNDIuMiAzNS4zYy0zLjEgNS01IDkuMS03IDE0LjhBNjIgNjIgMCAwIDAgNDYgMTM5YzMuOSAxMy44IDEyLjQgMjIuNyAyMy44IDI0LjkgMTUuNSAzIDMzLjUtOS4zIDM5LjQtMjdhNTkgNTkgMCAwIDAgMi41LTIzLjcgMTMwIDEzMCAwIDAgMSAxLjYtMjkuNGMzLjItMTQuNiAxMS42LTI0LjEgMjYuOC0zMCA0LjItMS41IDQtMS43LTIuMS0zYTc0IDc0IDAgMCAwLTIwLTEiLz48cGF0aCBmaWxsPSIjZmZkNjAwIiBkPSJNMTY5LjMgOTAuNWE0MCA0MCAwIDAgMC0yOC4yIDIyLjUgNTMgNTMgMCAwIDAtNS4yIDIxLjhsLS44IDguNy0xLjMgMTEuMWMtLjUgMy4xLTEuOSA5LTMgMTJBMzggMzggMCAwIDEgMTAxIDE5M2MtMy4zIDEtMy41IDEuMy0xIDIuMmE3MyA3MyAwIDAgMCA0Ni4zIDEgODYgODYgMCAwIDAgNDguOC0zNy4yIDcxIDcxIDAgMCAwIDguMi0yMS43YzUuMy0yOC41LTExLTUxLTM0LTQ2LjciLz48L2c+PC9zdmc+Cg==";

export type ListaDaoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Lista DAO, brand colour #1F198A. */
export function ListaDaoLogo({ size = 48, alt = "Lista DAO", style, ...props }: ListaDaoLogoProps) {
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

export default ListaDaoLogo;
