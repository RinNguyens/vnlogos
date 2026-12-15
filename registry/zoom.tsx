// Zoom logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlpvb208L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iem9vbS1hIiB4MT0iMjMuNjclIiB4Mj0iNzYuMzMlIiB5MT0iOTUuNjElIiB5Mj0iNC4zOSUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMwODQ1YmYiLz48c3RvcCBvZmZzZXQ9IjE5LjExJSIgc3RvcC1jb2xvcj0iIzA5NTBkZSIvPjxzdG9wIG9mZnNldD0iMzguMjMlIiBzdG9wLWNvbG9yPSIjMGI1OWY2Ii8+PHN0b3Agb2Zmc2V0PSI1MCUiIHN0b3AtY29sb3I9IiMwYjVjZmYiLz48c3RvcCBvZmZzZXQ9IjY3LjMyJSIgc3RvcC1jb2xvcj0iIzBlNWVmZSIvPjxzdG9wIG9mZnNldD0iNzcuNzQlIiBzdG9wLWNvbG9yPSIjMTY2NWZjIi8+PHN0b3Agb2Zmc2V0PSI4Ni4zMyUiIHN0b3AtY29sb3I9IiMyNDZmZjkiLz48c3RvcCBvZmZzZXQ9IjkzLjg4JSIgc3RvcC1jb2xvcj0iIzM4N2ZmNCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzRmOTBlZSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjem9vbS1hKSIgZD0iTTI1NiAxMjhhMjMyIDIzMiAwIDAgMS0zLjMzIDQwLjIgMTAyLjIgMTAyLjIgMCAwIDEtODQuNDggODQuNDdjLTEzLjA1IDIuMy0yNi42MiAzLjMzLTQwLjE5IDMuMzNzLTI3LjE0LTEuMDItNDAuMi0zLjMzQTEwMi4yIDEwMi4yIDAgMCAxIDMuMzQgMTY4LjJDMS4wMyAxNTUuMTQgMCAxNDEuNTcgMCAxMjhzMS4wMi0yNy4xNCAzLjMzLTQwLjJBMTAyLjIgMTAyLjIgMCAwIDEgODcuOCAzLjM0QzEwMC44NiAxLjAzIDExNC40MyAwIDEyOCAwczI3LjE0IDEuMDIgNDAuMiAzLjMzYTEwMi4yIDEwMi4yIDAgMCAxIDg0LjQ3IDg0LjQ4QTIzMiAyMzIgMCAwIDEgMjU2IDEyOCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yMDQuMDMgMjA3Ljg3SDc1LjAxYy04LjQ1IDAtMTYuNjQtNC42LTIwLjQ4LTEyLjAzYTIyLjIgMjIuMiAwIDAgMSA0LjEtMjYuMTFsODkuODUtODkuODZIODMuOTdhMzIgMzIgMCAwIDEtMzItMzJoMTE4Ljc4YzguNDUgMCAxNi42NCA0LjYxIDIwLjQ4IDEyLjAzYTIyLjIgMjIuMiAwIDAgMS00LjEgMjYuMTJsLTg5LjYgOTAuMWg3NC41YTMxLjggMzEuOCAwIDAgMSAzMiAzMS43NSIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlpvb208L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iem9vbS1hIiB4MT0iMjMuNjclIiB4Mj0iNzYuMzMlIiB5MT0iOTUuNjElIiB5Mj0iNC4zOSUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMwOTUwZGMiLz48c3RvcCBvZmZzZXQ9IjE5LjExJSIgc3RvcC1jb2xvcj0iIzA5NTBkZSIvPjxzdG9wIG9mZnNldD0iMzguMjMlIiBzdG9wLWNvbG9yPSIjMGI1OWY2Ii8+PHN0b3Agb2Zmc2V0PSI1MCUiIHN0b3AtY29sb3I9IiMwYjVjZmYiLz48c3RvcCBvZmZzZXQ9IjY3LjMyJSIgc3RvcC1jb2xvcj0iIzBlNWVmZSIvPjxzdG9wIG9mZnNldD0iNzcuNzQlIiBzdG9wLWNvbG9yPSIjMTY2NWZjIi8+PHN0b3Agb2Zmc2V0PSI4Ni4zMyUiIHN0b3AtY29sb3I9IiMyNDZmZjkiLz48c3RvcCBvZmZzZXQ9IjkzLjg4JSIgc3RvcC1jb2xvcj0iIzM4N2ZmNCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzRmOTBlZSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjem9vbS1hKSIgZD0iTTI1NiAxMjhhMjMyIDIzMiAwIDAgMS0zLjMzIDQwLjIgMTAyLjIgMTAyLjIgMCAwIDEtODQuNDggODQuNDdjLTEzLjA1IDIuMy0yNi42MiAzLjMzLTQwLjE5IDMuMzNzLTI3LjE0LTEuMDItNDAuMi0zLjMzQTEwMi4yIDEwMi4yIDAgMCAxIDMuMzQgMTY4LjJDMS4wMyAxNTUuMTQgMCAxNDEuNTcgMCAxMjhzMS4wMi0yNy4xNCAzLjMzLTQwLjJBMTAyLjIgMTAyLjIgMCAwIDEgODcuOCAzLjM0QzEwMC44NiAxLjAzIDExNC40MyAwIDEyOCAwczI3LjE0IDEuMDIgNDAuMiAzLjMzYTEwMi4yIDEwMi4yIDAgMCAxIDg0LjQ3IDg0LjQ4QTIzMiAyMzIgMCAwIDEgMjU2IDEyOCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yMDQuMDMgMjA3Ljg3SDc1LjAxYy04LjQ1IDAtMTYuNjQtNC42LTIwLjQ4LTEyLjAzYTIyLjIgMjIuMiAwIDAgMSA0LjEtMjYuMTFsODkuODUtODkuODZIODMuOTdhMzIgMzIgMCAwIDEtMzItMzJoMTE4Ljc4YzguNDUgMCAxNi42NCA0LjYxIDIwLjQ4IDEyLjAzYTIyLjIgMjIuMiAwIDAgMS00LjEgMjYuMTJsLTg5LjYgOTAuMWg3NC41YTMxLjggMzEuOCAwIDAgMSAzMiAzMS43NSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNS4wMzMgMTQuNjQ5SC43NDNhLjc0Ljc0IDAgMCAxLS42ODYtLjQ1OC43NC43NCAwIDAgMSAuMTYtLjgwOEwzLjE5IDEwLjQxSDEuMDZBMS4wNiAxLjA2IDAgMCAxIDAgOS4zNWgzLjk1N2MuMzAxIDAgLjU3LjE4LjY4Ni40NThhLjc0Ljc0IDAgMCAxLS4xNjEuODA4TDEuNTEgMTMuNTloMi40NjRjLjU4NSAwIDEuMDYuNDc1IDEuMDYgMS4wNnpNMjQgMTEuMzM4YTIuMDY4IDIuMDY4IDAgMCAwLTMuNjAzLTEuMzggMi4wNiAyLjA2IDAgMCAwLTEuNTM2LS42ODZjLTEuMTQgMC0yLjA2Ni45MjYtMi4wNjYgMi4wNjZ2My4zMTFhMS4wNiAxLjA2IDAgMCAwIDEuMDYtMS4wNnYtMi4yNTFhMS4wMDQgMS4wMDQgMCAwIDEgMi4wMTMgMHYyLjI1MWMwIC41ODYuNDc0IDEuMDYgMS4wNiAxLjA2di0zLjMxMWExLjAwNCAxLjAwNCAwIDAgMSAyLjAxMiAwdjIuMjUxYzAgLjU4Ni40NzUgMS4wNiAxLjA2IDEuMDZ6TTE2LjI2NSAxMmEyLjcyOCAyLjcyOCAwIDEgMS01LjQ1NyAwIDIuNzI4IDIuNzI4IDAgMCAxIDUuNDU3IDBtLTEuMDYgMGExLjY2OSAxLjY2OSAwIDEgMC0zLjMzOCAwIDEuNjY5IDEuNjY5IDAgMCAwIDMuMzM4IDBtLTQuODIgMGEyLjcyOCAyLjcyOCAwIDEgMS01LjQ1OCAwIDIuNzI4IDIuNzI4IDAgMCAxIDUuNDU3IDB6bS0xLjA2IDBhMS42NjkgMS42NjkgMCAxIDAtMy4zMzggMCAxLjY2OSAxLjY2OSAwIDAgMCAzLjMzOCAwIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ZoomLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Zoom, brand colour #0B5CFF. */
export function ZoomLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Zoom", style, ...props }: ZoomLogoProps) {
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

export default ZoomLogo;
