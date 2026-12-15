// Polygon logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3YjNmZTQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTE3LjgyIDE2LjM0MiA1LjY5Mi0zLjI4N0EuOTguOTggMCAwIDAgMjQgMTIuMjFWNS42MzVhLjk4Ljk4IDAgMCAwLS40ODgtLjg0NmwtNS42OTMtMy4yODZhLjk4Ljk4IDAgMCAwLS45NzcgMEwxMS4xNSA0Ljc4OWEuOTguOTggMCAwIDAtLjQ4OS44NDZ2MTEuNzQ3TDYuNjcgMTkuNjg2bC0zLjk5Mi0yLjMwNHYtNC42MWwzLjk5Mi0yLjMwNCAyLjYzMyAxLjUyVjguODk2TDcuMTU4IDcuNjU4YS45OC45OCAwIDAgMC0uOTc3IDBMLjQ4OCAxMC45NDVhLjk4Ljk4IDAgMCAwLS40ODguODQ2djYuNTczYS45OC45OCAwIDAgMCAuNDg4Ljg0N2w1LjY5MyAzLjI4NmEuOTguOTggMCAwIDAgLjk3NyAwbDUuNjkyLTMuMjg2YS45OC45OCAwIDAgMCAuNDg5LS44NDZWNi42MThsLjA3Mi0uMDQxIDMuOTItMi4yNjMgMy45OSAyLjMwNXY0LjYwOWwtMy45OSAyLjMwNC0yLjYzLTEuNTE3djMuMDkybDIuMTQgMS4yMzZhLjk4Ljk4IDAgMCAwIC45NzggMHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTcuODIgMTYuMzQgNS43LTMuMjlhMSAxIDAgMCAwIC40OC0uODRWNS42M2ExIDEgMCAwIDAtLjQ5LS44NGwtNS43LTMuMjlhMSAxIDAgMCAwLS45NyAwbC01LjY5IDMuM2ExIDEgMCAwIDAtLjQ5Ljg0djExLjc1bC0zLjk5IDIuMy00LTIuM3YtNC42bDQtMi4zMUw5LjMgMTJWOC45TDcuMTYgNy42N2ExIDEgMCAwIDAtLjk4IDBsLTUuNyAzLjI5YTEgMSAwIDAgMC0uNDguODR2Ni41N2ExIDEgMCAwIDAgLjQ5Ljg1bDUuNyAzLjI5YTEgMSAwIDAgMCAuOTcgMGw1LjY5LTMuMjlhMSAxIDAgMCAwIC40OS0uODRWNi42MmwuMDctLjA0IDMuOTItMi4yNyA0IDIuM3Y0LjYybC00IDIuMy0yLjYzLTEuNTF2My4wOWwyLjE0IDEuMjNhMSAxIDAgMCAwIC45OCAwIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type PolygonLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Polygon, brand colour #7B3FE4. */
export function PolygonLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Polygon", style, ...props }: PolygonLogoProps) {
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

export default PolygonLogo;
