// Matcha Meta logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAuNSAyMS45NTQgMjIiPjxwYXRoIGZpbGw9IiMxODE2MUYiIGQ9Ik0xNi4yMTEgMy4wNTNhLjE3My4xNzMgMCAwIDEtLjIyNi4wOGMtMS4yNjMtLjU3NS0yLjgtLjc3LTMuODA4LS43Ny0zLjYyOSAwLTcuMjU4IDEuNzczLTcuMjU4IDQuNjg4IDAgMS41NjMgMS4xNyAyLjg4NiAyLjg4IDIuODg2IDEuODg4IDAgMy4yOTgtMS4zODIgNC40MzctMi42NDUgMS4wMi0xLjE0MiAyLjIyLTIuNDA0IDMuOTMtMi40MDQgMS44NTkgMCAzLjIwOCAxLjM4MiAzLjIwOCAzLjI0NiAwIDIuOTQ1LTMuNTQgNi4yNTItOC40MjggNi4yNTJTMi41MiAxMS43NyAyLjUyIDguMTM0YzAtMy4zOTYgNC4wMTgtNi40NjIgOC40MjctNi40NjIgMi4yNSAwIDMuOTQ0LjQ3MyA1LjE5MSAxLjE1YS4xNzUuMTc1IDAgMCAxIC4wNzMuMjMyek0xMC45NDcuNUM0LjkyLjUgMCA1LjQzIDAgMTEuNDcgMCAxNy41MTMgNC45MTkgMjIuNSAxMC45NDcgMjIuNWM2LjAyOSAwIDExLjAwNy00LjkyOCAxMS4wMDctMTEuMDMgMC02LjEtNC45Mi0xMC45Ny0xMS4wMDctMTAuOTciLz48L3N2Zz4=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAuNSAyMS45NTQgMjIiPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTE2LjIxMSAzLjA1M2EuMTczLjE3MyAwIDAgMS0uMjI2LjA4Yy0xLjI2My0uNTc1LTIuOC0uNzctMy44MDgtLjc3LTMuNjI5IDAtNy4yNTggMS43NzMtNy4yNTggNC42ODggMCAxLjU2MyAxLjE3IDIuODg2IDIuODggMi44ODYgMS44ODggMCAzLjI5OC0xLjM4MiA0LjQzNy0yLjY0NSAxLjAyLTEuMTQyIDIuMjItMi40MDQgMy45My0yLjQwNCAxLjg1OSAwIDMuMjA4IDEuMzgyIDMuMjA4IDMuMjQ2IDAgMi45NDUtMy41NCA2LjI1Mi04LjQyOCA2LjI1MlMyLjUyIDExLjc3IDIuNTIgOC4xMzRjMC0zLjM5NiA0LjAxOC02LjQ2MiA4LjQyNy02LjQ2MiAyLjI1IDAgMy45NDQuNDczIDUuMTkxIDEuMTVhLjE3NS4xNzUgMCAwIDEgLjA3My4yMzJ6TTEwLjk0Ny41QzQuOTIuNSAwIDUuNDMgMCAxMS40NyAwIDE3LjUxMyA0LjkxOSAyMi41IDEwLjk0NyAyMi41YzYuMDI5IDAgMTEuMDA3LTQuOTI4IDExLjAwNy0xMS4wMyAwLTYuMS00LjkyLTEwLjk3LTExLjAwNy0xMC45NyIvPjwvc3ZnPg==\") center / contain no-repeat";

export type MatchaMetaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Matcha Meta, brand colour #18161F. */
export function MatchaMetaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Matcha Meta", style, ...props }: MatchaMetaLogoProps) {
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

export default MatchaMetaLogo;
