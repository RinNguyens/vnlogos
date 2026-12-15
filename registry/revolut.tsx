// Revolut logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxOTFjMWYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIwLjkxIDYuOTZBNi45NyA2Ljk3IDAgMCAwIDEzLjk1IDBIMi40MnYzLjg2SDEzLjRhMy4xNyAzLjE3IDAgMCAxIDMuMjEgMy4wNCAzIDMgMCAwIDEtLjg5IDIuMjQgMyAzIDAgMCAxLTIuMjEuOTNIOS4yM2EuMy4zIDAgMCAwLS4yNy4yN3YzLjQzcTAgLjEuMDUuMTZMMTYuMjcgMjRoNS4zTDE0LjMgMTMuOWE3IDcgMCAwIDAgNi42MS02Ljk0TTYuOSA1LjkySDIuNDJWMjRINi45eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIwLjkxIDYuOTZBNi45NyA2Ljk3IDAgMCAwIDEzLjk1IDBIMi40MnYzLjg2SDEzLjRhMy4xNyAzLjE3IDAgMCAxIDMuMjEgMy4wNCAzIDMgMCAwIDEtLjg5IDIuMjQgMyAzIDAgMCAxLTIuMjEuOTNIOS4yM2EuMy4zIDAgMCAwLS4yNy4yN3YzLjQzcTAgLjEuMDUuMTZMMTYuMjcgMjRoNS4zTDE0LjMgMTMuOWE3IDcgMCAwIDAgNi42MS02Ljk0TTYuOSA1LjkySDIuNDJWMjRINi45eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuOTEgNi45NkE2Ljk3IDYuOTcgMCAwIDAgMTMuOTUgMEgyLjQydjMuODZIMTMuNGEzLjE3IDMuMTcgMCAwIDEgMy4yMSAzLjA0IDMgMyAwIDAgMS0uODkgMi4yNCAzIDMgMCAwIDEtMi4yMS45M0g5LjIzYS4zLjMgMCAwIDAtLjI3LjI3djMuNDNxMCAuMS4wNS4xNkwxNi4yNyAyNGg1LjNMMTQuMyAxMy45YTcgNyAwIDAgMCA2LjYxLTYuOTRNNi45IDUuOTJIMi40MlYyNEg2Ljl6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type RevolutLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Revolut, brand colour #191C1F. */
export function RevolutLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Revolut", style, ...props }: RevolutLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default RevolutLogo;
