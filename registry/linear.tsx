// Linear logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkxpbmVhcjwvdGl0bGU+PHBhdGggZmlsbD0iIzIyMjMyNiIgZD0ibTguMiAxMDIuNiAxNDUuMiAxNDUuMmEzLjcgMy43IDAgMCAxLTEuOSA2LjMgMTI4IDEyOCAwIDAgMS0xNSAxLjkgNCA0IDAgMCAxLTIuOS0xLjFMMS4xIDEyMi40YTQgNCAwIDAgMS0xLTNxLjQtNy41IDEuOC0xNWMuNi0yLjkgNC4yLTQgNi4zLTEuOE00IDE2MS40Yy0xLTMuNiAzLjMtNS45IDYtMy4yTDk3LjcgMjQ2YzIuNyAyLjYuNCA2LjktMy4yIDZBMTI4IDEyOCAwIDAgMSA0IDE2MS4zbTEyLjctOTcuMmEzLjcgMy43IDAgMCAxIDUuOS0uOGwxNjkuOSAxNjkuOWEzLjcgMy43IDAgMCAxLS44IDUuOSAxMjggMTI4IDAgMCAxLTExIDUuNyA0IDQgMCAwIDEtNC4zLS44TDEyIDc5LjVhNCA0IDAgMCAxLS44LTQuMiAxMjggMTI4IDAgMCAxIDUuNy0xMS4xTTEyNy44IDBhMTI4LjEgMTI4LjEgMCAwIDEgODYuMyAyMjMgNCA0IDAgMCAxLTUuMi0uMkwzMy4yIDQ3YTQgNCAwIDAgMS0uMS01LjJBMTI4IDEyOCAwIDAgMSAxMjcuOSAwIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkxpbmVhcjwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTguMTcgMTAyLjYxIDE1My40IDI0Ny44M2EzLjY4IDMuNjggMCAwIDEtMS44NSA2LjI3IDEyOCAxMjggMCAwIDEtMTUuMDIgMS45IDMuOCAzLjggMCAwIDEtMi45Mi0xLjEyTDEuMTIgMTIyLjRBMy44IDMuOCAwIDAgMSAwIDExOS40OHEuNTItNy42NCAxLjktMTUuMDJhMy42OCAzLjY4IDAgMCAxIDYuMjYtMS44NW0tNC4wOSA1OC44Yy0uOTctMy42MSAzLjMtNS45IDUuOTUtMy4yNWw4Ny44IDg3LjgxYzIuNjUgMi42NS4zNyA2LjkyLTMuMjQgNS45NUExMjguNCAxMjguNCAwIDAgMSA0LjEgMTYxLjRtMTIuNy05Ny4yNGEzLjczIDMuNzMgMCAwIDEgNS44OS0uNzFMMTkyLjU2IDIzMy4zYTMuNzMgMy43MyAwIDAgMS0uNzIgNS45IDEyOCAxMjggMCAwIDEtMTEuMSA1LjcgMy44IDMuOCAwIDAgMS00LjIyLS44TDExLjg5IDc5LjVhMy44IDMuOCAwIDAgMS0uNzktNC4yMiAxMjggMTI4IDAgMCAxIDUuNy0xMS4xTTEyNy44NyAwQzE5OC42MyAwIDI1NiA1Ny4zNyAyNTYgMTI4LjE0YTEyNy44IDEyNy44IDAgMCAxLTQxLjkzIDk0LjggMy43NiAzLjc2IDAgMCAxLTUuMTktLjE2TDMzLjIyIDQ3LjEyYTMuNzYgMy43NiAwIDAgMS0uMTYtNS4yQTEyNy44IDEyNy44IDAgMCAxIDEyNy44NiAwIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMi44OSA0LjE4QTEyIDEyIDAgMCAxIDExLjk5IDBhMTIgMTIgMCAwIDEgNy44MyAyMS4xMXpNMS44MiA1LjYzbDE2LjU1IDE2LjU1cS0uNzguNS0xLjY1Ljg3TC45NSA3LjI4cS4zNy0uODcuODctMS42NU0uMzIgOS4xNmwxNC41MiAxNC41MnEtMS4wNy4yNi0yLjIuMzJMMCAxMS4zNmExMiAxMiAwIDAgMSAuMzItMi4ybS0uMTcgNC44NyA5LjgzIDkuODJhMTIgMTIgMCAwIDEtOS44My05LjgzWiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type LinearLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Linear, brand colour #5E6AD2. */
export function LinearLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Linear", style, ...props }: LinearLogoProps) {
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

export default LinearLogo;
