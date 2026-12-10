// TYPO3 logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MCI+PHBhdGggZmlsbD0iI2Y0OTcwMCIgZD0iTTEwOS41MjUgNC4wNTNjLTQuNzE0IDQuMDMyLTguMDY0IDguNzQ3LTguMDY0IDIyLjgyNyAwIDM4LjMxNSA0OC4zNjMgMTUzLjQwOCA4MS4zMDIgMTUzLjQwOCAzLjcuMDUgNy4zODQtLjQ3NSAxMC45MjItMS41NTdsLS4wNjkuMDE5LS44NDIgMS4zNWMtMjguNDI3IDQ1LjMxMi02Mi42NCA3OC41NS04My4zNDQgNzkuMjE4bC0uNjMuMDFDNjMuODMgMjU5LjMyOCAwIDEyMy41NjMgMCA2My44MjljMC05LjQwOCAyLjEzMy0xNi43ODkgNS4zNzYtMjEuMzc2IDE1LjQ2Ny0xOC45MDEgNjMuODMtMzMuNzA2IDEwNC4xNS0zOC40TTE3Mi42NzIgMEMyMTQuMzE1IDAgMjU2IDYuNzIgMjU2IDMwLjIzYzAgNDcuNy0zMC4yNSAxMDUuNTE0LTQ1LjY5NiAxMDUuNTE0LTI3LjU0MSAwLTYxLjg2Ny03Ni42MDgtNjEuODY3LTExNC45MjNDMTQ4LjQzNyAzLjM1IDE1NS4xMzYgMCAxNzIuNjA4IDB6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguMDggMTYuNTM5YTMuMyAzLjMgMCAwIDEtMS4wMTIuMTQ0Yy0zLjA0OCAwLTcuNTI0LTEwLjY1Mi03LjUyNC0xNC4xOTcgMC0xLjMwNS4zMS0xLjc0Ljc0NS0yLjExNEM2LjU2LjgwOCAyLjA4MiAyLjE3Ny42NTEgMy45MTdjLS4zMS40MzYtLjQ5NyAxLjEyLS40OTcgMS45OUMuMTU0IDExLjQ0MiA2LjA2IDI0IDEwLjIyOCAyNGMxLjkyOCAwIDUuMTc4LTMuMTY4IDcuODUyLTcuNDZNMTYuMTM0IDBjMy44NTUgMCA3LjcxMy42MjIgNy43MTMgMi43OTggMCA0LjQxNS0yLjggOS43NjUtNC4yMyA5Ljc2NS0yLjU0OSAwLTUuNzItNy4wOS01LjcyLTEwLjYzNUMxMy44OTcuMzEgMTQuNTE4IDAgMTYuMTM0IDAiLz48L3N2Zz4K\") center / contain no-repeat";

export type Typo3LogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** TYPO3, brand colour #FF8700. */
export function Typo3Logo({ size = 48, variant = "icon", color = "currentColor", alt = "TYPO3", style, ...props }: Typo3LogoProps) {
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

export default Typo3Logo;
