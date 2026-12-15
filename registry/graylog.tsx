// Graylog logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPmdyYXlsb2c8L3RpdGxlPjxwYXRoIGZpbGw9IiMwM2MzZmYiIGQ9Ik0xMjggMGM3MC44IDAgMTI4IDU3LjIgMTI4IDEyOHMtNTcuMiAxMjgtMTI4IDEyOFMwIDE5OC44IDAgMTI4IDU3LjIgMCAxMjggMG0wIDQzLjZBODQgODQgMCAwIDAgNDMuNiAxMjhhODQgODQgMCAwIDAgODQuNCA4NC40IDg0IDg0IDAgMCAwIDg0LjQtODQuNEE4NCA4NCAwIDAgMCAxMjggNDMuNm0xMiAyNy4yIDIzLjQgNDhjLjUgMSAxLjYgMS42IDIuMiAxLjZoMTljNC40IDAgOC4yIDMuOCA4LjIgOC4xIDAgNC40LTMuMyA3LjctNy42IDcuN2gtMjkuNGMtMS4xIDAtMi4yLS42LTIuMi0xLjdsLTEyLTI0LjUtMjAuMSA3NC42Yy0uNiAyLjItMy44IDIuOC01IC42bC0yMy40LTQ4Yy0uNS0xLTEuNi0xLjYtMi4xLTEuNkg3MC44YTguNCA4LjQgMCAwIDEtOC4yLTguMWMwLTQuNCAzLjktOC4yIDguMi04LjJoMjkuNGMxLjEgMCAyLjIuNSAyLjIgMS42bDEyIDI0LjUgMjAuNy03NGMuNS0yLjIgMy44LTIuOCA0LjktLjYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNi45MyAxMS4zN2EuOC44IDAgMCAxIC43NS40NWguN0w5LjUgOS4xNGEuNS41IDAgMCAxIC4zLS4yN2MuMjMtLjA1LjQ3LjA4LjUxLjMybDEuMTggNS4xNyAxLjItNi45N2EuNC40IDAgMCAxIC4zMi0uMzQuNDQuNDQgMCAwIDEgLjUzLjMybDEuMjggNS4yNC42Ny0xLjk1YS41LjUgMCAwIDEgLjE3LS4yM2MuMTktLjEzLjQ3LS4wOS42LjFsLjU1LjhxLjAzLjI4LjAyLjU3bC0uMDQuNzUtLjIxLS4xNS0uNTYtLjc3LS44NSAyLjZhLjQ1LjQ1IDAgMCAxLS41Ni4yNy40LjQgMCAwIDEtLjI4LS4zbC0xLjE1LTQuNjYtMS4yMiA3LjA4YS40NS40NSAwIDAgMS0uNS4zNmMtLjE5LS4wMi0uMzEtLjE3LS4zNi0uMzZsLTEuMy02LS43IDEuN2EuNC40IDAgMCAxLS40MS4yN0g3LjY4YS45LjkgMCAwIDEtLjc1LjQzLjkuOSAwIDAgMS0uODgtLjg3LjkuOSAwIDAgMSAuODgtLjg4TTEyIC40QzE4Ljk3LjQgMjQgNS43NyAyNCAxMmMwIDYuMzUtNC43NyAxMS42LTEyIDExLjZTMCAxOC4zNSAwIDEyQy0uMDIgNS43NyA1IC40IDEyIC40TTQuMDYgMTJjMCA0LjI2IDMuNjYgOCA3LjkyIDhzNy45MS0zLjc0IDcuOTEtOGMwLTQuNi0zLjY1LTguMDQtNy45MS04LjA0QTcuOTcgNy45NyAwIDAgMCA0LjA2IDEyIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GraylogLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Graylog, brand colour #FF3633. */
export function GraylogLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Graylog", style, ...props }: GraylogLogoProps) {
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

export default GraylogLogo;
