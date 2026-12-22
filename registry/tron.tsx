// TRON logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjI5MCA0ODUgMjA5NCAyMDk0Ij48cGF0aCBmaWxsPSIjZWEwMDI5IiBkPSJNMTg0Ni42IDY5Ny45IDMzMS45IDQ4NWw4NDYgMjA5NEwyMzQ0IDEwODYuNXptMjE1LjQgMzYxLjMtNDkyLjMgMTA1LjMgMjU2LTI4OS45ek0xNjY1LjcgODI2bC0zMTYgMzU3LjgtNjI3LjUtNDkwLjN6bS01MDIuNCAxMzEwLjhMNjI4LjYgODEzLjNsNjQ5LjQgNTA3LjR6bTE1MC42IDIxIDExMy41LTgwNy40IDYyMS4yLTEzMi45eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjI5MCA0ODUgMjA5NCAyMDk0Ij48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xODQ2LjYgNjk3LjkgMzMxLjkgNDg1bDg0NiAyMDk0TDIzNDQgMTA4Ni41em0yMTUuNCAzNjEuMy00OTIuMyAxMDUuMyAyNTYtMjg5Ljl6TTE2NjUuNyA4MjZsLTMxNiAzNTcuOC02MjcuNS00OTAuM3ptLTUwMi40IDEzMTAuOEw2MjguNiA4MTMuM2w2NDkuNCA1MDcuNHptMTUwLjYgMjEgMTEzLjUtODA3LjQgNjIxLjItMTMyLjl6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type TronLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** TRON, brand colour #EA0029. */
export function TronLogo({ size = 48, variant = "icon", color = "currentColor", alt = "TRON", style, ...props }: TronLogoProps) {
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

export default TronLogo;
