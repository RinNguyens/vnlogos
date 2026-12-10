// Revolut logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxOTFjMWYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIwLjkxMyA2Ljk1N0MyMC45MTMgMy4xMiAxNy43OSAwIDEzLjk1IDBIMi40MjR2My44NmgxMC45NzhjMS43MzggMCAzLjE3NyAxLjM2NiAzLjIwOSAzLjA0NGEzLjA4IDMuMDggMCAwIDEtLjg4OCAyLjIzMiAzLjA4IDMuMDggMCAwIDEtMi4yMTQuOTNIOS4yMzJhLjI3Ni4yNzYgMCAwIDAtLjI3NS4yNzV2My40MzFxMCAuMDkuMDUyLjE2MkwxNi4yNjUgMjRoNS4zMTFsLTcuMjczLTEwLjA5NGMzLjY2My0uMTg0IDYuNjEtMy4yNjEgNi42MS02Ljk1TTYuODk0IDUuOTIzaC00LjQ3VjI0aDQuNDd6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIwLjkxMyA2Ljk1N0MyMC45MTMgMy4xMiAxNy43OSAwIDEzLjk1IDBIMi40MjR2My44NmgxMC45NzhjMS43MzggMCAzLjE3NyAxLjM2NiAzLjIwOSAzLjA0NGEzLjA4IDMuMDggMCAwIDEtLjg4OCAyLjIzMiAzLjA4IDMuMDggMCAwIDEtMi4yMTQuOTNIOS4yMzJhLjI3Ni4yNzYgMCAwIDAtLjI3NS4yNzV2My40MzFxMCAuMDkuMDUyLjE2MkwxNi4yNjUgMjRoNS4zMTFsLTcuMjczLTEwLjA5NGMzLjY2My0uMTg0IDYuNjEtMy4yNjEgNi42MS02Ljk1TTYuODk0IDUuOTIzaC00LjQ3VjI0aDQuNDd6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuOTEzIDYuOTU3QzIwLjkxMyAzLjEyIDE3Ljc5IDAgMTMuOTUgMEgyLjQyNHYzLjg2aDEwLjk3OGMxLjczOCAwIDMuMTc3IDEuMzY2IDMuMjA5IDMuMDQ0YTMuMDggMy4wOCAwIDAgMS0uODg4IDIuMjMyIDMuMDggMy4wOCAwIDAgMS0yLjIxNC45M0g5LjIzMmEuMjc2LjI3NiAwIDAgMC0uMjc1LjI3NXYzLjQzMXEwIC4wOS4wNTIuMTYyTDE2LjI2NSAyNGg1LjMxMWwtNy4yNzMtMTAuMDk0YzMuNjYzLS4xODQgNi42MS0zLjI2MSA2LjYxLTYuOTVNNi44OTQgNS45MjNoLTQuNDdWMjRoNC40N3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type RevolutLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Revolut, brand colour #191C1F. */
export function RevolutLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Revolut", style, ...props }: RevolutLogoProps) {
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

export default RevolutLogo;
