// Renovate logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPnJlbm92YXRlPC90aXRsZT48Y2lyY2xlIGN4PSIxMjgiIGN5PSIxMjgiIHI9IjEyOCIgZmlsbD0iIzQ5N2M5YiIvPjxwYXRoIGZpbGw9IiNlOGZlZmYiIGQ9Im0xNzguMiA3MC45IDE0LjYgMTQuNmExMS40IDExLjQgMCAwIDEgMCAxNi43bC0zOSAzOS42YTMuNSAzLjUgMCAwIDAtLjIgNC42bDggOSAxLjEtMWExMSAxMSAwIDAgMSAxNS4zIDBsMzIuNyAzMmM0LjIgNC44IDQuMiAxMS44IDAgMTZsLTUuNSA1LjVjLTIuMSAyLjEtNSAyLjgtNy43IDIuOHMtNS42LS43LTcuNy0yLjhsLTMyLjYtMzIuN2ExMSAxMSAwIDAgMS0xLjQtMTMuNmwtOC4yLTkuM2ExMiAxMiAwIDAgMSAwLTE2LjdsMzktMzljMS4zLTEuNCAxLjMtNC4yIDAtNC45bC0xNC0xNC42YTMuNSAzLjUgMCAwIDAtNC44IDBsLTYuMy02LjJjNC42LTQuNiAxMi00LjYgMTYuNyAwbS03LjMgODdoLS41Yy0uNyAwLTIuMSAwLTIuOCAxLjNsLTUuNiA1Yy0xLjQgMi0xLjQgNC44IDAgNi4ybDMyLjcgMzIuN2E0LjIgNC4yIDAgMCAwIDYuMyAwbDQuOC01LjZjMi4xLTEuNCAyLjEtNC4yIDAtNi4zbC0zMi0zMmMtMS4xLTEuMS0xLjgtMS4zLTIuOS0xLjMiLz48cGF0aCBmaWxsPSIjNzdiM2IyIiBkPSJtMTU2LjYgNzIuNCA5IDljMi43IDIuOCAyLjcgNy42IDAgMTEuMWwtNzAuMyA3MC4zYTcuNiA3LjYgMCAwIDEtMTAuNCAwbC05LjctOS43YTcuNiA3LjYgMCAwIDEgMC0xMC40bDcwLjItNzAuM2MzLjUtMy40IDguNC0zLjQgMTEuMiAwbS00OS4zLTE4LjlMMTE5LjggNDFsMTIuNSAxMi41LTEyLjUgMTIuNnptLTYyLjYgNjIgMTIuNS0xMi42IDEyLjUgMTIuNkw1Ny4yIDEyOHptMjQuMy0yNSAxMi41LTEyLjYgMTIuNiAxMi41TDgxLjUgMTAzeiIvPjxwYXRoIGZpbGw9IiM3M2E5YWUiIGQ9Ik05NCA5MC40IDEwNi43IDc4IDExOSA5MC40IDEwNi42IDEwM3ptLTI0LjMgMjVMODIuMiAxMDNsMTIuNiAxMi42TDgyLjIgMTI4eiIvPjxwYXRoIGZpbGw9IiNmMGY5ZmUiIGQ9Im04MS41IDEwMyAxMi42LTEyLjYgMTIuNSAxMi41TDk0IDExNS41em0zNy42LTM3LjYgMTIuNS0xMi41IDEyLjYgMTIuNS0xMi42IDEyLjV6TTU3LjIgMTI4bDEyLjUtMTIuNUw4Mi4yIDEyOGwtMTIuNSAxMi41eiIvPjxwYXRoIGZpbGw9IiM3N2IzYjIiIGQ9Im05NCA2NS40IDEyLjYtMTIuNkwxMTkgNjUuNGwtMTIuNSAxMi41ek01Ni42IDc3LjkgNjkgNjZsMTIuNSAxMS44TDY5IDkwLjR6TTk0LjggNDFsMTIuNS0xMi41TDExOS44IDQxbC0xMi41IDEyLjV6TTE5LjYgOTAuNCAzMi4xIDc4bDEyLjYgMTIuNUwzMiAxMDN6bTM3LjYtMzYuOUw2OS43IDQxbDEyLjUgMTIuNS0xMi41IDEyLjZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNy42IDBhMS43IDEuNyAwIDAgMC0xLjIzLjQ3IDEuNyAxLjcgMCAwIDAtLjA3IDIuNDJsMi42MSAyLjc2YS42LjYgMCAwIDEtLjAyLjkuNjMuNjMgMCAwIDEtLjktLjA0TDYuNzQgNS4xOGExLjczIDEuNzMgMCAwIDAtMi40Mi0uMDcgMS43IDEuNyAwIDAgMC0uMDggMi40MmwxLjg4IDJhLjYzLjYzIDAgMCAxLS4wMi44OC42LjYgMCAwIDEtLjktLjAybC0uNjgtLjczLS4wMi0uMDJhMS43MyAxLjczIDAgMCAwLTIuNDItLjA4QTEuNyAxLjcgMCAwIDAgMS45OSAxMmwyLjI2IDIuNDQuMzUuMzcuMDItLjEyYTEuOCAxLjggMCAwIDAgLjQ5IDEuNDdsLjE0LjE1IDEuMjkgMS4yOGMuNjguNjggMS44LjY4IDIuNDcgMGwuNTItLjUyIDEuNi0xLjU5IDEuMS0xLjA5IDEuNzYtMS43NiAyLjU0LTIuNTJhMS43NSAxLjc1IDAgMCAwIDAtMi40N2wtLjQ1LS40NGExLjMgMS4zIDAgMCAxIDEuNTguMmwxLjA2IDEuMDZjLjkuOS45IDIuMzUgMCAzLjI0bC0zLjUgMy40OWExLjQzIDEuNDMgMCAwIDAgMCAyLjAzbC41LjUtLjY3LjY3YS41LjUgMCAwIDAtLjAzLjY5bC4xNS4xOCAyLjUtMi40OS0uMTktLjE1YS41LjUgMCAwIDAtLjM2LS4xMS41LjUgMCAwIDAtLjMzLjE1bC0uNjUuNjQtLjUtLjVhLjg0Ljg0IDAgMCAxIDAtMS4ybDMuNDktMy40OGEyLjkgMi45IDAgMCAwIDAtNC4wOGwtMS4wNi0xLjA1YTIgMiAwIDAgMC0xLjMzLS41NXEtLjU5IDAtMS4wOC4zNGwtLjU3LS41NmExLjcgMS43IDAgMCAwLTEuMjMtLjUxbC0uMi4wMS0uOTUtMS4wMy0xLjI4LTEuMzZMOC44LjU0QTEuNyAxLjcgMCAwIDAgNy42IDBtLS4wMi42NGExIDEgMCAwIDEgLjc2LjM0bDIuNjMgMi43OCAxLjI3IDEuMzUuNzUuODJhMiAyIDAgMCAwLS4zNy4yOGwtMy45IDMuOS0zLjYxIDMuNThhMiAyIDAgMCAwLS4zMS40M3YtLjAybC0uMDktLjEtMi4yNS0yLjQ1YTEuMDYgMS4wNiAwIDAgMSAuMDQtMS41MiAxLjEgMS4xIDAgMCAxIDEuNTMuMDR2LjAxbC43Ljc0YTEuMjcgMS4yNyAwIDAgMCAxLjguMDYgMS4yNyAxLjI3IDAgMCAwIC4wNS0xLjhMNC43IDcuMWExLjA2IDEuMDYgMCAwIDEgLjA0LTEuNTMgMS4xIDEuMSAwIDAgMSAxLjUzLjA1bDEuMjYgMS4zM2ExLjI3IDEuMjcgMCAwIDAgMS43OS4wNiAxLjI3IDEuMjcgMCAwIDAgLjA1LTEuOGwtMi42LTIuNzZBMS4wNiAxLjA2IDAgMCAxIDYuOC45M2ExIDEgMCAwIDEgLjc4LS4zbTYuMjggNS43cS4yMSAwIC40MS4wOGExIDEgMCAwIDAtLjQxLS4wOG0uNDQuMXEuMTkuMDguMzQuMjNhMSAxIDAgMCAwLS4zNC0uMjNtLTkuNTIgNy43M2EyIDIgMCAwIDAtLjE2LjQ3IDIgMiAwIDAgMSAuMTYtLjQ3bTEzLjQgMy4wNC0yLjU2IDIuNTUgMi44NSAzLjQ0LjE0LjE1Yy44Ny44NyAyLjMxLjg5IDMuMiAwYTIuMjUgMi4yNSAwIDAgMC0uMTUtMy4zM3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type RenovatebotLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Renovate, brand colour #308BE3. */
export function RenovatebotLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Renovate", style, ...props }: RenovatebotLogoProps) {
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

export default RenovatebotLogo;
