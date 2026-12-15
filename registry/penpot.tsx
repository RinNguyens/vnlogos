// Penpot logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMzOSI+PHRpdGxlPnBlbnBvdDwvdGl0bGU+PHBhdGggZD0ibTE1My43IDUwIDM1LjYtNTAgMzUuNSA1MHYyOC40bDMxIDE0LjcuMi0uMXYxODQuN2wtMTIwLjYgNTctNy40IDMuNC03LjQtMy41TDAgMjc3LjZWOTNsLjMuMSAzMS0xNC43VjUwTDY2LjcgMGwzNS40IDQ5LjggMjUuNi0zNi4xem0tMTM5IDY2LjJ2MTUyLjFsMTA2IDUwdi0xNTJ6bTIyNi42IDAtMTA2IDUwdjE1Mi4xbDEwNi01MHpNMTUxLjcgNzJoLTE5djc5LjNsMTktOXpNMTIzIDcyaC0xOXY3MC4ybDE5IDl6TTkwLjYgNTguMkg3MS43djY4LjZsMTkgOXptOTMuOCAwaC0xOXY3Ny42bDE5LTl6TTYyIDU4LjJINDN2NTVsMTkgOXptMTUxLjIgMGgtMTguOXY2NGwxOS05ek0zMS4yIDkzbC0xNi43IDYuOCAxNi43IDh6bTE5My42IDB2MTQuN2wxNi44LTh6bS05MC43LTUwLjItMTIuNy4yLTEzLjYgMTkuMWg0MHpNNzMuMSAyOWwtMTIuOC4yLTEzLjYgMTkuMmg0MC4xem0xMjIuNSAwLTEyLjguMi0xMy42IDE5LjJoNDAuMXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMzOSI+PHRpdGxlPnBlbnBvdDwvdGl0bGU+PHBhdGggZD0iTTE1My43MSA1MC4wOCAxODkuMjcgMGwzNS41NiA1MC4wOHYyOC4yOGwzMC45NCAxNC43Mi4yMy0uMXYxODQuNjdsLTEyMC42MyA1Ny03LjM3IDMuNDctNy4zNy0zLjQ4TDAgMjc3LjY1VjkyLjk3bC4yOC4xMyAzMC45NC0xNC43VjUwLjA4TDY2Ljc3IDBsMzUuNCA0OS44NSAyNS42Ny0zNi4xNiAyNS44NyAzNi40NHpNMTQuNzQgMTE2LjI0djE1Mi4wN2wxMDUuODkgNTAuMDJWMTY2LjI2em0yMjYuNTIgMC0xMDUuODkgNTAuMDJ2MTUyLjA3bDEwNS44OS01MC4wMnptLTg5LjU4LTQ0LjMzaC0xOC45MXY3OS4yOGwxOC45MS04Ljk0em0tMjguNjcgMEgxMDR2NzAuMTlsMTkgOC45OHpNOTAuNjIgNTguMkg3MS43djY4LjYzbDE4LjkyIDguOTR6bTkzLjgyIDBoLTE5LjAxdjc3LjU1bDE5LTguOTh6bS0xMjIuNSAwSDQyLjkzdjU1LjA0bDE5LjAxIDguOTh6bTE1MS4xNyAwSDE5NC4ydjYzLjk2bDE4LjkxLTguOTR6TTMxLjIxIDkyLjk4bC0xNi43MyA2Ljg0IDE2Ljc0IDcuOXptMTkzLjYxLS4wMnYxNC43NGwxNi43NC03Ljl6bS05MC43LTUwLjE3LTEyLjczLjIzLTEzLjYgMTkuMTRoNDAuMDl6bS02MS4wNS0xMy43LTEyLjc0LjIzLTEzLjU5IDE5LjE0aDQwLjA5em0xMjIuNSAwLTEyLjc1LjIzLTEzLjU5IDE5LjE0aDQwLjF6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNy42NSAwIDUuMTMgMy41NXYyLjAxbC0yLjIgMS4wNS0uMDItLjAxdjEzLjFsOC41NyA0LjA1LjUyLjI1LjUyLS4yNSA4LjU3LTQuMDRWNi42aC0uMDJsLTIuMi0xLjA0di0ybC0uMDctLjExTDE2LjM1IDBsLTIuNTMgMy41NkwxMiAuOTdsLTEuODIgMi41Ny0uMDctLjF6bS40NSAyLjA3Ljk4IDEuMzdINi4yM2wuOTctMS4zNnptOC43IDAgLjk3IDEuMzdoLTIuODRsLjk2LTEuMzZ6bS00LjM2Ljk3Ljk3IDEuMzdoLTIuODRsLjk2LTEuMzZ6bS02LjQ4IDEuMWgxLjM1djQuNTRsLTEuMzUtLjY0Wm0yLjA0IDBoMS4zNXY1LjVMOCA5em02LjY2IDBIMTZWOWwtMS4zNS42NHptMi4wNCAwaDEuMzR2My45bC0xLjM0LjYzem0tNi40Ljk2aDEuMzV2NS42MmwtMS4zNS0uNjN6bTIuMDQgMGgxLjM0djVsLTEuMzQuNjN6bTYuNTMgMS41IDEuMTkuNDgtMS4xOS41NnptLTEzLjc0IDB2MS4wNWwtMS4xOS0uNTZaTTMuOTYgOC4yNWw3LjUyIDMuNTV2MTAuOGwtNy41Mi0zLjU1em0xNi4wOCAwdjEwLjhsLTcuNTIgMy41NVYxMS44eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type PenpotLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Penpot, brand colour #000000. */
export function PenpotLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Penpot", style, ...props }: PenpotLogoProps) {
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

export default PenpotLogo;
