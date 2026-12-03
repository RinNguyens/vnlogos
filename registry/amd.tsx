// AMD logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNlZDFjMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTE4LjMyNCA5LjEzNyAxLjU1OSAxLjU2aDIuNTU2djIuNTU3TDI0IDE0LjgxNFY5LjEzN3pNMiA5LjUybC0yIDQuOTZoMS4zMDlsLjM3LS45ODJIMy45bC40MDguOTgyaDEuMzM4TDMuNDMyIDkuNTJ6bTQuMjA5IDB2NC45NTVoMS4yMzh2LTMuMDkybDEuMzM4IDEuNTYyaC4xODhsMS4zMzgtMS41NTZ2My4wOTFoMS4yMzhWOS41MkgxMC40N2wtMS41OTIgMS44NDVMNy4yODcgOS41MnptNi4yODMgMHY0Ljk2aDIuMDU3YzEuOTc5IDAgMi44OC0xLjA0NiAyLjg4LTIuNDcyIDAtMS4zNi0uOTM3LTIuNDg4LTIuNzQ3LTIuNDg4em0xLjIzNy45MWguNzkyYzEuMTcgMCAxLjYzLjcxMSAxLjYzIDEuNTcgMCAuNzI4LS4zNzIgMS41NzItMS42MTYgMS41NzJoLS44MDZ6bS0xMC45ODUuMjczLjc5MSAxLjkzMkgyLjAwOHptMTcuMTM3LjMwNy0xLjYwNCAxLjYwM3YyLjI1aDIuMjQ2bDEuNjA0LTEuNjA3aC0yLjI0NnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTguMzI0IDkuMTM3IDEuNTU5IDEuNTZoMi41NTZ2Mi41NTdMMjQgMTQuODE0VjkuMTM3ek0yIDkuNTJsLTIgNC45NmgxLjMwOWwuMzctLjk4MkgzLjlsLjQwOC45ODJoMS4zMzhMMy40MzIgOS41MnptNC4yMDkgMHY0Ljk1NWgxLjIzOHYtMy4wOTJsMS4zMzggMS41NjJoLjE4OGwxLjMzOC0xLjU1NnYzLjA5MWgxLjIzOFY5LjUySDEwLjQ3bC0xLjU5MiAxLjg0NUw3LjI4NyA5LjUyem02LjI4MyAwdjQuOTZoMi4wNTdjMS45NzkgMCAyLjg4LTEuMDQ2IDIuODgtMi40NzIgMC0xLjM2LS45MzctMi40ODgtMi43NDctMi40ODh6bTEuMjM3LjkxaC43OTJjMS4xNyAwIDEuNjMuNzExIDEuNjMgMS41NyAwIC43MjgtLjM3MiAxLjU3Mi0xLjYxNiAxLjU3MmgtLjgwNnptLTEwLjk4NS4yNzMuNzkxIDEuOTMySDIuMDA4em0xNy4xMzcuMzA3LTEuNjA0IDEuNjAzdjIuMjVoMi4yNDZsMS42MDQtMS42MDdoLTIuMjQ2eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AmdLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AMD, brand colour #ED1C24. */
export function AmdLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AMD", style, ...props }: AmdLogoProps) {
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

export default AmdLogo;
