// Vultr logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMSI+PHRpdGxlPlZ1bHRyPC90aXRsZT48cGF0aCBmaWxsPSIjYzlmNGZmIiBkPSJNODkuMTczIDYuMDk1QTEyLjc0IDEyLjc0IDAgMCAwIDc4LjM4NSAwSDEyLjhDNS43MyAwIDAgNS43MyAwIDEyLjhjMCAyLjQxMy42NzYgNC43NzggMS45NSA2LjgyN2wxNi44ODQgMjQuODA3IDg0LjQyLTE4LjI4NXoiLz48cGF0aCBmaWxsPSIjNTFiOWZmIiBkPSJNMTAzLjYxOSAyNi42MzZhMTIuODYgMTIuODYgMCAwIDAtMTAuODUtNi4wOTVIMjcuNDNBMTIuNzM5IDEyLjczOSAwIDAgMCAxNi4yMTMgNDAuMjlsMTguODM1IDI5Ljg2NiA4Ny4yMjItMTMuNjUzeiIvPjxwYXRoIGZpbGw9IiMwMDdiZmMiIGQ9Ik0zNC4yNTUgNjguOTM3YTEzLjA0IDEzLjA0IDAgMCAxLTEuMTU4LTExLjQ1OSAxMi44NiAxMi44NiAwIDAgMSAxMi4xOS04LjE2OGg2NS4zNDJhMTIuOCAxMi44IDAgMCAxIDEwLjg1IDYuMDk2bDU4LjY5NiA5My4wNzRhMTIuOSAxMi45IDAgMCAxIDEuOTUgNi44MjcgMTMuMSAxMy4xIDAgMCAxLTEuOTUgNi44MjZsLTMyLjc5MiA1MS45OTNhMTIuODYgMTIuODYgMCAwIDEtMjEuNyAwem0xNjUuMzAzIDI5Ljc0NWExMi44NiAxMi44NiAwIDAgMCAyMS43IDBsMTEuMjc1LTE3Ljg2TDI1NC4wNSA0Ni42OWExMi45IDEyLjkgMCAwIDAgMS45NS02LjgyNyAxMy4xIDEzLjEgMCAwIDAtMS45NS02LjgyN2wtMTcuMDY3LTI2Ljk0QTEyLjg2IDEyLjg2IDAgMCAwIDIyNi4xMzMgMEgxNjAuNTVhMTIuOCAxMi44IDAgMCAwLTEyLjgwMSAxMi44IDEyLjIgMTIuMiAwIDAgMCAyLjAxMiA2LjgyN3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC4zNiAyLjE3MkExLjIgMS4yIDAgMCAwIDcuMzQ4IDEuNkgxLjJBMS4yIDEuMiAwIDAgMCAwIDIuOGExLjIgMS4yIDAgMCAwIC4xODIuNjRsMTEuNiAxOC40YTEuMjA2IDEuMjA2IDAgMCAwIDIuMDM1IDBsMy4wNzUtNC44NzRhMS4yMyAxLjIzIDAgMCAwIC4xODItLjY0IDEuMiAxLjIgMCAwIDAtLjE4Mi0uNjQyem0xMC4zNDkgOC42OGExLjIwNiAxLjIwNiAwIDAgMCAyLjAzNSAwTDIxLjggOS4xNzhsMi4wMTctMy4yYTEuMiAxLjIgMCAwIDAgLjE4My0uNjQgMS4yMyAxLjIzIDAgMCAwLS4xODMtLjY0bC0xLjYtMi41MjZhMS4yIDEuMiAwIDAgMC0xLjAxNi0uNTcxaC02LjE0OGExLjIgMS4yIDAgMCAwLTEuMjAxIDEuMiAxLjE0IDEuMTQgMCAwIDAgLjE4OC42NHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type VultrLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Vultr, brand colour #007BFC. */
export function VultrLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Vultr", style, ...props }: VultrLogoProps) {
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

export default VultrLogo;
