// Razorpay logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwYzI0NTEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTIyLjQzNiAwLTExLjkxIDcuNzczLTEuMTc0IDQuMjc2IDYuNjI1LTQuMjk3TDExLjY1IDI0aDQuMzkxek0xNC4yNiAxMC4wOTggMy4zODkgMTcuMTY2IDEuNTY0IDI0aDkuMDA4eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTIyLjQzNiAwLTExLjkxIDcuNzczLTEuMTc0IDQuMjc2IDYuNjI1LTQuMjk3TDExLjY1IDI0aDQuMzkxek0xNC4yNiAxMC4wOTggMy4zODkgMTcuMTY2IDEuNTY0IDI0aDkuMDA4eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjIuNDM2IDAtMTEuOTEgNy43NzMtMS4xNzQgNC4yNzYgNi42MjUtNC4yOTdMMTEuNjUgMjRoNC4zOTF6TTE0LjI2IDEwLjA5OCAzLjM4OSAxNy4xNjYgMS41NjQgMjRoOS4wMDh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type RazorpayLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Razorpay, brand colour #0C2451. */
export function RazorpayLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Razorpay", style, ...props }: RazorpayLogoProps) {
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

export default RazorpayLogo;
