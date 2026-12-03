// Ember.js logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNlMDRlMzkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMHYyNGgyNFYwem0xMi4yOSA0LjM4YzEuNjYtLjAzIDIuODMuNDIgMy44NCAxLjg1IDIuMjUgNS41OC02IDguNC02IDguNHMtLjIzIDEuNDggMi4wMiAxLjQyYzIuNzggMCA1LjctMi4xNSA2LjgxLTMuMDZhLjY2LjY2IDAgMCAxIC45LjA1bC44NC44N2EuNjYuNjYgMCAwIDEgLjAxLjljLS43Mi44LTIuNDIgMi40Ni00Ljk3IDMuNTMgMCAwLTQuMjYgMS45Ny03LjEzLjFhNC45NSA0Ljk1IDAgMCAxLTIuMzgtMy44M3MtMi4wOC0uMTEtMy40Mi0uNjNjLTEuMzMtLjUyLjAxLTIuMS4wMS0yLjFzLjQyLS42NSAxLjIgMCAyLjI0LjM2IDIuMjQuMzZjLjEzLTEuMDMuMzUtMi4zOC45OC0zLjgxIDEuMzQtMyAzLjM4LTQuMDEgNS4wNS00LjA1bS4zMyAyLjhjLTEuMS4wNy0yLjggMS43OC0yLjg4IDQuOTMgMCAwIC43NS4yMyAyLjQxLS45MSAxLjY3LTEuMTQgMi0yLjk3IDEuMTEtMy44MWEuODIuODIgMCAwIDAtLjY0LS4yMSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAwdjI0aDI0VjB6bTEyLjI5IDQuMzhjMS42Ni0uMDMgMi44My40MiAzLjg0IDEuODUgMi4yNSA1LjU4LTYgOC40LTYgOC40cy0uMjMgMS40OCAyLjAyIDEuNDJjMi43OCAwIDUuNy0yLjE1IDYuODEtMy4wNmEuNjYuNjYgMCAwIDEgLjkuMDVsLjg0Ljg3YS42Ni42NiAwIDAgMSAuMDEuOWMtLjcyLjgtMi40MiAyLjQ2LTQuOTcgMy41MyAwIDAtNC4yNiAxLjk3LTcuMTMuMWE0Ljk1IDQuOTUgMCAwIDEtMi4zOC0zLjgzcy0yLjA4LS4xMS0zLjQyLS42M2MtMS4zMy0uNTIuMDEtMi4xLjAxLTIuMXMuNDItLjY1IDEuMiAwIDIuMjQuMzYgMi4yNC4zNmMuMTMtMS4wMy4zNS0yLjM4Ljk4LTMuODEgMS4zNC0zIDMuMzgtNC4wMSA1LjA1LTQuMDVtLjMzIDIuOGMtMS4xLjA3LTIuOCAxLjc4LTIuODggNC45MyAwIDAgLjc1LjIzIDIuNDEtLjkxIDEuNjctMS4xNCAyLTIuOTcgMS4xMS0zLjgxYS44Mi44MiAwIDAgMC0uNjQtLjIxIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type EmberLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Ember.js, brand colour #E04E39. */
export function EmberLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Ember.js", style, ...props }: EmberLogoProps) {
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

export default EmberLogo;
