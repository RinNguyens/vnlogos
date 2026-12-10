// Scala logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDQxNiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzY2FsYS1hIiB4MT0iMCUiIHgyPSIxMDAlIiB5MT0iNTAlIiB5Mj0iNTAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjNGY0ZjRmIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9InNjYWxhLWIiIHgxPSIwJSIgeDI9IjEwMCUiIHkxPSI1MCUiIHkyPSI1MCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNjNDAwMDAiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9InJlZCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjc2NhbGEtYSkiIGQ9Ik0wIDI4OHYtMzJjMC01LjM5NCAxMTYuMzc3LTE0LjQyOCAxOTIuMi0zMiAzNi42MjggOC40OSA2My44IDE4Ljk2OSA2My44IDMydjMyYzAgMTMuMDI0LTI3LjE3MiAyMy41MS02My44IDMyQzExNi4zNzYgMzAyLjQyNSAwIDI5My4zOSAwIDI4OCIgdHJhbnNmb3JtPSJtYXRyaXgoMSAwIDAgLTEgMCA1NDQpIi8+PHBhdGggZmlsbD0idXJsKCNzY2FsYS1hKSIgZD0iTTAgMTYwdi0zMmMwLTUuMzk0IDExNi4zNzctMTQuNDI4IDE5Mi4yLTMyIDM2LjYyOCA4LjQ5IDYzLjggMTguOTY5IDYzLjggMzJ2MzJjMCAxMy4wMjQtMjcuMTcyIDIzLjUxLTYzLjggMzJDMTE2LjM3NiAxNzQuNDI1IDAgMTY1LjM5IDAgMTYwIiB0cmFuc2Zvcm09Im1hdHJpeCgxIDAgMCAtMSAwIDI4OCkiLz48cGF0aCBmaWxsPSJ1cmwoI3NjYWxhLWIpIiBkPSJNMCAyMjR2LTk2YzAgOCAyNTYgMjQgMjU2IDY0djk2YzAtNDAtMjU2LTU2LTI1Ni02NCIgdHJhbnNmb3JtPSJtYXRyaXgoMSAwIDAgLTEgMCA0MTYpIi8+PHBhdGggZmlsbD0idXJsKCNzY2FsYS1iKSIgZD0iTTAgOTZWMGMwIDggMjU2IDI0IDI1NiA2NHY5NmMwLTQwLTI1Ni01Ni0yNTYtNjQiIHRyYW5zZm9ybT0ibWF0cml4KDEgMCAwIC0xIDAgMTYwKSIvPjxwYXRoIGZpbGw9InVybCgjc2NhbGEtYikiIGQ9Ik0wIDM1MnYtOTZjMCA4IDI1NiAyNCAyNTYgNjR2OTZjMC00MC0yNTYtNTYtMjU2LTY0IiB0cmFuc2Zvcm09Im1hdHJpeCgxIDAgMCAtMSAwIDY3MikiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDQxNiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzY2FsYS1hIiB4MT0iMCUiIHgyPSIxMDAlIiB5MT0iNTAlIiB5Mj0iNTAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmZmZmZmIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9InNjYWxhLWIiIHgxPSIwJSIgeDI9IjEwMCUiIHkxPSI1MCUiIHkyPSI1MCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNjNDAwMDAiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9InJlZCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjc2NhbGEtYSkiIGQ9Ik0wIDI4OHYtMzJjMC01LjM5NCAxMTYuMzc3LTE0LjQyOCAxOTIuMi0zMiAzNi42MjggOC40OSA2My44IDE4Ljk2OSA2My44IDMydjMyYzAgMTMuMDI0LTI3LjE3MiAyMy41MS02My44IDMyQzExNi4zNzYgMzAyLjQyNSAwIDI5My4zOSAwIDI4OCIgdHJhbnNmb3JtPSJtYXRyaXgoMSAwIDAgLTEgMCA1NDQpIi8+PHBhdGggZmlsbD0idXJsKCNzY2FsYS1hKSIgZD0iTTAgMTYwdi0zMmMwLTUuMzk0IDExNi4zNzctMTQuNDI4IDE5Mi4yLTMyIDM2LjYyOCA4LjQ5IDYzLjggMTguOTY5IDYzLjggMzJ2MzJjMCAxMy4wMjQtMjcuMTcyIDIzLjUxLTYzLjggMzJDMTE2LjM3NiAxNzQuNDI1IDAgMTY1LjM5IDAgMTYwIiB0cmFuc2Zvcm09Im1hdHJpeCgxIDAgMCAtMSAwIDI4OCkiLz48cGF0aCBmaWxsPSJ1cmwoI3NjYWxhLWIpIiBkPSJNMCAyMjR2LTk2YzAgOCAyNTYgMjQgMjU2IDY0djk2YzAtNDAtMjU2LTU2LTI1Ni02NCIgdHJhbnNmb3JtPSJtYXRyaXgoMSAwIDAgLTEgMCA0MTYpIi8+PHBhdGggZmlsbD0idXJsKCNzY2FsYS1iKSIgZD0iTTAgOTZWMGMwIDggMjU2IDI0IDI1NiA2NHY5NmMwLTQwLTI1Ni01Ni0yNTYtNjQiIHRyYW5zZm9ybT0ibWF0cml4KDEgMCAwIC0xIDAgMTYwKSIvPjxwYXRoIGZpbGw9InVybCgjc2NhbGEtYikiIGQ9Ik0wIDM1MnYtOTZjMCA4IDI1NiAyNCAyNTYgNjR2OTZjMC00MC0yNTYtNTYtMjU2LTY0IiB0cmFuc2Zvcm09Im1hdHJpeCgxIDAgMCAtMSAwIDY3MikiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNC41ODkgMjRjNC41MzcgMCAxMy44MS0xLjUxNiAxNC44MjEtM3YtNS43MjljLS45NTcgMS40MDgtMTAuMjg0IDIuOTEyLTE0LjgyMSAyLjkxMnptMC03LjYzNWM0LjUzNyAwIDEzLjgxLTEuNTE2IDE0LjgyMS0zVjcuNjM2Yy0uOTU3IDEuNDA4LTEwLjI4NCAyLjkxMi0xNC44MjEgMi45MTJ6bTAtNy42MzZjNC41MzcgMCAxMy44MS0xLjUxNiAxNC44MjEtM1YwQzE4LjQ1MyAxLjQwOCA5LjEyNiAyLjkxMiA0LjU4OSAyLjkxMnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type ScalaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Scala, brand colour #DC322F. */
export function ScalaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Scala", style, ...props }: ScalaLogoProps) {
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

export default ScalaLogo;
