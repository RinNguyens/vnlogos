// PingMe logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMy44OSA1OS4wNiI+PHBhdGggZmlsbD0iI2ZkNDkxMiIgZD0ibTIzLjI2IDMwLjc3LTkuMDMgNS4zMiA5LjAzIDUuMjhMMzMuOSAzNS4xVjIxLjJsLTEwLjYzLTYuMjR6Ii8+PHBhdGggZmlsbD0iI2ZkNDkxMiIgZD0iTTE5LjA4IDAgMCAxMS4yMnY0MS41OWwxMC42MiA2LjI1LjA0LTQxLjZMMjkuNyA2LjI2eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMy44OSA1OS4wNiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMjMuMjYgMzAuNzctOS4wMyA1LjMyIDkuMDMgNS4yOEwzMy45IDM1LjFWMjEuMmwtMTAuNjMtNi4yNHoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xOS4wOCAwIDAgMTEuMjJ2NDEuNTlsMTAuNjIgNi4yNS4wNC00MS42TDI5LjcgNi4yNnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type PingmeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** PingMe, brand colour #FD4912. */
export function PingmeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "PingMe", style, ...props }: PingmeLogoProps) {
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

export default PingmeLogo;
