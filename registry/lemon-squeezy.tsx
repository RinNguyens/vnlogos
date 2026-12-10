// Lemon Squeezy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmMyMzMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTcuNDkyIDEwLjgzNSAyLjM3NC02LjUxMWEzLjE1IDMuMTUgMCAwIDAtLjA2NS0yLjM0MkM5LjAzMS4xODMgNi45NDMtLjM5OCA1LjI5My4yNjVjLTEuNjUuNjY0LTIuNTgzIDIuMTctMS43ODEgNC4wNGwyLjgyIDYuNTYxYy4yMTkuNTEuOTcuNDkgMS4xNi0uMDNtMS42OCAxLjA5NyA2LjUzMy0yLjc3NmMyLjE3LS45MjIgMi43MjItMy42OSAxLjAyMi01LjI5bC0uMDY4LS4wNjNjLTEuNjY3LTEuNTQ3LTQuNDIyLTEuMDAyLTUuMzcgMS4wMzZsLTIuOTMyIDYuMjk1Yy0uMjM0LjUwMy4yOTUgMS4wMi44MTYuNzk4bS4zNzIuODcgNi42NDYtMi41MTJjMi4yMDgtLjgzNSA0LjYyLjc0NSA0LjU4OSAzLjA0bC0uMDAzLjA5Yy0uMDQ4IDIuMjM2LTIuMzkzIDMuNzM3LTQuNTUzIDIuOTQ3bC02LjY3Mi0yLjQ0MmEuNTk1LjU5NSAwIDAgMS0uMDA2LTEuMTIzTTkuMTYgMTQuNzNsNi40MzcgMi45NzZhMy4zIDMuMyAwIDAgMSAxLjY2NiAxLjdjLjc2OSAxLjgtLjI4MyAzLjYzOS0xLjkzMyA0LjMtMS42NS42NjMtMy40MS4yMzYtNC4yMS0xLjYzNWwtMi44MDItNi41N2MtLjIxNy0uNTA4LjMyOC0xLjAwOC44NDItLjc3MSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtNy40OTIgMTAuODM1IDIuMzc0LTYuNTExYTMuMTUgMy4xNSAwIDAgMC0uMDY1LTIuMzQyQzkuMDMxLjE4MyA2Ljk0My0uMzk4IDUuMjkzLjI2NWMtMS42NS42NjQtMi41ODMgMi4xNy0xLjc4MSA0LjA0bDIuODIgNi41NjFjLjIxOS41MS45Ny40OSAxLjE2LS4wM20xLjY4IDEuMDk3IDYuNTMzLTIuNzc2YzIuMTctLjkyMiAyLjcyMi0zLjY5IDEuMDIyLTUuMjlsLS4wNjgtLjA2M2MtMS42NjctMS41NDctNC40MjItMS4wMDItNS4zNyAxLjAzNmwtMi45MzIgNi4yOTVjLS4yMzQuNTAzLjI5NSAxLjAyLjgxNi43OThtLjM3Mi44NyA2LjY0Ni0yLjUxMmMyLjIwOC0uODM1IDQuNjIuNzQ1IDQuNTg5IDMuMDRsLS4wMDMuMDljLS4wNDggMi4yMzYtMi4zOTMgMy43MzctNC41NTMgMi45NDdsLTYuNjcyLTIuNDQyYS41OTUuNTk1IDAgMCAxLS4wMDYtMS4xMjNNOS4xNiAxNC43M2w2LjQzNyAyLjk3NmEzLjMgMy4zIDAgMCAxIDEuNjY2IDEuN2MuNzY5IDEuOC0uMjgzIDMuNjM5LTEuOTMzIDQuMy0xLjY1LjY2My0zLjQxLjIzNi00LjIxLTEuNjM1bC0yLjgwMi02LjU3Yy0uMjE3LS41MDguMzI4LTEuMDA4Ljg0Mi0uNzcxIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type LemonSqueezyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Lemon Squeezy, brand colour #FFC233. */
export function LemonSqueezyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Lemon Squeezy", style, ...props }: LemonSqueezyLogoProps) {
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

export default LemonSqueezyLogo;
