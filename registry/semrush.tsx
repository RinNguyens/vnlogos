// Semrush logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZjY0MmQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIwLjY5OCAxMS45MTFjMCAuNDQ0LS4yMjYuNTE2LS43OS41MTYtLjU5NiAwLS43MDYtLjEtLjc3LS41NTQtLjExOC0xLjE1Mi0uODk2LTIuMTMtMi4yMDEtMi4yNC0uNDE4LS4wMzQtLjUxOC0uMTktLjUxOC0uNzA2IDAtLjQ4LjA3NC0uNzA4LjQ0Ni0uNzA4IDIuMjY1LjAxIDMuODMzIDEuODMyIDMuODMzIDMuNjl6bTMuMyAwYzAtMy40NTYtMi4zMzgtNy4xMS03Ljc0LTcuMTFINS41MmMtLjIxOCAwLS4zNTQuMTEtLjM1NC4zMSAwIC4xMDkuMDgyLjIwOS4xNTYuMjYuMzg4LjMxLjk3LjY1NCAxLjczIDEuMDM2Ljc0My4zNzIgMS4zMjMuNjE2IDEuOTAzLjg1Mi4yNDYuMS4zMzYuMjA4LjMzNi4zNDQgMCAuMTktLjEzNi4zMDgtLjQuMzA4SC4zNzJjLS4yNTQgMC0uMzcyLjE2NC0uMzcyLjMyNiAwIC4xMzYuMDQ0LjI1NC4xNjIuMzcyLjY5LjcyNiAxLjc5NiAxLjU5NiAzLjQgMi42MDQgMS40NjYuOTEgMi45OCAxLjc0IDQuNTMzIDIuNDkyLjIzNi4xMS4zMDguMjM2LjMwOC4zNzItLjAwOC4xNTQtLjEyNi4yOC0uNC4yOEg0LjFjLS4yMTYgMC0uMzQ0LjEyLS4zNDQuMyAwIC4xLjA4LjIyNi4xOS4zMjYuODg4LjgwOCAyLjMxMSAxLjY4OCA0LjIwNyAyLjQ5NCAyLjUzIDEuMDggNS4wOTQgMS43MjEgNy45OCAxLjcyMSA1LjQ2NSAwIDcuODY3LTQuMDg3IDcuODY3LTcuMjg5em0tNy4xMzMgNS4xMDRjLTIuNzk0IDAtNS4xMzItMi4yNzYtNS4xMzItNS4xMTQgMC0yLjc5NCAyLjMzLTUuMDQgNS4xMzItNS4wNCAyLjg2MyAwIDUuMTExIDIuMjQgNS4xMTEgNS4wNGE1LjA4NiA1LjA4NiAwIDAgMS01LjExMSA1LjExNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuNjk4IDExLjkxMWMwIC40NDQtLjIyNi41MTYtLjc5LjUxNi0uNTk2IDAtLjcwNi0uMS0uNzctLjU1NC0uMTE4LTEuMTUyLS44OTYtMi4xMy0yLjIwMS0yLjI0LS40MTgtLjAzNC0uNTE4LS4xOS0uNTE4LS43MDYgMC0uNDguMDc0LS43MDguNDQ2LS43MDggMi4yNjUuMDEgMy44MzMgMS44MzIgMy44MzMgMy42OXptMy4zIDBjMC0zLjQ1Ni0yLjMzOC03LjExLTcuNzQtNy4xMUg1LjUyYy0uMjE4IDAtLjM1NC4xMS0uMzU0LjMxIDAgLjEwOS4wODIuMjA5LjE1Ni4yNi4zODguMzEuOTcuNjU0IDEuNzMgMS4wMzYuNzQzLjM3MiAxLjMyMy42MTYgMS45MDMuODUyLjI0Ni4xLjMzNi4yMDguMzM2LjM0NCAwIC4xOS0uMTM2LjMwOC0uNC4zMDhILjM3MmMtLjI1NCAwLS4zNzIuMTY0LS4zNzIuMzI2IDAgLjEzNi4wNDQuMjU0LjE2Mi4zNzIuNjkuNzI2IDEuNzk2IDEuNTk2IDMuNCAyLjYwNCAxLjQ2Ni45MSAyLjk4IDEuNzQgNC41MzMgMi40OTIuMjM2LjExLjMwOC4yMzYuMzA4LjM3Mi0uMDA4LjE1NC0uMTI2LjI4LS40LjI4SDQuMWMtLjIxNiAwLS4zNDQuMTItLjM0NC4zIDAgLjEuMDguMjI2LjE5LjMyNi44ODguODA4IDIuMzExIDEuNjg4IDQuMjA3IDIuNDk0IDIuNTMgMS4wOCA1LjA5NCAxLjcyMSA3Ljk4IDEuNzIxIDUuNDY1IDAgNy44NjctNC4wODcgNy44NjctNy4yODl6bS03LjEzMyA1LjEwNGMtMi43OTQgMC01LjEzMi0yLjI3Ni01LjEzMi01LjExNCAwLTIuNzk0IDIuMzMtNS4wNCA1LjEzMi01LjA0IDIuODYzIDAgNS4xMTEgMi4yNCA1LjExMSA1LjA0YTUuMDg2IDUuMDg2IDAgMCAxLTUuMTExIDUuMTE0Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type SemrushLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Semrush, brand colour #FF642D. */
export function SemrushLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Semrush", style, ...props }: SemrushLogoProps) {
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

export default SemrushLogo;
