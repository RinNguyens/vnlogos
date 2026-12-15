// Nhost logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MyI+PHRpdGxlPk5ob3N0PC90aXRsZT48cGF0aCBmaWxsPSIjMDA1MmNkIiBkPSJNMjMyLjEgNTguNSAxMzcgMy43YTI4IDI4IDAgMCAwLTI3LjcgMCAyOCAyOCAwIDAgMC0xMy45IDIzLjl2Ny4xbC02LjItMy41YTI4IDI4IDAgMCAwLTI3LjcgMCAyOCAyOCAwIDAgMC0xMy44IDI0djdsLTYuMi0zLjVhMjggMjggMCAwIDAtMjcuNyAwQTI4IDI4IDAgMCAwIDAgODIuN3YxNzEuN2ExMyAxMyAwIDAgMCAyMSAxMC4ybDQ3LjItMzcuMiA3Mi44IDQyYTEzIDEzIDAgMCAwIDEzIDAgMTMgMTMgMCAwIDAgNi41LTExLjNWMTU0LjhhNDggNDggMCAwIDAtMjMuOC00MS4zbC0yMy45LTEzLjdWMjcuNmExMC4zIDEwLjMgMCAwIDEgMTUuNS04LjlsOTUuMSA1NC44YTMwIDMwIDAgMCAxIDE1LjIgMjYuM3YxMjguN2MwIDMuNi0yIDctNS4xIDguOWwtMjUuMiAxNC41VjEyNy4yQTQ4IDQ4IDAgMCAwIDE4NC40IDg2bC01OC42LTMzLjd2MjBsNTAgMjguN2EzMCAzMCAwIDAgMSAxNS4xIDI2LjJ2MTMyLjJjMCA0LjYgMi41IDkgNi41IDExLjNhMTMgMTMgMCAwIDAgMTMgMGwzMS44LTE4LjNjOC41LTUgMTMuOC0xNC4xIDEzLjgtMjRWOTkuN2E0OCA0OCAwIDAgMC0yMy45LTQxLjJtLTEwNC4xIDcwYTMwIDMwIDAgMCAxIDE1LjEgMjYuM3Y5NS44TDgzIDIxNmwxOS4zLTE1LjJhMjcgMjcgMCAwIDAgMTAuNi0yMS43di01OS4yem0tMzIuNi0xOC43VjE3OXEwIDUtMy45IDhsLTc0LjIgNTguNFY4Mi42YTEwLjMgMTAuMyAwIDAgMSAxNS41LTlsMTUgOC43VjIwNUw2NSAxOTEuNFY1NWExMC4zIDEwLjMgMCAwIDEgMTUuNC05bDE1IDguN3YzNUw3OCA3OS43djIweiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MyI+PHRpdGxlPk5ob3N0PC90aXRsZT48cGF0aCBmaWxsPSIjMDA1OGRjIiBkPSJNMjMyLjEgNTguNTIgMTM2Ljk2IDMuNjhhMjcuOSAyNy45IDAgMCAwLTI3LjY5IDAgMjcuNyAyNy43IDAgMCAwLTEzLjgzIDIzLjkxdjcuMTZsLTYuMi0zLjU4YTI3LjkgMjcuOSAwIDAgMC0yNy42OSAwIDI3LjcgMjcuNyAwIDAgMC0xMy44MyAyMy45NXY3LjE1bC02LjItMy41N2EyNy45IDI3LjkgMCAwIDAtMjcuNjggMEEyNy43IDI3LjcgMCAwIDAgMCA4Mi42MnYxNzEuNzdhMTMuMDIgMTMuMDIgMCAwIDAgMjEuMDcgMTAuMmw0Ny4xOC0zNy4xNUwxNDEgMjY5LjM2YTEzLjIgMTMuMiAwIDAgMCAxMy4wMiAwIDEzIDEzIDAgMCAwIDYuNTEtMTEuMjVWMTU0Ljc2YTQ3LjcgNDcuNyAwIDAgMC0yMy44Ni00MS4yNGwtMjMuODYtMTMuNzZWMjcuNjJhMTAuMzIgMTAuMzIgMCAwIDEgMTUuNDgtOC45Mmw5NS4xNSA1NC44MWEzMC40IDMwLjQgMCAwIDEgMTUuMTggMjYuMjR2MTI4LjczYzAgMy42Ni0xLjk4IDcuMDgtNS4xNiA4LjkxbC0yNS4yIDE0LjUzVjEyNy4yNEE0Ny43IDQ3LjcgMCAwIDAgMTg0LjQgODZsLTU4LjU3LTMzLjc0djIwbDQ5LjkgMjguNzRhMzAuNCAzMC40IDAgMCAxIDE1LjE4IDI2LjI0VjI1OS40YzAgNC42IDIuNSA4LjkzIDYuNTEgMTEuMjVhMTMuMiAxMy4yIDAgMCAwIDEzLjAyIDBsMzEuNzItMTguMjhBMjcuNyAyNy43IDAgMCAwIDI1NiAyMjguNDRWOTkuNzJhNDcuOSA0Ny45IDAgMCAwLTIzLjktNDEuMk0xMjcuOTYgMTI4LjVhMzAuNCAzMC40IDAgMCAxIDE1LjE5IDI2LjI1djk1Ljg5TDgyLjkgMjE1LjkzbDE5LjM0LTE1LjJhMjcuNCAyNy40IDAgMCAwIDEwLjU0LTIxLjY5di01OS4yNWwxNS4xOSA4Ljcyem0tMzIuNTMtMTguNzR2NjkuMjVhMTAuMiAxMC4yIDAgMCAxLTMuOTMgOC4wOGwtNzQuMTYgNTguMzVWODIuNmExMC4zMSAxMC4zMSAwIDAgMSAxNS40OC04LjkxbDE0LjkgOC41N3YxMjIuNzZsMTcuMzQtMTMuNjVWNTUuMWExMC4zMSAxMC4zMSAwIDAgMSAxNS40OS04LjkxbDE0Ljg4IDguNTZ2MzVsLTE3LjMzLTEwdjIwbDE3LjM1IDEwLjAxeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuMTggNS4xNiAxMi43OS4zMmEyLjUgMi41IDAgMCAwLTIuNDQgMCAyLjQgMi40IDAgMCAwLTEuMjIgMi4xMXYuNjNsLS41NS0uMzFhMi41IDIuNSAwIDAgMC0yLjQ0IDAgMi40IDIuNCAwIDAgMC0xLjIyIDIuMXYuNjRsLS41NC0uMzJhMi41IDIuNSAwIDAgMC0yLjQ0IDBBMi40IDIuNCAwIDAgMCAuNzIgNy4yOHYxNS4xNGExLjIgMS4yIDAgMCAwIC42NSAxLjAzIDEuMiAxLjIgMCAwIDAgMS4yLS4xNGw0LjE2LTMuMjcgNi40MiAzLjdhMS4xNSAxLjE1IDAgMCAwIDEuNzItMXYtOS4xYTQuMiA0LjIgMCAwIDAtMi4xLTMuNjRsLTIuMS0xLjIxVjIuNDNhLjkuOSAwIDAgMSAuNDUtLjc4LjkuOSAwIDAgMSAuOSAwbDguNCA0LjgzYTIuNyAyLjcgMCAwIDEgMS4zMyAyLjMxdjExLjM0YS45LjkgMCAwIDEtLjQ1Ljc5bC0yLjIyIDEuMjh2LTExYTQuMiA0LjIgMCAwIDAtMi4xLTMuNjNMMTEuOCA0LjZ2MS43N2w0LjQgMi41M2EyLjcgMi43IDAgMCAxIDEuMzQgMi4zMXYxMS42NWExLjE1IDEuMTUgMCAwIDAgMS43Mi45OWwyLjgtMS42MWEyLjQgMi40IDAgMCAwIDEuMjEtMi4xMVY4Ljc5YTQuMiA0LjIgMCAwIDAtMi4xLTMuNjNNMTIgMTEuMzJhMi43IDIuNyAwIDAgMSAxLjM0IDIuMzJ2OC40NWwtNS4zMS0zLjA2IDEuNy0xLjM0YTIuNCAyLjQgMCAwIDAgLjkzLTEuOTF2LTUuMjJ6TTkuMTMgOS42N3Y2LjFhLjkuOSAwIDAgMS0uMzUuNzJsLTYuNTMgNS4xNFY3LjI4YS45LjkgMCAwIDEgLjQ1LS43OS45LjkgMCAwIDEgLjkxIDBsMS4zMS43NnYxMC44MmwxLjUzLTEuMlY0Ljg1YS45LjkgMCAwIDEgLjQ2LS44LjkuOSAwIDAgMSAuOS4wMWwxLjMyLjc2VjcuOUw3LjYgNy4wM3YxLjc2eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type NhostLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Nhost, brand colour #0052CD. */
export function NhostLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Nhost", style, ...props }: NhostLogoProps) {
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

export default NhostLogo;
