// PlanetScale logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlBsYW5ldFNjYWxlPC90aXRsZT48cGF0aCBkPSJNMjU2IDEyOC4wNDRjLS4wMjQgNzAuNjU3LTU3LjI5OSAxMjcuOTMyLTEyNy45NTYgMTI3Ljk1NlpNMTI4IDBjNTEuOTc3IDAgOTYuNzE5IDMwLjk4IDExNi43NjUgNzUuNDgzTDc1LjQ4MyAyNDQuNzY1YTEyOCAxMjggMCAwIDEtMjAuNjM2LTExLjcxNUwxNTkuODk3IDEyOEgxMjhsLTkwLjUxIDkwLjUxQzE0LjMyNyAxOTUuMzQ1IDAgMTYzLjM0NSAwIDEyOCAwIDU3LjMwOCA1Ny4zMDggMCAxMjggMCIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlBsYW5ldFNjYWxlPC90aXRsZT48cGF0aCBkPSJNMjU2IDEyOC4wNDRjLS4wMjQgNzAuNjU3LTU3LjI5OSAxMjcuOTMyLTEyNy45NTYgMTI3Ljk1NlpNMTI4IDBjNTEuOTc3IDAgOTYuNzE5IDMwLjk4IDExNi43NjUgNzUuNDgzTDc1LjQ4MyAyNDQuNzY1YTEyOCAxMjggMCAwIDEtMjAuNjM2LTExLjcxNUwxNTkuODk3IDEyOEgxMjhsLTkwLjUxIDkwLjUxQzE0LjMyNyAxOTUuMzQ1IDAgMTYzLjM0NSAwIDEyOCAwIDU3LjMwOCA1Ny4zMDggMCAxMjggMCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAxMkMwIDUuMzczIDUuMzczIDAgMTIgMGM0Ljg3MyAwIDkuMDY3IDIuOTA0IDEwLjk0NyA3LjA3N2wtMTUuODcgMTUuODdhMTIgMTIgMCAwIDEtMS45MzUtMS4wOTlMMTQuOTkgMTJIMTJsLTguNDg1IDguNDg1QTExLjk2IDExLjk2IDAgMCAxIDAgMTJtMTIuMDA0IDEyTDI0IDEyLjAwNEMyMy45OTggMTguNjI4IDE4LjYyOCAyMy45OTggMTIuMDA0IDI0Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type PlanetscaleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** PlanetScale, brand colour #000000. */
export function PlanetscaleLogo({ size = 48, variant = "icon", color = "currentColor", alt = "PlanetScale", style, ...props }: PlanetscaleLogoProps) {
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

export default PlanetscaleLogo;
