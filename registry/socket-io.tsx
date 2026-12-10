// Socket.io logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzAxMDEwMSIgZD0iTTk2LjQ0NyA3LjM4MmMzMi4yNjctOC4yNzUgNjcuOTI5LTMuNDUzIDk2LjM4NiAxNC4xMSAzNS44NCAyMS40MzMgNTkuMjM4IDYxLjk3NiA1OS44MzMgMTAzLjcxIDEuMzEgNDIuMTUtMjAuNjU5IDgzLjk0NC01NS45NjMgMTA2Ljg2NS0zOS4yOTMgMjYuNDMzLTkzLjY0OCAyNy40NDYtMTMzLjc3NSAyLjMyMi00MC45LTI0LjQxLTY0Ljc3NC03My42NDUtNTguNjQxLTEyMC45MTYgNC45NC00OS45NSA0My41Mi05NC4wMDUgOTIuMTYtMTA2LjA5Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTkxLjUwNSAyNy44MDNjNjAuOTY0LTI0LjQxIDEzNS43NCAyMC42NTggMTQyLjA1IDg2LjAyOCA5LjgyNCA1OC44Mi0zOC45OTUgMTE4LjU5My05OC41OSAxMjAuMzItNTYuNjc3IDUuNjU2LTExMS40NDktNDIuMzktMTEzLjA1Ni05OS4zMDQtNC4yMjctNDYuMDggMjYuMTM2LTkxLjgwMyA2OS41OTYtMTA3LjA0NCIvPjxwYXRoIGZpbGw9IiMwMTAxMDEiIGQ9Ik05Ny42MzcgMTIxLjY5YzI3LjMyNy0yMi4zMjYgNTQuMDU4LTQ1LjQyNiA4MS45OC02Ny4wOTctMTQuNjQ2IDIyLjUwNS0yOS43MDggNDQuNzExLTQ0LjM1NCA2Ny4yMTUtMTIuNTYyLjA2LTI1LjEyMy4wNi0zNy42MjYtLjExOW0yMy4xIDEyLjQ0M2MxMi42MjEgMCAyNS4xODMgMCAzNy43NDUuMTc5LTI3LjUwNSAyMi4yMDYtNTQuMTE3IDQ1LjQ4NC04Mi4wOTkgNjcuMDk2IDE0LjY0Ni0yMi41MDUgMjkuNzA4LTQ0Ljc3IDQ0LjM1NC02Ny4yNzUiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTk2LjQ0NyA3LjM4MmMzMi4yNjctOC4yNzUgNjcuOTI5LTMuNDUzIDk2LjM4NiAxNC4xMSAzNS44NCAyMS40MzMgNTkuMjM4IDYxLjk3NiA1OS44MzMgMTAzLjcxIDEuMzEgNDIuMTUtMjAuNjU5IDgzLjk0NC01NS45NjMgMTA2Ljg2NS0zOS4yOTMgMjYuNDMzLTkzLjY0OCAyNy40NDYtMTMzLjc3NSAyLjMyMi00MC45LTI0LjQxLTY0Ljc3NC03My42NDUtNTguNjQxLTEyMC45MTYgNC45NC00OS45NSA0My41Mi05NC4wMDUgOTIuMTYtMTA2LjA5Ii8+PHBhdGggZmlsbD0iIzBhMGEwYSIgZD0iTTkxLjUwNSAyNy44MDNjNjAuOTY0LTI0LjQxIDEzNS43NCAyMC42NTggMTQyLjA1IDg2LjAyOCA5LjgyNCA1OC44Mi0zOC45OTUgMTE4LjU5My05OC41OSAxMjAuMzItNTYuNjc3IDUuNjU2LTExMS40NDktNDIuMzktMTEzLjA1Ni05OS4zMDQtNC4yMjctNDYuMDggMjYuMTM2LTkxLjgwMyA2OS41OTYtMTA3LjA0NCIvPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik05Ny42MzcgMTIxLjY5YzI3LjMyNy0yMi4zMjYgNTQuMDU4LTQ1LjQyNiA4MS45OC02Ny4wOTctMTQuNjQ2IDIyLjUwNS0yOS43MDggNDQuNzExLTQ0LjM1NCA2Ny4yMTUtMTIuNTYyLjA2LTI1LjEyMy4wNi0zNy42MjYtLjExOW0yMy4xIDEyLjQ0M2MxMi42MjEgMCAyNS4xODMgMCAzNy43NDUuMTc5LTI3LjUwNSAyMi4yMDYtNTQuMTE3IDQ1LjQ4NC04Mi4wOTkgNjcuMDk2IDE0LjY0Ni0yMi41MDUgMjkuNzA4LTQ0Ljc3IDQ0LjM1NC02Ny4yNzUiLz48L3N2Zz4K";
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
