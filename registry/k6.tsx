// k6 logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3ZDY0ZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTI0IDIzLjY0NkgwTDcuOTkgNi42MDNsNC44MTMgMy41MzhMMTkuMDguMzU0Wm0tOC44LTMuNjgxaC4wNTJhMi4zIDIuMyAwIDAgMCAxLjU5My0uNjQgMi4xIDIuMSAwIDAgMCAuNjg1LTEuNTc2IDEuOTEgMS45MSAwIDAgMC0uNjYtMS41MTEgMiAyIDAgMCAwLTEuMzctLjU5aC0uMDRhLjcuNyAwIDAgMC0uMTk5LjAyN2wxLjI2Ny0xLjg4My0xLjAxLS43MDUtLjQ3Ny43MDUtMS4yMiAxLjg2NGMtLjIxLjMxLS4zODYuNTgyLS40OTUuNzdxLS4xNjkuMzAxLS4yOS42MjVhMS45IDEuOSAwIDAgMC0uMTM4LjcxOSAyLjEgMi4xIDAgMCAwIC42NzYgMS41NThjLjQyMi40MTEuOTg5LjY0MSAxLjU3OC42NFptLTUuMzY1LTIuMDI3IDEuMzk4IDEuOTc4aDEuNDk2bC0xLjY0NS0yLjI5NSAxLjQ2LTIuMDI5LS45Ny0uNjcxLS40MjcuNTY1LTEuMzE0IDEuODUzdi0zLjcyNWwtMS4zMS0xLjA2OHY3LjM3aDEuMzF2LTEuOThabTUuMzY3Ljc5MmEuOTYzLjk2MyAwIDEgMSAwLTEuOTI3aC4wMDlhLjk0Ljk0IDAgMCAxIC42NzkuMjkuOS45IDAgMCAxIC4yOS42NjguOTguOTggMCAwIDEtLjk3Ny45NjdaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMjMuNjQ2SDBMNy45OSA2LjYwM2w0LjgxMyAzLjUzOEwxOS4wOC4zNTRabS04LjgtMy42ODFoLjA1MmEyLjMgMi4zIDAgMCAwIDEuNTkzLS42NCAyLjEgMi4xIDAgMCAwIC42ODUtMS41NzYgMS45MSAxLjkxIDAgMCAwLS42Ni0xLjUxMSAyIDIgMCAwIDAtMS4zNy0uNTloLS4wNGEuNy43IDAgMCAwLS4xOTkuMDI3bDEuMjY3LTEuODgzLTEuMDEtLjcwNS0uNDc3LjcwNS0xLjIyIDEuODY0Yy0uMjEuMzEtLjM4Ni41ODItLjQ5NS43N3EtLjE2OS4zMDEtLjI5LjYyNWExLjkgMS45IDAgMCAwLS4xMzguNzE5IDIuMSAyLjEgMCAwIDAgLjY3NiAxLjU1OGMuNDIyLjQxMS45ODkuNjQxIDEuNTc4LjY0Wm0tNS4zNjUtMi4wMjcgMS4zOTggMS45NzhoMS40OTZsLTEuNjQ1LTIuMjk1IDEuNDYtMi4wMjktLjk3LS42NzEtLjQyNy41NjUtMS4zMTQgMS44NTN2LTMuNzI1bC0xLjMxLTEuMDY4djcuMzdoMS4zMXYtMS45OFptNS4zNjcuNzkyYS45NjMuOTYzIDAgMSAxIDAtMS45MjdoLjAwOWEuOTQuOTQgMCAwIDEgLjY3OS4yOS45LjkgMCAwIDEgLjI5LjY2OC45OC45OCAwIDAgMS0uOTc3Ljk2N1oiLz48L3N2Zz4K\") center / contain no-repeat";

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
