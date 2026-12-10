// Grok logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NiI+PHRpdGxlPkdyb2s8L3RpdGxlPjxwYXRoIGQ9Ik02My44MyA1Ni44NDNjMjcuNDY5LTI3LjQ4IDY3LjYzNS0zNC44NjUgMTAxLjcxMi0yMS44N2wyLjMxNC45MTdjNy42NDUgMi44NDQgMTQuMzA5IDYuODkgMTkuNTA3IDEwLjY1MWwtMjguODU3IDEzLjM0MmMtMjYuODY5LTExLjI4Ni01Ny42NDktMy42MDktNzYuNDM1IDE1LjItMjUuNDA1IDI1LjQxNC0zMC41MzkgNjkuNDg0LS43NjQgOTcuOTZMMCAyNDUuNzY0YzQuMjk2LTUuOTIzIDkuNDU3LTExLjU3MyAxNC43NS0xNy4xNzhsNS44MTUtNi4xMyAyLjYwOC0yLjc3NGMxNS41My0xNi42NTUgMjguODEtMzMuNzcgMjAuNDk2LTU2LjcwOWwtLjc2Ni0xLjk4Yy0xNC41OTItMzUuNDk3LTYuMDk0LTc3LjA5NiAyMC45MjgtMTA0LjE1bTE1Ni45NTYtMjEuNTg3TDI1NiAwbC0xMC4xMjggMTQuMDY5Yy0yMS4wOTQgMjkuNzE2LTMwLjQ1NiA0OC40MjQtMjEuMTEgODguNjU5bC0uMDY1LS4wNjVjNy4yMyAzMC43MjgtLjUwMyA2NC44MDMtMjUuNDcyIDg5LjgwMi0zMS40NzggMzEuNTM4LTgxLjg1MiAzOC41NTgtMTIzLjMzNiAxMC4xN2wyOC45MjMtMTMuNDA3YzI2LjQ3NiAxMC40MSA1NS40NDIgNS44MzkgNzYuMjYtMTUuMDAzIDIwLjgxOC0yMC44NDQgMjUuNDkzLTUxLjIgMTUuMDMtNzYuNDYyLTEuOTg5LTQuNzktNy45NTItNS45OTItMTIuMTI1LTIuOTA5TDk4Ljg3IDE1Ny43NTUgMjIwLjc4NiAzNS4xNDd6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NiI+PHRpdGxlPkdyb2s8L3RpdGxlPjxwYXRoIGQ9Ik02My44MyA1Ni44NDNjMjcuNDY5LTI3LjQ4IDY3LjYzNS0zNC44NjUgMTAxLjcxMi0yMS44N2wyLjMxNC45MTdjNy42NDUgMi44NDQgMTQuMzA5IDYuODkgMTkuNTA3IDEwLjY1MWwtMjguODU3IDEzLjM0MmMtMjYuODY5LTExLjI4Ni01Ny42NDktMy42MDktNzYuNDM1IDE1LjItMjUuNDA1IDI1LjQxNC0zMC41MzkgNjkuNDg0LS43NjQgOTcuOTZMMCAyNDUuNzY0YzQuMjk2LTUuOTIzIDkuNDU3LTExLjU3MyAxNC43NS0xNy4xNzhsNS44MTUtNi4xMyAyLjYwOC0yLjc3NGMxNS41My0xNi42NTUgMjguODEtMzMuNzcgMjAuNDk2LTU2LjcwOWwtLjc2Ni0xLjk4Yy0xNC41OTItMzUuNDk3LTYuMDk0LTc3LjA5NiAyMC45MjgtMTA0LjE1bTE1Ni45NTYtMjEuNTg3TDI1NiAwbC0xMC4xMjggMTQuMDY5Yy0yMS4wOTQgMjkuNzE2LTMwLjQ1NiA0OC40MjQtMjEuMTEgODguNjU5bC0uMDY1LS4wNjVjNy4yMyAzMC43MjgtLjUwMyA2NC44MDMtMjUuNDcyIDg5LjgwMi0zMS40NzggMzEuNTM4LTgxLjg1MiAzOC41NTgtMTIzLjMzNiAxMC4xN2wyOC45MjMtMTMuNDA3YzI2LjQ3NiAxMC40MSA1NS40NDIgNS44MzkgNzYuMjYtMTUuMDAzIDIwLjgxOC0yMC44NDQgMjUuNDkzLTUxLjIgMTUuMDMtNzYuNDYyLTEuOTg5LTQuNzktNy45NTItNS45OTItMTIuMTI1LTIuOTA5TDk4Ljg3IDE1Ny43NTUgMjIwLjc4NiAzNS4xNDd6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyBmaWxsPSJjdXJyZW50Q29sb3IiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMjQ2Ij48dGl0bGU+R3JvazwvdGl0bGU+PHBhdGggZD0iTTYzLjgzIDU2Ljg0M2MyNy40NjktMjcuNDggNjcuNjM1LTM0Ljg2NSAxMDEuNzEyLTIxLjg3bDIuMzE0LjkxN2M3LjY0NSAyLjg0NCAxNC4zMDkgNi44OSAxOS41MDcgMTAuNjUxbC0yOC44NTcgMTMuMzQyYy0yNi44NjktMTEuMjg2LTU3LjY0OS0zLjYwOS03Ni40MzUgMTUuMi0yNS40MDUgMjUuNDE0LTMwLjUzOSA2OS40ODQtLjc2NCA5Ny45NkwwIDI0NS43NjRjNC4yOTYtNS45MjMgOS40NTctMTEuNTczIDE0Ljc1LTE3LjE3OGw1LjgxNS02LjEzIDIuNjA4LTIuNzc0YzE1LjUzLTE2LjY1NSAyOC44MS0zMy43NyAyMC40OTYtNTYuNzA5bC0uNzY2LTEuOThjLTE0LjU5Mi0zNS40OTctNi4wOTQtNzcuMDk2IDIwLjkyOC0xMDQuMTVtMTU2Ljk1Ni0yMS41ODdMMjU2IDBsLTEwLjEyOCAxNC4wNjljLTIxLjA5NCAyOS43MTYtMzAuNDU2IDQ4LjQyNC0yMS4xMSA4OC42NTlsLS4wNjUtLjA2NWM3LjIzIDMwLjcyOC0uNTAzIDY0LjgwMy0yNS40NzIgODkuODAyLTMxLjQ3OCAzMS41MzgtODEuODUyIDM4LjU1OC0xMjMuMzM2IDEwLjE3bDI4LjkyMy0xMy40MDdjMjYuNDc2IDEwLjQxIDU1LjQ0MiA1LjgzOSA3Ni4yNi0xNS4wMDMgMjAuODE4LTIwLjg0NCAyNS40OTMtNTEuMiAxNS4wMy03Ni40NjItMS45ODktNC43OS03Ljk1Mi01Ljk5Mi0xMi4xMjUtMi45MDlMOTguODcgMTU3Ljc1NSAyMjAuNzg2IDM1LjE0N3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type GrokLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Grok. */
export function GrokLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Grok", style, ...props }: GrokLogoProps) {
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

export default GrokLogo;
