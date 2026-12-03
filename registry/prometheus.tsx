// Prometheus logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHBhdGggZmlsbD0iI2RhNGUzMSIgZD0iTTEyOC4wMDEuNjY3QzU3LjMxMS42NjcgMCA1Ny45NzEgMCAxMjguNjY0YzAgNzAuNjkgNTcuMzExIDEyNy45OTggMTI4LjAwMSAxMjcuOTk4UzI1NiAxOTkuMzU0IDI1NiAxMjguNjY0QzI1NiA1Ny45NyAxOTguNjg5LjY2NyAxMjguMDAxLjY2N20wIDIzOS41NmMtMjAuMTEyIDAtMzYuNDE5LTEzLjQzNS0zNi40MTktMzAuMDA0aDcyLjgzOGMwIDE2LjU2Ni0xNi4zMDYgMzAuMDA0LTM2LjQxOSAzMC4wMDRtNjAuMTUzLTM5Ljk0SDY3Ljg0MlYxNzguNDdoMTIwLjMxNHYyMS44MTZ6bS0uNDMyLTMzLjA0NUg2OC4xODVjLS4zOTgtLjQ1OC0uODA0LS45MS0xLjE4OC0xLjM3NS0xMi4zMTUtMTQuOTU0LTE1LjIxNi0yMi43Ni0xOC4wMzItMzAuNzE2LS4wNDgtLjI2MiAxNC45MzMgMy4wNiAyNS41NTYgNS40NSAwIDAgNS40NjYgMS4yNjUgMTMuNDU4IDIuNzIyLTcuNjczLTguOTk0LTEyLjIzLTIwLjQyOC0xMi4yMy0zMi4xMTYgMC0yNS42NTggMTkuNjgtNDguMDc5IDEyLjU4LTY2LjIwMSA2LjkxLjU2MiAxNC4zIDE0LjU4MyAxNC44IDM2LjUwNSA3LjM0Ni0xMC4xNTIgMTAuNDItMjguNjkgMTAuNDItNDAuMDU2IDAtMTEuNzY5IDcuNzU1LTI1LjQ0IDE1LjUxMi0yNS45MDctNi45MTUgMTEuMzk2IDEuNzkgMjEuMTY1IDkuNTMgNDUuNCAyLjkwMiA5LjEwMyAyLjUzMiAyNC40MjMgNC43NzIgMzQuMTM4Ljc0NC0yMC4xNzggNC4yMTMtNDkuNjIgMTcuMDE0LTU5Ljc4NC01LjY0NyAxMi44LjgzNiAyOC44MTggNS4yNyAzNi41MTggNy4xNTQgMTIuNDI0IDExLjQ5IDIxLjgzNiAxMS40OSAzOS42MzggMCAxMS45MzYtNC40MDcgMjMuMTczLTExLjg0IDMxLjk1OCA4LjQ1Mi0xLjU4NiAxNC4yODktMy4wMTYgMTQuMjg5LTMuMDE2bDI3LjQ1LTUuMzU1Yy4wMDItLjAwMi0zLjk4NyAxNi40MDEtMTkuMzE0IDMyLjE5NyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjM3MyAwIDAgNS4zNzIgMCAxMmMwIDYuNjI3IDUuMzczIDEyIDEyIDEyczEyLTUuMzczIDEyLTEyYzAtNi42MjgtNS4zNzMtMTItMTItMTJtMCAyMi40NmMtMS44ODUgMC0zLjQxNC0xLjI2LTMuNDE0LTIuODE0aDYuODI4YzAgMS41NTMtMS41MjggMi44MTMtMy40MTQgMi44MTN6bTUuNjQtMy43NDVINi4zNnYtMi4wNDZoMTEuMjh6bS0uMDQtMy4wOThINi4zOTFxLS4wNTYtLjA2NC0uMTExLS4xM2MtMS4xNTUtMS40MDEtMS40MjctMi4xMzMtMS42OS0yLjg3OS0uMDA1LS4wMjUgMS40LjI4NyAyLjM5NS41MTEgMCAwIC41MTMuMTE5IDEuMjYyLjI1NS0uNzItLjg0My0xLjE0Ny0xLjkxNS0xLjE0Ny0zLjAxIDAtMi40MDYgMS44NDUtNC41MDggMS4xOC02LjIwNy42NDguMDUzIDEuMzQgMS4zNjcgMS4zODcgMy40MjIuNjg5LS45NTEuOTc3LTIuNjkuOTc3LTMuNzU1IDAtMS4xMDMuNzI3LTIuMzg1IDEuNDU0LTIuNDI5LS42NDggMS4wNjkuMTY4IDEuOTg0Ljg5NCA0LjI1Ni4yNzIuODU0LjIzNyAyLjI5LjQ0NyAzLjIwMS4wNy0xLjg5Mi4zOTUtNC42NTIgMS41OTUtNS42MDUtLjUyOSAxLjIuMDc5IDIuNzAyLjQ5NCAzLjQyNC42NzEgMS4xNjQgMS4wNzggMi4wNDcgMS4wNzggMy43MTZhNC42NCA0LjY0IDAgMCAxLTEuMTEgMi45OTZjLjc5Mi0uMTQ5IDEuMzQtLjI4MyAxLjM0LS4yODNsMi41NzMtLjUwMnMtLjM3NCAxLjUzOC0xLjgxIDMuMDE5eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type PrometheusLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Prometheus, brand colour #E6522C. */
export function PrometheusLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Prometheus", style, ...props }: PrometheusLogoProps) {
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

export default PrometheusLogo;
