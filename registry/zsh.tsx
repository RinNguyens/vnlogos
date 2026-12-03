// Zsh logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmMTVhMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjQxNSA1LjAzOGEuNTguNTggMCAwIDAtLjU0My4xOTdMLjEzNSAxOC4wMjFhLjU4LjU4IDAgMCAwIC4wNzEuODE0LjU4LjU4IDAgMCAwIC44MTUtLjA3TDExLjc1NyA1Ljk3OWEuNTguNTggMCAwIDAtLjA3LS44MTUuNi42IDAgMCAwLS4yNzItLjEyNm0tOC4xMTMuMzE3YTMuMTMzIDMuMTMzIDAgMCAwLTMuMTIgMy4xMiAzLjEzIDMuMTMgMCAwIDAgMy4xMiAzLjExOUEzLjEzMyAzLjEzMyAwIDAgMCA2LjQyIDguNDc1YTMuMTMgMy4xMyAwIDAgMC0zLjExOS0zLjExOW0wIDEuODA2YTEuMyAxLjMgMCAwIDEgMS4zMTQgMS4zMTMgMS4zIDEuMyAwIDAgMS0xLjMxNCAxLjMxMkExLjMgMS4zIDAgMCAxIDEuOTkgOC40NzVhMS4zIDEuMyAwIDAgMSAxLjMxMi0xLjMxNG01LjI1MyA1LjI1M2EzLjEzIDMuMTMgMCAwIDAtMy4xMTkgMy4xMTkgMy4xMyAzLjEzIDAgMCAwIDMuMTIgMy4xMTggMy4xMzMgMy4xMzMgMCAwIDAgMy4xMTgtMy4xMiAzLjEzMyAzLjEzMyAwIDAgMC0zLjExOS0zLjExOG0wIDEuODA1YTEuMyAxLjMgMCAwIDEgMS4zMTMgMS4zMTRjMCAuNzM1LS41NzcgMS4zMTItMS4zMTIgMS4zMTJhMS4zIDEuMyAwIDAgMS0xLjMxNC0xLjMxMiAxLjMgMS4zIDAgMCAxIDEuMzEzLTEuMzE0bTcuMjAxIDMuMjc2YS41OC41OCAwIDAgMC0uNTc4LjU3OC41OC41OCAwIDAgMCAuNTc4LjU3OGg3LjY2NmEuNTguNTggMCAwIDAgLjU3OS0uNTc4LjU4LjU4IDAgMCAwLS41NzktLjU3OFoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNDE1IDUuMDM4YS41OC41OCAwIDAgMC0uNTQzLjE5N0wuMTM1IDE4LjAyMWEuNTguNTggMCAwIDAgLjA3MS44MTQuNTguNTggMCAwIDAgLjgxNS0uMDdMMTEuNzU3IDUuOTc5YS41OC41OCAwIDAgMC0uMDctLjgxNS42LjYgMCAwIDAtLjI3Mi0uMTI2bS04LjExMy4zMTdhMy4xMzMgMy4xMzMgMCAwIDAtMy4xMiAzLjEyIDMuMTMgMy4xMyAwIDAgMCAzLjEyIDMuMTE5QTMuMTMzIDMuMTMzIDAgMCAwIDYuNDIgOC40NzVhMy4xMyAzLjEzIDAgMCAwLTMuMTE5LTMuMTE5bTAgMS44MDZhMS4zIDEuMyAwIDAgMSAxLjMxNCAxLjMxMyAxLjMgMS4zIDAgMCAxLTEuMzE0IDEuMzEyQTEuMyAxLjMgMCAwIDEgMS45OSA4LjQ3NWExLjMgMS4zIDAgMCAxIDEuMzEyLTEuMzE0bTUuMjUzIDUuMjUzYTMuMTMgMy4xMyAwIDAgMC0zLjExOSAzLjExOSAzLjEzIDMuMTMgMCAwIDAgMy4xMiAzLjExOCAzLjEzMyAzLjEzMyAwIDAgMCAzLjExOC0zLjEyIDMuMTMzIDMuMTMzIDAgMCAwLTMuMTE5LTMuMTE4bTAgMS44MDVhMS4zIDEuMyAwIDAgMSAxLjMxMyAxLjMxNGMwIC43MzUtLjU3NyAxLjMxMi0xLjMxMiAxLjMxMmExLjMgMS4zIDAgMCAxLTEuMzE0LTEuMzEyIDEuMyAxLjMgMCAwIDEgMS4zMTMtMS4zMTRtNy4yMDEgMy4yNzZhLjU4LjU4IDAgMCAwLS41NzguNTc4LjU4LjU4IDAgMCAwIC41NzguNTc4aDcuNjY2YS41OC41OCAwIDAgMCAuNTc5LS41NzguNTguNTggMCAwIDAtLjU3OS0uNTc4WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ZshLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Zsh, brand colour #F15A24. */
export function ZshLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Zsh", style, ...props }: ZshLogoProps) {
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

export default ZshLogo;
