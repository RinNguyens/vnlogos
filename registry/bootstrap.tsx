// Bootstrap logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIwNCI+PHRpdGxlPkJvb3RzdHJhcDwvdGl0bGU+PHBhdGggZmlsbD0iIzdlMTNmOCIgZD0iTTUzLjE3IDBjLTE0LjYgMC0yNS40MSAxMi43OS0yNC45MyAyNi42NS40NyAxMy4zMi0uMTQgMzAuNTctNC40OCA0NC42NEMxOS40IDg1LjQgMTIuMDMgOTQuMzQgMCA5NS41djEyLjk1YzEyLjAzIDEuMTUgMTkuNCAxMC4wOSAyMy43NiAyNC4yIDQuMzQgMTQuMDcgNC45NCAzMS4zMiA0LjQ4IDQ0LjY0LS40OCAxMy44NiAxMC4zMyAyNi42NSAyNC45MyAyNi42NWgxNDkuNjhjMTQuNiAwIDI1LjQxLTEyLjc4IDI0LjkzLTI2LjY1LS40Ny0xMy4zMi4xNC0zMC41NyA0LjQ4LTQ0LjY0IDQuMzYtMTQuMSAxMS43LTIzLjA1IDIzLjc0LTI0LjJWOTUuNWMtMTIuMDMtMS4xNS0xOS4zOC0xMC4wOS0yMy43NC0yNC4yLTQuMzQtMTQuMDctNC45NS0zMS4zMi00LjQ4LTQ0LjY0QzIyOC4yNiAxMi43OSAyMTcuNDYgMCAyMDIuODUgMHptMTIwLjM5IDEyNS41M2MwIDE5LjEtMTQuMjQgMzAuNjctMzcuODcgMzAuNjdIOTUuNDZhNC4zNCA0LjM0IDAgMCAxLTQuMzQtNC4zNHYtOTkuOGE0LjM0IDQuMzQgMCAwIDEgNC4zNC00LjMzaDQwYzE5LjcgMCAzMi42MyAxMC42NyAzMi42MyAyNy4wNiAwIDExLjUtOC43IDIxLjgtMTkuNzggMjMuNnYuNmMxNS4xIDEuNjYgMjUuMjUgMTIuMTEgMjUuMjUgMjYuNTRNMTMxLjMgNjEuNDhoLTIyLjk0djMyLjRoMTkuMzJjMTQuOTQgMCAyMy4xNy02LjAxIDIzLjE3LTE2Ljc2IDAtMTAuMDctNy4wOC0xNS42NC0xOS41NS0xNS42NG0tMjIuOTQgNDUuMjZ2MzUuN2gyMy43OWMxNS41NCAwIDIzLjc4LTYuMjQgMjMuNzgtMTcuOTZzLTguNDYtMTcuNzQtMjQuNzgtMTcuNzR6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MTIiIGhlaWdodD0iNDA4IiBmaWxsPSIjZmZmIj48cGF0aCBkPSJNMTA2LjM0IDBDNzcuMTMgMCA1NS41MiAyNS41OCA1Ni40OCA1My4zMmMuOTMgMjYuNjUtLjI4IDYxLjE3LTguOTYgODkuMzFDMzguOCAxNzAuODYgMjQuMDcgMTg4LjcxIDAgMTkxdjI2YzI0LjA3IDIuMyAzOC44IDIwLjE0IDQ3LjUyIDQ4LjM3IDguNjggMjguMTUgOS44OSA2Mi42NiA4Ljk2IDg5LjMxLS45NiAyNy43NCAyMC42NSA1My4zMiA0OS44NiA1My4zMkg0MDUuN2MyOS4yIDAgNTAuODItMjUuNTggNDkuODYtNTMuMzItLjkzLTI2LjY1LjI3LTYxLjE3IDguOTYtODkuMzEgOC43Mi0yOC4yMyAyMy40MS00Ni4wOCA0Ny40OC00OC4zN3YtMjZjLTI0LjA3LTIuMy0zOC43Ni0yMC4xNC00Ny40OC00OC4zNy04LjY5LTI4LjE0LTkuOS02Mi42Ni04Ljk2LTg5LjMxQzQ1Ni41MiAyNS41OCA0MzQuOSAwIDQwNS42OSAwek0zNDIuOSAyNTEuMWMwIDM4LjItMjguNSA2MS4zNi03NS44IDYxLjM2aC04Ny4yYTIgMiAwIDAgMS0yLTJ2LTIxM2EyIDIgMCAwIDEgMi0yaDg2Ljc0YzM5LjQ0IDAgNjUuMzIgMjEuMzUgNjUuMzIgNTQuMTQgMCAyMy0xNy40IDQzLjYtMzkuNiA0Ny4yMXYxLjJjMzAuMiAzLjMyIDUwLjU0IDI0LjIyIDUwLjU0IDUzLjFtLTg0LjU4LTEyOC4xMmgtNDUuOXY2NC44MWgzOC42NmMyOS44OSAwIDQ2LjM3LTEyLjAzIDQ2LjM3LTMzLjUzIDAtMjAuMTUtMTQuMTctMzEuMjgtMzkuMTMtMzEuMjhtLTQ1LjkgOTAuNTN2NzEuNDNoNDcuNmMzMS4xMiAwIDQ3LjYtMTIuNDggNDcuNi0zNS45NHMtMTYuOTUtMzUuNS00OS42LTM1LjV6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIwNCI+PHRpdGxlPkJvb3RzdHJhcDwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNTMuMiAwYTI1LjUgMjUuNSAwIDAgMC0yNSAyNi43Yy41IDEzLjMtLjEgMzAuNS00LjQgNDQuNlMxMiA5NC4zIDAgOTUuNXYxM2MxMiAxIDE5LjQgMTAgMjMuOCAyNC4xYTE0NCAxNDQgMCAwIDEgNC40IDQ0LjcgMjUuNSAyNS41IDAgMCAwIDI1IDI2LjZoMTQ5LjZhMjUuNSAyNS41IDAgMCAwIDI1LTI2LjZjLS41LTEzLjMuMS0zMC42IDQuNS00NC43IDQuMy0xNCAxMS43LTIzIDIzLjctMjQuMnYtMTNjLTEyLTEtMTkuNC0xMC0yMy43LTI0LjEtNC40LTE0LTUtMzEuMy00LjUtNDQuNmEyNS41IDI1LjUgMCAwIDAtMjUtMjYuN3ptMTIwLjQgMTI1LjVjMCAxOS4xLTE0LjMgMzAuNy0zOCAzMC43aC00MGE0LjMgNC4zIDAgMCAxLTQuNC00LjNWNTJhNC4zIDQuMyAwIDAgMSA0LjQtNC40aDQwYzE5LjcgMCAzMi42IDEwLjcgMzIuNiAyNyAwIDExLjYtOC43IDIxLjktMTkuOCAyMy43di42YzE1LjEgMS43IDI1LjMgMTIuMSAyNS4zIDI2LjVtLTQyLjMtNjRoLTIzdjMyLjRoMTkuNGMxNSAwIDIzLjItNiAyMy4yLTE2LjggMC0xMC03LjEtMTUuNi0xOS42LTE1LjZtLTIzIDQ1LjJ2MzUuN2gyMy44YzE1LjYgMCAyMy44LTYuMiAyMy44LTE4cS0uMS0xNy42LTI0LjgtMTcuN3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type BootstrapLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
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

export default BootstrapLogo;
