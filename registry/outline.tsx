// Outline logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE1LjA4IDIxLjg2di42YTEuNTQgMS41NCAwIDAgMS0yLjMgMS4zNGwtOS4yNC01LjJhMS41IDEuNSAwIDAgMS0uNzgtMS4zNFY2Ljc0YzAtLjU1LjMtMS4wNy43OC0xLjM0TDEyLjguMmExLjU0IDEuNTQgMCAwIDEgMi4zIDEuMzR2LjZsMS4wOS0uMzNhMS41NCAxLjU0IDAgMCAxIDEuOTggMS40OHYuNjJsMS4zNS0uMTZhMS41NCAxLjU0IDAgMCAxIDEuNzMgMS41MnYxMy40NmExLjU0IDEuNTQgMCAwIDEtMS43MyAxLjUybC0xLjM1LS4xN3YuNjNhMS41NCAxLjU0IDAgMCAxLTEuOTggMS40OHptMC0xLjYxIDEuNTQuNDZWMy4yOWwtMS41NC40NnptMy4wOC0xNC43OHYxMy4wNmwxLjU0LjJWNS4yOHpNMi43NiAxNi44VjcuMnpNNC4zIDYuNzR2MTAuNTJsOS4yNCA1LjJWMS41NHptMS41NCAxLjAyTDcuMzggN3YxMGwtMS41NC0uNzd6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE1LjA4IDIxLjg2di42YTEuNTQgMS41NCAwIDAgMS0yLjMgMS4zNGwtOS4yNC01LjJhMS41IDEuNSAwIDAgMS0uNzgtMS4zNFY2Ljc0YzAtLjU1LjMtMS4wNy43OC0xLjM0TDEyLjguMmExLjU0IDEuNTQgMCAwIDEgMi4zIDEuMzR2LjZsMS4wOS0uMzNhMS41NCAxLjU0IDAgMCAxIDEuOTggMS40OHYuNjJsMS4zNS0uMTZhMS41NCAxLjU0IDAgMCAxIDEuNzMgMS41MnYxMy40NmExLjU0IDEuNTQgMCAwIDEtMS43MyAxLjUybC0xLjM1LS4xN3YuNjNhMS41NCAxLjU0IDAgMCAxLTEuOTggMS40OHptMC0xLjYxIDEuNTQuNDZWMy4yOWwtMS41NC40NnptMy4wOC0xNC43OHYxMy4wNmwxLjU0LjJWNS4yOHpNMi43NiAxNi44VjcuMnpNNC4zIDYuNzR2MTAuNTJsOS4yNCA1LjJWMS41NHptMS41NCAxLjAyTDcuMzggN3YxMGwtMS41NC0uNzd6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuMDggMjEuODZ2LjZhMS41NCAxLjU0IDAgMCAxLTIuMyAxLjM0bC05LjI0LTUuMmExLjUgMS41IDAgMCAxLS43OC0xLjM0VjYuNzRjMC0uNTUuMy0xLjA3Ljc4LTEuMzRMMTIuOC4yYTEuNTQgMS41NCAwIDAgMSAyLjMgMS4zNHYuNmwxLjA5LS4zM2ExLjU0IDEuNTQgMCAwIDEgMS45OCAxLjQ4di42MmwxLjM1LS4xNmExLjU0IDEuNTQgMCAwIDEgMS43MyAxLjUydjEzLjQ2YTEuNTQgMS41NCAwIDAgMS0xLjczIDEuNTJsLTEuMzUtLjE3di42M2ExLjU0IDEuNTQgMCAwIDEtMS45OCAxLjQ4em0wLTEuNjEgMS41NC40NlYzLjI5bC0xLjU0LjQ2em0zLjA4LTE0Ljc4djEzLjA2bDEuNTQuMlY1LjI4ek0yLjc2IDE2LjhWNy4yek00LjMgNi43NHYxMC41Mmw5LjI0IDUuMlYxLjU0em0xLjU0IDEuMDJMNy4zOCA3djEwbC0xLjU0LS43N3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type OutlineLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Outline, brand colour #000000. */
export function OutlineLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Outline", style, ...props }: OutlineLogoProps) {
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

export default OutlineLogo;
