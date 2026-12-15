// Prometheus logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHBhdGggZmlsbD0iI2RhNGUzMSIgZD0iTTEyOCAuNjdjLTcwLjY5IDAtMTI4IDU3LjMtMTI4IDEyOCAwIDcwLjY4IDU3LjMxIDEyOCAxMjggMTI4czEyOC01Ny4zMiAxMjgtMTI4YzAtNzAuNy01Ny4zMS0xMjgtMTI4LTEyOG0wIDIzOS41NmMtMjAuMTEgMC0zNi40Mi0xMy40NC0zNi40Mi0zMGg3Mi44NGMwIDE2LjU2LTE2LjMgMzAtMzYuNDIgMzBtNjAuMTUtMzkuOTRINjcuODV2LTIxLjgyaDEyMC4zem0tLjQzLTMzLjA1SDY4LjJsLTEuMi0xLjM3Yy0xMi4zLTE0Ljk2LTE1LjItMjIuNzYtMTguMDItMzAuNzItLjA1LS4yNiAxNC45MyAzLjA2IDI1LjU1IDUuNDUgMCAwIDUuNDcgMS4yNyAxMy40NiAyLjcyLTcuNjctOS0xMi4yMy0yMC40Mi0xMi4yMy0zMi4xMSAwLTI1LjY2IDE5LjY4LTQ4LjA4IDEyLjU4LTY2LjIgNi45LjU2IDE0LjMgMTQuNTggMTQuOCAzNi41IDcuMzQtMTAuMTUgMTAuNDItMjguNjkgMTAuNDItNDAuMDUgMC0xMS43NyA3Ljc1LTI1LjQ0IDE1LjUxLTI1LjkxLTYuOTEgMTEuNCAxLjggMjEuMTYgOS41MyA0NS40IDIuOSA5LjEgMi41MyAyNC40MiA0Ljc3IDM0LjE0Ljc1LTIwLjE4IDQuMjItNDkuNjIgMTcuMDItNTkuNzktNS42NSAxMi44LjgzIDI4LjgyIDUuMjcgMzYuNTIgNy4xNSAxMi40MiAxMS40OSAyMS44NCAxMS40OSAzOS42NGE0OS42IDQ5LjYgMCAwIDEtMTEuODQgMzEuOTZjOC40NS0xLjU5IDE0LjI5LTMuMDIgMTQuMjktMy4wMmwyNy40NS01LjM1cy00IDE2LjQtMTkuMzIgMzIuMiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDEgMCAwIDI0IDEyIDEyIDAgMCAwIDAtMjRtMCAyMi40NmMtMS44OCAwLTMuNDEtMS4yNi0zLjQxLTIuODFoNi44MmMwIDEuNTUtMS41MiAyLjgtMy40MSAyLjh6bTUuNjQtMy43NEg2LjM2di0yLjA1aDExLjI4em0tLjA0LTMuMUg2LjRsLS4xMi0uMTNhOCA4IDAgMCAxLTEuNjktMi44OGMwLS4wMyAxLjQuMjkgMi40LjUgMCAwIC41LjEzIDEuMjYuMjZhNC43IDQuNyAwIDAgMS0xLjE1LTNjMC0yLjQxIDEuODUtNC41MSAxLjE4LTYuMjEuNjUuMDUgMS4zNCAxLjM2IDEuMzkgMy40Mi42OS0uOTUuOTctMi43Ljk3LTMuNzYgMC0xLjEuNzMtMi4zOCAxLjQ2LTIuNDItLjY1IDEuMDYuMTcgMS45OC45IDQuMjUuMjYuODYuMjMgMi4zLjQ0IDMuMi4wNy0xLjg5LjQtNC42NSAxLjYtNS42LS41MyAxLjIuMDcgMi43LjQ5IDMuNDJhNi41IDYuNSAwIDAgMSAxLjA4IDMuNzIgNC42IDQuNiAwIDAgMS0xLjExIDNjLjc5LS4xNiAxLjM0LS4yOSAxLjM0LS4yOWwyLjU3LS41cy0uMzcgMS41NC0xLjgxIDMuMDIiLz48L3N2Zz4K\") center / contain no-repeat";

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
