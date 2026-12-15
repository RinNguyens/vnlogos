// CircleCI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OSI+PGcgZmlsbD0iIzM0MzQzNCI+PGNpcmNsZSBjeD0iMTI2LjE2IiBjeT0iMTI5LjAxIiByPSIzMC41OSIvPjxwYXRoIGQ9Ik0xLjIgOTYuNTdjMCAuMzctLjM2IDEuMS0uMzYgMS40OGE2LjIgNi4yIDAgMCAwIDYuMjYgNi4yNmg1MS45N2MyLjU4IDAgNC40My0xLjQ3IDUuNTMtMy42OGE2Ny4xIDY3LjEgMCAwIDEgNjEuMTktMzkuNDRjMzcuMjMgMCA2Ny40NSAzMC4yMiA2Ny40NSA2Ny40NXMtMzAuMjIgNjcuNDUtNjcuNDUgNjcuNDVjLTI3LjI4IDAtNTAuNS0xNi4yMi02MS4xOS0zOS4wNy0xLjEtMi41OC0yLjk1LTQuMDUtNS41My00LjA1SDcuMWE2LjIgNi4yIDAgMCAwLTYuMjYgNi4yNmMwIC4zNyAwIDEuMS4zNyAxLjQ4QzE1LjU4IDIxNi43MyA2Ni4wOCAyNTggMTI2LjE2IDI1OGM3MS4xNCAwIDEyOS01Ny44NiAxMjktMTI5UzE5Ny4zIDAgMTI2LjE3IDBDNjYuMDggMCAxNS41OCA0MS4yOCAxLjIgOTYuNTciLz48L2c+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OSI+PGcgZmlsbD0iI2ZmZiI+PGNpcmNsZSBjeD0iMTI2LjE2IiBjeT0iMTI5LjAxIiByPSIzMC41OSIvPjxwYXRoIGQ9Ik0xLjIgOTYuNTdjMCAuMzctLjM2IDEuMS0uMzYgMS40OGE2LjIgNi4yIDAgMCAwIDYuMjYgNi4yNmg1MS45N2MyLjU4IDAgNC40My0xLjQ3IDUuNTMtMy42OGE2Ny4xIDY3LjEgMCAwIDEgNjEuMTktMzkuNDRjMzcuMjMgMCA2Ny40NSAzMC4yMiA2Ny40NSA2Ny40NXMtMzAuMjIgNjcuNDUtNjcuNDUgNjcuNDVjLTI3LjI4IDAtNTAuNS0xNi4yMi02MS4xOS0zOS4wNy0xLjEtMi41OC0yLjk1LTQuMDUtNS41My00LjA1SDcuMWE2LjIgNi4yIDAgMCAwLTYuMjYgNi4yNmMwIC4zNyAwIDEuMS4zNyAxLjQ4QzE1LjU4IDIxNi43MyA2Ni4wOCAyNTggMTI2LjE2IDI1OGM3MS4xNCAwIDEyOS01Ny44NiAxMjktMTI5UzE5Ny4zIDAgMTI2LjE3IDBDNjYuMDggMCAxNS41OCA0MS4yOCAxLjIgOTYuNTciLz48L2c+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC45NiAxMmEyLjg1IDIuODUgMCAwIDEgMi44Ni0yLjg1QTIuODYgMi44NiAwIDAgMSAxNC42NyAxMmEyLjg2IDIuODYgMCAwIDEtMi44NSAyLjg2QTIuODYgMi44NiAwIDAgMSA4Ljk2IDEybTIuODYtMTJDNi4yMiAwIDEuNTIgMy44NC4xOSA5LjAzbC0uMDEuMTJjMCAuMy4yNS41Ny41Ny41N0g1LjZxLjM3LS4wMi41Mi0uMzNhNi4zIDYuMyAwIDAgMSA1LjctMy42NyA2LjMgNi4zIDAgMCAxIDYuMyA2LjI4IDYuMyA2LjMgMCAwIDEtNi4zIDYuMyA2LjMgNi4zIDAgMCAxLTUuNy0zLjY4LjYuNiAwIDAgMC0uNTItLjM0SC43NmEuNi42IDAgMCAwLS41OC41OGwuMDEuMTJBMTIgMTIgMCAxIDAgMTEuODIgMCIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
