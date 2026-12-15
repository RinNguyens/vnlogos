// Sublime Text logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMzMiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzdWJsaW1ldGV4dC1hIiB4MT0iNTUuMSUiIHgyPSI2My43JSIgeTE9IjU4LjclIiB5Mj0iMzkuNiUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmZjk3MDAiLz48c3RvcCBvZmZzZXQ9IjUzJSIgc3RvcC1jb2xvcj0iI2Y0OGUwMCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2QwNmYwMCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjc3VibGltZXRleHQtYSkiIGQ9Ik0yNTUuMyAxNjYuOGMwLTMuOS0yLjktNi4xLTYuNC01TDYuNCAyMzguN2ExMCAxMCAwIDAgMC02LjQgOXY3OC42YzAgNCAyLjkgNi4yIDYuNCA1bDI0Mi41LTc2LjhhMTAgMTAgMCAwIDAgNi40LTkuMXoiLz48cGF0aCBmaWxsPSIjZmY5ODAwIiBkPSJNMCAxNjQuM2MwIDMuOSAyLjkgOCA2LjQgOWwyNDIuNSA3N2MzLjYgMSA2LjQtMS4yIDYuNC01di03OC42YzAtNC0yLjgtOC02LjQtOS4xTDYuNCA4MC42Yy0zLjUtMS02LjQgMS4yLTYuNCA1LjF6Ii8+PHBhdGggZmlsbD0iI2ZmOTgwMCIgZD0iTTI1NS4zIDUuM2MwLTMuOS0yLjktNi4xLTYuNC01TDYuNCA3Ny4yYTEwIDEwIDAgMCAwLTYuNCA5djc4LjZjMCA0IDIuOSA2LjIgNi40IDVMMjQ4LjkgOTNhMTAgMTAgMCAwIDAgNi40LTkuMXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuOTUgMGEuNC40IDAgMCAwLS4xOC4wMkwzLjIzIDUuNmEuNy43IDAgMCAwLS40LjQuNC40IDAgMCAwLS4wNy4yMXY1LjczYS40LjQgMCAwIDAgLjA2LjIyLjcuNyAwIDAgMCAuNC40bDcuNDYgMi4zNi03LjQ1IDIuMzZhLjcuNyAwIDAgMC0uNDcuNjZ2NS42OWMwIC4yOC4yMS40NC40Ny4zNmwxNy41NS01LjU3Yy4yMy0uMDcuNDItLjMzLjQ1LS42bC4wMS0uMDZ2LTUuNjljMC0uMjgtLjItLjU3LS40Ni0uNjZMMTMuNCA5LjA2bDcuMzgtMi4zM2EuNy43IDAgMCAwIC40Ni0uNjZWLjM4cS0uMDItLjMyLS4yOS0uMzgiLz48L3N2Zz4K\") center / contain no-repeat";

export type SublimetextLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Sublime Text, brand colour #FF9800. */
export function SublimetextLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Sublime Text", style, ...props }: SublimetextLogoProps) {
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

export default SublimetextLogo;
