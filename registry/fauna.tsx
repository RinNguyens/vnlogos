// Fauna logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MCI+PHRpdGxlPmZhdW5hPC90aXRsZT48cGF0aCBmaWxsPSIjM2ExYWI2IiBkPSJNMTk4LjkgNjAuOWMtMTcuNiA2LTI2IDE2LjctMzEuOCAzMy40YTMwIDMwIDAgMCAxLTkuNCAxMi44bDE0LjQgMTUuNy00NS44LTMyLjdMMCAwczkuMSA2MC41IDEyLjMgODIuN2MyLjIgMTUuNyA2IDIyLjcgMTguMSAyOS45bDQuOSAyLjZMNTYgMTI2LjVsLTEyLjQtNi42IDU3LjEgMzEuOC0uMyAxTDM5IDEyMy40bDEyLjMgNDNjMi44IDEwLjUgNi4xIDE0LjMgMTYgMThsMTguNCA2LjkgMTEuMy00LjYtMTQuNCA5LjgtNzIgOTMuNWM0Ny44LTQ1LjUgODguNC02MS42IDExOC03NC44IDM4LTE2LjggNjAuNy0yNy41IDc1LjYtNjYuMUMyMTQuOCAxMjIgMjIzIDg3LjQgMjMzLjYgNzRMMjU2IDQ0LjdzLTQ2LjQgMTIuNS01Ny4xIDE2LjIiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MCI+PHRpdGxlPmZhdW5hPC90aXRsZT48cGF0aCBmaWxsPSIjNjc0N2U1IiBkPSJNMTk4LjkgNjAuOWMtMTcuNiA2LTI2IDE2LjctMzEuOCAzMy40YTMwIDMwIDAgMCAxLTkuNCAxMi44bDE0LjQgMTUuNy00NS44LTMyLjdMMCAwczkuMSA2MC41IDEyLjMgODIuN2MyLjIgMTUuNyA2IDIyLjcgMTguMSAyOS45bDQuOSAyLjZMNTYgMTI2LjVsLTEyLjQtNi42IDU3LjEgMzEuOC0uMyAxTDM5IDEyMy40bDEyLjMgNDNjMi44IDEwLjUgNi4xIDE0LjMgMTYgMThsMTguNCA2LjkgMTEuMy00LjYtMTQuNCA5LjgtNzIgOTMuNWM0Ny44LTQ1LjUgODguNC02MS42IDExOC03NC44IDM4LTE2LjggNjAuNy0yNy41IDc1LjYtNjYuMUMyMTQuOCAxMjIgMjIzIDg3LjQgMjMzLjYgNzRMMjU2IDQ0LjdzLTQ2LjQgMTIuNS01Ny4xIDE2LjIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuODYgNS4wM2MtMS40NS41LTIuMTUgMS4zOS0yLjYzIDIuNzctLjEyLjM3LS40My43OC0uNzcgMS4wNmwxLjE5IDEuMy0zLjc5LTIuN0wxLjQxIDBsMS4wMiA2Ljg0Yy4xOCAxLjMuNSAxLjg4IDEuNSAyLjQ3bC40LjIyIDEuNzIuOTMtMS4wMi0uNTQgNC43MiAyLjY0LS4wMy4wNy01LjA5LTIuNDEgMS4wMiAzLjU2Yy4yNC44Ny41IDEuMTggMS4zMyAxLjQ5bDEuNTIuNTcuOTQtLjM4LTEuMi44TDIuMjggMjRjMy45Ni0zLjc2IDcuMzItNS4xIDkuNzctNi4xOSAzLjE0LTEuMzggNS4wMi0yLjI3IDYuMjUtNS40Ny44OC0yLjI0IDEuNTYtNS4xMSAyLjQzLTYuMjJMMjIuNiAzLjdzLTMuODQgMS4wNC00LjczIDEuMzMiLz48L3N2Zz4K\") center / contain no-repeat";

export type FaunaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Fauna, brand colour #3A1AB6. */
export function FaunaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Fauna", style, ...props }: FaunaLogoProps) {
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

export default FaunaLogo;
