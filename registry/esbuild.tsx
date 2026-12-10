// esbuild logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGNpcmNsZSBjeD0iMTI4IiBjeT0iMTI4IiByPSIxMjgiIGZpbGw9IiNmZmNmMDAiLz48cGF0aCBmaWxsPSIjMTkxOTE5IiBkPSJNNjkuMjg1IDU4LjcxNSAxMzguNTcxIDEyOGwtNjkuMjg2IDY5LjI4NS0xNi45Ny0xNi45N0wxMDQuNjI5IDEyOCA1Mi4zMTUgNzUuNjg1em03Ni44IDBMMjE1LjM3MSAxMjhsLTY5LjI4NiA2OS4yODUtMTYuOTctMTYuOTdMMTgxLjQyOSAxMjhsLTUyLjMxNC01Mi4zMTV6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGNpcmNsZSBjeD0iMTI4IiBjeT0iMTI4IiByPSIxMjgiIGZpbGw9IiNmZmNmMDAiLz48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNNjkuMjg1IDU4LjcxNSAxMzguNTcxIDEyOGwtNjkuMjg2IDY5LjI4NS0xNi45Ny0xNi45N0wxMDQuNjI5IDEyOCA1Mi4zMTUgNzUuNjg1em03Ni44IDBMMjE1LjM3MSAxMjhsLTY5LjI4NiA2OS4yODUtMTYuOTctMTYuOTdMMTgxLjQyOSAxMjhsLTUyLjMxNC01Mi4zMTV6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEExMiAxMiAwIDAgMCAwIDEyYTEyIDEyIDAgMCAwIDEyIDEyIDEyIDEyIDAgMCAwIDEyLTEyQTEyIDEyIDAgMCAwIDEyIDBNNi43MTggNS4yODIgMTMuNDM2IDEybC02LjcxOCA2LjcxOC0yLjAzNi0yLjAzNkw5LjM2NCAxMiA0LjY4MiA3LjMxOHptNy4yIDBMMjAuNjM2IDEybC02LjcxOCA2LjcxOC0yLjAzNi0yLjAzNkwxNi41NjQgMTJsLTQuNjgyLTQuNjgyeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type EsbuildLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** esbuild, brand colour #FFCF00. */
export function EsbuildLogo({ size = 48, variant = "icon", color = "currentColor", alt = "esbuild", style, ...props }: EsbuildLogoProps) {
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

export default EsbuildLogo;
