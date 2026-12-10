// Packer logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDQxMyI+PHBhdGggZmlsbD0iIzFkYWVmZiIgZD0ibS4zNTcgNTAuNTk2IDEzNS4xMzcgNzcuMjY2djI4NC44MzVMLjM1NyAzMzUuNDQ3Ii8+PHBhdGggZmlsbD0iIzFkOTRkZCIgZD0iTTIwMi4zOTUgODMuODkyIDU1LjUwNS4xODh2NTguMTI3bDk5Ljg4NyA1Ny4wNjV2MTc0LjQyOWw0Ny4wMSAyNi43MWMyOS4wOTIgMTYuNiA1Mi45MDggNi42NTUgNTIuOTA4LTIyLjExVjE2Ni40MTdjMC0yOC43OC0yMy44MTYtNjUuOTE2LTUyLjkwNy04Mi41MjUiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNy44NDQgMHYzLjM4bDUuNzUgMy4zMnYxMC4xNDhsMi43MDUgMS41NTJjMS42NzYuOTY3IDMuMDQ1LjM4OCAzLjA0NS0xLjI4NVY5LjY2OGMtLjAxNC0xLjY4Ny0xLjM4Mi0zLjgzMi0zLjA1OS00Ljc5OXpNNC42NTYgMi45MzJ2MTYuNTc0TDEyLjQzNiAyNFY3LjQyNnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type PackerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Packer, brand colour #02A8EF. */
export function PackerLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Packer", style, ...props }: PackerLogoProps) {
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

export default PackerLogo;
