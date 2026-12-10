// HashiCorp logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MSI+PHRpdGxlPkhhc2hpQ29ycDwvdGl0bGU+PHBhdGggZD0iTTIxNS45MDcgMzguNTAyIDI1NiA2MS42NDh2MTQ3LjgzN2wtMTA2LjcxIDYxLjU2NHYtNDYuMjM2bDY2LjYxNy0zOC40NzR6TTE0OS4yODkgMGw0MC4wOTMgMjMuMTQ2VjE3NC4xMWwtNDAuMDkzIDIzLjExOHYtNDMuNjRoLTQyLjU3OHYxMTcuNDA1bC00MC4wOTMtMjMuMjAyVjk2Ljk0bDQwLjA5My0yMy4xNDZ2NDMuOTQ2aDQyLjU3OHptLTQyLjU3OCAwdjQ2LjIzNkw0MC4wOTMgODQuNzF2MTQ3LjgzN0wwIDIwOS40MDFWNjEuNTY0eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MSI+PHRpdGxlPkhhc2hpQ29ycDwvdGl0bGU+PHBhdGggZD0iTTIxNS45MDcgMzguNTAyIDI1NiA2MS42NDh2MTQ3LjgzN2wtMTA2LjcxIDYxLjU2NHYtNDYuMjM2bDY2LjYxNy0zOC40NzR6TTE0OS4yODkgMGw0MC4wOTMgMjMuMTQ2VjE3NC4xMWwtNDAuMDkzIDIzLjExOHYtNDMuNjRoLTQyLjU3OHYxMTcuNDA1bC00MC4wOTMtMjMuMjAyVjk2Ljk0bDQwLjA5My0yMy4xNDZ2NDMuOTQ2aDQyLjU3OHptLTQyLjU3OCAwdjQ2LjIzNkw0MC4wOTMgODQuNzF2MTQ3LjgzN0wwIDIwOS40MDFWNjEuNTY0eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTAuMTE0IDQuMDk0IDQuMjE1IDcuNXYxMy4wOUwuNjY2IDE4LjU0MlY1LjQ1TDEwLjExNCAwem0zLjc3MiAxMy4zNyAzLjU0OS0yLjA0OVYyLjA1TDEzLjg4NSAwdjEwLjQyNmgtMy43N3YtMy44OUw2LjU2MiA4LjU4NXYxMy4zNTdsMy41NTEgMi4wNTRWMTMuNTk5aDMuNzcyek0xOS43ODMgMy40MVYxNi41bC01Ljg5NyAzLjQwNVYyNGw5LjQ0OC01LjQ1VjUuNDU4bC0zLjU1MS0yLjA1eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type HashicorpLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** HashiCorp, brand colour #000000. */
export function HashicorpLogo({ size = 48, variant = "icon", color = "currentColor", alt = "HashiCorp", style, ...props }: HashicorpLogoProps) {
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

export default HashicorpLogo;
