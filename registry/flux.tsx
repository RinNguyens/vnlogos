// Flux logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMCAzMCI+PGcgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzI2NTZkNyIgZD0iTTE1LjEgMGExNSAxNSAwIDEgMS0uMiAzMCAxNSAxNSAwIDAgMSAuMi0zMCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0xNi44OSAyMy43MS0xLjcyIDEtMy43LTIuMTQgMS42OC0uOTcuMDQtLjAyem02LjYxLTEzLjQydjJsLTQuNjMtMi42Ny02LjYgMy44djEuMTlMOS41MSAxM2wtMi42NiAxLjU0di00LjI2bDguMzItNC44eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yMy41IDE0LjU2djUuMzVsLTQuNjMgMi42Ni00LjYyLTIuNjZ2LTUuMzVsNC42Mi0yLjY3em0tMTEuMzMgMi4yNnYzLjA3TDkuNSAyMS40M2wtMi42Ni0xLjU0di0zLjA3TDkuNSAxNS4zeiIvPjwvZz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMCAzMCI+PGcgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTUuMSAwYTE1IDE1IDAgMSAxLS4yIDMwIDE1IDE1IDAgMCAxIC4yLTMwIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTE2Ljg5IDIzLjcxLTEuNzIgMS0zLjctMi4xNCAxLjY4LS45Ny4wNC0uMDJ6bTYuNjEtMTMuNDJ2MmwtNC42My0yLjY3LTYuNiAzLjh2MS4xOUw5LjUxIDEzbC0yLjY2IDEuNTR2LTQuMjZsOC4zMi00Ljh6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTIzLjUgMTQuNTZ2NS4zNWwtNC42MyAyLjY2LTQuNjItMi42NnYtNS4zNWw0LjYyLTIuNjd6bS0xMS4zMyAyLjI2djMuMDdMOS41IDIxLjQzbC0yLjY2LTEuNTR2LTMuMDdMOS41IDE1LjN6Ii8+PC9nPjwvc3ZnPgo=\") center / contain no-repeat";

export type FluxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Flux, brand colour #2656D7. */
export function FluxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Flux", style, ...props }: FluxLogoProps) {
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

export default FluxLogo;
