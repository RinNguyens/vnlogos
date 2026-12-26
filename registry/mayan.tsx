// Mayan logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjIuMjc1IDQuMDk2IDI1LjAzNCAyMS4zOTIiPjxwYXRoIGZpbGw9IiMxNDE0MTYiIGQ9Ik0yLjI3NSA0LjA5NmgyNS4wMzNWOS40NkgyLjI3NXptNS45NjEgNy4wMTF2MTQuMzA1aC01Ljk2VjExLjEwN3ptOS41MTUgMy4wMDN2MTEuMzc4aC01LjkxN1YxNC4xMXptOS41NTktMy4wMDJ2MTQuMzA1aC01Ljk2VjExLjEwOHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjIuMjc1IDQuMDk2IDI1LjAzNCAyMS4zOTIiPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTIuMjc1IDQuMDk2aDI1LjAzM1Y5LjQ2SDIuMjc1em01Ljk2MSA3LjAxMXYxNC4zMDVoLTUuOTZWMTEuMTA3em05LjUxNSAzLjAwM3YxMS4zNzhoLTUuOTE3VjE0LjExem05LjU1OS0zLjAwMnYxNC4zMDVoLTUuOTZWMTEuMTA4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MayanLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mayan, brand colour #141416. */
export function MayanLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mayan", style, ...props }: MayanLogoProps) {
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

export default MayanLogo;
