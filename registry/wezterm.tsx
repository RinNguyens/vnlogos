// WezTerm logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0ZTQ5ZWUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTMuMjcgOC41MjRjMC0uNjIzLjYyLTEuMDA3IDIuMTIzLTEuMDA3bC0uNSAyLjc1N2MtLjkzMS0uNjIzLTEuNjI0LTEuMTk5LTEuNjI0LTEuNzV6bTQuMDA4IDYuODA3YzAgLjY0Ny0uNjQ0IDEuMDc5LTIuMTIzIDEuMTVsLjUyNC0yLjkyNGMuOTMxLjYyNCAxLjYgMS4xNzUgMS42IDEuNzc0em0tMi42MjUgNS45OTIuNDU0LTIuNzA4YzMuNjAzLS4zMzYgNS4wMS0xLjc5OCA1LjAxLTMuNDA0IDAtMS42NTMtMi4wMDQtMi45NDgtMy44NDEtNC4wNzRsLjY2OC0zLjU0OGMuNzY0LjA3MiAxLjY3LjIxNiAyLjc0NC40MzJsLjMxLTIuNDY5Yy0uODEtLjEyLTEuNTc1LS4xNjgtMi4yOS0uMjE2TDguMjU3IDIuN2wtMi4zNjMtLjAyNC0uNDUzIDIuNjg0QzEuODM4IDUuNjQ4LjQzIDcuMTU4LjQzIDguNzY0YzAgMS42MyAyLjAwNCAyLjg3NiAzLjg0MSAzLjk1NGwtLjY2OCAzLjcxNmMtLjg1OS0uMDQ4LTEuOTA4LS4xOTItMy4xMjUtLjQwOEwwIDE4LjQ5NWMxLjAyNi4xMiAxLjk4LjE5MiAyLjg0LjIxNmwtLjUyNSAyLjU4OHptMTUuNTUzLTEuODk0aDIuNjczYy4zMzQtMi44MDQuODEtOC40NiAxLjEyMS0xNC44NmgtMi41NTNjLS4wNzEgMS41MS0uMzM0IDEwLjQ5OC0uNDMgMTEuMjQxaC0uMDcxYy0uNjQ0LTIuNDItMS4xNjktNC4zODYtMS44MTMtNi43ODJoLTEuNDU2Yy0uNjIgMi4zOTYtMS4wNSA0LjE5NC0xLjY5NCA2Ljc4MmgtLjA5NmMtLjA3MS0uNzQzLS40NzctOS43My0uNTI1LTExLjI0aC0yLjY0OGMuMzEgNi4zOTkuNzYzIDEyLjA1NSAxLjA5NyAxNC44NmgyLjYyNWwxLjgzOC03LjEyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMy4yNyA4LjUyYzAtLjYyLjYyLTEgMi4xMi0xbC0uNSAyLjc1Yy0uOTMtLjYyLTEuNjItMS4yLTEuNjItMS43NW00IDYuODFjMCAuNjUtLjY0IDEuMDgtMi4xMSAxLjE1bC41Mi0yLjkyYy45My42MiAxLjYgMS4xNyAxLjYgMS43N20tMi42MiA2IC40Ni0yLjcxYzMuNi0uMzQgNS0xLjggNS0zLjQgMC0xLjY2LTItMi45Ni0zLjgzLTQuMDhsLjY2LTMuNTVxMS4xNC4xMSAyLjc1LjQzbC4zLTIuNDdxLTEuMi0uMTctMi4yOC0uMjFsLjU1LTIuNjQtMi4zNy0uMDItLjQ1IDIuNjhjLTMuNi4yOS01LjAxIDEuOC01LjAxIDMuNCAwIDEuNjMgMiAyLjg4IDMuODQgMy45NmwtLjY3IDMuNzFxLTEuMjktLjA3LTMuMTItLjRMMCAxOC41cTEuNTUuMTggMi44NC4yMWwtLjUyIDIuNTl6bTE1LjU2LTEuOWgyLjY3Yy4zMy0yLjguOC04LjQ2IDEuMTItMTQuODZoLTIuNTVjLS4wNyAxLjUtLjM0IDEwLjUtLjQzIDExLjI0aC0uMDdsLTEuODItNi43OGgtMS40NWMtLjYyIDIuNC0xLjA1IDQuMi0xLjcgNi43OGgtLjFjLS4wNi0uNzQtLjQ3LTkuNzMtLjUyLTExLjI0aC0yLjY1Yy4zMSA2LjQuNzcgMTIuMDYgMS4xIDE0Ljg2aDIuNjNsMS44My03LjEyeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type WeztermLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** WezTerm, brand colour #4E49EE. */
export function WeztermLogo({ size = 48, variant = "icon", color = "currentColor", alt = "WezTerm", style, ...props }: WeztermLogoProps) {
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

export default WeztermLogo;
