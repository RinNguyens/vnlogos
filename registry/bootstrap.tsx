// Bootstrap logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIwNCI+PHRpdGxlPkJvb3RzdHJhcDwvdGl0bGU+PHBhdGggZmlsbD0iIzdlMTNmOCIgZD0iTTUzLjE3MiAwQzM4LjU2NSAwIDI3Ljc1NiAxMi43ODUgMjguMjQgMjYuNjVjLjQ2NSAxMy4zMi0uMTM5IDMwLjU3My00LjQ4MiA0NC42NDJDMTkuNDAyIDg1LjQwMiAxMi4wMzQgOTQuMzQgMCA5NS40ODh2MTIuOTU2YzEyLjAzNCAxLjE0OCAxOS40MDIgMTAuMDg2IDIzLjc1OCAyNC4xOTcgNC4zNDMgMTQuMDY5IDQuOTQ3IDMxLjMyIDQuNDgyIDQ0LjY0MS0uNDg0IDEzLjg2MyAxMC4zMjUgMjYuNjUgMjQuOTM0IDI2LjY1aDE0OS42NzNjMTQuNjA4IDAgMjUuNDE0LTEyLjc4NSAyNC45My0yNi42NS0uNDY0LTEzLjMyLjEzOS0zMC41NzIgNC40ODItNDQuNjQxIDQuMzU5LTE0LjExIDExLjcwNy0yMy4wNSAyMy43NDEtMjQuMTk3Vjk1LjQ4OGMtMTIuMDM0LTEuMTQ4LTE5LjM4Mi0xMC4wODYtMjMuNzQtMjQuMTk2LTQuMzQ0LTE0LjA2Ny00Ljk0Ny0zMS4zMjEtNC40ODMtNDQuNjQyQzIyOC4yNjEgMTIuNzg3IDIxNy40NTUgMCAyMDIuODQ3IDBINTMuMTd6TTE3My41NiAxMjUuNTMzYzAgMTkuMDkyLTE0LjI0IDMwLjY3LTM3Ljg3MiAzMC42N2gtNDAuMjNhNC4zNCA0LjM0IDAgMCAxLTQuMzM4LTQuMzM5VjUyLjA2OGE0LjM0IDQuMzQgMCAwIDEgNC4zMzktNC4zNGgzOS45OTljMTkuNzA1IDAgMzIuNjM3IDEwLjY3NSAzMi42MzcgMjcuMDYzIDAgMTEuNTAzLTguNyAyMS44MDEtMTkuNzgzIDIzLjYwNHYuNjAxYzE1LjA4OSAxLjY1NSAyNS4yNDggMTIuMTA0IDI1LjI0OCAyNi41MzdtLTQyLjI2LTY0LjA1aC0yMi45Mzd2MzIuNGgxOS4zMmMxNC45MzQgMCAyMy4xNy02LjAxNCAyMy4xNy0xNi43NjQgMC0xMC4wNzMtNy4wODItMTUuNjM2LTE5LjU1Mi0xNS42MzZtLTIyLjkzNyA0NS4yNTZ2MzUuNzA1aDIzLjc4MmMxNS41NDggMCAyMy43ODYtNi4yMzkgMjMuNzg2LTE3Ljk2NSAwLTExLjcyOC04LjQ2Ny0xNy43NDItMjQuNzg2LTE3Ljc0MmgtMjIuNzgyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIwNCI+PHRpdGxlPkJvb3RzdHJhcDwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNTMuMTcyIDBDMzguNTY1IDAgMjcuNzU2IDEyLjc4NSAyOC4yNCAyNi42NWMuNDY1IDEzLjMyLS4xMzkgMzAuNTczLTQuNDgyIDQ0LjY0MkMxOS40MDIgODUuNDAyIDEyLjAzNCA5NC4zNCAwIDk1LjQ4OHYxMi45NTZjMTIuMDM0IDEuMTQ4IDE5LjQwMiAxMC4wODYgMjMuNzU4IDI0LjE5NyA0LjM0MyAxNC4wNjkgNC45NDcgMzEuMzIgNC40ODIgNDQuNjQxLS40ODQgMTMuODYzIDEwLjMyNSAyNi42NSAyNC45MzQgMjYuNjVoMTQ5LjY3M2MxNC42MDggMCAyNS40MTQtMTIuNzg1IDI0LjkzLTI2LjY1LS40NjQtMTMuMzIuMTM5LTMwLjU3MiA0LjQ4Mi00NC42NDEgNC4zNTktMTQuMTEgMTEuNzA3LTIzLjA1IDIzLjc0MS0yNC4xOTdWOTUuNDg4Yy0xMi4wMzQtMS4xNDgtMTkuMzgyLTEwLjA4Ni0yMy43NC0yNC4xOTYtNC4zNDQtMTQuMDY3LTQuOTQ3LTMxLjMyMS00LjQ4My00NC42NDJDMjI4LjI2MSAxMi43ODcgMjE3LjQ1NSAwIDIwMi44NDcgMEg1My4xN3pNMTczLjU2IDEyNS41MzNjMCAxOS4wOTItMTQuMjQgMzAuNjctMzcuODcyIDMwLjY3aC00MC4yM2E0LjM0IDQuMzQgMCAwIDEtNC4zMzgtNC4zMzlWNTIuMDY4YTQuMzQgNC4zNCAwIDAgMSA0LjMzOS00LjM0aDM5Ljk5OWMxOS43MDUgMCAzMi42MzcgMTAuNjc1IDMyLjYzNyAyNy4wNjMgMCAxMS41MDMtOC43IDIxLjgwMS0xOS43ODMgMjMuNjA0di42MDFjMTUuMDg5IDEuNjU1IDI1LjI0OCAxMi4xMDQgMjUuMjQ4IDI2LjUzN20tNDIuMjYtNjQuMDVoLTIyLjkzN3YzMi40aDE5LjMyYzE0LjkzNCAwIDIzLjE3LTYuMDE0IDIzLjE3LTE2Ljc2NCAwLTEwLjA3My03LjA4Mi0xNS42MzYtMTkuNTUyLTE1LjYzNm0tMjIuOTM3IDQ1LjI1NnYzNS43MDVoMjMuNzgyYzE1LjU0OCAwIDIzLjc4Ni02LjIzOSAyMy43ODYtMTcuOTY1IDAtMTEuNzI4LTguNDY3LTE3Ljc0Mi0yNC43ODYtMTcuNzQyaC0yMi43ODJ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type BootstrapLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bootstrap, brand colour #7E13F8. */
export function BootstrapLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bootstrap", style, ...props }: BootstrapLogoProps) {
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

export default BootstrapLogo;
