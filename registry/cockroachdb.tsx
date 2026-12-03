// Cockroach Labs logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2OTMzZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE3LjY0NSAxNi4xNTVhMTMuMDEgMTMuMDEgMCAwIDAtNC40NzktMTMuMjg3IDExLjYgMTEuNiAwIDAgMSA1LjgxNS0xLjU0NmMuNzc0IDAgMS41NDUuMDc1IDIuMzA0LjIyNmwuMzItMS4yODJBMTMgMTMgMCAwIDAgMTguOTggMCAxMi45MyAxMi45MyAwIDAgMCAxMiAyLjAzIDEyLjkzIDEyLjkzIDAgMCAwIDUuMDIxIDBDNC4xMzkgMCAzLjI2LjA4OSAyLjM5Ni4yNjZsLjMxOSAxLjI4MmExMiAxMiAwIDAgMSAyLjMwNi0uMjI2IDExLjY0IDExLjY0IDAgMCAxIDUuODE3IDEuNTQ0IDEzLjAxIDEzLjAxIDAgMCAwIC43OTIgMjAuODc3bC4zNzUuMjU3LjM3My0uMjU3YzIuNjI0LTEuODAxIDQuNS00LjUgNS4yNy03LjU4OHptLTYuMzA1IDUuN0ExMS42OSAxMS42OSAwIDAgMSA3LjgyNSA5LjUxOWExMyAxMyAwIDAgMCAyLjQ1NyAyLjk3NyAzLjIgMy4yIDAgMCAxIDEuMDU4IDIuMzgzem0uNjYxLTkuNjU3YTExLjcgMTEuNyAwIDAgMS0yLjM0My0yLjMxNSAzLjIzIDMuMjMgMCAwIDEgMC0zLjkxMiAxMS43IDExLjcgMCAwIDEgMi4zNDctMi4zMzNjLjkuNjcxIDEuNjk3IDEuNDY4IDIuMzcgMi4zNjZhMy4yIDMuMiAwIDAgMSAwIDMuODMyIDExLjggMTEuOCAwIDAgMS0yLjM3NCAyLjM2Mm0uNjU5IDkuNjU3di02Ljk3NmEzLjIgMy4yIDAgMCAxIDEuMDYtMi4zODMgMTMgMTMgMCAwIDAgMi40NTUtMi45NzcgMTEuNjkgMTEuNjkgMCAwIDEtMy41MTUgMTIuMzM2Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuNjQ1IDE2LjE1NWExMy4wMSAxMy4wMSAwIDAgMC00LjQ3OS0xMy4yODcgMTEuNiAxMS42IDAgMCAxIDUuODE1LTEuNTQ2Yy43NzQgMCAxLjU0NS4wNzUgMi4zMDQuMjI2bC4zMi0xLjI4MkExMyAxMyAwIDAgMCAxOC45OCAwIDEyLjkzIDEyLjkzIDAgMCAwIDEyIDIuMDMgMTIuOTMgMTIuOTMgMCAwIDAgNS4wMjEgMEM0LjEzOSAwIDMuMjYuMDg5IDIuMzk2LjI2NmwuMzE5IDEuMjgyYTEyIDEyIDAgMCAxIDIuMzA2LS4yMjYgMTEuNjQgMTEuNjQgMCAwIDEgNS44MTcgMS41NDQgMTMuMDEgMTMuMDEgMCAwIDAgLjc5MiAyMC44NzdsLjM3NS4yNTcuMzczLS4yNTdjMi42MjQtMS44MDEgNC41LTQuNSA1LjI3LTcuNTg4em0tNi4zMDUgNS43QTExLjY5IDExLjY5IDAgMCAxIDcuODI1IDkuNTE5YTEzIDEzIDAgMCAwIDIuNDU3IDIuOTc3IDMuMiAzLjIgMCAwIDEgMS4wNTggMi4zODN6bS42NjEtOS42NTdhMTEuNyAxMS43IDAgMCAxLTIuMzQzLTIuMzE1IDMuMjMgMy4yMyAwIDAgMSAwLTMuOTEyIDExLjcgMTEuNyAwIDAgMSAyLjM0Ny0yLjMzM2MuOS42NzEgMS42OTcgMS40NjggMi4zNyAyLjM2NmEzLjIgMy4yIDAgMCAxIDAgMy44MzIgMTEuOCAxMS44IDAgMCAxLTIuMzc0IDIuMzYybS42NTkgOS42NTd2LTYuOTc2YTMuMiAzLjIgMCAwIDEgMS4wNi0yLjM4MyAxMyAxMyAwIDAgMCAyLjQ1NS0yLjk3NyAxMS42OSAxMS42OSAwIDAgMS0zLjUxNSAxMi4zMzYiLz48L3N2Zz4K\") center / contain no-repeat";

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
