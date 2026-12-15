// k6 logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3ZDY0ZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTI0IDIzLjY0NkgwTDcuOTkgNi42MDNsNC44MTMgMy41MzhMMTkuMDguMzU0Wm0tOC44LTMuNjgxaC4wNTJhMi4zIDIuMyAwIDAgMCAxLjU5My0uNjQgMi4xIDIuMSAwIDAgMCAuNjg1LTEuNTc2IDEuOTEgMS45MSAwIDAgMC0uNjYtMS41MTEgMiAyIDAgMCAwLTEuMzctLjU5aC0uMDRhLjcuNyAwIDAgMC0uMTk5LjAyN2wxLjI2Ny0xLjg4My0xLjAxLS43MDUtLjQ3Ny43MDUtMS4yMiAxLjg2NGMtLjIxLjMxLS4zODYuNTgyLS40OTUuNzdxLS4xNjkuMzAxLS4yOS42MjVhMS45IDEuOSAwIDAgMC0uMTM4LjcxOSAyLjEgMi4xIDAgMCAwIC42NzYgMS41NThjLjQyMi40MTEuOTg5LjY0MSAxLjU3OC42NFptLTUuMzY1LTIuMDI3IDEuMzk4IDEuOTc4aDEuNDk2bC0xLjY0NS0yLjI5NSAxLjQ2LTIuMDI5LS45Ny0uNjcxLS40MjcuNTY1LTEuMzE0IDEuODUzdi0zLjcyNWwtMS4zMS0xLjA2OHY3LjM3aDEuMzF2LTEuOThabTUuMzY3Ljc5MmEuOTYzLjk2MyAwIDEgMSAwLTEuOTI3aC4wMDlhLjk0Ljk0IDAgMCAxIC42NzkuMjkuOS45IDAgMCAxIC4yOS42NjguOTguOTggMCAwIDEtLjk3Ny45NjdaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMjMuNjVIMEw3Ljk5IDYuNmw0LjgxIDMuNTRMMTkuMDguMzVabS04LjgtMy42OGguMDVhMi4zIDIuMyAwIDAgMCAxLjYtLjY0IDIuMSAyLjEgMCAwIDAgLjY4LTEuNTggMiAyIDAgMCAwLS42Ni0xLjUxIDIgMiAwIDAgMC0xLjM3LS42aC0uMDRsLS4yLjAzIDEuMjctMS44OC0xLjAxLS43LS40OC43LTEuMjIgMS44N3EtLjMyLjQ3LS41Ljc3LS4xNi4zLS4yOC42MmEyIDIgMCAwIDAtLjE0LjcyIDIgMiAwIDAgMCAuNjcgMS41NmMuNDMuNCAxIC42NCAxLjU4LjY0Wm0tNS4zNi0yLjAzIDEuNCAxLjk4aDEuNDlsLTEuNjUtMi4zIDEuNDYtMi4wMy0uOTctLjY3LS40Mi41Ny0xLjMyIDEuODVWMTMuNmwtMS4zLTEuMDZ2Ny4zN2gxLjN6bTUuMzYuNzlhLjk2Ljk2IDAgMSAxIDAtMS45M2guMDFhMSAxIDAgMCAxIC42OC4zIDEgMSAwIDAgMSAuMjkuNjYgMSAxIDAgMCAxLS45OC45NyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type K6LogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** k6, brand colour #7D64FF. */
export function K6Logo({ size = 48, variant = "icon", color = "currentColor", alt = "k6", style, ...props }: K6LogoProps) {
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

export default K6Logo;
