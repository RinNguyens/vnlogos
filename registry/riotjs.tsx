// Riot logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0OCI+PHBhdGggZmlsbD0iI2VkMTg0NiIgZD0iTTAgMy43OTlDMCAxLjcgMS43IDAgMy43OTkgMGgxNjkuOTE1QzIxOS4xNiAwIDI1NiAzNi45NjUgMjU2IDgyLjU2NHYxNC41NDljMCAyLjA5OC0xLjcgMy43OTktMy43OTggMy43OTloLTQ3LjI2YTMuOCAzLjggMCAwIDEtMy44LTMuOFY4Mi41NjVjMC0xNS4yLTEyLjI4LTI3LjUyMS0yNy40MjgtMjcuNTIxSDU4LjY1NmEzLjggMy44IDAgMCAwLTMuNzk5IDMuNzk4djE4NS4wNTNjMCAyLjA5Ny0xLjcwNiAzLjgxMy0zLjggMy42NjdDMjIuNTM0IDI0NS42MDMgMCAyMjEuNzY3IDAgMTkyLjY1em0xMDQuMzcgMTA2LjI4NkgxOTJjMzUuMzQ2IDAgNjQgMjguNzUgNjQgNjQuMjE3djE4LjM0N2MwIDI5LjExOC0yMi41MzMgNTIuOTU0LTUxLjA1OCA1NC45MTItMi4wOTMuMTQ2LTMuOC0xLjU3LTMuOC0zLjY2N3YtNjkuNTkyYzAtNS4wNjctNC4wOTMtOS4xNzQtOS4xNDItOS4xNzRoLTM2LjU3MWMtMjkuMDI1IDAtNTIuNzg0LTIyLjYxNi01NC43MjktNTEuMjQ0LS4xNDItMi4wOTIgMS41NzItMy43OTkgMy42Ny0zLjc5OSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0OCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMCAzLjc5OUMwIDEuNyAxLjcgMCAzLjc5OSAwaDE2OS45MTVDMjE5LjE2IDAgMjU2IDM2Ljk2NSAyNTYgODIuNTY0djE0LjU0OWMwIDIuMDk4LTEuNyAzLjc5OS0zLjc5OCAzLjc5OWgtNDcuMjZhMy44IDMuOCAwIDAgMS0zLjgtMy44VjgyLjU2NWMwLTE1LjItMTIuMjgtMjcuNTIxLTI3LjQyOC0yNy41MjFINTguNjU2YTMuOCAzLjggMCAwIDAtMy43OTkgMy43OTh2MTg1LjA1M2MwIDIuMDk3LTEuNzA2IDMuODEzLTMuOCAzLjY2N0MyMi41MzQgMjQ1LjYwMyAwIDIyMS43NjcgMCAxOTIuNjV6bTEwNC4zNyAxMDYuMjg2SDE5MmMzNS4zNDYgMCA2NCAyOC43NSA2NCA2NC4yMTd2MTguMzQ3YzAgMjkuMTE4LTIyLjUzMyA1Mi45NTQtNTEuMDU4IDU0LjkxMi0yLjA5My4xNDYtMy44LTEuNTctMy44LTMuNjY3di02OS41OTJjMC01LjA2Ny00LjA5My05LjE3NC05LjE0Mi05LjE3NGgtMzYuNTcxYy0yOS4wMjUgMC01Mi43ODQtMjIuNjE2LTU0LjcyOS01MS4yNDQtLjE0Mi0yLjA5MiAxLjU3Mi0zLjc5OSAzLjY3LTMuNzk5Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type RiotjsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Riot, brand colour #ED1846. */
export function RiotjsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Riot", style, ...props }: RiotjsLogoProps) {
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

export default RiotjsLogo;
