// Hotjar logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4OCI+PHRpdGxlPkhvdGphcjwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmM2MwMCIgZD0iTTI1NiAxMDAuNTg1YzAgNTMuMDY4LTIzLjY1NCA4MS4wMTgtNDkuMzA4IDk5LjQwM2wtNC45ODQgMy40NDMtNSAzLjIzLTQuOTc5IDMuMDQtNC45MjUgMi44NzctMTguNjIzIDEwLjQ1cS0xLjQ1NC44MzEtMi44NjcgMS42NTZsLTUuNDg0IDMuMzAzYy0xOS40NzMgMTIuMTU2LTMxLjg1OCAyNS4yNzgtMzIuODk4IDU0Ljk4bC0uMDcxIDQuMTU1SDcxLjc1MmMwLTUxLjM1NSAyMi4xNTgtNzkuMTkgNDYuODM4LTk3LjU5NWw0Ljk2NC0zLjU2cTEuMjQ2LS44NiAyLjQ5Ni0xLjY5M2w1LTMuMjI5IDQuOTc4LTMuMDQgOS43NTktNS42MTYgMTMuNzg3LTcuNzEyIDUuNjUyLTMuMzA1YzIxLjAyMi0xMi42NSAzNC41MS0yNS41NzkgMzUuNTk3LTU2LjYzMmwuMDcxLTQuMTU1ek0xODQuMjUyLjE0NWMwIDUxLjM1LTIyLjE1MyA3OS4xODUtNDYuODMzIDk3LjU5MWwtNC45NjQgMy41NnEtMS4yNDcuODYtMi40OTcgMS42OTNsLTUgMy4yMy00Ljk3OSAzLjA0LTkuNzYgNS42MTYtMTMuNzg4IDcuNzEzLTUuNjUyIDMuMzA1cS0xLjM3MS44MjQtMi43IDEuNjUzbC01LjEzMSAzLjM1MWMtMTYuNSAxMS4zMjgtMjYuODIgMjQuNjI3LTI3Ljc2NiA1MS42M2wtLjA3MiA0LjE1NUgwYzAtNTQuNzggMjUuMjA2LTgyLjc5MyA1MS43OTctMTAxLjE1Mmw0Ljk5Ny0zLjMzMyA0Ljk5NC0zLjEzMyA0Ljk1Ny0yLjk1Nkw4Ny44MiA2NC4yMzZsNS42NTItMy4zMDZjMjEuMDIzLTEyLjY1IDM0LjUxLTI1LjU4IDM1LjU5Ny01Ni42MzFsLjA3Mi00LjE1NXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTAuMTE5IDkuODE0QzEyLjg5OSA4LjI3IDE2LjcwNCA2LjE1NSAxNi43MDQgMGgtNC42MDljMCAzLjQ0NC0xLjY3NiA0LjM3NS00LjIxNCA1Ljc4NkM1LjEgNy4zMyAxLjI5NSA5LjQ0NCAxLjI5NSAxNS42aDQuNjFjMC0zLjQ0NCAxLjY3Ni00LjM3NiA0LjIxNC01Ljc4Nk0xOC4wOTYgOC40YzAgMy40NDQtMS42NzcgNC4zNzYtNC4yMTUgNS43ODUtMi43NzggMS41NDQtNi41ODUgMy42Ni02LjU4NSA5LjgxNWg0LjYwOWMwLTMuNDQ0IDEuNjc2LTQuMzc2IDQuMjE0LTUuNzg2IDIuNzgtMS41NDQgNi41ODYtMy42NTggNi41ODYtOS44MTR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type HotjarLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Hotjar, brand colour #FF3C00. */
export function HotjarLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Hotjar", style, ...props }: HotjarLogoProps) {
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

export default HotjarLogo;
