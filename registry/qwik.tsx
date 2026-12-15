// Qwik logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MiI+PHRpdGxlPlF3aWs8L3RpdGxlPjxwYXRoIGZpbGw9IiMxOGI2ZjYiIGQ9Ik0yMjQuOCAyNzEuNSAxNzYgMjIzLjFoLS43di0uNUw3MS42IDEyMC4zbDI1LjYtMjQuNy0xNS04Ni4xLTcxLjMgODguMmEzOSAzOSAwIDAgMC01LjYgNDYuOGw0NC41IDczLjhhMzcgMzcgMCAwIDAgMzIuNSAxOGwyMi0uMnoiLz48cGF0aCBmaWxsPSIjYWM3ZWY0IiBkPSJtMjUxLjQgOTYtOS44LTE4LTUtOS4zLTIuMS0zLjYtLjIuMi0yNi45LTQ2LjVBMzggMzggMCAwIDAgMTc0LjYgMEwxNTEgLjYgODEgMWEzOCAzOCAwIDAgMC0zMi4yIDE4LjVMNiAxMDQgODIuNCA5LjNsMTAwIDEwOS45LTE3LjggMTggMTAuNyA4NiAuMS0uMnYuMmgtLjJsLjIuMiA4LjMgOCA0MC40IDM5LjVjMS43IDEuNiA0LjQtLjMgMy4zLTIuM2wtMjUtNDkgNDMuNS04MC4zIDEuNC0xLjYgMS41LTJhMzcgMzcgMCAwIDAgMi42LTM5LjciLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTgyLjcgMTE4LjggODIuNCA5LjQgOTYuNiA5NWwtMjUuNSAyNC43IDEwNCAxMDMuMy05LjQtODUuN3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNy41NSAwYTMgMyAwIDAgMC0yLjU2IDEuNDhMLjUzIDkuMTlhMyAzIDAgMCAwIDAgMi45Nkw1IDE5Ljg2YTMgMyAwIDAgMCAyLjU2IDEuNDhIMTJsOC42IDIuNjVhLjI4LjI4IDAgMCAwIC4zMy0uNGwtMS45Mi0zLjczIDQuNDYtNy43MWEzIDMgMCAwIDAgMC0yLjk2TDE5IDEuNDhBMyAzIDAgMCAwIDE2LjQ1IDB6bTAgLjc3IDEwLjE4IDkuOS0xLjkgMS45LjU4IDcuNTMtMTAuMTQtOS40M0w4LjY0IDguM3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type QwikLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Qwik, brand colour #AC7EF4. */
export function QwikLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Qwik", style, ...props }: QwikLogoProps) {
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

export default QwikLogo;
