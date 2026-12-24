// LoopBack logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MyI+PHBhdGggZmlsbD0iIzNmNWRmZiIgZD0iTTI1NS4yNyA3NS41NGE1LjkgNS45IDAgMCAwLTIuOTMtNS4wNEwxMzAuMi43OGE1LjkgNS45IDAgMCAwLTUuODUgMEwyLjkzIDcxLjczQTUuOSA1LjkgMCAwIDAgMCA3Ni44MmwuNzMgMTQwLjYyYTUuOSA1LjkgMCAwIDAgMi45MyA1LjA1bDEyMi4xNSA2OS42OGE1LjkgNS45IDAgMCAwIDUuODUgMGwxMjEuNDEtNzAuOTVhNS45IDUuOSAwIDAgMCAyLjkzLTUuMDh6bS0xMjcuNTgtMi42OSA1MS4yOCAyOS4yNi4xNiA1MS40Ni0yMC4yLTExLjUyLS4xLTI4LjItMzEuMDEtMTcuNy0zMC44NiAxOC4wNC4wOSAyOC4xOC02Ljg5IDQtMTMuMjQgOC41MS0uMTctNTIuMjd6bS04Ljg4IDU2LjgyLTE0LjUyIDguNDYtLjA1LTE2Ljc1em0tODIuMjQgMzguNjF2LTQyLjc1bDMyLjkyLTE5LjI3LjA3IDIzLjMyLTEyLjc3IDcuNDYuMSAxOS41OSAxNy4wMiA5LjcgNzcuNjgtNDUuMzUuMDYgMjMuMzItNzcuNiA0NS4zNXptOTEuNzQgNTEuODgtNDMuNDYtMjQuODEgMTkuMTItMTIuMjkgMjQuMjEgMTMuODEgMjQuNDUtMTQuMjggMjAuMjQgMTEuNTR6bTU0LjEyLTMxLjA2LTQ1LjEyLTI1LjczIDIwLjA0LTExLjc2IDI0LjkzIDE0LjIgMTYuOS05LjktLjEtMTkuNTgtMTIuNzYtNy4zMS0uMDgtMjMuMjcgMzMuMTkgMTguOTV2NDIuNzV6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNTAgNDAwLjUyIj48dGl0bGU+TG9vcEJhY2s8L3RpdGxlPjxwYXRoIGQ9Ik00MjQgMTUzYTggOCAwIDAgMC00LTYuOUwyNTMgNTAuNzlhOCA4IDAgMCAwLTggMGwtMTY2IDk3YTggOCAwIDAgMC00IDYuOTVMNzYgMzQ3YTggOCAwIDAgMCA0IDYuOWwxNjcgOTUuMjdhOCA4IDAgMCAwIDggMGwxNjYtOTdhOCA4IDAgMCAwIDQtNi45NVptLTE3NC40Mi0zLjY4IDcwLjExIDQwIC4yMiA3MC4zNi0yNy42My0xNS43Ni0uMTMtMzguNTUtNDIuNC0yNC4xOS00Mi4xOSAyNC42NS4xMiAzOC41My05LjQxIDUuNDgtMTguMTEgMTEuNjMtLjIzLTcxLjQ3Wk0yMzcuNDQgMjI3bC0xOS44NSAxMS41Ny0uMDctMjIuOTFaTTEyNSAyNzkuNzl2LTU4LjQ1TDE3MCAxOTVsLjEgMzEuODgtMTcuNDUgMTAuMi4xNCAyNi43OCAyMy4yNiAxMy4yNiAxMDYuMi02MiAuMDkgMzEuODgtMTA2LjExIDYyWm0xMjUuNDIgNzAuOTNMMTkxIDMxNi44bDI2LjE0LTE2LjggMzMuMTEgMTguODggMzMuNDItMTkuNTMgMjcuNjcgMTUuNzhabTc0LTQyLjQ3LTYxLjY5LTM1LjE3IDI3LjQtMTYuMDggMzQuMDggMTkuNCAyMy4xMi0xMy41MS0uMTQtMjYuNzgtMTcuNDYtMTAtLjEtMzEuODFMMzc1IDIyMC4yMXY1OC40NVoiIHN0eWxlPSJmaWxsOiNmZmYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC03NSAtNDkuNzQpIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtNi4zMyAxOC40MSAyLjUyLTEuNjEgMy4xNyAxLjgxIDMuMjEtMS44NyAyLjY2IDEuNTEtNS44NSAzLjQyek01LjI3IDYuMjRsNi42OS0zLjkgNi43MyAzLjgzLjAyIDYuNzYtMi42NS0xLjUyLS4wMS0zLjctNC4wNy0yLjMyLTQuMDUgMi4zN3YzLjdsLS45LjUyTDUuMyAxMy4xek04Ljg4IDguN2wxLjkxIDEuMS0xLjkgMS4xem00LjM0IDUuNTIgMi42My0xLjU1IDMuMjcgMS44NiAyLjIyLTEuM3YtMi41NmwtMS42OS0uOTZWNi42NkwyNCA5LjE0djUuNjFsLTQuODYgMi44NHptLTEzLjIuNjZMMCA5LjI1bDQuMzItMi41My4wMSAzLjA3LTEuNjcuOTd2Mi41N2wyLjI0IDEuMjggMTAuMi01Ljk1djMuMDZMNC45MyAxNy42N3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type LoopbackLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** LoopBack, brand colour #3F5DFF. */
export function LoopbackLogo({ size = 48, variant = "icon", color = "currentColor", alt = "LoopBack", style, ...props }: LoopbackLogoProps) {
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

export default LoopbackLogo;
