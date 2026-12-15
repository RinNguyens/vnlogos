// Semrush logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZjY0MmQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIwLjY5OCAxMS45MTFjMCAuNDQ0LS4yMjYuNTE2LS43OS41MTYtLjU5NiAwLS43MDYtLjEtLjc3LS41NTQtLjExOC0xLjE1Mi0uODk2LTIuMTMtMi4yMDEtMi4yNC0uNDE4LS4wMzQtLjUxOC0uMTktLjUxOC0uNzA2IDAtLjQ4LjA3NC0uNzA4LjQ0Ni0uNzA4IDIuMjY1LjAxIDMuODMzIDEuODMyIDMuODMzIDMuNjl6bTMuMyAwYzAtMy40NTYtMi4zMzgtNy4xMS03Ljc0LTcuMTFINS41MmMtLjIxOCAwLS4zNTQuMTEtLjM1NC4zMSAwIC4xMDkuMDgyLjIwOS4xNTYuMjYuMzg4LjMxLjk3LjY1NCAxLjczIDEuMDM2Ljc0My4zNzIgMS4zMjMuNjE2IDEuOTAzLjg1Mi4yNDYuMS4zMzYuMjA4LjMzNi4zNDQgMCAuMTktLjEzNi4zMDgtLjQuMzA4SC4zNzJjLS4yNTQgMC0uMzcyLjE2NC0uMzcyLjMyNiAwIC4xMzYuMDQ0LjI1NC4xNjIuMzcyLjY5LjcyNiAxLjc5NiAxLjU5NiAzLjQgMi42MDQgMS40NjYuOTEgMi45OCAxLjc0IDQuNTMzIDIuNDkyLjIzNi4xMS4zMDguMjM2LjMwOC4zNzItLjAwOC4xNTQtLjEyNi4yOC0uNC4yOEg0LjFjLS4yMTYgMC0uMzQ0LjEyLS4zNDQuMyAwIC4xLjA4LjIyNi4xOS4zMjYuODg4LjgwOCAyLjMxMSAxLjY4OCA0LjIwNyAyLjQ5NCAyLjUzIDEuMDggNS4wOTQgMS43MjEgNy45OCAxLjcyMSA1LjQ2NSAwIDcuODY3LTQuMDg3IDcuODY3LTcuMjg5em0tNy4xMzMgNS4xMDRjLTIuNzk0IDAtNS4xMzItMi4yNzYtNS4xMzItNS4xMTQgMC0yLjc5NCAyLjMzLTUuMDQgNS4xMzItNS4wNCAyLjg2MyAwIDUuMTExIDIuMjQgNS4xMTEgNS4wNGE1LjA4NiA1LjA4NiAwIDAgMS01LjExMSA1LjExNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuNyAxMS45MWMwIC40NC0uMjMuNTItLjguNTItLjU5IDAtLjctLjEtLjc2LS41Ni0uMTItMS4xNS0uOS0yLjEzLTIuMi0yLjI0LS40Mi0uMDMtLjUyLS4xOS0uNTItLjcgMC0uNDguMDctLjcxLjQ0LS43MWEzLjggMy44IDAgMCAxIDMuODQgMy42OW0zLjMgMGMwLTMuNDYtMi4zNC03LjEtNy43NC03LjFINS41MnEtLjM0IDAtLjM1LjNjMCAuMTEuMDguMjEuMTUuMjZxLjU5LjQ2IDEuNzMgMS4wNGMuNzQuMzcgMS4zMi42MSAxLjkuODVxLjM2LjE0LjM0LjM0IDAgLjMtLjQuMzFILjM3Yy0uMjUgMC0uMzcuMTYtLjM3LjMzcS0uMDEuMi4xNi4zN2MuNy43MiAxLjggMS42IDMuNCAyLjZxMi4yIDEuMzYgNC41NCAyLjVjLjIzLjEuMy4yMy4zLjM3IDAgLjE1LS4xMi4yOC0uNC4yOEg0LjFxLS4zMy4wMS0uMzQuMy4wMS4xNi4xOS4zMmMuODguODEgMi4zIDEuNyA0LjIgMi41YTIwIDIwIDAgMCAwIDcuOTggMS43MmM1LjQ3IDAgNy44Ny00LjA5IDcuODctNy4zem0tNy4xMyA1LjFhNS4xNCA1LjE0IDAgMCAxLTUuMTQtNS4xIDUuMSA1LjEgMCAwIDEgNS4xNC01LjA1IDUuMDQgNS4wNCAwIDAgMSA1LjEgNS4wNCA1LjEgNS4xIDAgMCAxLTUuMSA1LjExIi8+PC9zdmc+Cg==\") center / contain no-repeat";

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
