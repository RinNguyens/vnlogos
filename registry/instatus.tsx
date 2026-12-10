// Instatus logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0ZWUzYzIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE2Ljk5NCAyMS4wMjhhOS42NSA5LjY1IDAgMCAwIDUuMDU2LTkuNTY0IDM3IDM3IDAgMCAwLTMuODcgMy42OWMtMi4wNjYgMi4yNy0zLjc0OCA0LjY1Ny00Ljk5NiA2Ljk4M2E5LjYgOS42IDAgMCAwIDMuODEtMS4xMDlNMy42IDE4LjQ2NWMtMS4zNCAxLjgyLTIuMzc3IDQuNS0xLjMwMyA1LjMwNyAxLjUxNSAxLjE0IDguNDA0LTIuMDEzIDEzLjkwOC04LjgwNVMyMy41MyAxLjE3IDIxLjA4NC4wOTRjLTEuMTI5LS40OTctMy40ODYgMS4wODMtNC44NCAyLjM5NGwuNTg1LjMxNGMxLjMzMi0uODUyIDMuNTUyLTEuNzMzIDEuNDk5IDEuOTc2bC0uMDMuMDUzQTkuNjUgOS42NSAwIDAgMCA3LjkyIDRjLTQuNzAzIDIuNTA2LTYuNDg0IDguMzUtMy45NzggMTMuMDUyYTkuNiA5LjYgMCAwIDAgMi4yNjYgMi44MTZjLTMuNTU5IDIuNzUtMi42OS4zNi0yLjE5My0uODE2eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuOTk0IDIxLjAyOGE5LjY1IDkuNjUgMCAwIDAgNS4wNTYtOS41NjQgMzcgMzcgMCAwIDAtMy44NyAzLjY5Yy0yLjA2NiAyLjI3LTMuNzQ4IDQuNjU3LTQuOTk2IDYuOTgzYTkuNiA5LjYgMCAwIDAgMy44MS0xLjEwOU0zLjYgMTguNDY1Yy0xLjM0IDEuODItMi4zNzcgNC41LTEuMzAzIDUuMzA3IDEuNTE1IDEuMTQgOC40MDQtMi4wMTMgMTMuOTA4LTguODA1UzIzLjUzIDEuMTcgMjEuMDg0LjA5NGMtMS4xMjktLjQ5Ny0zLjQ4NiAxLjA4My00Ljg0IDIuMzk0bC41ODUuMzE0YzEuMzMyLS44NTIgMy41NTItMS43MzMgMS40OTkgMS45NzZsLS4wMy4wNTNBOS42NSA5LjY1IDAgMCAwIDcuOTIgNGMtNC43MDMgMi41MDYtNi40ODQgOC4zNS0zLjk3OCAxMy4wNTJhOS42IDkuNiAwIDAgMCAyLjI2NiAyLjgxNmMtMy41NTkgMi43NS0yLjY5LjM2LTIuMTkzLS44MTZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type InstatusLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Instatus, brand colour #4EE3C2. */
export function InstatusLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Instatus", style, ...props }: InstatusLogoProps) {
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

export default InstatusLogo;
