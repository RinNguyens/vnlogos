// Socket.io logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzAxMDEwMSIgZD0iTTk2LjQ1IDcuMzhjMzIuMjYtOC4yNyA2Ny45My0zLjQ1IDk2LjM4IDE0LjExIDM1Ljg0IDIxLjQ0IDU5LjI0IDYxLjk4IDU5Ljg0IDEwMy43MSAxLjMgNDIuMTUtMjAuNjYgODMuOTUtNTUuOTcgMTA2Ljg3LTM5LjI5IDI2LjQzLTkzLjY0IDI3LjQ0LTEzMy43NyAyLjMyLTQwLjktMjQuNDEtNjQuNzgtNzMuNjUtNTguNjQtMTIwLjkyIDQuOTQtNDkuOTUgNDMuNTItOTQgOTIuMTYtMTA2LjA5Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTkxLjUgMjcuOGM2MC45Ny0yNC40IDEzNS43NSAyMC42NiAxNDIuMDYgODYuMDMgOS44MiA1OC44Mi0zOSAxMTguNi05OC42IDEyMC4zMi01Ni42NyA1LjY2LTExMS40NC00Mi4zOS0xMTMuMDUtOTkuMy00LjIzLTQ2LjA4IDI2LjE0LTkxLjggNjkuNi0xMDcuMDUiLz48cGF0aCBmaWxsPSIjMDEwMTAxIiBkPSJNOTcuNjQgMTIxLjY5YzI3LjMyLTIyLjMzIDU0LjA2LTQ1LjQzIDgxLjk4LTY3LjEtMTQuNjUgMjIuNS0yOS43MSA0NC43MS00NC4zNiA2Ny4yMi0xMi41Ni4wNi0yNS4xMi4wNi0zNy42Mi0uMTJtMjMuMSAxMi40NGMxMi42MiAwIDI1LjE4IDAgMzcuNzQuMTgtMjcuNSAyMi4yLTU0LjExIDQ1LjQ5LTgyLjEgNjcuMSAxNC42NS0yMi41IDI5LjcxLTQ0Ljc3IDQ0LjM2LTY3LjI4Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTk2LjQ1IDcuMzhjMzIuMjYtOC4yNyA2Ny45My0zLjQ1IDk2LjM4IDE0LjExIDM1Ljg0IDIxLjQ0IDU5LjI0IDYxLjk4IDU5Ljg0IDEwMy43MSAxLjMgNDIuMTUtMjAuNjYgODMuOTUtNTUuOTcgMTA2Ljg3LTM5LjI5IDI2LjQzLTkzLjY0IDI3LjQ0LTEzMy43NyAyLjMyLTQwLjktMjQuNDEtNjQuNzgtNzMuNjUtNTguNjQtMTIwLjkyIDQuOTQtNDkuOTUgNDMuNTItOTQgOTIuMTYtMTA2LjA5Ii8+PHBhdGggZmlsbD0iIzBhMGEwYSIgZD0iTTkxLjUgMjcuOGM2MC45Ny0yNC40IDEzNS43NSAyMC42NiAxNDIuMDYgODYuMDMgOS44MiA1OC44Mi0zOSAxMTguNi05OC42IDEyMC4zMi01Ni42NyA1LjY2LTExMS40NC00Mi4zOS0xMTMuMDUtOTkuMy00LjIzLTQ2LjA4IDI2LjE0LTkxLjggNjkuNi0xMDcuMDUiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNOTcuNjQgMTIxLjY5YzI3LjMyLTIyLjMzIDU0LjA2LTQ1LjQzIDgxLjk4LTY3LjEtMTQuNjUgMjIuNS0yOS43MSA0NC43MS00NC4zNiA2Ny4yMi0xMi41Ni4wNi0yNS4xMi4wNi0zNy42Mi0uMTJtMjMuMSAxMi40NGMxMi42MiAwIDI1LjE4IDAgMzcuNzQuMTgtMjcuNSAyMi4yLTU0LjExIDQ1LjQ5LTgyLjEgNjcuMSAxNC42NS0yMi41IDI5LjcxLTQ0Ljc3IDQ0LjM2LTY3LjI4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOTM2LjAxNGExMi4yIDEyLjIgMCAwIDAtMi45NzUuMzc4QzQuMjgxIDEuNTU1LjU2OCA1Ljc5NC4wOTEgMTAuNjAyYy0uNTkgNC41NDggMS43MDkgOS4yODUgNS42NDQgMTEuNjM0IDMuODYxIDIuNDE4IDkuMDkzIDIuMzIgMTIuODc0LS4yMjMgMy4zOTctMi4yMDYgNS41MTItNi4yMjggNS4zODYtMTAuMjg1LS4wNTgtNC4wMTYtMi4zMS03LjkxNi01Ljc2LTkuOThDMTYuMzU1LjU4OSAxNC4xNDQuMDA2IDExLjkzNy4wMTVtLS4wNjMgMS42OTZjNC45NDUtLjAwNyA5Ljc4OSAzLjgxMyAxMC4yODIgOC45MjQuOTQ1IDUuNjYtMy43NTMgMTEuNDEzLTkuNDg4IDExLjU4LTUuNDU0LjU0NC0xMC43MjQtNC4wOC0xMC44OC05LjU1Ny0uNDA2LTQuNDM0IDIuNTE3LTguODM0IDYuNjk4LTEwLjNhOS4xIDkuMSAwIDAgMSAzLjM4OC0uNjQ2em01LjA5MSAzLjIyNWMtMi42ODcgMi4wODQtNS4yNiA0LjMwNy03Ljg4OSA2LjQ1NiAxLjIwMy4wMTcgMi40MTIuMDE2IDMuNjIxLjAxIDEuNDEtMi4xNjUgMi44Ni00LjMgNC4yNjgtNi40NjdNMTEuMyAxMi41ODhjLTEuNDEgMi4xNjYtMi44NiA0LjMwOS00LjI3IDYuNDc0IDIuNjkzLTIuMDggNS4yNTUtNC4zMiA3LjkwMi02LjQ1NmEyNTUgMjU1IDAgMCAwLTMuNjMyLS4wMTgiLz48L3N2Zz4K\") center / contain no-repeat";

export type SocketIoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Socket.io, brand colour #010101. */
export function SocketIoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Socket.io", style, ...props }: SocketIoLogoProps) {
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

export default SocketIoLogo;
