// JavaScript logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2Y3ZGYxZSIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZD0iTTY3LjMgMjE0IDg3IDIwMmMzLjggNi44IDcuMiAxMi40IDE1LjUgMTIuNCA3LjkgMCAxMi45LTMgMTIuOS0xNXYtODEuOWgyNHY4Mi4yYzAgMjQuOS0xNC42IDM2LjItMzUuOSAzNi4yLTE5LjIgMC0zMC40LTEwLTM2LTIybTg1LTIuNUwxNzIgMjAwYzUuMSA4LjQgMTEuOCAxNC42IDIzLjcgMTQuNiAxMCAwIDE2LjMtNSAxNi4zLTExLjggMC04LjMtNi41LTExLjItMTcuNS0xNmwtNi0yLjZjLTE3LjQtNy40LTI4LjktMTYuNy0yOC45LTM2LjMgMC0xOCAxMy43LTMxLjcgMzUuMi0zMS43IDE1LjMgMCAyNi4zIDUuMyAzNC4yIDE5LjJsLTE4LjcgMTJjLTQuMS03LjQtOC42LTEwLjMtMTUuNS0xMC4zcy0xMS41IDQuNS0xMS41IDEwLjNjMCA3LjIgNC41IDEwLjIgMTQuOCAxNC42bDYgMi42YzIwLjUgOC44IDMyIDE3LjcgMzIgMzcuOCAwIDIxLjctMTcgMzMuNS0zOS45IDMzLjUtMjIuMyAwLTM2LjgtMTAuNi00My44LTI0LjUiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2Y3ZGYxZSIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZD0iTTY3LjMgMjE0IDg3IDIwMmMzLjggNi44IDcuMiAxMi40IDE1LjUgMTIuNCA3LjkgMCAxMi45LTMgMTIuOS0xNXYtODEuOWgyNHY4Mi4yYzAgMjQuOS0xNC42IDM2LjItMzUuOSAzNi4yLTE5LjIgMC0zMC40LTEwLTM2LTIybTg1LTIuNUwxNzIgMjAwYzUuMSA4LjQgMTEuOCAxNC42IDIzLjcgMTQuNiAxMCAwIDE2LjMtNSAxNi4zLTExLjggMC04LjMtNi41LTExLjItMTcuNS0xNmwtNi0yLjZjLTE3LjQtNy40LTI4LjktMTYuNy0yOC45LTM2LjMgMC0xOCAxMy43LTMxLjcgMzUuMi0zMS43IDE1LjMgMCAyNi4zIDUuMyAzNC4yIDE5LjJsLTE4LjcgMTJjLTQuMS03LjQtOC42LTEwLjMtMTUuNS0xMC4zcy0xMS41IDQuNS0xMS41IDEwLjNjMCA3LjIgNC41IDEwLjIgMTQuOCAxNC42bDYgMi42YzIwLjUgOC44IDMyIDE3LjcgMzIgMzcuOCAwIDIxLjctMTcgMzMuNS0zOS45IDMzLjUtMjIuMyAwLTM2LjgtMTAuNi00My44LTI0LjUiLz48L3N2Zz4K";

export type JavascriptLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "dark" for dark backgrounds. */
  variant?: "icon" | "dark";
};

/** JavaScript, brand colour #F7DF1E. */
export function JavascriptLogo({ size = 48, variant = "icon", alt = "JavaScript", style, ...props }: JavascriptLogoProps) {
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

export default JavascriptLogo;
