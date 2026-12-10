// Pipecat logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTMuMzA5IDUuMTE2YS44Ny44NyAwIDAgMSAuOTU4LjI0TDcuMzY5IDguODloOS4yNjJsMy4xMDItMy41MzZhLjg2Ny44NjcgMCAwIDEgMS41Mi41NzN2Ny44MDdIMjR2MS43MzVoLTQuNDgyVjguMjMybC0xLjg0MiAyLjA5OWEuODcuODcgMCAwIDEtLjY1Mi4yOTVINi45NzZhLjg3Ljg3IDAgMCAxLS42NTItLjI5NWwtMS44NDItMi4xdjcuMjM5SDB2LTEuNzM1aDIuNzQ3VjUuOTI4YzAtLjM2Mi4yMjQtLjY4NS41NjItLjgxMm0xNi4yMDkgMTIuMDg5SDI0djEuNzM1aC00LjQ4MnpNMCAxNy4yMDVoNC40ODJ2MS43MzVIMHptOS4yNTMtMi44OTJhMS4xNTcgMS4xNTcgMCAxIDEtMi4zMTQgMCAxLjE1NyAxLjE1NyAwIDAgMSAyLjMxNCAwbTcuODA3IDBhMS4xNTcgMS4xNTcgMCAxIDEtMi4zMTMgMCAxLjE1NyAxLjE1NyAwIDAgMSAyLjMxMyAwIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTMuMzA5IDUuMTE2YS44Ny44NyAwIDAgMSAuOTU4LjI0TDcuMzY5IDguODloOS4yNjJsMy4xMDItMy41MzZhLjg2Ny44NjcgMCAwIDEgMS41Mi41NzN2Ny44MDdIMjR2MS43MzVoLTQuNDgyVjguMjMybC0xLjg0MiAyLjA5OWEuODcuODcgMCAwIDEtLjY1Mi4yOTVINi45NzZhLjg3Ljg3IDAgMCAxLS42NTItLjI5NWwtMS44NDItMi4xdjcuMjM5SDB2LTEuNzM1aDIuNzQ3VjUuOTI4YzAtLjM2Mi4yMjQtLjY4NS41NjItLjgxMm0xNi4yMDkgMTIuMDg5SDI0djEuNzM1aC00LjQ4MnpNMCAxNy4yMDVoNC40ODJ2MS43MzVIMHptOS4yNTMtMi44OTJhMS4xNTcgMS4xNTcgMCAxIDEtMi4zMTQgMCAxLjE1NyAxLjE1NyAwIDAgMSAyLjMxNCAwbTcuODA3IDBhMS4xNTcgMS4xNTcgMCAxIDEtMi4zMTMgMCAxLjE1NyAxLjE1NyAwIDAgMSAyLjMxMyAwIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMy4zMDkgNS4xMTZhLjg3Ljg3IDAgMCAxIC45NTguMjRMNy4zNjkgOC44OWg5LjI2MmwzLjEwMi0zLjUzNmEuODY3Ljg2NyAwIDAgMSAxLjUyLjU3M3Y3LjgwN0gyNHYxLjczNWgtNC40ODJWOC4yMzJsLTEuODQyIDIuMDk5YS44Ny44NyAwIDAgMS0uNjUyLjI5NUg2Ljk3NmEuODcuODcgMCAwIDEtLjY1Mi0uMjk1bC0xLjg0Mi0yLjF2Ny4yMzlIMHYtMS43MzVoMi43NDdWNS45MjhjMC0uMzYyLjIyNC0uNjg1LjU2Mi0uODEybTE2LjIwOSAxMi4wODlIMjR2MS43MzVoLTQuNDgyek0wIDE3LjIwNWg0LjQ4MnYxLjczNUgwem05LjI1My0yLjg5MmExLjE1NyAxLjE1NyAwIDEgMS0yLjMxNCAwIDEuMTU3IDEuMTU3IDAgMCAxIDIuMzE0IDBtNy44MDcgMGExLjE1NyAxLjE1NyAwIDEgMS0yLjMxMyAwIDEuMTU3IDEuMTU3IDAgMCAxIDIuMzEzIDAiLz48L3N2Zz4K\") center / contain no-repeat";

export type PipecatLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Pipecat, brand colour #000000. */
export function PipecatLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Pipecat", style, ...props }: PipecatLogoProps) {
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

export default PipecatLogo;
