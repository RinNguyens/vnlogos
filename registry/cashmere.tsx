// Cashmere logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjIwLjg5IDc2IDM1Ni4xMiAyNDYuODEiPjxwYXRoIGZpbGw9IiMxMTEiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTI1My42IDc2YzY4LjE2IDAgMTIzLjQxIDU1LjI2IDEyMy40MSAxMjMuNCAwIDY2LjAzLTUxLjg2IDExOS45Ni0xMTcuMDcgMTIzLjI2bC02LjM0LjE2Yy00Ny40NyAwLTg4LjY2LTI2LjgzLTEwOS4zLTY2LjEzdjY2LjEzYy02OC4xNiAwLTEyMy40LTU1LjI2LTEyMy40LTEyMy40MVM3Ni4xNCA3NiAxNDQuMyA3NmM0Ny40OCAwIDg4LjY3IDI2LjgyIDEwOS4zIDY2LjEzem0tMTA5LjMgNzAuNTJhNTIuODggNTIuODggMCAwIDAtMi4yNiAxMDUuNzEgMTIzIDEyMyAwIDAgMS0xMS44NC01Mi44Mmg2Ni45OGE1Mi45IDUyLjkgMCAwIDAtNTIuODgtNTIuODltNTYuNDIgNTIuODlhNTIuOSA1Mi45IDAgMCAwIDUyLjg4IDUyLjg4bDIuNzMtLjA2YTUyLjkgNTIuOSAwIDAgMC0uNS0xMDUuNjYgMTIzIDEyMyAwIDAgMSAxMS44OCA1Mi44NHoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjIwLjg5IDc2IDM1Ni4xMiAyNDYuODEiPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMjUzLjYgNzZjNjguMTYgMCAxMjMuNDEgNTUuMjYgMTIzLjQxIDEyMy40IDAgNjYuMDMtNTEuODYgMTE5Ljk2LTExNy4wNyAxMjMuMjZsLTYuMzQuMTZjLTQ3LjQ3IDAtODguNjYtMjYuODMtMTA5LjMtNjYuMTN2NjYuMTNjLTY4LjE2IDAtMTIzLjQtNTUuMjYtMTIzLjQtMTIzLjQxUzc2LjE0IDc2IDE0NC4zIDc2YzQ3LjQ4IDAgODguNjcgMjYuODIgMTA5LjMgNjYuMTN6bS0xMDkuMyA3MC41MmE1Mi44OCA1Mi44OCAwIDAgMC0yLjI2IDEwNS43MSAxMjMgMTIzIDAgMCAxLTExLjg0LTUyLjgyaDY2Ljk4YTUyLjkgNTIuOSAwIDAgMC01Mi44OC01Mi44OW01Ni40MiA1Mi44OWE1Mi45IDUyLjkgMCAwIDAgNTIuODggNTIuODhsMi43My0uMDZhNTIuOSA1Mi45IDAgMCAwLS41LTEwNS42NiAxMjMgMTIzIDAgMCAxIDExLjg4IDUyLjg0eiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CashmereLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Cashmere, brand colour #111111. */
export function CashmereLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Cashmere", style, ...props }: CashmereLogoProps) {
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

export default CashmereLogo;
