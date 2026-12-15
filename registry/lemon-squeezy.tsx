// Lemon Squeezy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmMyMzMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTcuNDkyIDEwLjgzNSAyLjM3NC02LjUxMWEzLjE1IDMuMTUgMCAwIDAtLjA2NS0yLjM0MkM5LjAzMS4xODMgNi45NDMtLjM5OCA1LjI5My4yNjVjLTEuNjUuNjY0LTIuNTgzIDIuMTctMS43ODEgNC4wNGwyLjgyIDYuNTYxYy4yMTkuNTEuOTcuNDkgMS4xNi0uMDNtMS42OCAxLjA5NyA2LjUzMy0yLjc3NmMyLjE3LS45MjIgMi43MjItMy42OSAxLjAyMi01LjI5bC0uMDY4LS4wNjNjLTEuNjY3LTEuNTQ3LTQuNDIyLTEuMDAyLTUuMzcgMS4wMzZsLTIuOTMyIDYuMjk1Yy0uMjM0LjUwMy4yOTUgMS4wMi44MTYuNzk4bS4zNzIuODcgNi42NDYtMi41MTJjMi4yMDgtLjgzNSA0LjYyLjc0NSA0LjU4OSAzLjA0bC0uMDAzLjA5Yy0uMDQ4IDIuMjM2LTIuMzkzIDMuNzM3LTQuNTUzIDIuOTQ3bC02LjY3Mi0yLjQ0MmEuNTk1LjU5NSAwIDAgMS0uMDA2LTEuMTIzTTkuMTYgMTQuNzNsNi40MzcgMi45NzZhMy4zIDMuMyAwIDAgMSAxLjY2NiAxLjdjLjc2OSAxLjgtLjI4MyAzLjYzOS0xLjkzMyA0LjMtMS42NS42NjMtMy40MS4yMzYtNC4yMS0xLjYzNWwtMi44MDItNi41N2MtLjIxNy0uNTA4LjMyOC0xLjAwOC44NDItLjc3MSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtNy41IDEwLjg0IDIuMzctNi41MmEzLjIgMy4yIDAgMCAwLS4wNy0yLjM0QzkuMDMuMTggNi45NC0uNCA1LjMuMjcgMy42My45MyAyLjcgMi40NCAzLjUgNC4zbDIuODIgNi41NmMuMjIuNS45Ny40OSAxLjE2LS4wM20xLjY4IDEuMSA2LjU0LTIuNzhhMy4yIDMuMiAwIDAgMCAxLjAyLTUuM2wtLjA3LS4wNmEzLjQgMy40IDAgMCAwLTUuMzcgMS4wNGwtMi45MyA2LjNjLS4yNC41LjMgMS4wMS44MS44bS4zNy44NiA2LjY1LTIuNWMyLjItLjg0IDQuNjIuNzQgNC41OSAzLjAzdi4xYy0uMDUgMi4yMy0yLjQgMy43My00LjU2IDIuOTRsLTYuNjctMi40NGEuNi42IDAgMCAxIDAtMS4xM20tLjM5IDEuOTMgNi40NCAyLjk4YTMuMyAzLjMgMCAwIDEgMS42NiAxLjdjLjc3IDEuOC0uMjggMy42My0xLjkzIDQuM3MtMy40MS4yMy00LjIxLTEuNjRsLTIuOC02LjU3Yy0uMjItLjUuMzMtMSAuODQtLjc3Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
