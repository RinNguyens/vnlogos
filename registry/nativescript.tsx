// NativeScript logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzNjNWFmZCIgZD0iTTIzNy4yIDE4LjhxMTguMSAxOCAxOC44IDQ1LjJ2MTI4YTY0IDY0IDAgMCAxLTY0IDY0SDY0cS0yNy4yLS43LTQ1LjItMTguOEE2NCA2NCAwIDAgMSAwIDE5MlY2NHEuNy0yNy4yIDE4LjgtNDUuMlEzNi44LjcgNjQgMGgxMjhxMjcuMi43IDQ1LjIgMTguOG0tMTcuNiAxMDNxLTYtNi02LjMtMTUuMVY2NHEtLjItOS02LjItMTUtNi02LjItMTUuMS02LjNoLTIxLjN2MTA2LjZMODUuMyA0Mi43SDY0QTIxIDIxIDAgMCAwIDQyLjcgNjR2NDIuN3EtLjMgOS02LjMgMTV0LTE1IDYuM3E5IC4zIDE1IDYuMnQ2LjMgMTUuMVYxOTJxLjIgOSA2LjIgMTV0MTUuMSA2LjNoMjEuM1YxMDYuN2w4NS40IDEwNi42SDE5MmEyMSAyMSAwIDAgMCAyMS4zLTIxLjN2LTQyLjdxLjMtOSA2LjMtMTV0MTUtNi4zcS05LS4zLTE1LTYuMiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS43NyAxLjc2QTUuNyA1LjcgMCAwIDEgNS44IDBoMTIuNnEyLjA2LjAxIDMuODMgMS43NkE1LjQgNS40IDAgMCAxIDI0IDUuN3YxMi43N3EwIDItMS42OCAzLjczYTUuOCA1LjggMCAwIDEtNC4wNyAxLjhINS44N2E2LjMgNi4zIDAgMCAxLTQuMS0xLjU3US4xNSAyMC45NyAwIDE4LjEzVjUuNzNhNS4yIDUuMiAwIDAgMSAxLjc3LTMuOTdtNi4yNSA4LjMgNy45MyAxMC4wNmgyLjEycS43My0uMDkgMS4xNy0uNDN0LjY0LTF2LTQuOTRRMjAgMTIuMzIgMjEuNjUgMTJxLTEuNjUtLjYtMS43Ny0xLjg2VjUuNDJxLS4xOC0uNjYtLjY0LTEuMDdhMiAyIDAgMCAwLTEuMDktLjQ3SDE2djEwLjJMOC4wMiAzLjg3SDUuNzlxLS44My4xNS0xLjI1LjZjLS40Mi40NS0uNDYuNzgtLjU0IDEuNDN2NC44NVEzLjQ4IDExLjc4IDIuMzUgMTJxMS4yOC4yNCAxLjY1IDEuMzZ2NC43N3EuMDMuODIuNTQgMS4zNy41LjU0IDEuMS41SDh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type NativescriptLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** NativeScript, brand colour #65ADF1. */
export function NativescriptLogo({ size = 48, variant = "icon", color = "currentColor", alt = "NativeScript", style, ...props }: NativescriptLogoProps) {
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

export default NativescriptLogo;
