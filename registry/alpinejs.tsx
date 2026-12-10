// Alpine.js logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDExOCI+PHRpdGxlPkFscGluZS5qczwvdGl0bGU+PHBhdGggZmlsbD0iIzc3YzFkMiIgZD0iTTE5OS4xMTEgMCAyNTYgNTYuNjRsLTU2Ljg4OSA1Ni42MzktNTYuODg5LTU2LjY0eiIvPjxwYXRoIGZpbGw9IiMyZDM0NDEiIGQ9Im01Ni44ODkgMCAxMTcuOTM4IDExNy40Mkg2MS4wNDlMMCA1Ni42NHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDExOCI+PHRpdGxlPkFscGluZS5qczwvdGl0bGU+PHBhdGggZmlsbD0iIzc3YzFkMiIgZD0iTTE5OS4xMTEgMCAyNTYgNTYuNjRsLTU2Ljg4OSA1Ni42MzktNTYuODg5LTU2LjY0eiIvPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Im01Ni44ODkgMCAxMTcuOTM4IDExNy40Mkg2MS4wNDlMMCA1Ni42NHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjQgMTItNS43MiA1Ljc0Ni01LjcyNC01Ljc0MSA1LjcyNC01Ljc1ek01LjcyIDYuMjU0IDAgMTJsNS43MiA1Ljc0NmgxMS40NHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type AlpinejsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Alpine.js, brand colour #8BC0D0. */
export function AlpinejsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Alpine.js", style, ...props }: AlpinejsLogoProps) {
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

export default AlpinejsLogo;
