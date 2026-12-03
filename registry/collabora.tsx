// Collabora Online logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM1YzI5ODMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTguODUyIDAgMy41NSA1LjMwMyAxMC4yNDcgMTIgMy41NSAxOC42OTggOC44NTIgMjRsMTItMTJ6TTMuMTQ3IDUuNzA2djEyLjU4OEw5LjQ0MiAxMnoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM4NTNiYmQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTguODUyIDAgMy41NSA1LjMwMyAxMC4yNDcgMTIgMy41NSAxOC42OTggOC44NTIgMjRsMTItMTJ6TTMuMTQ3IDUuNzA2djEyLjU4OEw5LjQ0MiAxMnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC44NTIgMCAzLjU1IDUuMzAzIDEwLjI0NyAxMiAzLjU1IDE4LjY5OCA4Ljg1MiAyNGwxMi0xMnpNMy4xNDcgNS43MDZ2MTIuNTg4TDkuNDQyIDEyeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CollaboraLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Collabora Online, brand colour #5C2983. */
export function CollaboraLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Collabora Online", style, ...props }: CollaboraLogoProps) {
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

export default CollaboraLogo;
