// Gatsby logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzc0NGM5ZSIgZD0iTTEyOCAwYTEyOCAxMjggMCAxIDAgMCAyNTYgMTI4IDEyOCAwIDAgMCAwLTI1Nk0yNy41IDEyOS4zbDk5LjIgOTkuMmExMDAuNSAxMDAuNSAwIDAgMS05OS4yLTk5LjJtMTIzIDk2LjdMMzAgMTA1LjVhMTAwLjYgMTAwLjYgMCAwIDEgMTc5LjMtMzYuN2wtMTQgMTIuM2E4MiA4MiAwIDAgMC0xNDQuNSAxOUwxNTYgMjA1YTgyIDgyIDAgMCAwIDUxLjgtNTcuNEgxNjRWMTI4aDY0LjRjMCA0Ny44LTMzLjMgODcuOC03OCA5OCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjQgMCAwIDUuNCAwIDEyczUuNCAxMiAxMiAxMiAxMi01LjQgMTItMTJTMTguNiAwIDEyIDBtMCAyLjU3YTkuNSA5LjUgMCAwIDEgNy42MyAzLjg2bC0xLjI5IDEuMTFBNy45IDcuOSAwIDAgMCAxMiA0LjNhNy44IDcuOCAwIDAgMC03LjI5IDUuMTRsOS44NiA5Ljg2YzIuNDktLjg2IDQuMzctMyA0Ljk3LTUuNThoLTQuMTFWMTJoNmE5LjQ1IDkuNDUgMCAwIDEtNy4zNyA5LjE3TDIuODMgOS45NEE5LjQ1IDkuNDUgMCAwIDEgMTIgMi41N20tOS40MyA5LjYgOS4zNCA5LjI2Yy0yLjQtLjA5LTQuOC0uOTQtNi42LTIuNzRzLTIuNzQtNC4yLTIuNzQtNi41MiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GatsbyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Gatsby, brand colour #663399. */
export function GatsbyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Gatsby", style, ...props }: GatsbyLogoProps) {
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

export default GatsbyLogo;
