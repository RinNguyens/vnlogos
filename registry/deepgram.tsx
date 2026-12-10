// Deepgram logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4MiI+PHRpdGxlPkRlZXBncmFtPC90aXRsZT48cGF0aCBkPSJNMjE1LjUgNDEuOTk2YzI2LjY5MiAyNy4wOSA0MS4wNDcgNjIuOSA0MC40ODQgMTAwLjgxN3YtLjA0NmMtMS4xNzMgNzYuMzUyLTY1LjM5MiAxMzguNDU2LTE0My4xMiAxMzguNDU2SDMuNjU5Yy0yLjA2NCAwLTMuMDk2LTIuNDg1LTEuNjQyLTMuOTg0bDUzLjE0OC01My4zODdjLjg5MS0uODkgMi4wNjQtMS40MDUgMy4zMy0xLjQwNWg1NS40YzQ0LjU2NCAwIDgxLjkwNC0zNS42MjIgODMuMjE4LTc5LjM1Mi42NTYtMjIuMzEtNy41NTMtNDMuNDAyLTIzLjEyNy01OS40MzEtMTUuNTczLTE2LjAzLTM2LjQ0OC0yNC44NDItNTguNzMtMjQuODQySDU4Ljg3djkxLjAyMmMwIC43OTctLjYxIDEuNDA2LTEuNDA3IDEuNDA2SDEuNDA3QTEuMzggMS4zOCAwIDAgMSAwIDE0OS44NDRWMS40MDZDMCAuNjA5LjYxIDAgMS40MDcgMGgxMTMuODQ5YzM3Ljk1IDAgNzMuNTU0IDE0LjkwNSAxMDAuMjQ0IDQxLjk5NiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4MiI+PHRpdGxlPkRlZXBncmFtPC90aXRsZT48cGF0aCBkPSJNMjE1LjUgNDEuOTk2YzI2LjY5MiAyNy4wOSA0MS4wNDcgNjIuOSA0MC40ODQgMTAwLjgxN3YtLjA0NmMtMS4xNzMgNzYuMzUyLTY1LjM5MiAxMzguNDU2LTE0My4xMiAxMzguNDU2SDMuNjU5Yy0yLjA2NCAwLTMuMDk2LTIuNDg1LTEuNjQyLTMuOTg0bDUzLjE0OC01My4zODdjLjg5MS0uODkgMi4wNjQtMS40MDUgMy4zMy0xLjQwNWg1NS40YzQ0LjU2NCAwIDgxLjkwNC0zNS42MjIgODMuMjE4LTc5LjM1Mi42NTYtMjIuMzEtNy41NTMtNDMuNDAyLTIzLjEyNy01OS40MzEtMTUuNTczLTE2LjAzLTM2LjQ0OC0yNC44NDItNTguNzMtMjQuODQySDU4Ljg3djkxLjAyMmMwIC43OTctLjYxIDEuNDA2LTEuNDA3IDEuNDA2SDEuNDA3QTEuMzggMS4zOCAwIDAgMSAwIDE0OS44NDRWMS40MDZDMCAuNjA5LjYxIDAgMS40MDcgMGgxMTMuODQ5YzM3Ljk1IDAgNzMuNTU0IDE0LjkwNSAxMDAuMjQ0IDQxLjk5NiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuMjAzIDI0SDEuNTE3YS4zNjQuMzY0IDAgMCAxLS4yNTgtLjYybDYuMjM5LTYuMjc1YS4zNy4zNyAwIDAgMSAuMjU5LS4xMDhoMy41MmMyLjcyMyAwIDUuMDI1LTIuMTI3IDUuMTA3LTQuODQ1YTUuMDA0IDUuMDA0IDAgMCAwLTQuOTk5LTUuMTQ4SDcuNjEzdjQuNjQ2YzAgLjItLjE2NC4zNjQtLjM2NS4zNjRILjk2OGEuMzY1LjM2NSAwIDAgMS0uMzYzLS4zNjRWLjM2NEMuNjA1LjE2NC43NjggMCAuOTY5IDBoMTAuNDE2YzYuNjg0IDAgMTIuMTExIDUuNDg1IDEyLjAxIDEyLjE4N0MyMy4yOTMgMTguNzcgMTcuNzk0IDI0IDExLjIwMiAyNHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type DeepgramLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Deepgram, brand colour #13EF93. */
export function DeepgramLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Deepgram", style, ...props }: DeepgramLogoProps) {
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

export default DeepgramLogo;
