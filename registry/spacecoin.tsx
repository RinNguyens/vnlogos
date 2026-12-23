// Spacecoin logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjI1IDI1IDIwMC41IDIwMC41Ij48ZGVmcz48Y2xpcFBhdGggaWQ9InNwYWNlY29pbi1jIj48Y2lyY2xlIGN4PSIxMjUuMyIgY3k9IjEyNS4zIiByPSIxMDAuMyIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNS4zIiBjeT0iMTI1LjMiIHI9IjEwMC4zIi8+PGcgY2xpcC1wYXRoPSJ1cmwoI3NwYWNlY29pbi1jKSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTExOS4xIDU4LjUtMi4yLjJjLS43IDAtMi40LjMtMy43LjZsLTMuMy43Yy00LjIuNy0xMS4yIDMuNC0xNi4zIDYuMi00LjQgMi40LTYuMyAzLjctNi41IDQuNXYuN2w5Mi4xIDkyLjFjMSAuNSAxLjktLjUgNC43LTUuMyAxLjMtMi4yIDEuNS0yLjkgMS4yLTMuNyAwLS40LTE4LTE4LjYtNDAtNDAuNS0yMi0yMi0zOS44LTQwLTM5LjgtNDAuM3EwLS4zLjMtLjdhNDAgNDAgMCAwIDEgMTMtMy40IDU2IDU2IDAgMCAxIDU1LjIgMjcuNWMxLjcgMyAyLjEgMy41IDMgMy4zIDEuMy0uMyA3LjQtMy40IDgtNCAuNi0xIC42LTEtLjUtM2E3MCA3MCAwIDAgMC0yNS45LTI2LjVjLTUtMy0xMy02LTE3LjUtNi45bC0zLS42Yy0xLjEtLjMtMy0uNi00LS43LTIuOS0uMy0xMy42LS41LTE0LjgtLjJtLTM4LjcgMTdjLTIuOSAyLjMtNS43IDUuNS01LjcgNi41czkzLjEgOTQgOTQgOTQgNy4zLTYuMyA3LjMtNy4zLTkzLjEtOTQtOTQtOTRxLS42LjEtMS42LjhNNjkuOCA4Ny44Yy0uNi43LTIuNiA0LTQgNi41cS0uNiAxLjQtLjQgMS44YzAgLjQgMTguMSAxOC42IDQwIDQwLjUgNDMuNyA0My43IDQwLjggNDAuNiAzOC44IDQxLjZhNTUgNTUgMCAwIDEtMjkuMyAyLjNBNTcgNTcgMCAwIDEgNzYuNiAxNTNxLTEuNy0zLjQtMi44LTNjLS44LjItNy42IDMuNi04LjEgNC0uNi43LS42LjkuNyAzLjNhNjkgNjkgMCAwIDAgNDYuMyAzMy44bDUuMS44cTcuNCAxIDE1IDBsNS0uN2E3MiA3MiAwIDAgMCAyMy40LTkuM3EzLTEuOCAyLjMtMi43Yy0uNC0uOS05Mi05Mi4yLTkyLjUtOTIuM3EtLjUgMC0xLjIuNyIvPjwvZz48L3N2Zz4K";

export type SpacecoinLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Spacecoin, brand colour #000000. */
export function SpacecoinLogo({ size = 48, alt = "Spacecoin", style, ...props }: SpacecoinLogoProps) {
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

export default SpacecoinLogo;
