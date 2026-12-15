// TYPO3 logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MCI+PHBhdGggZmlsbD0iI2Y0OTcwMCIgZD0iTTEwOS41IDRjLTQuNyA0LTggOC44LTggMjIuOSAwIDM4LjMgNDguMyAxNTMuNCA4MS4zIDE1My40cTUuNSAwIDEwLjktMS42bC0xIDEuNGMtMjguNCA0NS4zLTYyLjYgNzguNi04My4zIDc5LjJoLS42QzYzLjggMjU5LjMgMCAxMjMuNiAwIDYzLjggMCA1NC40IDIuMSA0NyA1LjQgNDIuNSAyMC44IDIzLjUgNjkuMiA4LjcgMTA5LjUgNG02My4yLTRDMjE0LjMgMCAyNTYgNi43IDI1NiAzMC4yYzAgNDcuNy0zMC4yIDEwNS41LTQ1LjcgMTA1LjUtMjcuNSAwLTYxLjktNzYuNi02MS45LTExNC45IDAtMTcuNCA2LjctMjAuOCAyNC4yLTIwLjh6Ii8+PC9zdmc+Cg==";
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
