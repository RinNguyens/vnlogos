// AdonisJS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFkb25pczwvdGl0bGU+PHBhdGggZmlsbD0iIzVhNDZmZiIgZD0iTTEyOCAyNTZDMjQuNzY2IDI1NiAwIDIzMS4yMzQgMCAxMjhTMjQuNzY2IDAgMTI4IDBzMTI4IDI0Ljc2NiAxMjggMTI4LTI0Ljc2NiAxMjgtMTI4IDEyOE05MS43NjQgNjMuMzQ4bC00MC4xNDcgOTEuMjQzYy0xLjgyNSA0LjQzMi0zLjM4OSAxMC4xNjYtMy4zODkgMTUuMTIgMCAyMi42OCAxNS45MDIgMzguNTgzIDM4LjU4MiAzOC41ODMgNy40MzMgMCAxMy42MDUtMS45NTMgMTkuODgtMy45MzhsLjAwNS0uMDAzYzYuNDg5LTIuMDUzIDEzLjA4OS00LjE0MSAyMS4zMDUtNC4xNDEgOC4zMTIgMCAxNC43NTQgMi4wNyAyMS4xMTggNC4xMTRsLjAwMi4wMDFjNi4yMSAxLjk5NSAxMi4zNDUgMy45NjcgMjAuMDY5IDMuOTY3IDIyLjY4IDAgMzguNTgzLTE1LjkwMyAzOC41ODMtMzguNTgzIDAtNC45NTQtMS41NjUtMTAuNjg4LTMuMzg5LTE1LjEybC00MC4xNDYtOTEuMjQzYy02Ljc4LTE1LjM4LTE5LjgxMy0yMy43MjMtMzYuMjM3LTIzLjcyM3MtMjkuNDU4IDguMzQyLTM2LjIzNiAyMy43MjNtLTMuMzkgMTA1LjU4MUwxMjggNzkuMjUxbDM5LjEwNCA4OS42NzhjLTExLjIxLTUuNDc0LTI1LjI4Ny04LjA4MS0zOS4xMDQtOC4wODEtMTQuMzM4IDAtMjcuODk0IDIuNjA3LTM5LjYyNSA4LjA4MSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAxMmMwIDkuNjggMi4zMiAxMiAxMiAxMnMxMi0yLjMyIDEyLTEyUzIxLjY4IDAgMTIgMCAwIDIuMzIgMCAxMm00Ljg0IDIuNDkyIDMuNzYyLTguNTU1QzkuMjM4IDQuNDk4IDEwLjQ2IDMuNzE2IDEyIDMuNzE2czIuNzYyLjc4MSAzLjM5OCAyLjIyM2wzLjc2MiA4LjU1NGMuMTcyLjQxOC4zMi45NTMuMzIgMS40MTggMCAyLjEyNS0xLjQ5MiAzLjYxNy0zLjYxNyAzLjYxNy0uNzI2IDAtMS4zLS4xODMtMS44ODMtLjM3LS41OTctLjE5Mi0xLjIwMy0uMzg3LTEuOTgtLjM4Ny0uNzcgMC0xLjM5LjE5NS0xLjk5Ni4zODYtLjU5LjE4OC0xLjE2OC4zNzEtMS44NjcuMzcxLTIuMTI1IDAtMy42MTctMS40OTItMy42MTctMy42MTcgMC0uNDY1LjE0OC0xIC4zMi0xLjQxOFpNMTIgNy40M2wtMy43MTUgOC40MDZjMS4xMDItLjUxMiAyLjM3MS0uNzU4IDMuNzE1LS43NTggMS4yOTcgMCAyLjYxMy4yNDYgMy42NjQuNzU4WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AdonisjsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AdonisJS, brand colour #5A45FF. */
export function AdonisjsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AdonisJS", style, ...props }: AdonisjsLogoProps) {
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

export default AdonisjsLogo;
