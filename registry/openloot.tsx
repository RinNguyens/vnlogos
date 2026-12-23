// OPENLOOT logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjEgMS4zIDI0OC44IDI0OC44Ij48cGF0aCBmaWxsPSIjMjIyMzIzIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMDEuNSA2czEwLjQtOC41IDIzLTIuOGw4OS4yIDUxLjJjNy41IDMuNSAxMi41IDEzLjMgOC41IDM0LjUtNyAzMS42LTMyIDM5LTMyIDM5bC4yLTcwLjItODguOC01MS4zLjMtLjJ6bS0xIDc3LjktLjItNjUuNSA3OS4zIDQ1LjR2NjUuNHpNMjYgMTI5LjNsODEuNCA0Ny40VjI1MEwyNiAyMDIuNXptOTQuNCAxMjAuNS4xLTczLjMgNjQuOC0zNy4ydjczLjN6bS02LjUtODAtNzYuNC00NC4yIDU3LjItMzMgNzYuNCA0NC4yeiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjEgMS4zIDI0OC44IDI0OC44Ij48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTEwMS41IDZzMTAuNC04LjUgMjMtMi44bDg5LjIgNTEuMmM3LjUgMy41IDEyLjUgMTMuMyA4LjUgMzQuNS03IDMxLjYtMzIgMzktMzIgMzlsLjItNzAuMi04OC44LTUxLjMuMy0uMnptLTEgNzcuOS0uMi02NS41IDc5LjMgNDUuNHY2NS40ek0yNiAxMjkuM2w4MS40IDQ3LjRWMjUwTDI2IDIwMi41em05NC40IDEyMC41LjEtNzMuMyA2NC44LTM3LjJ2NzMuM3ptLTYuNS04MC03Ni40LTQ0LjIgNTcuMi0zMyA3Ni40IDQ0LjJ6IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4K\") center / contain no-repeat";

export type OpenlootLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** OPENLOOT, brand colour #222323. */
export function OpenlootLogo({ size = 48, variant = "icon", color = "currentColor", alt = "OPENLOOT", style, ...props }: OpenlootLogoProps) {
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

export default OpenlootLogo;
