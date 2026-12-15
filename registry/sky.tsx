// Sky logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDcyYzkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTcuMzkgMTMuNjZjMCAxLjQyLS45NCAyLjQ1LTIuODMgMi42N2EyMSAyMSAwIDAgMS00LjI5LS4xNWMtLjAyLS4xNC0uMDctLjM0LS4wNy0uNDkgMC0xLjI1LjY2LTEuNTIgMS4zLTEuNTIuNjYgMCAxLjY5LjEyIDIuNDUuMTIuODQgMCAxLjEtLjMgMS4xLS41NiAwLS4zNy0uMzQtLjUyLTEtLjY0bC0xLjc3LS4zNEMuNzggMTIuNDUgMCAxMS40MiAwIDEwLjM1YzAtMS4zMy45My0yLjQ2IDIuOC0yLjY2IDEuNC0uMTUgMy4xMS4wMyA0LjA1LjEycS4wNC4yNS4wNS41YzAgMS4yNS0uNjcgMS41Mi0xLjI4IDEuNTItLjUgMC0xLjIzLS4xLTIuMDktLjEtLjg4IDAtMS4yMi4yNC0xLjIyLjU0IDAgLjMyLjM0LjQ0Ljg4LjU0bDEuNzIuMzJjMS43NC4zIDIuNDggMS4zIDIuNDggMi41M20zLjA5IDEuNTJjMCAuNzYtLjMgMS4yLTEuOCAxLjJxLS4yOCAwLS41My0uMDVWNi4yMmMwLS43Ni4yNy0xLjU3IDEuNzYtMS41N3EuMyAwIC41Ny4wNXptNi4wOCAzLjkyYy4yLjEuNi4yMiAxLjEuMjUuODcuMDIgMS4zMy0uMzIgMS43LTEuMDhMMjQgNy45YTMgMyAwIDAgMC0uOTYtLjIyYy0uNTkgMC0xLjQuMTMtMS45MSAxLjMzbC0xLjUgMy41My0yLjk0LTQuOGMtLjItLjA2LS42Ny0uMTYtMS0uMTYtMS4wNCAwLTEuNjMuNC0yLjI0IDEuMDRsLTIuODcgMy4xNCAyLjMgMy42M2MuNDIuNjYuOTggMSAxLjkgMSAuNTggMCAxLjEtLjE0IDEuMzItLjI0bC0yLjc4LTQuMiAxLjk3LTIuMDggMy4yNCA1LjA4WiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNy4zOSAxMy42NmMwIDEuNDItLjk0IDIuNDUtMi44MyAyLjY3YTIxIDIxIDAgMCAxLTQuMjktLjE1Yy0uMDItLjE0LS4wNy0uMzQtLjA3LS40OSAwLTEuMjUuNjYtMS41MiAxLjMtMS41Mi42NiAwIDEuNjkuMTIgMi40NS4xMi44NCAwIDEuMS0uMyAxLjEtLjU2IDAtLjM3LS4zNC0uNTItMS0uNjRsLTEuNzctLjM0Qy43OCAxMi40NSAwIDExLjQyIDAgMTAuMzVjMC0xLjMzLjkzLTIuNDYgMi44LTIuNjYgMS40LS4xNSAzLjExLjAzIDQuMDUuMTJxLjA0LjI1LjA1LjVjMCAxLjI1LS42NyAxLjUyLTEuMjggMS41Mi0uNSAwLTEuMjMtLjEtMi4wOS0uMS0uODggMC0xLjIyLjI0LTEuMjIuNTQgMCAuMzIuMzQuNDQuODguNTRsMS43Mi4zMmMxLjc0LjMgMi40OCAxLjMgMi40OCAyLjUzbTMuMDkgMS41MmMwIC43Ni0uMyAxLjItMS44IDEuMnEtLjI4IDAtLjUzLS4wNVY2LjIyYzAtLjc2LjI3LTEuNTcgMS43Ni0xLjU3cS4zIDAgLjU3LjA1em02LjA4IDMuOTJjLjIuMS42LjIyIDEuMS4yNS44Ny4wMiAxLjMzLS4zMiAxLjctMS4wOEwyNCA3LjlhMyAzIDAgMCAwLS45Ni0uMjJjLS41OSAwLTEuNC4xMy0xLjkxIDEuMzNsLTEuNSAzLjUzLTIuOTQtNC44Yy0uMi0uMDYtLjY3LS4xNi0xLS4xNi0xLjA0IDAtMS42My40LTIuMjQgMS4wNGwtMi44NyAzLjE0IDIuMyAzLjYzYy40Mi42Ni45OCAxIDEuOSAxIC41OCAwIDEuMS0uMTQgMS4zMi0uMjRsLTIuNzgtNC4yIDEuOTctMi4wOCAzLjI0IDUuMDhaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type SkyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Sky, brand colour #0072C9. */
export function SkyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Sky", style, ...props }: SkyLogoProps) {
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

export default SkyLogo;
