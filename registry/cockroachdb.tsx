// Cockroach Labs logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2OTMzZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE3LjY1IDE2LjE2YTEzIDEzIDAgMCAwLTQuNDgtMTMuMyAxMS42IDExLjYgMCAwIDEgNS44MS0xLjU0cTEuMTcgMCAyLjMuMjNMMjEuNi4yN0ExMyAxMyAwIDAgMCAxOC45OSAwIDEzIDEzIDAgMCAwIDEyIDIuMDMgMTMgMTMgMCAwIDAgNS4wMiAwUTMuNyAwIDIuNC4yN2wuMzIgMS4yOGExMiAxMiAwIDAgMSAyLjMtLjIzIDExLjYgMTEuNiAwIDAgMSA1LjgyIDEuNTUgMTMgMTMgMCAwIDAgLjc5IDIwLjg3bC4zOC4yNi4zNy0uMjZjMi42Mi0xLjggNC41LTQuNSA1LjI3LTcuNThtLTYuMzEgNS43QTExLjcgMTEuNyAwIDAgMSA3LjgzIDkuNTJhMTMgMTMgMCAwIDAgMi40NSAyLjk4IDMuMiAzLjIgMCAwIDEgMS4wNiAyLjM4ek0xMiAxMi4yYTEyIDEyIDAgMCAxLTIuMzQtMi4zMiAzLjIgMy4yIDAgMCAxIDAtMy45QTEyIDEyIDAgMCAxIDEyIDMuNjNRMTMuMzYgNC42NSAxNC4zOCA2YTMuMiAzLjIgMCAwIDEgMCAzLjg0QTEyIDEyIDAgMCAxIDEyIDEyLjJtLjY2IDkuNjZ2LTYuOThhMy4yIDMuMiAwIDAgMSAxLjA2LTIuMzggMTMgMTMgMCAwIDAgMi40Ni0yLjk4IDExLjcgMTEuNyAwIDAgMS0zLjUyIDEyLjM0Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuNjUgMTYuMTZhMTMgMTMgMCAwIDAtNC40OC0xMy4zIDExLjYgMTEuNiAwIDAgMSA1LjgxLTEuNTRxMS4xNyAwIDIuMy4yM0wyMS42LjI3QTEzIDEzIDAgMCAwIDE4Ljk5IDAgMTMgMTMgMCAwIDAgMTIgMi4wMyAxMyAxMyAwIDAgMCA1LjAyIDBRMy43IDAgMi40LjI3bC4zMiAxLjI4YTEyIDEyIDAgMCAxIDIuMy0uMjMgMTEuNiAxMS42IDAgMCAxIDUuODIgMS41NSAxMyAxMyAwIDAgMCAuNzkgMjAuODdsLjM4LjI2LjM3LS4yNmMyLjYyLTEuOCA0LjUtNC41IDUuMjctNy41OG0tNi4zMSA1LjdBMTEuNyAxMS43IDAgMCAxIDcuODMgOS41MmExMyAxMyAwIDAgMCAyLjQ1IDIuOTggMy4yIDMuMiAwIDAgMSAxLjA2IDIuMzh6TTEyIDEyLjJhMTIgMTIgMCAwIDEtMi4zNC0yLjMyIDMuMiAzLjIgMCAwIDEgMC0zLjlBMTIgMTIgMCAwIDEgMTIgMy42M1ExMy4zNiA0LjY1IDE0LjM4IDZhMy4yIDMuMiAwIDAgMSAwIDMuODRBMTIgMTIgMCAwIDEgMTIgMTIuMm0uNjYgOS42NnYtNi45OGEzLjIgMy4yIDAgMCAxIDEuMDYtMi4zOCAxMyAxMyAwIDAgMCAyLjQ2LTIuOTggMTEuNyAxMS43IDAgMCAxLTMuNTIgMTIuMzQiLz48L3N2Zz4K\") center / contain no-repeat";

export type CockroachdbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Cockroach Labs, brand colour #6933FF. */
export function CockroachdbLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Cockroach Labs", style, ...props }: CockroachdbLogoProps) {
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

export default CockroachdbLogo;
