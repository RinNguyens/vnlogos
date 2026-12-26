// Fortytwo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNC4zNyAxNi40Ij48cGF0aCBkPSJNMzQuMzguMjJ2MTUuOTVoLTYuODZWLjIyem0tOS4xIDB2MTUuOTVoLTYuODZWLjIyeiIvPjxjaXJjbGUgY3g9IjMuNjciIGN5PSIzLjY3IiByPSIzLjY3IiB0cmFuc2Zvcm09InJvdGF0ZSgtMTgwIDMuNjcgMy42NykiLz48Y2lyY2xlIGN4PSIzLjY3IiBjeT0iMTIuNzMiIHI9IjMuNjciIHRyYW5zZm9ybT0icm90YXRlKC0xODAgMy42NyAxMi43MykiLz48Y2lyY2xlIGN4PSIxMi43OSIgY3k9IjMuNjciIHI9IjMuNjciIHRyYW5zZm9ybT0icm90YXRlKC0xODAgMTIuOCAzLjY3KSIvPjxjaXJjbGUgY3g9IjEyLjc5IiBjeT0iMTIuNzMiIHI9IjMuNjciIHRyYW5zZm9ybT0icm90YXRlKC0xODAgMTIuOCAxMi43MykiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNC4zNyAxNi40Ij48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0zNC4zOC4yMnYxNS45NWgtNi44NlYuMjJ6bS05LjEgMHYxNS45NWgtNi44NlYuMjJ6Ii8+PGNpcmNsZSBjeD0iMy42NyIgY3k9IjMuNjciIHI9IjMuNjciIGZpbGw9ImN1cnJlbnRDb2xvciIgdHJhbnNmb3JtPSJyb3RhdGUoLTE4MCAzLjY3IDMuNjcpIi8+PGNpcmNsZSBjeD0iMy42NyIgY3k9IjEyLjczIiByPSIzLjY3IiBmaWxsPSJjdXJyZW50Q29sb3IiIHRyYW5zZm9ybT0icm90YXRlKC0xODAgMy42NyAxMi43MykiLz48Y2lyY2xlIGN4PSIxMi43OSIgY3k9IjMuNjciIHI9IjMuNjciIGZpbGw9ImN1cnJlbnRDb2xvciIgdHJhbnNmb3JtPSJyb3RhdGUoLTE4MCAxMi44IDMuNjcpIi8+PGNpcmNsZSBjeD0iMTIuNzkiIGN5PSIxMi43MyIgcj0iMy42NyIgZmlsbD0iY3VycmVudENvbG9yIiB0cmFuc2Zvcm09InJvdGF0ZSgtMTgwIDEyLjggMTIuNzMpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type FortytwoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Fortytwo, brand colour #000000. */
export function FortytwoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Fortytwo", style, ...props }: FortytwoLogoProps) {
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

export default FortytwoLogo;
