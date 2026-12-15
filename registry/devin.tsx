// Devin logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NCI+PHRpdGxlPkRldmluPC90aXRsZT48cGF0aCBkPSJNMCA5OC42VjM3LjhhOCA4IDAgMCAxIDMuNy02LjRMNTYuMyAxYTggOCAwIDAgMSA3LjUgMGw1Mi42IDMwLjRhOCA4IDAgMCAxIDMuNyA2LjR2MzFBMzAuNSAzMC41IDAgMCAwIDE2NS4zIDk1bDI2LjktMTUuNWE4IDggMCAwIDEgNy41IDBsNTIuNiAzMC4zYTggOCAwIDAgMSAzLjcgNi41VjE3N2E4IDggMCAwIDEtMy43IDYuNWwtNTIuNiAzMC4zYTggOCAwIDAgMS03LjUgMGwtMjYuNi0xNS4zYTMwLjUgMzAuNSAwIDAgMC00NS41IDI2djMxYTggOCAwIDAgMS0zLjcgNi40bC01Mi42IDMwLjRhOCA4IDAgMCAxLTcuNSAwTDMuNyAyNjEuOWE4IDggMCAwIDEtMy43LTYuNHYtNjAuOGE4IDggMCAwIDEgMy43LTYuNGw1Mi42LTMwLjRhOCA4IDAgMCAxIDcuNSAwbDI3IDE1LjVhMzAuNSAzMC41IDAgMCAwIDQ1LTI2LjNjLS4yLTEwLjQtNS42LTIxLjQtMTUuMi0yNi45cy0yMC45LTUuMy0zMC0uM2wtMjcgMTUuN2E4IDggMCAwIDEtNy40IDBMMy43IDEwNUE4IDggMCAwIDEgMCA5OC42Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NCI+PHRpdGxlPkRldmluPC90aXRsZT48cGF0aCBkPSJNMCA5OC42VjM3LjhhOCA4IDAgMCAxIDMuNy02LjRMNTYuMyAxYTggOCAwIDAgMSA3LjUgMGw1Mi42IDMwLjRhOCA4IDAgMCAxIDMuNyA2LjR2MzFBMzAuNSAzMC41IDAgMCAwIDE2NS4zIDk1bDI2LjktMTUuNWE4IDggMCAwIDEgNy41IDBsNTIuNiAzMC4zYTggOCAwIDAgMSAzLjcgNi41VjE3N2E4IDggMCAwIDEtMy43IDYuNWwtNTIuNiAzMC4zYTggOCAwIDAgMS03LjUgMGwtMjYuNi0xNS4zYTMwLjUgMzAuNSAwIDAgMC00NS41IDI2djMxYTggOCAwIDAgMS0zLjcgNi40bC01Mi42IDMwLjRhOCA4IDAgMCAxLTcuNSAwTDMuNyAyNjEuOWE4IDggMCAwIDEtMy43LTYuNHYtNjAuOGE4IDggMCAwIDEgMy43LTYuNGw1Mi42LTMwLjRhOCA4IDAgMCAxIDcuNSAwbDI3IDE1LjVhMzAuNSAzMC41IDAgMCAwIDQ1LTI2LjNjLS4yLTEwLjQtNS42LTIxLjQtMTUuMi0yNi45cy0yMC45LTUuMy0zMC0uM2wtMjcgMTUuN2E4IDggMCAwIDEtNy40IDBMMy43IDEwNUE4IDggMCAwIDEgMCA5OC42Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMjk0Ij48dGl0bGU+RGV2aW48L3RpdGxlPjxwYXRoIGQ9Ik0wIDk4LjZWMzcuOGE4IDggMCAwIDEgMy43LTYuNEw1Ni4zIDFhOCA4IDAgMCAxIDcuNSAwbDUyLjYgMzAuNGE4IDggMCAwIDEgMy43IDYuNHYzMUEzMC41IDMwLjUgMCAwIDAgMTY1LjMgOTVsMjYuOS0xNS41YTggOCAwIDAgMSA3LjUgMGw1Mi42IDMwLjNhOCA4IDAgMCAxIDMuNyA2LjVWMTc3YTggOCAwIDAgMS0zLjcgNi41bC01Mi42IDMwLjNhOCA4IDAgMCAxLTcuNSAwbC0yNi42LTE1LjNhMzAuNSAzMC41IDAgMCAwLTQ1LjUgMjZ2MzFhOCA4IDAgMCAxLTMuNyA2LjRsLTUyLjYgMzAuNGE4IDggMCAwIDEtNy41IDBMMy43IDI2MS45YTggOCAwIDAgMS0zLjctNi40di02MC44YTggOCAwIDAgMSAzLjctNi40bDUyLjYtMzAuNGE4IDggMCAwIDEgNy41IDBsMjcgMTUuNWEzMC41IDMwLjUgMCAwIDAgNDUtMjYuM2MtLjItMTAuNC01LjYtMjEuNC0xNS4yLTI2LjlzLTIwLjktNS4zLTMwLS4zbC0yNyAxNS43YTggOCAwIDAgMS03LjQgMEwzLjcgMTA1QTggOCAwIDAgMSAwIDk4LjYiLz48L3N2Zz4K\") center / contain no-repeat";

export type DevinLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Devin. */
export function DevinLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Devin", style, ...props }: DevinLogoProps) {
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

export default DevinLogo;
