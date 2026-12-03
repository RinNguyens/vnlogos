// Chromatic logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGNpcmNsZSBjeD0iMTI4IiBjeT0iMTI4IiByPSIxMjgiIGZpbGw9IiNmYzUyMWYiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTU4LjE2IDE4Ny4wMTYtMjAuMzktMTEuNzY5IDYxLjM0My0zNS4zODNhNDYgNDYgMCAwIDAgNi42My00LjY1YzcuOTc1IDExLjM1MyA4Ljc1NyAyNi4zMDMgMS42NSAzOC42MTVhMzYuMTkgMzYuMTkgMCAwIDEtMzEuMjU1IDE4LjAxMSAzNiAzNiAwIDAgMS0xNy45NzgtNC44Mjd6bS00LjkxMyA4LjVhNDYgNDYgMCAwIDAgNy4zNDggMy40MjJjLTUuODU3IDEyLjU3LTE4LjQyIDIwLjcyLTMyLjY1MiAyMC43Mi0xOS44NjUgMC0zNi4wMzctMTYuMTUzLTM2LjAzNy0zNi4wMDZWMTEyLjg4bDMxLjEyNCAxNy45NjJ2NDQuNDFhNC45MSA0LjkxIDAgMCAwIDIuNDU3IDQuMjQ5em0tNzMuNDAzLTMuNjgyYTM2LjE3IDM2LjE3IDAgMCAxLTMxLjI0LTE3Ljk5OSAzNS43NCAzNS43NCAwIDAgMS0zLjU5My0yNy4zMjMgMzUuNzcgMzUuNzcgMCAwIDEgMTYuNzg4LTIxLjg3bDIwLjM4NS0xMS43NjMuMDAzIDcwLjc2YTQ2IDQ2IDAgMCAwIC43MDYgOC4wNzZjLTEuMDE0LjA4LTIuMDM1LjEyLTMuMDUuMTJtNzkuMzI0LTg3LjQ1OC0zMS4xMTUgMTcuOTUtMzguNDk2LTIyLjIwMmE0LjkzIDQuOTMgMCAwIDAtNC45MSAwbC0yNy43NiAxNi4wMTJhNDUgNDUgMCAwIDAtNi42MzcgNC42NDdjLTcuOTY4LTExLjM1LTguNzQ3LTI2LjMwMy0xLjY0Ni0zOC42MTVhMzYuMTkgMzYuMTkgMCAwIDEgMzEuMjUyLTE4LjAxNGM2LjI3OSAwIDEyLjQ5NiAxLjY3NCAxNy45NzggNC44MzN6bS0zMS4yMjUtNjguMDM1YzE5Ljg3NSAwIDM2LjAzOCAxNi4xNTQgMzYuMDM4IDM2LjAxNnYyMy41MjZsLTYxLjMyNi0zNS4zOGE0NS43IDQ1LjcgMCAwIDAtNy4zNTctMy40MjljNS44NTQtMTIuNTc4IDE4LjQyMy0yMC43MzMgMzIuNjQ1LTIwLjczM00yMDcuMzkgODIuMThjOS45MyAxNy4xOTggNC4wMTUgMzkuMjYzLTEzLjE5NiA0OS4xOTNsLTYxLjMzNSAzNS4zOHYtMzUuOTA1bDM4LjQ5NC0yMi4yMWE0LjkgNC45IDAgMCAwIDIuNDYtNC4yNXYtMzIuMDNjMC0yLjcwNC0uMjQ1LTUuMzk5LS43MS04LjA1NEEzNi4xOCAzNi4xOCAwIDAgMSAyMDcuMzkgODIuMTgiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEExMiAxMiAwIDAgMCAwIDEyYTEyIDEyIDAgMCAwIDEyIDEyIDEyIDEyIDAgMCAwIDEyLTEyQTEyIDEyIDAgMCAwIDEyIDBtLS4wMDYgMy40M2EzLjM3IDMuMzcgMCAwIDEgMy4zNyAzLjM2OXYyLjE5OUw5LjYyOCA1LjY4OWE0LjMgNC4zIDAgMCAwLS42ODgtLjMyIDMuMzUgMy4zNSAwIDAgMSAzLjA1My0xLjk0em0tNC40OTggMi42Yy41ODggMCAxLjE3LjE1NiAxLjY4NC40NTJsNS43MzQgMy4zMTEtMi45MSAxLjY3OC0zLjYtMi4wNzZhLjQ2LjQ2IDAgMCAwLS40NTkgMEw1LjM1IDEwLjg5M2E0IDQgMCAwIDAtLjYyMS40MzMgMy4zNSAzLjM1IDAgMCAxLS4xNTUtMy42MUEzLjM5IDMuMzkgMCAwIDEgNy40OTYgNi4wM204LjcyMy4wMTVhMy4zOCAzLjM4IDAgMCAxIDMuMjA1IDEuNjcyIDMuMzcgMy4zNyAwIDAgMS0xLjIzNSA0LjZsLTUuNzM2IDMuMzA4di0zLjM1N2wzLjYwMi0yLjA3N2EuNDYuNDYgMCAwIDAgLjIyOC0uMzk4VjYuNzk5YTQuNCA0LjQgMCAwIDAtLjA2NC0uNzU0bS04LjUwNCA0LjU0M3Y2LjYxN3EwIC4zOC4wNjYuNzU0YTMgMyAwIDAgMS0uMjg1LjAxMiAzLjM4IDMuMzggMCAwIDEtMi45Mi0xLjY4NCAzLjM0IDMuMzQgMCAwIDEtLjMzOC0yLjU1NSAzLjM0IDMuMzQgMCAwIDEgMS41Ny0yLjA0NHptLjkwOCAwIDIuOTEyIDEuNjh2NC4xNTJhLjQ2LjQ2IDAgMCAwIC4yMy4zOTZsMi41OTQgMS40OThoLjAwMnEuMzMuMTkxLjY4OC4zMmEzLjM1IDMuMzUgMCAwIDEtMy4wNTUgMS45MzggMy4zNzMgMy4zNzMgMCAwIDEtMy4zNzEtMy4zNjd6bTEwLjY0NyAyLjA4OGEzLjM1IDMuMzUgMCAwIDEgLjE1NCAzLjYxMSAzLjM3IDMuMzcgMCAwIDEtNC42MDQgMS4yMzNsLTEuOTA4LTEuMSA1LjczOC0zLjMwOWE0LjMgNC4zIDAgMCAwIC42Mi0uNDM1Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ChromaticLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Chromatic, brand colour #FC521F. */
export function ChromaticLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Chromatic", style, ...props }: ChromaticLogoProps) {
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

export default ChromaticLogo;
