// JetBrains logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIuMzUgMjRBMi4zNSAyLjM1IDAgMCAxIDAgMjEuNjVWMTFhNSA1IDAgMCAxIDEuNDctMy41Nmw1Ljk3LTUuOTZBNSA1IDAgMCAxIDEwLjk5IDBoMTAuNjdBMi4zNSAyLjM1IDAgMCAxIDI0IDIuMzVWMTNhNSA1IDAgMCAxLTEuNDcgMy41NWwtNS45NyA1Ljk3QTUgNSAwIDAgMSAxMy4wMSAyNHptOC45Ni02Ljg2SDUuNXYxLjM3aDUuODJ6TTMuOTYgNi41MUgxNy41djEzLjUybDQuMjUtNC4yNUE0IDQgMCAwIDAgMjIuOSAxM1YyLjM1YzAtLjY4LS41NS0xLjI0LTEuMjMtMS4yNEgxMC45OWE0IDQgMCAwIDAtMi43NyAxLjE1em0tLjE5LjJMMi4yNiA4LjIyYTQgNCAwIDAgMC0xLjE1IDIuNzd2MTAuNjZjMCAuNjguNTUgMS4yNCAxLjIzIDEuMjRoMTAuNjdhNCA0IDAgMCAwIDIuNzctMS4xNWwxLjUxLTEuNTFIMy43N3oiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIuMzQ1IDIzLjk5N0EyLjM0NyAyLjM0NyAwIDAgMSAwIDIxLjY1MlYxMC45ODhDMCA5LjY2NS41MzUgOC4zNyAxLjQ3MyA3LjQzM2w1Ljk2NS01Ljk2MUE1IDUgMCAwIDEgMTAuOTg5IDBoMTAuNjY2QTIuMzQ3IDIuMzQ3IDAgMCAxIDI0IDIuMzQ1djEwLjY2NGE1LjA2IDUuMDYgMCAwIDEtMS40NzMgMy41NTRsLTUuOTY1IDUuOTY1QTUuMDIgNS4wMiAwIDAgMSAxMy4wMDcgMjR2LS4wMDN6bTguOTY5LTYuODU0SDUuNDg2djEuMzcxaDUuODI4ek0zLjk2MyA2LjUxNGgxMy41MjN2MTMuNTE5bDQuMjU3LTQuMjU3YTMuOTQgMy45NCAwIDAgMCAxLjE0Ni0yLjc2N1YyLjM0NWMwLS42NzgtLjU1Mi0xLjIzNC0xLjIzNC0xLjIzNEgxMC45ODlhMy45IDMuOSAwIDAgMC0yLjc2NyAxLjE0NXptLS4xOTIuMTkyTDIuMjU2IDguMjJhMy45NCAzLjk0IDAgMCAwLTEuMTQ1IDIuNzY4djEwLjY2NGMwIC42NzguNTUyIDEuMjM0IDEuMjM0IDEuMjM0aDEwLjY2NmEzLjkgMy45IDAgMCAwIDIuNzY3LTEuMTQ2bDEuNTEyLTEuNTExSDMuNzcxeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMi4zNSAyNEEyLjM1IDIuMzUgMCAwIDEgMCAyMS42NVYxMWE1IDUgMCAwIDEgMS40Ny0zLjU2bDUuOTctNS45NkE1IDUgMCAwIDEgMTAuOTkgMGgxMC42N0EyLjM1IDIuMzUgMCAwIDEgMjQgMi4zNVYxM2E1IDUgMCAwIDEtMS40NyAzLjU1bC01Ljk3IDUuOTdBNSA1IDAgMCAxIDEzLjAxIDI0em04Ljk2LTYuODZINS41djEuMzdoNS44MnpNMy45NiA2LjUxSDE3LjV2MTMuNTJsNC4yNS00LjI1QTQgNCAwIDAgMCAyMi45IDEzVjIuMzVjMC0uNjgtLjU1LTEuMjQtMS4yMy0xLjI0SDEwLjk5YTQgNCAwIDAgMC0yLjc3IDEuMTV6bS0uMTkuMkwyLjI2IDguMjJhNCA0IDAgMCAwLTEuMTUgMi43N3YxMC42NmMwIC42OC41NSAxLjI0IDEuMjMgMS4yNGgxMC42N2E0IDQgMCAwIDAgMi43Ny0xLjE1bDEuNTEtMS41MUgzLjc3eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type JetbrainsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** JetBrains, brand colour #000000. */
export function JetbrainsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "JetBrains", style, ...props }: JetbrainsLogoProps) {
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

export default JetbrainsLogo;
