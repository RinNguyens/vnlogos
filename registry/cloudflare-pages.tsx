// Cloudflare Pages logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmMzgwMjAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEwLjcxNSAxNC4zMkg1LjQ0MmwtLjY0LTEuMjAzTDEzLjY3MyAwbDEuMzk3LjU3OS0xLjc1MiA5LjExMmg1LjI0bC42NDggMS4xOTJMMTAuNzE5IDI0bC0xLjQxMi0uNTRaTTQuMDkxIDUuNDQ4YS41NzkuNTc5IDAgMSAxIDAtMS4xNTcuNTc5LjU3OSAwIDAgMSAwIDEuMTU3bTEuNTQzIDBhLjU3OS41NzkgMCAxIDEgMC0xLjE1Ny41NzkuNTc5IDAgMCAxIDAgMS4xNTdtMS41NDQgMGEuNTc5LjU3OSAwIDEgMSAwLTEuMTU3LjU3OS41NzkgMCAwIDEgMCAxLjE1N204LjY1Ny0yLjdoNS40MjRsLjc3Mi43NzF2MTYuOTc1bC0uNzcyLjc3MmgtNy4zOTJsLjM3NC0uNTc5aDYuNzc5bC40MzItLjQzMlYzLjc1OGwtLjQzMi0uNDMyaC00LjY3NmwtLjU1MiAyLjg1aC0uNTlsLjUyOS0yLjg3Ny4xMDgtLjU1MlpNMi43NCAyMS4yNjVsLS43NzItLjc3MlYzLjUxOGwuNzcyLS43NzFoNy42NzdsLS4zODYuNTc5SDIuOThsLS40MzIuNDMydjE2LjQ5NmwuNDMyLjQzMmg1LjU4NmwtLjA5Mi41Nzl6bTEuMTU3LTEuOTNoMy4yOGwtLjExNi41OGgtMy41NWwtLjE5Mi0uMTkzdi0zLjQ3M2wuNTc4IDEuMTU4em0xMy4xMTcgMCAuNTc5LjU4SDE0LjdsLjM4NS0uNTh6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTAuNzE1IDE0LjMySDUuNDQybC0uNjQtMS4yMDNMMTMuNjczIDBsMS4zOTcuNTc5LTEuNzUyIDkuMTEyaDUuMjRsLjY0OCAxLjE5MkwxMC43MTkgMjRsLTEuNDEyLS41NFpNNC4wOTEgNS40NDhhLjU3OS41NzkgMCAxIDEgMC0xLjE1Ny41NzkuNTc5IDAgMCAxIDAgMS4xNTdtMS41NDMgMGEuNTc5LjU3OSAwIDEgMSAwLTEuMTU3LjU3OS41NzkgMCAwIDEgMCAxLjE1N20xLjU0NCAwYS41NzkuNTc5IDAgMSAxIDAtMS4xNTcuNTc5LjU3OSAwIDAgMSAwIDEuMTU3bTguNjU3LTIuN2g1LjQyNGwuNzcyLjc3MXYxNi45NzVsLS43NzIuNzcyaC03LjM5MmwuMzc0LS41NzloNi43NzlsLjQzMi0uNDMyVjMuNzU4bC0uNDMyLS40MzJoLTQuNjc2bC0uNTUyIDIuODVoLS41OWwuNTI5LTIuODc3LjEwOC0uNTUyWk0yLjc0IDIxLjI2NWwtLjc3Mi0uNzcyVjMuNTE4bC43NzItLjc3MWg3LjY3N2wtLjM4Ni41NzlIMi45OGwtLjQzMi40MzJ2MTYuNDk2bC40MzIuNDMyaDUuNTg2bC0uMDkyLjU3OXptMS4xNTctMS45M2gzLjI4bC0uMTE2LjU4aC0zLjU1bC0uMTkyLS4xOTN2LTMuNDczbC41NzggMS4xNTh6bTEzLjExNyAwIC41NzkuNThIMTQuN2wuMzg1LS41OHoiLz48L3N2Zz4K\") center / contain no-repeat";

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
