// Express logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwYTBhMGEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjI2IDE2LjY3aDEuMTVsNi45Ny05LjMzaC0xLjE2em05Ljc4IDEuNDQtNC4zMy01LjctLjU2Ljc0IDQuODcgNi42OEguOTVWNC4xN2g5LjVsNS4wMyA2LjcuNTctLjc3LTQuMzctNS45My0uNzItLjk0SDB2MTcuNTRoMjR6TTEwLjkyIDguN2E0IDQgMCAwIDAtMS4zLTEuMTlxLS44LS40NS0xLjkxLS40NS0xLjEyIDAtMS45LjQzYTQgNCAwIDAgMC0xLjMyIDEuMTIgNSA1IDAgMCAwLS43NSAxLjU4IDcgNyAwIDAgMCAwIDMuN3EuMjMuODUuNzUgMS41N2EzLjUgMy41IDAgMCAwIDEuMzEgMS4wNnEuOC40IDEuOS40IDEuNzggMCAyLjc1LS44OC45Ni0uODYgMS4zMy0yLjQ1aC0xLjE0cS0uMjcgMS4wOC0uOTggMS43My0uNy42NS0xLjk1LjY1LS44MSAwLTEuNC0uMzRhMyAzIDAgMCAxLS45NS0uODcgNCA0IDAgMCAxLS41NS0xLjE4IDUgNSAwIDAgMS0uMTctMS4xNGwtLjAyLS4yOGE1IDUgMCAwIDEgLjAyLS44M3EuMDgtLjYzLjMtMS4yMmE0IDQgMCAwIDEgLjYtMS4wNyAzIDMgMCAwIDEgLjkyLS43NHEuNTQtLjI4IDEuMjUtLjI4LjcgMCAxLjIzLjI4LjU0LjI4LjkyLjc0dC41OSAxLjA2LjIyIDEuMjRINS42M3YuOTZoNi4xOGE3IDcgMCAwIDAtLjE4LTEuOTIgNSA1IDAgMCAwLS43MS0xLjY4Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjI2IDE2LjY3aDEuMTVsNi45Ny05LjMzaC0xLjE2em05Ljc4IDEuNDQtNC4zMy01LjctLjU2Ljc0IDQuODcgNi42OEguOTVWNC4xN2g5LjVsNS4wMyA2LjcuNTctLjc3LTQuMzctNS45My0uNzItLjk0SDB2MTcuNTRoMjR6TTEwLjkyIDguN2E0IDQgMCAwIDAtMS4zLTEuMTlxLS44LS40NS0xLjkxLS40NS0xLjEyIDAtMS45LjQzYTQgNCAwIDAgMC0xLjMyIDEuMTIgNSA1IDAgMCAwLS43NSAxLjU4IDcgNyAwIDAgMCAwIDMuN3EuMjMuODUuNzUgMS41N2EzLjUgMy41IDAgMCAwIDEuMzEgMS4wNnEuOC40IDEuOS40IDEuNzggMCAyLjc1LS44OC45Ni0uODYgMS4zMy0yLjQ1aC0xLjE0cS0uMjcgMS4wOC0uOTggMS43My0uNy42NS0xLjk1LjY1LS44MSAwLTEuNC0uMzRhMyAzIDAgMCAxLS45NS0uODcgNCA0IDAgMCAxLS41NS0xLjE4IDUgNSAwIDAgMS0uMTctMS4xNGwtLjAyLS4yOGE1IDUgMCAwIDEgLjAyLS44M3EuMDgtLjYzLjMtMS4yMmE0IDQgMCAwIDEgLjYtMS4wNyAzIDMgMCAwIDEgLjkyLS43NHEuNTQtLjI4IDEuMjUtLjI4LjcgMCAxLjIzLjI4LjU0LjI4LjkyLjc0dC41OSAxLjA2LjIyIDEuMjRINS42M3YuOTZoNi4xOGE3IDcgMCAwIDAtLjE4LTEuOTIgNSA1IDAgMCAwLS43MS0xLjY4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMjYgMTYuNjdoMS4xNWw2Ljk3LTkuMzNoLTEuMTZ6bTkuNzggMS40NC00LjMzLTUuNy0uNTYuNzQgNC44NyA2LjY4SC45NVY0LjE3aDkuNWw1LjAzIDYuNy41Ny0uNzctNC4zNy01LjkzLS43Mi0uOTRIMHYxNy41NGgyNHpNMTAuOTIgOC43YTQgNCAwIDAgMC0xLjMtMS4xOXEtLjgtLjQ1LTEuOTEtLjQ1LTEuMTIgMC0xLjkuNDNhNCA0IDAgMCAwLTEuMzIgMS4xMiA1IDUgMCAwIDAtLjc1IDEuNTggNyA3IDAgMCAwIDAgMy43cS4yMy44NS43NSAxLjU3YTMuNSAzLjUgMCAwIDAgMS4zMSAxLjA2cS44LjQgMS45LjQgMS43OCAwIDIuNzUtLjg4Ljk2LS44NiAxLjMzLTIuNDVoLTEuMTRxLS4yNyAxLjA4LS45OCAxLjczLS43LjY1LTEuOTUuNjUtLjgxIDAtMS40LS4zNGEzIDMgMCAwIDEtLjk1LS44NyA0IDQgMCAwIDEtLjU1LTEuMTggNSA1IDAgMCAxLS4xNy0xLjE0bC0uMDItLjI4YTUgNSAwIDAgMSAuMDItLjgzcS4wOC0uNjMuMy0xLjIyYTQgNCAwIDAgMSAuNi0xLjA3IDMgMyAwIDAgMSAuOTItLjc0cS41NC0uMjggMS4yNS0uMjguNyAwIDEuMjMuMjguNTQuMjguOTIuNzR0LjU5IDEuMDYuMjIgMS4yNEg1LjYzdi45Nmg2LjE4YTcgNyAwIDAgMC0uMTgtMS45MiA1IDUgMCAwIDAtLjcxLTEuNjgiLz48L3N2Zz4K\") center / contain no-repeat";

export type ExpressLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Express, brand colour #0A0A0A. */
export function ExpressLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Express", style, ...props }: ExpressLogoProps) {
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

export default ExpressLogo;
