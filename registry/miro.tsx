// Miro logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk1pcm88L3RpdGxlPjxwYXRoIGZpbGw9IiNmZDMiIGQ9Ik0wIDY0QTY0IDY0IDAgMCAxIDY0IDBoMTI4YTY0IDY0IDAgMCAxIDY0IDY0djEyOGE2NCA2NCAwIDAgMS02NCA2NEg2NGE2NCA2NCAwIDAgMS02NC02NHoiLz48cGF0aCBkPSJNMTcwLjIgNDguOEgxNDdsMTkuMyAzNC00Mi42LTM0aC0yMy4ybDIxLjMgNDEuNi00NC42LTQxLjZINTRsMjMuMiA1M0w1NCAyMDcuNWgyMy4ybDQ0LjYtMTEzLjQtMjEuMyAxMTMuNGgyMy4ybDQyLjYtMTIxLTE5LjMgMTIxaDIzLjJsNDIuNi0xMzIuM3oiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk1pcm88L3RpdGxlPjxwYXRoIGZpbGw9IiNmZDMiIGQ9Ik0wIDY0QTY0IDY0IDAgMCAxIDY0IDBoMTI4YTY0IDY0IDAgMCAxIDY0IDY0djEyOGE2NCA2NCAwIDAgMS02NCA2NEg2NGE2NCA2NCAwIDAgMS02NC02NHoiLz48cGF0aCBkPSJNMTcwLjIgNDguOEgxNDdsMTkuMyAzNC00Mi42LTM0aC0yMy4ybDIxLjMgNDEuNi00NC42LTQxLjZINTRsMjMuMiA1M0w1NCAyMDcuNWgyMy4ybDQ0LjYtMTEzLjQtMjEuMyAxMTMuNGgyMy4ybDQyLjYtMTIxLTE5LjMgMTIxaDIzLjJsNDIuNi0xMzIuM3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuMzkyIDBIMTMuOUwxNyA0LjgwOCAxMC40NDQgMEg2Ljk0OWwzLjEwMiA2LjNMMy40OTQgMEgwbDMuMDUgOC4xMzFMMCAyNGgzLjQ5NEwxMC4wNSA2Ljk4NSA2Ljk0OSAyNGgzLjQ5NEwxNyA1LjQ5NCAxMy44OTkgMjRoMy40OTNMMjQgMy42NzJ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MiroLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Miro, brand colour #050038. */
export function MiroLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Miro", style, ...props }: MiroLogoProps) {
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

export default MiroLogo;
