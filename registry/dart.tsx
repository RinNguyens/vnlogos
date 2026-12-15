// Dart logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkRhcnQ8L3RpdGxlPjxkZWZzPjxyYWRpYWxHcmFkaWVudCBpZD0iZGFydC1hIiBjeD0iNTAlIiBjeT0iNTAlIiByPSI1MCUiIGZ4PSI1MCUiIGZ5PSI1MCUiIGdyYWRpZW50VHJhbnNmb3JtPSJzY2FsZSgxIC45OTk4NSkiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmZmYiIHN0b3Atb3BhY2l0eT0iLjEiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmZmYiIHN0b3Atb3BhY2l0eT0iMCIvPjwvcmFkaWFsR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiMwMTU3OWIiIGQ9Ik01Mi4yIDIwMy44IDguNCAxNjBBMzAgMzAgMCAwIDEgMCAxMzkuOGMwLTMuNCAyLTguOCAzLjQtMTEuOGw0MC40LTg0LjJ6Ii8+PHBhdGggZmlsbD0iIzQwYzRmZiIgZD0iTTIwMi4xIDUyLjIgMTU4LjMgOC40QTMwIDMwIDAgMCAwIDEzOS44IDBhMzEgMzEgMCAwIDAtMTUuMSAzLjRMNDMuOCA0My44ek0xMDQuNCAyNTZoMTA2LjF2LTQ1LjVsLTc5LjEtMjUuMi03Mi41IDI1LjJ6Ii8+PHBhdGggZmlsbD0iIzI5YjZmNiIgZD0iTTQzLjggMTgwLjJjMCAxMy41IDEuNyAxNi44IDguNCAyMy42bDYuNyA2LjdoMTUxLjZsLTc0LTg0LjItOTIuNy04Mi41eiIvPjxwYXRoIGZpbGw9IiMwMTU3OWIiIGQ9Ik0xNzguNSA0My44SDQzLjhsMTY2LjcgMTY2LjdIMjU2VjEwNi4xbC01My45LTU0Yy03LjYtNy41LTE0LjMtOC4zLTIzLjYtOC4zIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTUzLjkgMjA1LjVjLTYuNy02LjgtOC40LTEzLjUtOC40LTI1LjNWNDUuNWwtMS43LTEuN3YxMzYuNGMwIDExLjggMCAxNS4xIDEwLjEgMjUuM2w1IDV6IiBvcGFjaXR5PSIuMiIvPjxwYXRoIGZpbGw9IiMyNjMyMzgiIGQ9Ik0yNTQuMyAxMDQuNHYxMDQuNEgyMDlsMS42IDEuN0gyNTZWMTA2LjF6IiBvcGFjaXR5PSIuMiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yMDIuMSA1Mi4yYy04LjMtOC4zLTE1LjItOC40LTI1LjItOC40aC0xMzNsMS42IDEuN2gxMzEuNGM1IDAgMTcuNy0uOSAyNS4yIDYuNyIgb3BhY2l0eT0iLjIiLz48cGF0aCBmaWxsPSJ1cmwoI2RhcnQtYSkiIGQ9Im0yNTQuMyAxMDQuNC01Mi4yLTUyLjItNDMuOC00My44QTMwIDMwIDAgMCAwIDEzOS44IDBhMzEgMzEgMCAwIDAtMTUuMSAzLjRMNDMuOCA0My44IDMuNCAxMjhBMzQgMzQgMCAwIDAgMCAxMzkuOGMwIDcuMyAzLjMgMTQuOSA4LjQgMjAuMmw0MC40IDQwcTEuNCAxLjggMy40IDMuOGwxLjcgMS43IDUgNSA0My44IDQzLjggMS43IDEuN2gxMDZ2LTQ1LjVIMjU2VjEwNi4xeiIgb3BhY2l0eT0iLjIiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkRhcnQ8L3RpdGxlPjxkZWZzPjxyYWRpYWxHcmFkaWVudCBpZD0iZGFydC1hIiBjeD0iNTAlIiBjeT0iNTAlIiByPSI1MCUiIGZ4PSI1MCUiIGZ5PSI1MCUiIGdyYWRpZW50VHJhbnNmb3JtPSJzY2FsZSgxIC45OTk4NSkiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMwYTBhMGEiIHN0b3Atb3BhY2l0eT0iLjEiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMwYTBhMGEiIHN0b3Atb3BhY2l0eT0iMCIvPjwvcmFkaWFsR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiMwMTYwYWEiIGQ9Ik01Mi4yIDIwMy44IDguNCAxNjBBMzAgMzAgMCAwIDEgMCAxMzkuOGMwLTMuNCAyLTguOCAzLjQtMTEuOGw0MC40LTg0LjJ6Ii8+PHBhdGggZmlsbD0iIzQwYzRmZiIgZD0iTTIwMi4xIDUyLjIgMTU4LjMgOC40QTMwIDMwIDAgMCAwIDEzOS44IDBhMzEgMzEgMCAwIDAtMTUuMSAzLjRMNDMuOCA0My44ek0xMDQuNCAyNTZoMTA2LjF2LTQ1LjVsLTc5LjEtMjUuMi03Mi41IDI1LjJ6Ii8+PHBhdGggZmlsbD0iIzI5YjZmNiIgZD0iTTQzLjggMTgwLjJjMCAxMy41IDEuNyAxNi44IDguNCAyMy42bDYuNyA2LjdoMTUxLjZsLTc0LTg0LjItOTIuNy04Mi41eiIvPjxwYXRoIGZpbGw9IiMwMTYwYWEiIGQ9Ik0xNzguNSA0My44SDQzLjhsMTY2LjcgMTY2LjdIMjU2VjEwNi4xbC01My45LTU0Yy03LjYtNy41LTE0LjMtOC4zLTIzLjYtOC4zIi8+PHBhdGggZmlsbD0iIzBhMGEwYSIgZD0iTTUzLjkgMjA1LjVjLTYuNy02LjgtOC40LTEzLjUtOC40LTI1LjNWNDUuNWwtMS43LTEuN3YxMzYuNGMwIDExLjggMCAxNS4xIDEwLjEgMjUuM2w1IDV6IiBvcGFjaXR5PSIuMiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yNTQuMyAxMDQuNHYxMDQuNEgyMDlsMS42IDEuN0gyNTZWMTA2LjF6IiBvcGFjaXR5PSIuMiIvPjxwYXRoIGZpbGw9IiMwYTBhMGEiIGQ9Ik0yMDIuMSA1Mi4yYy04LjMtOC4zLTE1LjItOC40LTI1LjItOC40aC0xMzNsMS42IDEuN2gxMzEuNGM1IDAgMTcuNy0uOSAyNS4yIDYuNyIgb3BhY2l0eT0iLjIiLz48cGF0aCBmaWxsPSJ1cmwoI2RhcnQtYSkiIGQ9Im0yNTQuMyAxMDQuNC01Mi4yLTUyLjItNDMuOC00My44QTMwIDMwIDAgMCAwIDEzOS44IDBhMzEgMzEgMCAwIDAtMTUuMSAzLjRMNDMuOCA0My44IDMuNCAxMjhBMzQgMzQgMCAwIDAgMCAxMzkuOGMwIDcuMyAzLjMgMTQuOSA4LjQgMjAuMmw0MC40IDQwcTEuNCAxLjggMy40IDMuOGwxLjcgMS43IDUgNSA0My44IDQzLjggMS43IDEuN2gxMDZ2LTQ1LjVIMjU2VjEwNi4xeiIgb3BhY2l0eT0iLjIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNC4xIDQuMSAxMS42OS4zM0EzIDMgMCAwIDEgMTMuMTYgMGMuNzcuMDUgMS42OC43OSAxLjY4Ljc5TDI0IDkuOTV2OS43OWgtNC4yNlYyNEg5Ljc5bC05LTlDLjMgMTQuNSAwIDEzLjggMCAxMy4xYzAtLjMxLjE4LS44MS4zMi0xLjF6bS42OC42OHYxMS44YzAgLjUzLjAzIDEuMDIuNSAxLjVMMTAuMiAyM2g4LjU0di00LjI2em0xMi4wNi0uNjdxLTEuMzUtMS4zNS0yLjc0LTIuNjVjLS4zLS4yNi0uNTctLjQ2LTEuMDctLjQ2LS4zNy4wMi0uODcuMi0uODcuMkw2LjM0IDQuMXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type DartLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Dart, brand colour #0175C2. */
export function DartLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Dart", style, ...props }: DartLogoProps) {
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

export default DartLogo;
