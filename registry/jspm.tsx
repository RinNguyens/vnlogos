// JSPM logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5OCI+PHBhdGggZmlsbD0iI2ZlZWE1ZiIgZD0iTTIxMC43IDc0LjkgMTI4IDEyMi43IDQ0LjkgNzVsODMtNDh6Ii8+PHBhdGggZmlsbD0iI2UwY2M0MSIgZD0iTTEwNC4zIDI1OC4yIDIyIDIxMC44VjExNWw4Mi4zIDQ3LjV6Ii8+PHBhdGggZmlsbD0iI2VmZGI1MCIgZD0ibTE1MCAxNjEuNiA4NC45LTQ5djk5LjJsLTg0LjggNDl6Ii8+PHBhdGggZmlsbD0iI2MzYzJjMiIgZD0ibTUwLjQgNzQuOSA3Ny41IDQ0LjcgNzcuNC00NC43LTc3LjQtNDQuN3pNMTI3LjcgMCAyNTYgNzQuN2wtNjEuMyA0OC02Ny43IDI2LTYzLjYtMjAuOEwwIDc0Ljd6Ii8+PHBhdGggZmlsbD0iI2IzYjNiMyIgZD0ibTE1NC4yIDI1My41IDc2LjUtNDQuMVYxMjBsLTc2LjUgNDR6TTEyNyAxNDguNiAyNTYgNzV2MTQ5LjNMMTI3IDI5OGwtNi41LTczLjd6Ii8+PHBhdGggZmlsbD0iI2E1YTVhNCIgZD0ibTEwMS42IDE2NC4xLTc2LjktNDQuM3Y4OS40bDc2LjkgNDQuNHpNMCA3NWwxMjcgNzMuN1YyOThMMCAyMjQuOHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5OCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjEwLjcgNzQuOSAxMjggMTIyLjcgNDQuOSA3NWw4My00OHpNMTA0LjMgMjU4LjIgMjIgMjEwLjhWMTE1bDgyLjMgNDcuNXptNDUuOC05Ni42IDg0LjgtNDl2OTkuMmwtODQuOCA0OXoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im01MC40IDc0LjkgNzcuNSA0NC43IDc3LjQtNDQuNy03Ny40LTQ0Ljd6TTEyNy43IDAgMjU2IDc0LjdsLTYxLjMgNDgtNjcuNyAyNi02My42LTIwLjhMMCA3NC43eiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTE1NC4yIDI1My41IDc2LjUtNDQuMVYxMjBsLTc2LjUgNDR6TTEyNyAxNDguNiAyNTYgNzV2MTQ5LjNMMTI3IDI5OGwtNi41LTczLjd6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTAxLjYgMTY0LjEtNzYuOS00NC4zdjg5LjRsNzYuOSA0NC40ek0wIDc1bDEyNyA3My43VjI5OEwwIDIyNC44eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type JspmLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** JSPM, brand colour #FEEA5F. */
export function JspmLogo({ size = 48, variant = "icon", color = "currentColor", alt = "JSPM", style, ...props }: JspmLogoProps) {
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

export default JspmLogo;
