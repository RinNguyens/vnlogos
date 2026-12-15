// Ruby on Rails logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNkMzAwMDEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTS43NCAxOS4zNkg5LjFzLTEuNi03LjI5IDMuNy0xMC4yNGwuMTMtLjA2YzEuMjgtLjY0IDQuOS0yLjQ0IDEwLjcgMS44NWwuMzctLjI5cy01LjUtNS40OS0xMS42My00Ljg3Yy0zLjA4LjI3LTYuODcgMy4wNy05LjA5IDYuNzhTLjc0IDE5LjM2Ljc0IDE5LjM2bTguOC0uNzhhMTEgMTEgMCAwIDEtLjEyLTEuMzNsMS4xNC40MXEuMS43NS4yNSAxLjM4em0tNy44LTQuMzItMS4yMS0uNDRjLS4yLjQ2LS40Mi45OC0uNTMgMS4yN2wxLjIyLjQ0Yy4xMy0uMzUuMzYtLjg3LjUzLTEuMjZtNy44My4zLjg1LjY3cS4wNy0uNjIuMjMtMS4yNGwtLjc3LS42YTEwIDEwIDAgMCAwLS4zMSAxLjE2bTIuMDQtMi42NS0uNS0uNzZxLjI3LS4zNy42NS0uN2wuNDcuNzFhNiA2IDAgMCAwLS42Mi43NU00LjE5IDguODlsLjc1LjY1cS0uMzguNDEtLjcyLjg0bC0uODEtLjdxLjM2LS40Ljc4LS44bTkuOCAxLjA0LS4yNC0uNzRxLjM5LS4xNy45My0uMzNsLjIzLjdhNyA3IDAgMCAwLS45Mi4zNm0zLjEyLS42NS4wNC0uNjdxLjUyLjAzIDEuMDUuMTRsLS4wNC42NmE2IDYgMCAwIDAtMS4wNS0uMTNNOC45NCA2LjM5bC0uNDctLjczLS44My40Ni40OS43NHEuNC0uMjYuODEtLjQ3bTkuMjItLjA1LjA0LS43MWMtLjEtLjA1LS4zNi0uMTgtMS4wMi0uMzdsLS4wNS43cS41Mi4xNyAxLjAzLjM4bS00LjkyLTEuMDZoLjFsLS4yLS42NHEtLjUgMC0xLjAyLjA2bC4yLjYyYTkgOSAwIDAgMSAuOTItLjA0Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjc0IDE5LjM2SDkuMXMtMS42LTcuMjkgMy43LTEwLjI0bC4xMy0uMDZjMS4yOC0uNjQgNC45LTIuNDQgMTAuNyAxLjg1bC4zNy0uMjlzLTUuNS01LjQ5LTExLjYzLTQuODdjLTMuMDguMjctNi44NyAzLjA3LTkuMDkgNi43OFMuNzQgMTkuMzYuNzQgMTkuMzZtOC44LS43OGExMSAxMSAwIDAgMS0uMTItMS4zM2wxLjE0LjQxcS4xLjc1LjI1IDEuMzh6bS03LjgtNC4zMi0xLjIxLS40NGMtLjIuNDYtLjQyLjk4LS41MyAxLjI3bDEuMjIuNDRjLjEzLS4zNS4zNi0uODcuNTMtMS4yNm03LjgzLjMuODUuNjdxLjA3LS42Mi4yMy0xLjI0bC0uNzctLjZhMTAgMTAgMCAwIDAtLjMxIDEuMTZtMi4wNC0yLjY1LS41LS43NnEuMjctLjM3LjY1LS43bC40Ny43MWE2IDYgMCAwIDAtLjYyLjc1TTQuMTkgOC44OWwuNzUuNjVxLS4zOC40MS0uNzIuODRsLS44MS0uN3EuMzYtLjQuNzgtLjhtOS44IDEuMDQtLjI0LS43NHEuMzktLjE3LjkzLS4zM2wuMjMuN2E3IDcgMCAwIDAtLjkyLjM2bTMuMTItLjY1LjA0LS42N3EuNTIuMDMgMS4wNS4xNGwtLjA0LjY2YTYgNiAwIDAgMC0xLjA1LS4xM004Ljk0IDYuMzlsLS40Ny0uNzMtLjgzLjQ2LjQ5Ljc0cS40LS4yNi44MS0uNDdtOS4yMi0uMDUuMDQtLjcxYy0uMS0uMDUtLjM2LS4xOC0xLjAyLS4zN2wtLjA1LjdxLjUyLjE3IDEuMDMuMzhtLTQuOTItMS4wNmguMWwtLjItLjY0cS0uNSAwLTEuMDIuMDZsLjIuNjJhOSA5IDAgMCAxIC45Mi0uMDQiLz48L3N2Zz4K\") center / contain no-repeat";

export type RubyOnRailsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Ruby on Rails, brand colour #D30001. */
export function RubyOnRailsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Ruby on Rails", style, ...props }: RubyOnRailsLogoProps) {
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

export default RubyOnRailsLogo;
