// XRP logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyNWE3NjgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTUuNTIgMi45NkEzLjUgMy41IDAgMCAwIDIgNi40OHYyLjU2YTIuMSAyLjEgMCAwIDEtMiAyLjEybC4wMy41Ni0uMDMuNTZhMi4xIDIuMSAwIDAgMSAyIDIuMTJ2Mi45NWEzLjcgMy43IDAgMCAwIDMuNjggMy43di0xLjEzYTIuNTYgMi41NiAwIDAgMS0yLjU2LTIuNTZWMTQuNGEzLjIgMy4yIDAgMCAwLTEuNDItMi42OCAzLjMgMy4zIDAgMCAwIDEuNDItMi42OFY2LjQ4YTIuNCAyLjQgMCAwIDEgMi40LTIuNGguNDRWMi45NnptMTIuNTQgMHYxLjEyaC40NGEyLjQgMi40IDAgMCAxIDIuMzggMi40djIuNTZhMy4zIDMuMyAwIDAgMCAxLjQyIDIuNjggMy4yIDMuMiAwIDAgMC0xLjQyIDIuNjh2Mi45NmEyLjU2IDIuNTYgMCAwIDEtMi41NiAyLjU2djEuMTJhMy43IDMuNyAwIDAgMCAzLjY4LTMuN1YxNC40YTIuMSAyLjEgMCAwIDEgMi0yLjEybC0uMDMtLjU2LjAzLS41NmEyLjEgMi4xIDAgMCAxLTItMi4xMlY2LjQ4YTMuNSAzLjUgMCAwIDAtMy41LTMuNTN6TTYuMjYgNy40OGwzLjQ3IDMuMjZhMy40IDMuNCAwIDAgMCA0LjU1IDBsMy40OC0zLjI2SDE2LjFsLTIuNjUgMi40NmEyLjEzIDIuMTMgMCAwIDEtMi44OCAwTDcuOTIgNy40OHptNS42IDQuODhhMy40IDMuNCAwIDAgMC0yLjEzLjg5bC0zLjUgMy4yN2gxLjY4bDIuNjYtMi41YTIuMTMgMi4xMyAwIDAgMSAyLjg5IDBsMi42NSAyLjVoMS42N2wtMy41LTMuMjdhMy40IDMuNCAwIDAgMC0yLjQyLS44OSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNS41MiAyLjk2QTMuNSAzLjUgMCAwIDAgMiA2LjQ4djIuNTZhMi4xIDIuMSAwIDAgMS0yIDIuMTJsLjAzLjU2LS4wMy41NmEyLjEgMi4xIDAgMCAxIDIgMi4xMnYyLjk1YTMuNyAzLjcgMCAwIDAgMy42OCAzLjd2LTEuMTNhMi41NiAyLjU2IDAgMCAxLTIuNTYtMi41NlYxNC40YTMuMiAzLjIgMCAwIDAtMS40Mi0yLjY4IDMuMyAzLjMgMCAwIDAgMS40Mi0yLjY4VjYuNDhhMi40IDIuNCAwIDAgMSAyLjQtMi40aC40NFYyLjk2em0xMi41NCAwdjEuMTJoLjQ0YTIuNCAyLjQgMCAwIDEgMi4zOCAyLjR2Mi41NmEzLjMgMy4zIDAgMCAwIDEuNDIgMi42OCAzLjIgMy4yIDAgMCAwLTEuNDIgMi42OHYyLjk2YTIuNTYgMi41NiAwIDAgMS0yLjU2IDIuNTZ2MS4xMmEzLjcgMy43IDAgMCAwIDMuNjgtMy43VjE0LjRhMi4xIDIuMSAwIDAgMSAyLTIuMTJsLS4wMy0uNTYuMDMtLjU2YTIuMSAyLjEgMCAwIDEtMi0yLjEyVjYuNDhhMy41IDMuNSAwIDAgMC0zLjUtMy41M3pNNi4yNiA3LjQ4bDMuNDcgMy4yNmEzLjQgMy40IDAgMCAwIDQuNTUgMGwzLjQ4LTMuMjZIMTYuMWwtMi42NSAyLjQ2YTIuMTMgMi4xMyAwIDAgMS0yLjg4IDBMNy45MiA3LjQ4em01LjYgNC44OGEzLjQgMy40IDAgMCAwLTIuMTMuODlsLTMuNSAzLjI3aDEuNjhsMi42Ni0yLjVhMi4xMyAyLjEzIDAgMCAxIDIuODkgMGwyLjY1IDIuNWgxLjY3bC0zLjUtMy4yN2EzLjQgMy40IDAgMCAwLTIuNDItLjg5Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type XrpLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** XRP, brand colour #25A768. */
export function XrpLogo({ size = 48, variant = "icon", color = "currentColor", alt = "XRP", style, ...props }: XrpLogoProps) {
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

export default XrpLogo;
