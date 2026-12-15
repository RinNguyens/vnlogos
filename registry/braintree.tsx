// Braintree logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTguMjggMjAuNDhoNC43MXE1LjQ2LS4wMiA1LjQ2LTMuNTJjMC0yLjI3LTEuOTQtMy41MS01Ljc1LTMuNTFIOC4yOFptMC0xNi45NnY2LjU0aDQuMTNjMy4xIDAgNC43Mi0xLjE2IDQuNzItMy4yNyAwLTIuMTYtMS42NS0zLjI3LTQuNzYtMy4yN3pNMS43IDI0di0zLjUyaDIuNzdWMy41MkgxLjdWMGgxMS4wOWM1LjA5IDAgOC4xOSAyLjM2IDguMTkgNi40NmE1LjMgNS4zIDAgMCAxLTMuNTYgNS4xM2MyLjg2Ljc4IDQuODggMi44MSA0Ljg4IDUuNTggMCA0LjM5LTMuMzkgNi44My04Ljk0IDYuODN6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTguMjggMjAuNDhoNC43MXE1LjQ2LS4wMiA1LjQ2LTMuNTJjMC0yLjI3LTEuOTQtMy41MS01Ljc1LTMuNTFIOC4yOFptMC0xNi45NnY2LjU0aDQuMTNjMy4xIDAgNC43Mi0xLjE2IDQuNzItMy4yNyAwLTIuMTYtMS42NS0zLjI3LTQuNzYtMy4yN3pNMS43IDI0di0zLjUyaDIuNzdWMy41MkgxLjdWMGgxMS4wOWM1LjA5IDAgOC4xOSAyLjM2IDguMTkgNi40NmE1LjMgNS4zIDAgMCAxLTMuNTYgNS4xM2MyLjg2Ljc4IDQuODggMi44MSA0Ljg4IDUuNTggMCA0LjM5LTMuMzkgNi44My04Ljk0IDYuODN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC4yOCAyMC40OGg0LjcxcTUuNDYtLjAyIDUuNDYtMy41MmMwLTIuMjctMS45NC0zLjUxLTUuNzUtMy41MUg4LjI4Wm0wLTE2Ljk2djYuNTRoNC4xM2MzLjEgMCA0LjcyLTEuMTYgNC43Mi0zLjI3IDAtMi4xNi0xLjY1LTMuMjctNC43Ni0zLjI3ek0xLjcgMjR2LTMuNTJoMi43N1YzLjUySDEuN1YwaDExLjA5YzUuMDkgMCA4LjE5IDIuMzYgOC4xOSA2LjQ2YTUuMyA1LjMgMCAwIDEtMy41NiA1LjEzYzIuODYuNzggNC44OCAyLjgxIDQuODggNS41OCAwIDQuMzktMy4zOSA2LjgzLTguOTQgNi44M3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type BraintreeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Braintree, brand colour #000000. */
export function BraintreeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Braintree", style, ...props }: BraintreeLogoProps) {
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

export default BraintreeLogo;
