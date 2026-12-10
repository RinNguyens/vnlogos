// Twilio logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2YxMmU0NSIgZD0iTTEyOCAwYzcwLjY1NiAwIDEyOCA1Ny4zNDQgMTI4IDEyOHMtNTcuMzQ0IDEyOC0xMjggMTI4UzAgMTk4LjY1NiAwIDEyOCA1Ny4zNDQgMCAxMjggMG0wIDMzLjc5MmMtNTIuMjI0IDAtOTQuMjA4IDQxLjk4NC05NC4yMDggOTQuMjA4Uzc1Ljc3NiAyMjIuMjA4IDEyOCAyMjIuMjA4czk0LjIwOC00MS45ODQgOTQuMjA4LTk0LjIwOFMxODAuMjI0IDMzLjc5MiAxMjggMzMuNzkybTMxLjc0NCA5OS4zMjhjMTQuNzA0IDAgMjYuNjI0IDExLjkyIDI2LjYyNCAyNi42MjRzLTExLjkyIDI2LjYyNC0yNi42MjQgMjYuNjI0LTI2LjYyNC0xMS45Mi0yNi42MjQtMjYuNjI0IDExLjkyLTI2LjYyNCAyNi42MjQtMjYuNjI0bS02My40ODggMGMxNC43MDQgMCAyNi42MjQgMTEuOTIgMjYuNjI0IDI2LjYyNHMtMTEuOTIgMjYuNjI0LTI2LjYyNCAyNi42MjQtMjYuNjI0LTExLjkyLTI2LjYyNC0yNi42MjQgMTEuOTItMjYuNjI0IDI2LjYyNC0yNi42MjRtNjMuNDg4LTYzLjQ4OGMxNC43MDQgMCAyNi42MjQgMTEuOTIgMjYuNjI0IDI2LjYyNHMtMTEuOTIgMjYuNjI0LTI2LjYyNCAyNi42MjQtMjYuNjI0LTExLjkyLTI2LjYyNC0yNi42MjQgMTEuOTItMjYuNjI0IDI2LjYyNC0yNi42MjRtLTYzLjQ4OCAwYzE0LjcwNCAwIDI2LjYyNCAxMS45MiAyNi42MjQgMjYuNjI0cy0xMS45MiAyNi42MjQtMjYuNjI0IDI2LjYyNC0yNi42MjQtMTEuOTItMjYuNjI0LTI2LjYyNCAxMS45Mi0yNi42MjQgMjYuNjI0LTI2LjYyNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTI4IDBjNzAuNjU2IDAgMTI4IDU3LjM0NCAxMjggMTI4cy01Ny4zNDQgMTI4LTEyOCAxMjhTMCAxOTguNjU2IDAgMTI4IDU3LjM0NCAwIDEyOCAwbTAgMzMuNzkyYy01Mi4yMjQgMC05NC4yMDggNDEuOTg0LTk0LjIwOCA5NC4yMDhTNzUuNzc2IDIyMi4yMDggMTI4IDIyMi4yMDhzOTQuMjA4LTQxLjk4NCA5NC4yMDgtOTQuMjA4UzE4MC4yMjQgMzMuNzkyIDEyOCAzMy43OTJtMzEuNzQ0IDk5LjMyOGMxNC43MDQgMCAyNi42MjQgMTEuOTIgMjYuNjI0IDI2LjYyNHMtMTEuOTIgMjYuNjI0LTI2LjYyNCAyNi42MjQtMjYuNjI0LTExLjkyLTI2LjYyNC0yNi42MjQgMTEuOTItMjYuNjI0IDI2LjYyNC0yNi42MjRtLTYzLjQ4OCAwYzE0LjcwNCAwIDI2LjYyNCAxMS45MiAyNi42MjQgMjYuNjI0cy0xMS45MiAyNi42MjQtMjYuNjI0IDI2LjYyNC0yNi42MjQtMTEuOTItMjYuNjI0LTI2LjYyNCAxMS45Mi0yNi42MjQgMjYuNjI0LTI2LjYyNG02My40ODgtNjMuNDg4YzE0LjcwNCAwIDI2LjYyNCAxMS45MiAyNi42MjQgMjYuNjI0cy0xMS45MiAyNi42MjQtMjYuNjI0IDI2LjYyNC0yNi42MjQtMTEuOTItMjYuNjI0LTI2LjYyNCAxMS45Mi0yNi42MjQgMjYuNjI0LTI2LjYyNG0tNjMuNDg4IDBjMTQuNzA0IDAgMjYuNjI0IDExLjkyIDI2LjYyNCAyNi42MjRzLTExLjkyIDI2LjYyNC0yNi42MjQgMjYuNjI0LTI2LjYyNC0xMS45Mi0yNi42MjQtMjYuNjI0IDExLjkyLTI2LjYyNCAyNi42MjQtMjYuNjI0Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type TwilioLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Twilio, brand colour #F12E45. */
export function TwilioLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Twilio", style, ...props }: TwilioLogoProps) {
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

export default TwilioLogo;
