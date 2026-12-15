// Cloudflare Pages logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmMzgwMjAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEwLjcxNSAxNC4zMkg1LjQ0MmwtLjY0LTEuMjAzTDEzLjY3MyAwbDEuMzk3LjU3OS0xLjc1MiA5LjExMmg1LjI0bC42NDggMS4xOTJMMTAuNzE5IDI0bC0xLjQxMi0uNTRaTTQuMDkxIDUuNDQ4YS41NzkuNTc5IDAgMSAxIDAtMS4xNTcuNTc5LjU3OSAwIDAgMSAwIDEuMTU3bTEuNTQzIDBhLjU3OS41NzkgMCAxIDEgMC0xLjE1Ny41NzkuNTc5IDAgMCAxIDAgMS4xNTdtMS41NDQgMGEuNTc5LjU3OSAwIDEgMSAwLTEuMTU3LjU3OS41NzkgMCAwIDEgMCAxLjE1N204LjY1Ny0yLjdoNS40MjRsLjc3Mi43NzF2MTYuOTc1bC0uNzcyLjc3MmgtNy4zOTJsLjM3NC0uNTc5aDYuNzc5bC40MzItLjQzMlYzLjc1OGwtLjQzMi0uNDMyaC00LjY3NmwtLjU1MiAyLjg1aC0uNTlsLjUyOS0yLjg3Ny4xMDgtLjU1MlpNMi43NCAyMS4yNjVsLS43NzItLjc3MlYzLjUxOGwuNzcyLS43NzFoNy42NzdsLS4zODYuNTc5SDIuOThsLS40MzIuNDMydjE2LjQ5NmwuNDMyLjQzMmg1LjU4NmwtLjA5Mi41Nzl6bTEuMTU3LTEuOTNoMy4yOGwtLjExNi41OGgtMy41NWwtLjE5Mi0uMTkzdi0zLjQ3M2wuNTc4IDEuMTU4em0xMy4xMTcgMCAuNTc5LjU4SDE0LjdsLjM4NS0uNTh6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTAuNzIgMTQuMzJINS40NGwtLjY0LTEuMkwxMy42NyAwbDEuNC41OC0xLjc1IDkuMTFoNS4yNGwuNjUgMS4yTDEwLjcgMjRsLTEuNC0uNTRaTTQuMDkgNS40NWEuNTguNTggMCAxIDEgMC0xLjE2LjU4LjU4IDAgMCAxIDAgMS4xNm0xLjU0IDBhLjU4LjU4IDAgMSAxIDAtMS4xNi41OC41OCAwIDAgMSAwIDEuMTZtMS41NSAwYS41OC41OCAwIDEgMSAwLTEuMTYuNTguNTggMCAwIDEgMCAxLjE2bTguNjYtMi43aDUuNDJsLjc3Ljc3djE2Ljk3bC0uNzcuNzhoLTcuNGwuMzgtLjU4aDYuNzhsLjQzLS40NFYzLjc1bC0uNDMtLjQyaC00LjY4bC0uNTUgMi44NWgtLjU5bC41My0yLjg4ek0yLjc0IDIxLjI3bC0uNzctLjc4VjMuNTJsLjc3LS43N2g3LjY4bC0uMzkuNThIMi45OGwtLjQzLjQzdjE2LjVsLjQzLjQzaDUuNTlsLS4xLjU3em0xLjE2LTEuOTNoMy4yOGwtLjEyLjU4SDMuNTFsLS4yLS4ydi0zLjQ3bC41OSAxLjE2em0xMy4xMSAwIC41OC41OEgxNC43bC4zOS0uNTl6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CloudflarePagesLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Cloudflare Pages, brand colour #F38020. */
export function CloudflarePagesLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Cloudflare Pages", style, ...props }: CloudflarePagesLogoProps) {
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

export default CloudflarePagesLogo;
