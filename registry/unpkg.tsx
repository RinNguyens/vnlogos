// unpkg logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMHYyNGgyNFYwem00LjMyIDIuOThIOC43YS4wNC4wNCAwIDAgMSAuMDUuMDR2OS4xNnEwIDEuMTIuMDkgMS45Ni4wNS41LjI4IDEuMDMuNSAxLjE2IDEuNzIgMS40LjkzLjIgMS45IDBjMS4xNi0uMjUgMS44LTEuMjcgMS45NS0yLjRxLjEtLjc5LjEtMi4wMlYzLjAzcTAtLjA1LjA1LS4wNWg0LjM0bC4wMy4wM3Y5Ljg3YzAgMS40Ni0uMTcgMi45Mi0uNzQgNC4yM2E1LjYgNS42IDAgMCAxLTQuMiAzLjIxcS0yLjU1LjUxLTUuMDcgMGE1LjYgNS42IDAgMCAxLTQuNDYtNC4wNHEtLjM4LTEuMjctLjQxLTIuNTlsLS4wMy0xLjg4di04LjhxMC0uMDMuMDMtLjAzIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMHYyNGgyNFYwem00LjMyMiAyLjk3NyA0LjM3LjAwMmEuMDQzLjA0MyAwIDAgMSAuMDQ0LjA0IDk1NDMgOTU0MyAwIDAgMSAwIDkuMTY1cTAgMS4xMjYuMDkgMS45NTcuMDU3LjUwNS4yODcgMS4wMy41MDMgMS4xNTMgMS43MTUgMS40MDUuOTQuMTk1IDEuODkzLS4wMDhjMS4xNjYtLjI0OCAxLjgxMy0xLjI2OCAxLjk2LTIuNDA0cS4xLS43Ny4xLTIuMDE4LS4wMDItNC43MjQuMDAyLTkuMTE5IDAtLjA1LjA0OS0uMDVoNC4zMzhhLjAzMy4wMzMgMCAwIDEgLjAzMy4wMzN2OS44NjljMCAxLjQ2NS0uMTcgMi45MTgtLjc0NiA0LjIzNC0uNzc3IDEuNzc1LTIuMzIzIDIuODM2LTQuMTk1IDMuMjExcS0yLjU1LjUxMy01LjA3LS4wMTNjLTIuMjI2LS40NjUtMy44MDgtMS44MjgtNC40Ni00LjAzYTEwLjIgMTAuMiAwIDAgMS0uNDE2LTIuNTg2IDY1IDY1IDAgMCAxLS4wMjktMS44OHEtLjAwMy00LjU1NSAwLTguODAxIDAtLjAzNy4wMzUtLjAzNyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAwdjI0aDI0VjB6bTQuMzIgMi45OEg4LjdhLjA0LjA0IDAgMCAxIC4wNS4wNHY5LjE2cTAgMS4xMi4wOSAxLjk2LjA1LjUuMjggMS4wMy41IDEuMTYgMS43MiAxLjQuOTMuMiAxLjkgMGMxLjE2LS4yNSAxLjgtMS4yNyAxLjk1LTIuNHEuMS0uNzkuMS0yLjAyVjMuMDNxMC0uMDUuMDUtLjA1aDQuMzRsLjAzLjAzdjkuODdjMCAxLjQ2LS4xNyAyLjkyLS43NCA0LjIzYTUuNiA1LjYgMCAwIDEtNC4yIDMuMjFxLTIuNTUuNTEtNS4wNyAwYTUuNiA1LjYgMCAwIDEtNC40Ni00LjA0cS0uMzgtMS4yNy0uNDEtMi41OWwtLjAzLTEuODh2LTguOHEwLS4wMy4wMy0uMDMiLz48L3N2Zz4K\") center / contain no-repeat";

export type UnpkgLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** unpkg, brand colour #000000. */
export function UnpkgLogo({ size = 48, variant = "icon", color = "currentColor", alt = "unpkg", style, ...props }: UnpkgLogoProps) {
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

export default UnpkgLogo;
