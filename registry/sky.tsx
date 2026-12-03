// Sky logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDcyYzkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTcuMzg3IDEzLjY1NmMwIDEuNDIzLS45MzMgMi40NTQtMi44MjMgMi42NzUtMS4zNS4xNDctMy4zMzctLjAyNS00LjI5NC0uMTQ4LS4wMjUtLjE0Ny0uMDc0LS4zNDMtLjA3NC0uNDkgMC0xLjI1Mi42NjMtMS41MjIgMS4zLTEuNTIyLjY2NCAwIDEuNjk0LjEyMyAyLjQ1NS4xMjMuODM0IDAgMS4xMDQtLjI5NSAxLjEwNC0uNTY1IDAtLjM2OC0uMzQzLS41MTUtMS4wMDYtLjYzOGwtMS43NjctLjM0M0MuNzg1IDEyLjQ1MyAwIDExLjQyMyAwIDEwLjM0M2MwLTEuMzI1LjkzMy0yLjQ1NCAyLjc5OC0yLjY1IDEuMzk4LS4xNDggMy4xMTYuMDI0IDQuMDQ5LjEyMi4wMjQuMTcyLjA0OS4zMi4wNDkuNDkxIDAgMS4yNTItLjY2MyAxLjUyMi0xLjI3NiAxLjUyMi0uNDkxIDAtMS4yMjctLjA5OS0yLjA4Ni0uMDk5LS44ODQgMC0xLjIyNy4yNDYtMS4yMjcuNTQgMCAuMzIuMzQzLjQ0Mi44ODMuNTRsMS43MTguMzJjMS43NDIuMjk0IDIuNDc5IDEuMyAyLjQ3OSAyLjUyN20zLjA5MiAxLjUyMWMwIC43NjEtLjI5NSAxLjIwMy0xLjc5MiAxLjIwMy0uMTk2IDAtLjM2OC0uMDI1LS41NC0uMDVWNi4yMmMwLS43Ni4yNy0xLjU3IDEuNzY3LTEuNTcuMTk2IDAgLjM5My4wMjQuNTY1LjA0OXptNi4wODUgMy45MjdjLjE5Ny4wOTguNTkuMjIgMS4xMDUuMjQ1Ljg1OS4wMjUgMS4zMjUtLjMxOSAxLjY5My0xLjA4TDI0IDcuOTEzYTIuNSAyLjUgMCAwIDAtLjk1Ny0uMjJjLS41ODkgMC0xLjM5OS4xMjItMS45MTQgMS4zMjVsLTEuNDk3IDMuNTM0LTIuOTQ1LTQuODFjLS4xOTYtLjA1LS42NjItLjE0OC0xLjAwNi0uMTQ4LTEuMDMgMC0xLjYyLjM5My0yLjIzMyAxLjAzMWwtMi44NzEgMy4xNDEgMi4zMDYgMy42MzJjLjQxOC42NjMuOTgyIDEuMDA2IDEuODkgMS4wMDYuNTg5IDAgMS4xMDQtLjE0NyAxLjMyNS0uMjQ1bC0yLjc3My00LjE5NiAxLjk2My0yLjA4NiAzLjI0IDUuMDhaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNy4zODcgMTMuNjU2YzAgMS40MjMtLjkzMyAyLjQ1NC0yLjgyMyAyLjY3NS0xLjM1LjE0Ny0zLjMzNy0uMDI1LTQuMjk0LS4xNDgtLjAyNS0uMTQ3LS4wNzQtLjM0My0uMDc0LS40OSAwLTEuMjUyLjY2My0xLjUyMiAxLjMtMS41MjIuNjY0IDAgMS42OTQuMTIzIDIuNDU1LjEyMy44MzQgMCAxLjEwNC0uMjk1IDEuMTA0LS41NjUgMC0uMzY4LS4zNDMtLjUxNS0xLjAwNi0uNjM4bC0xLjc2Ny0uMzQzQy43ODUgMTIuNDUzIDAgMTEuNDIzIDAgMTAuMzQzYzAtMS4zMjUuOTMzLTIuNDU0IDIuNzk4LTIuNjUgMS4zOTgtLjE0OCAzLjExNi4wMjQgNC4wNDkuMTIyLjAyNC4xNzIuMDQ5LjMyLjA0OS40OTEgMCAxLjI1Mi0uNjYzIDEuNTIyLTEuMjc2IDEuNTIyLS40OTEgMC0xLjIyNy0uMDk5LTIuMDg2LS4wOTktLjg4NCAwLTEuMjI3LjI0Ni0xLjIyNy41NCAwIC4zMi4zNDMuNDQyLjg4My41NGwxLjcxOC4zMmMxLjc0Mi4yOTQgMi40NzkgMS4zIDIuNDc5IDIuNTI3bTMuMDkyIDEuNTIxYzAgLjc2MS0uMjk1IDEuMjAzLTEuNzkyIDEuMjAzLS4xOTYgMC0uMzY4LS4wMjUtLjU0LS4wNVY2LjIyYzAtLjc2LjI3LTEuNTcgMS43NjctMS41Ny4xOTYgMCAuMzkzLjAyNC41NjUuMDQ5em02LjA4NSAzLjkyN2MuMTk3LjA5OC41OS4yMiAxLjEwNS4yNDUuODU5LjAyNSAxLjMyNS0uMzE5IDEuNjkzLTEuMDhMMjQgNy45MTNhMi41IDIuNSAwIDAgMC0uOTU3LS4yMmMtLjU4OSAwLTEuMzk5LjEyMi0xLjkxNCAxLjMyNWwtMS40OTcgMy41MzQtMi45NDUtNC44MWMtLjE5Ni0uMDUtLjY2Mi0uMTQ4LTEuMDA2LS4xNDgtMS4wMyAwLTEuNjIuMzkzLTIuMjMzIDEuMDMxbC0yLjg3MSAzLjE0MSAyLjMwNiAzLjYzMmMuNDE4LjY2My45ODIgMS4wMDYgMS44OSAxLjAwNi41ODkgMCAxLjEwNC0uMTQ3IDEuMzI1LS4yNDVsLTIuNzczLTQuMTk2IDEuOTYzLTIuMDg2IDMuMjQgNS4wOFoiLz48L3N2Zz4K\") center / contain no-repeat";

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
