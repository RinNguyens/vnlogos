// Scrimba logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyYjI4M2EiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTI0IDYuMjIyYTIuMjIgMi4yMiAwIDAgMS0yLjIyMiAyLjIyMmgtOC44OWEyLjIyMiAyLjIyMiAwIDAgMSAwLTQuNDQ0aDguODlDMjMuMDA1IDQgMjQgNC45OTUgMjQgNi4yMjJtLTcuMzMzIDkuMzM0aC04Ljg5YTIuMjIyIDIuMjIyIDAgMCAwIDAgNC40NDRoOC44OWEyLjIyMiAyLjIyMiAwIDAgMCAwLTQuNDQ0bTAtNS43NzhIMTMuMTFhMi4yMjIgMi4yMjIgMCAwIDAgMCA0LjQ0NGgzLjU1NmEyLjIyMiAyLjIyMiAwIDAgMCAwLTQuNDQ0ek0yLjIyMiAxNS41NTZhMi4yMjIgMi4yMjIgMCAxIDAgMCA0LjQ0NCAyLjIyMiAyLjIyMiAwIDAgMCAwLTQuNDQ0Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTI0IDYuMjIyYTIuMjIgMi4yMiAwIDAgMS0yLjIyMiAyLjIyMmgtOC44OWEyLjIyMiAyLjIyMiAwIDAgMSAwLTQuNDQ0aDguODlDMjMuMDA1IDQgMjQgNC45OTUgMjQgNi4yMjJtLTcuMzMzIDkuMzM0aC04Ljg5YTIuMjIyIDIuMjIyIDAgMCAwIDAgNC40NDRoOC44OWEyLjIyMiAyLjIyMiAwIDAgMCAwLTQuNDQ0bTAtNS43NzhIMTMuMTFhMi4yMjIgMi4yMjIgMCAwIDAgMCA0LjQ0NGgzLjU1NmEyLjIyMiAyLjIyMiAwIDAgMCAwLTQuNDQ0ek0yLjIyMiAxNS41NTZhMi4yMjIgMi4yMjIgMCAxIDAgMCA0LjQ0NCAyLjIyMiAyLjIyMiAwIDAgMCAwLTQuNDQ0Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgNi4yMjJhMi4yMiAyLjIyIDAgMCAxLTIuMjIyIDIuMjIyaC04Ljg5YTIuMjIyIDIuMjIyIDAgMCAxIDAtNC40NDRoOC44OUMyMy4wMDUgNCAyNCA0Ljk5NSAyNCA2LjIyMm0tNy4zMzMgOS4zMzRoLTguODlhMi4yMjIgMi4yMjIgMCAwIDAgMCA0LjQ0NGg4Ljg5YTIuMjIyIDIuMjIyIDAgMCAwIDAtNC40NDRtMC01Ljc3OEgxMy4xMWEyLjIyMiAyLjIyMiAwIDAgMCAwIDQuNDQ0aDMuNTU2YTIuMjIyIDIuMjIyIDAgMCAwIDAtNC40NDR6TTIuMjIyIDE1LjU1NmEyLjIyMiAyLjIyMiAwIDEgMCAwIDQuNDQ0IDIuMjIyIDIuMjIyIDAgMCAwIDAtNC40NDQiLz48L3N2Zz4K\") center / contain no-repeat";

export type ScrimbaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Scrimba, brand colour #2B283A. */
export function ScrimbaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Scrimba", style, ...props }: ScrimbaLogoProps) {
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

export default ScrimbaLogo;
