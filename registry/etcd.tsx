// etcd logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0OCI+PHBhdGggZmlsbD0iIzQxOWVkYSIgZD0iTTI1Mi4zOSAxMjguMDZxLTEuNzguMTUtMy43LjE1YTQ4IDQ4IDAgMCAxLTIxLjE4LTQuOTQgMTk2IDE5NiAwIDAgMCAyLjg1LTM3LjQ4IDE5NSAxOTUgMCAwIDAtMjQuMjYtMjguNzUgNDggNDggMCAwIDEgMTcuMS0xOC4zMmwzLjEzLTEuOTQtMi40NC0yLjc1YTEyOCAxMjggMCAwIDAtNDQuNjItMzIuNTVMMTc1Ljg3IDBsLS44NiAzLjU5YTQ4IDQ4IDAgMCAxLTEyLjEgMjEuOTYgMTk0IDE5NCAwIDAgMC0zNC45NS0xNC40IDE5NCAxOTQgMCAwIDAtMzQuOSAxNC4zN0E0OCA0OCAwIDAgMSA4MSAzLjYxTDgwLjEzLjAybC0zLjM4IDEuNDdhMTI5IDEyOSAwIDAgMC00NC42MSAzMi41M2wtMi40NSAyLjc2IDMuMTMgMS45NGE0OCA0OCAwIDAgMSAxNy4wNSAxOC4yMiAxOTYgMTk2IDAgMCAwLTI0LjIxIDI4LjY0Yy0uMjggMTIuNDguNiAyNS4xMiAyLjc4IDM3Ljc0YTQ4IDQ4IDAgMCAxLTI0Ljc2IDQuNzRMMCAxMjcuNzhsLjM1IDMuNjhhMTI3IDEyNyAwIDAgMCAxNy4xNSA1Mi41MmwxLjg3IDMuMTcgMi44LTIuMzhhNDggNDggMCAwIDEgMjIuNzUtMTAuNjUgMTk1IDE5NSAwIDAgMCAxOS40NiAzMS43IDE5NyAxOTcgMCAwIDAgMzYuODcgOS4wNiA0OCA0OCAwIDAgMS0zLjA3IDI1LjE3bC0xLjQgMy40MSAzLjYuOGExMjkgMTI5IDAgMCAwIDI3LjYzIDMuMDVsMjcuNjMtMy4wNiAzLjYtLjc5LTEuNC0zLjQyYTQ4IDQ4IDAgMCAxLTMuMDctMjUuMTggMTk3IDE5NyAwIDAgMCAzNi43NC05LjA0QTE5NSAxOTUgMCAwIDAgMjExIDE3NC4wOWE0OCA0OCAwIDAgMSAyMi44NSAxMC42NmwyLjgxIDIuMzggMS44Ni0zLjE3YTEyNi41IDEyNi41IDAgMCAwIDE3LjE0LTUyLjUxbC4zNS0zLjY3em0tODQuOSA0NC45YTE1MSAxNTEgMCAwIDEtMzkuNTMgNS4zNSAxNTEgMTUxIDAgMCAxLTM5LjU2LTUuMzUgMTUzIDE1MyAwIDAgMS0xNi45NC0zNS42NyAxNTEgMTUxIDAgMCAxLTcuMTMtMzkuMTMgMTUxIDE1MSAwIDAgMSAyOC42Ni0yNy4zIDE1MyAxNTMgMCAwIDEgMzQuOTctMTkgMTUzIDE1MyAwIDAgMSAzNC45IDE4Ljk2IDE1MiAxNTIgMCAwIDEgMjguNzkgMjcuNDcgMTUyIDE1MiAwIDAgMS03LjIgMzguOTYgMTUzIDE1MyAwIDAgMS0xNi45NiAzNS43MW0tMjguNzQtNjNhMTYuNyAxNi43IDAgMSAwIDMzLjQgMCAxNi43IDE2LjcgMCAwIDAtMzMuNCAwbS0yMS41OCAwYTE2LjcgMTYuNyAwIDEgMS0zMy40IDAgMTYuNyAxNi43IDAgMCAxIDMzLjQgMCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTAuOTkgMTAuNzJhMS41NyAxLjU3IDAgMSAxLTEuNTctMS41NyAxLjU3IDEuNTcgMCAwIDEgMS41NyAxLjU2bTIuMDIgMGExLjU3IDEuNTcgMCAxIDAgMS41Ni0xLjU2IDEuNTYgMS41NiAwIDAgMC0xLjU2IDEuNTZtMTAuNjUgMS43LS4zNC4wMmE0LjUgNC41IDAgMCAxLTItLjQ3IDE5IDE5IDAgMCAwIC4yOC0zLjUxIDE4IDE4IDAgMCAwLTIuMjgtMi43IDQuNSA0LjUgMCAwIDEgMS42LTEuNzFsLjMtLjE5LS4yMy0uMjZBMTIgMTIgMCAwIDAgMTYuOC41NGwtLjMyLS4xMy0uMDguMzNhNC41IDQuNSAwIDAgMS0xLjE0IDIuMDZBMTggMTggMCAwIDAgMTIgMS40NSAxOCAxOCAwIDAgMCA4LjcyIDIuOCA0LjUgNC41IDAgMCAxIDcuNi43NUw3LjUxLjQgNy4yLjU1QTEyIDEyIDAgMCAwIDMuMDEgMy42bC0uMjMuMjYuMy4xOGE0LjUgNC41IDAgMCAxIDEuNiAxLjcgMTggMTggMCAwIDAtMi4yNyAyLjcgMTggMTggMCAwIDAgLjI2IDMuNTMgNC41IDQuNSAwIDAgMS0xLjk4LjQ2bC0uMzUtLjAyTDAgMTIuNGwuMDMuMzRhMTIgMTIgMCAwIDAgMS42MSA0LjkybC4xOC4zLjI2LS4yMmE0LjUgNC41IDAgMCAxIDIuMTMtMSAxOCAxOCAwIDAgMCAxLjgzIDIuOTcgMTkgMTkgMCAwIDAgMy40NS44NSA0LjUgNC41IDAgMCAxLS4yOCAyLjM2bC0uMTQuMzIuMzQuMDhhMTIgMTIgMCAwIDAgMi42LjI4bDIuNTgtLjI4LjM0LS4wOC0uMTMtLjMyYTQuNSA0LjUgMCAwIDEtLjI5LTIuMzYgMTkgMTkgMCAwIDAgMy40NC0uODUgMTggMTggMCAwIDAgMS44My0yLjk3IDQuNSA0LjUgMCAwIDEgMi4xNCAxbC4yNy4yMi4xNy0uM2ExMiAxMiAwIDAgMCAxLjYtNC45MmwuMDQtLjM0em0tNy45NiA0LjIxYTE0IDE0IDAgMCAxLTcuNDEgMCAxNCAxNCAwIDAgMS0yLjI2LTcuMDEgMTQgMTQgMCAwIDEgMi42OS0yLjU2QTE0IDE0IDAgMCAxIDEyIDUuMjdhMTQgMTQgMCAwIDEgMy4yNyAxLjc4IDE0IDE0IDAgMCAxIDIuNyAyLjU3IDE0IDE0IDAgMCAxLS42OCAzLjY1IDE0IDE0IDAgMCAxLTEuNTkgMy4zNSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type EtcdLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** etcd, brand colour #419EDA. */
export function EtcdLogo({ size = 48, variant = "icon", color = "currentColor", alt = "etcd", style, ...props }: EtcdLogoProps) {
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

export default EtcdLogo;
