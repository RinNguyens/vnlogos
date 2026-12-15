// Open Collective logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2I4ZDNmNCIgZD0iTTIwOS43NyAxMjguMTVjMCAxNi4wMS00LjkgMzEuMzQtMTMuMjcgNDQuNThsMzMuNDUgMzMuNDRhMTI5IDEyOSAwIDAgMCAyNS43OC03Ny4zNSAxMjUgMTI1IDAgMCAwLTI2LjQ3LTc3LjMzbC0zMi43OCAzMi43M2E3OS40IDc5LjQgMCAwIDEgMTMuMjcgNDMuODh6Ii8+PHBhdGggZmlsbD0iIzdmYWRmMiIgZD0iTTEyNy41MSAyMTAuMzZhODIuNCA4Mi40IDAgMCAxLTgyLjIyLTgyLjIxIDgyLjQgODIuNCAwIDAgMSA4Mi4yMi04Mi4yNWMxNi43NCAwIDMyLjA2IDQuOSA0NC42MSAxMy4yNmwzMi43NC0zMi43N0ExMjkgMTI5IDAgMCAwIDEyNy41MS42NEM1Ny4xMi42NCAwIDU3Ljc2IDAgMTI4LjE1YzAgNzAuMzYgNTcuMTIgMTI3LjUxIDEyNy41MSAxMjcuNTFhMTI1IDEyNSAwIDAgMCA3Ny4zNS0yNi41bC0zMy40NC0zMy40M2MtMTEuODYgOS43Ni0yNy4xNiAxNC42My00My45IDE0LjYzIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDEgMCA2LjgzIDIxLjg3bC0zLjEtMy4xMWE3LjcyIDcuNzIgMCAxIDEgMC0xMy41MmwzLjEtMy4xQTEyIDEyIDAgMCAwIDEyIDBtOS44NyA1LjE3LTMuMTEgMy4xQTggOCAwIDAgMSAxOS43IDEyYTggOCAwIDAgMS0uOTUgMy43M2wzLjEgMy4xQTEyIDEyIDAgMCAwIDI0IDEyYzAtMi41NC0uNzktNC45LTIuMTMtNi44MyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type OpencollectiveLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Open Collective, brand colour #7FADF2. */
export function OpencollectiveLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Open Collective", style, ...props }: OpencollectiveLogoProps) {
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

export default OpencollectiveLogo;
