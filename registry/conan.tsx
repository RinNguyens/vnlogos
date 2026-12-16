// Conan logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNDEgMjU2Ij48cGF0aCBmaWxsPSIjYWZkNGU1IiBkPSJNMTE4Ljg3IDAgMCA1Ni45OGwxMTguODcgNzIuNTYgMTIxLjQtNjYuMXoiLz48cGF0aCBmaWxsPSIjNjljIiBkPSJNMCAxNzAuNTkgMTE4Ljg3IDI1NlYxMjkuNTRMMCA1N3oiLz48cGF0aCBmaWxsPSIjN2RhN2QzIiBkPSJNMTE4Ljg3IDEyOS41NFYyNTZsMTIxLjQtNzkuMDJWNjMuNDV6Ii8+PHBhdGggZmlsbD0iIzM2OSIgZD0ibTE4NC41NiAyMTMuMjUgMi44My0xLjg0LTIuNC0xMTcuODYtMi4xNSAxLjE3eiIvPjxwYXRoIGZpbGw9IiM2OWMiIGQ9Im0xNjEuOTEgNzcuMDUgMzAuNS0xNi40NnMtNDUuOTctNTAuMTYtMTAwLjEtMjEuMDRjLTI1LjQ4IDEzLjctMzMuMDcgMjcuNDgtMjEuOCA0Mi4xOCAxOC42NyAyNC4zNCA0MS4xOCAyMS42IDQxLjE4IDIxLjZsMjkuMzUtMTQuMjhzLTMxLjg4IDQuMi00NS4zNi02Ljk2Yy0xMS4wNS05LjE2LTYuNDEtMjAuODIgOC44NS0zMS40NCAxMy4zOS05LjMyIDQwLjAzLTUuNTYgNDkuNDggMS41NiA5LjQ0IDcuMTMgMTMuMSAxNy4xIDcuOSAyNC44NCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNyAwIDAgNS41M3YxMS4yM0wxMS45OCAyNGw0Ljg2LTIuN1YxMGwuNC0uMjcuMDMtLjAyYy4yLS4xLjMzLS4xLjIzLjMzdjEwLjg5bDYuNDctMy42VjYuMWwuMDMtLjAyWm0uOTIgMi44M3ExLjQyLjAzIDIuNzEuNTVhOSA5IDAgMCAxIDMuNDUgMi40MyA2MyA2MyAwIDAgMS0zLjA0IDEuNjJjLjU2LS44Ni4xNC0yLjAxLS43Ni0yLjQ2YTUgNSAwIDAgMC0zLjItLjY3Yy0xLjA3LjE3LTIuMjcuNS0yLjkgMS40Ny0uNzIuODYtLjA5IDIuMTEuOTEgMi40MSAxLjIuNSAyLjU0LjM4IDMuOC40MS0uOTcuNDYtMS45Mi45Ny0yLjkyIDEuMzYtMS43LS4xNy0zLjU4LS45Mi00LjM3LTIuNS0uNTgtMS4xOS4yMS0yLjU4IDEuMzItMy4xNWExMSAxMSAwIDAgMSAzLjMzLTEuMzUgOSA5IDAgMCAxIDEuNjctLjEyIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ConanLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Conan, brand colour #6699CB. */
export function ConanLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Conan", style, ...props }: ConanLogoProps) {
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

export default ConanLogo;
