// PlayStation logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDcwZDEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTguOTg0IDIuNTk2djE3LjU0N2wzLjkxNSAxLjI2MVY2LjY4OGMwLS42OS4zMDQtMS4xNTEuNzk0LS45OTEuNjM2LjE4Ljc2LjgxNC43NiAxLjUwNXY1Ljg3NWMyLjQ0MSAxLjE5MyA0LjM2Mi0uMDAyIDQuMzYyLTMuMTUyIDAtMy4yMzctMS4xMjYtNC42NzUtNC40MzgtNS44MjctMS4zMDctLjQ0OC0zLjcyOC0xLjE4Ni01LjM5LTEuNTAyem00LjY1NiAxNi4yNDEgNi4yOTYtMi4yNzVjLjcxNS0uMjU4LjgyNi0uNjI1LjI0Ni0uODE4LS41ODYtLjE5Mi0xLjYzNy0uMTM5LTIuMzU3LjEyM2wtNC4yMDUgMS41VjE0Ljk4bC4yNC0uMDg1czEuMjAxLS40MiAyLjkxMy0uNjE1YzEuNjk2LS4xOCAzLjc4NS4wMyA1LjQzNy42NjEgMS44NDguNjAxIDIuMDQgMS40NzIgMS41NzYgMi4wNzItLjQ2NS42LTEuNjIyIDEuMDM2LTEuNjIyIDEuMDM2bC04LjU0NCAzLjEwN1YxOC44NnpNMS44MDcgMTguNmMtMS45LS41NDUtMi4yMTQtMS42NjgtMS4zNTItMi4zMi44MDEtLjU4NiAyLjE2LTEuMDUyIDIuMTYtMS4wNTJsNS42MTUtMi4wMTN2Mi4zMTNMNC4yMDUgMTdjLS43MDUuMjcxLS44MjUuNjMyLS4yMzkuODI2LjU4Ni4xOTUgMS42MzcuMTUgMi4zNDMtLjEyTDguMjQ3IDE3djIuMDc0Yy0uMTIuMDMtLjI1Ni4wNDQtLjM5LjA3My0xLjkzOS4zMzEtMy45OTYuMTk2LTYuMDM4LS40Nzl6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC45ODQgMi41OTZ2MTcuNTQ3bDMuOTE1IDEuMjYxVjYuNjg4YzAtLjY5LjMwNC0xLjE1MS43OTQtLjk5MS42MzYuMTguNzYuODE0Ljc2IDEuNTA1djUuODc1YzIuNDQxIDEuMTkzIDQuMzYyLS4wMDIgNC4zNjItMy4xNTIgMC0zLjIzNy0xLjEyNi00LjY3NS00LjQzOC01LjgyNy0xLjMwNy0uNDQ4LTMuNzI4LTEuMTg2LTUuMzktMS41MDJ6bTQuNjU2IDE2LjI0MSA2LjI5Ni0yLjI3NWMuNzE1LS4yNTguODI2LS42MjUuMjQ2LS44MTgtLjU4Ni0uMTkyLTEuNjM3LS4xMzktMi4zNTcuMTIzbC00LjIwNSAxLjVWMTQuOThsLjI0LS4wODVzMS4yMDEtLjQyIDIuOTEzLS42MTVjMS42OTYtLjE4IDMuNzg1LjAzIDUuNDM3LjY2MSAxLjg0OC42MDEgMi4wNCAxLjQ3MiAxLjU3NiAyLjA3Mi0uNDY1LjYtMS42MjIgMS4wMzYtMS42MjIgMS4wMzZsLTguNTQ0IDMuMTA3VjE4Ljg2ek0xLjgwNyAxOC42Yy0xLjktLjU0NS0yLjIxNC0xLjY2OC0xLjM1Mi0yLjMyLjgwMS0uNTg2IDIuMTYtMS4wNTIgMi4xNi0xLjA1Mmw1LjYxNS0yLjAxM3YyLjMxM0w0LjIwNSAxN2MtLjcwNS4yNzEtLjgyNS42MzItLjIzOS44MjYuNTg2LjE5NSAxLjYzNy4xNSAyLjM0My0uMTJMOC4yNDcgMTd2Mi4wNzRjLS4xMi4wMy0uMjU2LjA0NC0uMzkuMDczLTEuOTM5LjMzMS0zLjk5Ni4xOTYtNi4wMzgtLjQ3OXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type PlaystationLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** PlayStation, brand colour #0070D1. */
export function PlaystationLogo({ size = 48, variant = "icon", color = "currentColor", alt = "PlayStation", style, ...props }: PlaystationLogoProps) {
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

export default PlaystationLogo;
