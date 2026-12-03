// Google Cloud logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIwNiI+PHBhdGggZmlsbD0iI2VhNDMzNSIgZD0ibTE3MC4yNTIgNTYuODE5IDIyLjI1My0yMi4yNTMgMS40ODMtOS4zN0MxNTMuNDM3LTExLjY3NyA4OC45NzYtNy40OTYgNTIuNDIgMzMuOTIgNDIuMjY3IDQ1LjQyMyAzNC43MzQgNTkuNzY0IDMwLjcxNyA3NC41NzNsNy45Ny0xLjEyMyA0NC41MDUtNy4zNCAzLjQzNi0zLjUxM2MxOS43OTctMjEuNzQyIDUzLjI3LTI0LjY2NyA3Ni4xMjgtNi4xNjh6Ii8+PHBhdGggZmlsbD0iIzQyODVmNCIgZD0iTTIyNC4yMDUgNzMuOTE4YTEwMC4yNSAxMDAuMjUgMCAwIDAtMzAuMjE3LTQ4LjcyMmwtMzEuMjMyIDMxLjIzMmE1NS41MiA1NS41MiAwIDAgMSAyMC4zNzkgNDQuMDM3djUuNTQ0YzE1LjM1IDAgMjcuNzk3IDEyLjQ0NSAyNy43OTcgMjcuNzk2IDAgMTUuMzUyLTEyLjQ0NiAyNy40ODUtMjcuNzk3IDI3LjQ4NWgtNTUuNjcxbC01LjQ2NiA1LjkzNHYzMy4zNGw1LjQ2NiA1LjIzMWg1NS42N2MzOS45My4zMTEgNzIuNTUzLTMxLjQ5NCA3Mi44NjQtNzEuNDI0YTcyLjMgNzIuMyAwIDAgMC0zMS43OTMtNjAuNDUzIi8+PHBhdGggZmlsbD0iIzM0YTg1MyIgZD0iTTcxLjg3IDIwNS43OTZoNTUuNTkzVjE2MS4yOUg3MS44N2EyNy4zIDI3LjMgMCAwIDEtMTEuMzk5LTIuNDk4bC03Ljg4NyAyLjQyLTIyLjQwOSAyMi4yNTMtMS45NTIgNy41NzRjMTIuNTY3IDkuNDg5IDI3LjkgMTQuODI1IDQzLjY0NyAxNC43NTciLz48cGF0aCBmaWxsPSIjZmJiYzA1IiBkPSJNNzEuODcgNjEuNDI2QzMxLjk0IDYxLjY2My0uMjM3IDk0LjIyNy4wMDEgMTM0LjE1OGE3Mi4zIDcyLjMgMCAwIDAgMjguMjIyIDU2Ljg4bDMyLjI0OC0zMi4yNDZjLTEzLjk5LTYuMzIyLTIwLjIwOC0yMi43ODYtMTMuODg3LTM2Ljc3NnMyMi43ODYtMjAuMjA4IDM2Ljc3NS0xMy44ODhhMjcuOCAyNy44IDAgMCAxIDEzLjg4NyAxMy44ODhsMzIuMjQ4LTMyLjI0OEE3Mi4yMiA3Mi4yMiAwIDAgMCA3MS44NyA2MS40MjciLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMTkgMi4zOGE5LjM0NCA5LjM0NCAwIDAgMC05LjIzNCA2Ljg5M2MuMDUzLS4wMi0uMDU1LjAxMyAwIDAtMy44NzUgMi41NTEtMy45MjIgOC4xMS0uMjQ3IDEwLjk0MWwuMDA2LS4wMDctLjAwNy4wM2E2LjcgNi43IDAgMCAwIDQuMDc3IDEuMzU2aDUuMTczbC4wMy4wM2g1LjE5MmM2LjY4Ny4wNTMgOS4zNzYtOC42MDUgMy44MzUtMTIuMzVhOS4zNyA5LjM3IDAgMCAwLTIuODIxLTQuNTUybC0uMDQzLjA0My4wMDYtLjA1QTkuMzQgOS4zNCAwIDAgMCAxMi4xOSAyLjM4bS0uMzU4IDQuMTQ2YzEuMjQ0LS4wNCAyLjUxOC4zNjggMy40ODYgMS4xNWE1LjE5IDUuMTkgMCAwIDEgMS44NjIgNC4wNzh2LjUxOGMzLjUzLS4wNyAzLjUzIDUuMjYyIDAgNS4xOTNoLTUuMTkzbC0uMDA4LjAwOXYtLjA0SDYuNzg1YTIuNiAyLjYgMCAwIDEtMS4wNjctLjIzaC4wMDFhMi41OTcgMi41OTcgMCAxIDEgMy40MzctMy40MzdsMy4wMTMtMy4wMTJBNi43NSA2Ljc1IDAgMCAwIDguMTEgOC4yNGMuMDE4LS4wMS4wNC0uMDI2LjA1NC0uMDIzYTUuMiA1LjIgMCAwIDEgMy42Ny0xLjY5eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GoogleCloudLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Cloud, brand colour #4285F4. */
export function GoogleCloudLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Cloud", style, ...props }: GoogleCloudLogoProps) {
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

export default GoogleCloudLogo;
