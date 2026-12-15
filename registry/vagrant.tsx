// Vagrant logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2NiI+PHBhdGggZmlsbD0iIzExNTljYyIgZD0iTTIyMS4xIDAgMjU2IDIwLjRsLTU4LjIgMzMuOUwyNTYgMjAuNHYyNC4zbC03OC4xIDE5MS42LTUwIDI4LjgtNDkuMy0yOC42TDAgNDUuNXYtMjVMMzQuOSAwbDU4LjIgMzQuMS0uMi4yaC4ydjIzTDEyOCAxMzl2MjcuMlYxMzlsMzUtODEuNlYzNHpNNzEuNiA0Ni41bC0xMy40IDcuOHoiLz48cGF0aCBmaWxsPSIjMTI3ZWZmIiBkPSJNMjIxLjEgMCAxNjMgMzQuMXYyMy4zTDEyOCAxMzl2MjcuMmwtMjMuMyAxMy42LTQ2LjUtMTA1VjU0LjNsMzUtMjAuMkwzNC44IDAgMCAyMC40djI1bDc4LjYgMTkxIDQ5LjQgMjguN3YtNzEuOGwyMy4zLTEzLjUtLjMtLjIgNDYuOC0xMDQuOFY1NC4zTDI1NiAyMC40eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMy41NTYgMCAuMzkyIDEuODQ2VjQuMTFsNy4xMjQgMTcuM0wxMS45OTggMjRsNC41MjMtMi42MTEgNy4wODMtMTcuMzQ1VjEuODQ4bC4wMDQtLjAwMkwyMC40NCAwbC01LjI3NCAzLjA4N3YyLjExMWwtMy4xNjggNy4zODQtMy4xNjQtNy4zODRWMy4xMDlsLS4wMTctLjAwOC4wMTctLjAxeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type VagrantLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Vagrant, brand colour #1868F2. */
export function VagrantLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Vagrant", style, ...props }: VagrantLogoProps) {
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

export default VagrantLogo;
