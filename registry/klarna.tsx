// Klarna logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmIzYzciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTQuNTkyIDJ2MjBIMFYyem0xMS40NiAwYzAgNC4xOTQtMS41ODMgOC4xMDUtNC40MTUgMTEuMDY4bC0uMjc4LjI4M0wxNy43MDIgMjJoLTUuNjY4bC02Ljg5My05LjQgMS43NzktMS4zMzJjMi44NTgtMi4xNCA0LjUzNS01LjM3OCA0LjYzNy04LjkyNEwxMS41NjIgMnpNMjEuNSAxN2EyLjUgMi41IDAgMSAxIDAgNSAyLjUgMi41IDAgMCAxIDAtNSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNC41OTIgMnYyMEgwVjJ6bTExLjQ2IDBjMCA0LjE5NC0xLjU4MyA4LjEwNS00LjQxNSAxMS4wNjhsLS4yNzguMjgzTDE3LjcwMiAyMmgtNS42NjhsLTYuODkzLTkuNCAxLjc3OS0xLjMzMmMyLjg1OC0yLjE0IDQuNTM1LTUuMzc4IDQuNjM3LTguOTI0TDExLjU2MiAyek0yMS41IDE3YTIuNSAyLjUgMCAxIDEgMCA1IDIuNSAyLjUgMCAwIDEgMC01Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type KlarnaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Klarna, brand colour #FFB3C7. */
export function KlarnaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Klarna", style, ...props }: KlarnaLogoProps) {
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

export default KlarnaLogo;
