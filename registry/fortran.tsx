// Fortran logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkZvcnRyYW48L3RpdGxlPjxwYXRoIGZpbGw9IiM3MzRmOTYiIGQ9Ik00OCAwaDE2MGE0OCA0OCAwIDAgMSA0OCA0OHYxNjBhNDggNDggMCAwIDEtNDggNDhINDhhNDggNDggMCAwIDEtNDgtNDhWNDhBNDggNDggMCAwIDEgNDggMCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0zNC45IDIxN2MwLTEwLjIgMC0xMS4xIDEtMTEuMmwxMS43LS41YzkuNS0uNCAxMS0uNiAxMy4yLTEuOHEyLjctMS4yIDMuNy0zLjVjMS4xLTIuMiAxLjItMi43IDEuMi03Mi4zIDAtNjUuNC0uMS03MC4yLTEtNzEuOGExMCAxMCAwIDAgMC01LjktNC43Yy0xLjEtLjMtNy0uOC0xMy0xbC0xMS0uMlYyOGgxODYuM3Y4Mi41aC05LjhhNzcgNzcgMCAwIDEtMTEuMy0uNWMtMS4zLS4zLTEuMy0uNS0yLTguOS0uOC0xMC44LTEuNS0xNS42LTMuMy0yMi44LTMuNy0xNS41LTExLjYtMjQtMjQuNi0yNi4zLTUuNC0xLTI5LjEtMS44LTQ4LjYtMS45SDEwOHY2Mi4xbDcuMS0uM2M4LS40IDE0LjQtMS40IDE3LjUtMi43YTE4IDE4IDAgMCAwIDguMy04LjUgNTYgNTYgMCAwIDAgMy43LTE2LjVsLjktNi44Yy4zLTEuMi4zLTEuMiAxMS0xLjJoMTAuOHY5OS4yaC0yMmwtLjMtNS43YTc0IDc0IDAgMCAwLTUuMS0yNC45Yy0zLjQtNi40LTkuOS05LjMtMjMtMTAuMWwtNy0uNy0yLS4yLjMgMzEuMmMuMiAzMi45LjMgMzQuMiAyLjggMzcgMi42IDIuOCA0IDMgMzAuMiAzLjguNSAwIC43IDIuNy43IDExLjJ2MTFoLTEwN3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTkuNTQgMEg0LjQ2QTQuNDYgNC40NiAwIDAgMCAwIDQuNDZ2MTUuMDhBNC40NiA0LjQ2IDAgMCAwIDQuNDYgMjRoMTUuMDhBNC40NiA0LjQ2IDAgMCAwIDI0IDE5LjU0VjQuNDZBNC40NiA0LjQ2IDAgMCAwIDE5LjU0IDBtMS4xOSA2LjV2My44NmgtLjkyYy0uNTEgMC0uOTgtLjAyLTEuMDUtLjA0LS4xMy0uMDQtLjE0LS4wNS0uMi0uODRhMTIgMTIgMCAwIDAtLjMtMi4xNGMtLjM2LTEuNDUtMS4xLTIuMjUtMi4zMS0yLjQ2LS41MS0uMDktMi43My0uMTgtNC41Ni0uMThoLTEuMjZ2NS44MmwuNjYtLjAzYTYgNiAwIDAgMCAxLjY0LS4yNmMuMy0uMTMuNjMtLjQ2Ljc4LS44cy4yNy0uOC4zNS0xLjU0bC4wOC0uNjNjLjAzLS4xMi4wMy0uMTIgMS4wNC0uMTJoMXY5LjNoLTIuMDVsLS4wNC0uNTNhNyA3IDAgMCAwLS40OC0yLjM0Yy0uMy0uNi0uOTItLjg3LTIuMTUtLjk1bC0uNjYtLjA1LS4xOC0uMDMuMDIgMi45MmMuMDMgMy4wOS4wMyAzLjIxLjI3IDMuNDdzLjM4LjI4IDIuODMuMzdjLjA1IDAgLjA2LjI0LjA2IDEuMDR2MS4wNEgzLjI3di0xLjA0YzAtLjk2IDAtMS4wNC4xLTEuMDRsMS4wOS0uMDVjLjg5LS4wNCAxLjAzLS4wNiAxLjI0LS4xN2EuNy43IDAgMCAwIC4zNS0uMzNjLjEtLjIuMS0uMjUuMS02Ljc4IDAtNi4xMyAwLTYuNTgtLjA5LTYuNzNhMSAxIDAgMCAwLS41NS0uNDQgOSA5IDAgMCAwLTEuMjEtLjA5TDMuMjcgNC43VjIuNjJoMTcuNDZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type FortranLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Fortran, brand colour #734F96. */
export function FortranLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Fortran", style, ...props }: FortranLogoProps) {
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

export default FortranLogo;
