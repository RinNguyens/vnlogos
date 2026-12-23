// Katana logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4MDAgODAwIj48ZyBmaWxsPSJub25lIj48cGF0aCBmaWxsPSIjMDQyNGRjIiBkPSJNMCAwaDgwMHY4MDBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMzYxLjcgMTQzLjV2MTc4LjlMNDYzIDE0My41aDEwMWwtNzUuOCAyNTZINDEzTDYxNS4yIDUwMiA1MTMuNCA2NTYuOGwtMTUxLjctMTgwdjEyNy41aC0xNzdsNjAuNy0yMDQuOGgtNjAuNmw3NS44LTI1NnoiLz48L2c+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4MDAgODAwIj48ZyBmaWxsPSJub25lIj48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0wIDBoODAwdjgwMEgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0zNjEuNyAxNDMuNXYxNzguOUw0NjMgMTQzLjVoMTAxbC03NS44IDI1Nkg0MTNMNjE1LjIgNTAyIDUxMy40IDY1Ni44bC0xNTEuNy0xODB2MTI3LjVoLTE3N2w2MC43LTIwNC44aC02MC42bDc1LjgtMjU2eiIvPjwvZz48L3N2Zz4K\") center / contain no-repeat";

export type KatanaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Katana, brand colour #0424DC. */
export function KatanaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Katana", style, ...props }: KatanaLogoProps) {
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

export default KatanaLogo;
