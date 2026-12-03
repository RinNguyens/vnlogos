// Traefik Proxy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyNGExYzEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDEuMTljMS4wODggMCAyLjA1Ni43NjggMi4wNTYgMS43MTQgMCAuOTQ3LS45MjEgMS43MTUtMi4wNTYgMS43MTVxLS4xOTUgMC0uNTA5LS4wNjRhLjcuNyAwIDAgMC0uNDc1LjA3NmwtNy4zNyA0LjE5NWEuMzQ0LjM0NCAwIDAgMCAuMDAxLjU5N2w3Ljk5IDQuNDlhLjY5LjY5IDAgMCAwIC42NjkgMGw4LjAzNC00LjQ2OGEuMzQzLjM0MyAwIDAgMCAuMDAzLS41OThsLTIuNTA3LTEuNDI0YS42OC42OCAwIDAgMC0uNjctLjAwM2wtMi42NDcgMS40NjhhLjIzLjIzIDAgMCAwLS4xMTkuMThsLS4wMDEuMDI1YzAgLjk0Ni0uOTIxIDEuNzE0LTIuMDU2IDEuNzE0cy0yLjA1Ni0uNzY4LTIuMDU2LTEuNzE0YzAtLjk0Ny45MjEtMS43MTUgMi4wNTYtMS43MTVxLjA2MyAwIC4xNDUuMDA3bC4wODcuMDA4LjA5Ni4wMTNhLjcuNyAwIDAgMCAuNDI1LS4wOGwzLjkxMy0yLjE3M2MuMy0uMTY2LjY2Mi0uMTcxLjk2NS0uMDE3bC4wNC4wMjMgNS40NjUgMy4xMDRhMS4wMyAxLjAzIDAgMCAxIC4wMyAxLjc3M2wtLjAzNy4wMjEtMy42NTYgMi4wMzNhLjM0My4zNDMgMCAwIDAgLjAwNy42MDRsMy42MiAxLjkwNmMuNzIuMzc4LjczNiAxLjQwMi4wMyAxLjgwNGwtMTAuOTk1IDYuMjcyYTEuMDMgMS4wMyAwIDAgMS0xLjAxOSAwTC41MjYgMTYuNDNhMS4wMyAxLjAzIDAgMCAxIC4wMzQtMS44MDZsMy42Ni0xLjkxMWEuMzQzLjM0MyAwIDAgMCAuMDEtLjYwM0wuNTI0IDEwLjAyOWExLjAzIDEuMDMgMCAwIDEtLjA0MS0xLjc3bC4wMzYtLjAyMUw5LjYxOCAzLjA2YS43LjcgMCAwIDAgLjMwOC0uMzY5bC4wMTEtLjAzNmMuMzItLjk1MiAxLjA0Ni0xLjQ2NiAyLjA2My0xLjQ2NlptNS4wNzYgMTIuNjMtNC40OTIgMi41ODYtLjA0MS4wMjJhMS4wMiAxLjAyIDAgMCAxLS45NzMtLjAxOGwtNC40NzgtMi41MjdhLjY4LjY4IDAgMCAwLS42NS0uMDFMMy44NiAxNS4yMjRhLjM0My4zNDMgMCAwIDAtLjAxMi42MDJsNy44ODcgNC41MTVhLjY4LjY4IDAgMCAwIC42NzcgMGw3Ljk1Ni00LjU0N2EuMzQzLjM0MyAwIDAgMC0uMDEtLjYwMmwtMi42MjMtMS4zODRhLjY4LjY4IDAgMCAwLS42NTkuMDEyIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMS4xOWMxLjA4OCAwIDIuMDU2Ljc2OCAyLjA1NiAxLjcxNCAwIC45NDctLjkyMSAxLjcxNS0yLjA1NiAxLjcxNXEtLjE5NSAwLS41MDktLjA2NGEuNy43IDAgMCAwLS40NzUuMDc2bC03LjM3IDQuMTk1YS4zNDQuMzQ0IDAgMCAwIC4wMDEuNTk3bDcuOTkgNC40OWEuNjkuNjkgMCAwIDAgLjY2OSAwbDguMDM0LTQuNDY4YS4zNDMuMzQzIDAgMCAwIC4wMDMtLjU5OGwtMi41MDctMS40MjRhLjY4LjY4IDAgMCAwLS42Ny0uMDAzbC0yLjY0NyAxLjQ2OGEuMjMuMjMgMCAwIDAtLjExOS4xOGwtLjAwMS4wMjVjMCAuOTQ2LS45MjEgMS43MTQtMi4wNTYgMS43MTRzLTIuMDU2LS43NjgtMi4wNTYtMS43MTRjMC0uOTQ3LjkyMS0xLjcxNSAyLjA1Ni0xLjcxNXEuMDYzIDAgLjE0NS4wMDdsLjA4Ny4wMDguMDk2LjAxM2EuNy43IDAgMCAwIC40MjUtLjA4bDMuOTEzLTIuMTczYy4zLS4xNjYuNjYyLS4xNzEuOTY1LS4wMTdsLjA0LjAyMyA1LjQ2NSAzLjEwNGExLjAzIDEuMDMgMCAwIDEgLjAzIDEuNzczbC0uMDM3LjAyMS0zLjY1NiAyLjAzM2EuMzQzLjM0MyAwIDAgMCAuMDA3LjYwNGwzLjYyIDEuOTA2Yy43Mi4zNzguNzM2IDEuNDAyLjAzIDEuODA0bC0xMC45OTUgNi4yNzJhMS4wMyAxLjAzIDAgMCAxLTEuMDE5IDBMLjUyNiAxNi40M2ExLjAzIDEuMDMgMCAwIDEgLjAzNC0xLjgwNmwzLjY2LTEuOTExYS4zNDMuMzQzIDAgMCAwIC4wMS0uNjAzTC41MjQgMTAuMDI5YTEuMDMgMS4wMyAwIDAgMS0uMDQxLTEuNzdsLjAzNi0uMDIxTDkuNjE4IDMuMDZhLjcuNyAwIDAgMCAuMzA4LS4zNjlsLjAxMS0uMDM2Yy4zMi0uOTUyIDEuMDQ2LTEuNDY2IDIuMDYzLTEuNDY2Wm01LjA3NiAxMi42My00LjQ5MiAyLjU4Ni0uMDQxLjAyMmExLjAyIDEuMDIgMCAwIDEtLjk3My0uMDE4bC00LjQ3OC0yLjUyN2EuNjguNjggMCAwIDAtLjY1LS4wMUwzLjg2IDE1LjIyNGEuMzQzLjM0MyAwIDAgMC0uMDEyLjYwMmw3Ljg4NyA0LjUxNWEuNjguNjggMCAwIDAgLjY3NyAwbDcuOTU2LTQuNTQ3YS4zNDMuMzQzIDAgMCAwLS4wMS0uNjAybC0yLjYyMy0xLjM4NGEuNjguNjggMCAwIDAtLjY1OS4wMTIiLz48L3N2Zz4K\") center / contain no-repeat";

export type TraefikLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Traefik Proxy, brand colour #24A1C1. */
export function TraefikLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Traefik Proxy", style, ...props }: TraefikLogoProps) {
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

export default TraefikLogo;
