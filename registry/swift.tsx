// Swift logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGxpbmVhckdyYWRpZW50IGlkPSJzd2lmdC1hIiB4MT0iLTE4NDUuNSIgeDI9Ii0xNzk3LjEiIHkxPSIxMjU1LjYiIHkyPSI5ODEuMyIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCgtMSAwIDAgLTEgLTE2OTMuMiAxMjQ2LjUpIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdHlsZT0ic3RvcC1jb2xvcjojZmFhZTQyIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdHlsZT0ic3RvcC1jb2xvcjojZWYzZTMxIi8+PC9saW5lYXJHcmFkaWVudD48cGF0aCBmaWxsPSJ1cmwoI3N3aWZ0LWEpIiBkPSJNNTYuOSAwaDE0MS44cTEwLjMgMCAyMC4xIDMuNGE1Ni41IDU2LjUgMCAwIDEgMzcuMyA1NS43djEzOC4zcS4xIDYuNy0xLjEgMTMuMmE1Ni42IDU2LjYgMCAwIDEtNTYuNCA0NS40bC0xNDQuMi0uMWE1NyA1NyAwIDAgMS01NC01Ni44VjU2LjlBNTcgNTcgMCAwIDEgNTMuNy4ycTEuNS0uMiAzLjItLjIiLz48bGluZWFyR3JhZGllbnQgaWQ9InN3aWZ0LWIiIHgxPSIxMzAuNiIgeDI9Ijk1LjIiIHkxPSI0LjEiIHkyPSIyMDQuOSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3R5bGU9InN0b3AtY29sb3I6I2UzOWYzYSIvPjxzdG9wIG9mZnNldD0iMSIgc3R5bGU9InN0b3AtY29sb3I6I2QzMzkyOSIvPjwvbGluZWFyR3JhZGllbnQ+PHBhdGggZmlsbD0idXJsKCNzd2lmdC1iKSIgZD0iTTIxNiAyMDkuNGEzOSAzOSAwIDAgMC0xMS42LTExLjlxLTYuMS00LjItMTMuNS00LjYtNS4yLS4yLTEwIDEuNmE2NSA2NSAwIDAgMC05LjMgNC4zcS01LjIgMi44LTEwLjcgNS4xLTYuNiAyLjctMTMuNyA0LjJhODkgODkgMCAwIDEtMTcuOCAxLjQgMTIwIDEyMCAwIDAgMS03Ny4yLTMwIDE0NSAxNDUgMCAwIDEtMjIuOC0yNS4xbC0zLTQuN0wwIDEyMS4yVjU2LjdBNTYuNiA1Ni42IDAgMCAxIDU2LjYgMGg1MC41bDM3LjQgMzhjODQuNCA1Ny40IDU3LjEgMTIwLjcgNTcuMSAxMjAuN3MyNCAyNyAxNC40IDUwLjciLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTQ0LjcgMzhjODQuNCA1Ny40IDU3LjEgMTIwLjcgNTcuMSAxMjAuN3MyNCAyNy4xIDE0LjMgNTAuOGMwIDAtOS45LTE2LjYtMjYuNS0xNi42LTE2IDAtMjUuNCAxNi42LTU3LjYgMTYuNi03MS43IDAtMTA1LjYtNTkuOS0xMDUuNi01OS45QzkxIDE5Mi4xIDEzNS4xIDE2MiAxMzUuMSAxNjJjLTI5LjEtMTYuOS05MS05Ny43LTkxLTk3LjcgNTMuOSA0NS45IDc3LjIgNTggNzcuMiA1OC0xMy45LTExLjUtNTIuOS02Ny43LTUyLjktNjcuNyAzMS4yIDMxLjYgOTMuMiA3NS43IDkzLjIgNzUuN0MxNzkuMiA4MS41IDE0NC43IDM4IDE0NC43IDM4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNy41IDBoLS44NWwtLjczLjAxLS40LjAyYTkgOSAwIDAgMC0xLjE3LjEyIDYgNiAwIDAgMC0xLjUuNSA1IDUgMCAwIDAtMi4yIDIuMnEtLjM2LjcxLS41IDEuNUMuMDUgNC44Ny4wMyA1LjQuMDEgNS45MnYuNzNMMCA3LjV2OS44NGwuMDEuNzNxLjAyLjc4LjE0IDEuNTcuMTQuNzkuNSAxLjVhNSA1IDAgMCAwIDIuMiAyLjJxLjcxLjM2IDEuNS41Ljc5LjEzIDEuNTcuMTRoLjczbC44Ni4wMWg5Ljg0bC43My0uMDFhMTEgMTEgMCAwIDAgMS41Ny0uMTQgNSA1IDAgMCAwIDEuNS0uNSA1IDUgMCAwIDAgMi4yLTIuMnEuMzYtLjcxLjUtMS41LjEzLS43OS4xNC0xLjU3di0uNzNsLjAxLS44NlY2LjY1bC0uMDEtLjczYTExIDExIDAgMCAwLS4xNC0xLjU3IDUgNSAwIDAgMC0uNS0xLjUgNSA1IDAgMCAwLTIuMi0yLjIgNSA1IDAgMCAwLTEuNS0uNSAxMSAxMSAwIDAgMC0xLjU3LS4xNGgtLjczTDE2LjUgMHptNi4wNCAzLjQxYzQuMTIgMi40NyA2LjU1IDcuMTYgNS41NSAxMS4xM2wtLjA3LjI3YzIuMDYgMi41NCAxLjUgNS4yNiAxLjIzIDQuNzUtMS4wNy0yLjA5LTMuMDYtMS41Ny00LjA4LTEuMDRsLS4yOS4xNS0uMDIuMDJjLTIuMTEgMS4xMi00Ljk1IDEuMi03LjgtLjAyYTEyLjYgMTIuNiAwIDAgMS01LjY1LTQuODRxLjk3LjcyIDIuMSAxLjI1YzMuMDIgMS40MSA2LjA1IDEuMzEgOC4yIDAtMy4wNi0yLjM1LTUuNi01LjQxLTcuNTYtNy44OWExMSAxMSAwIDAgMS0xLTEuMzggNTYgNTYgMCAwIDAgNy4zNiA1LjU3IDUzIDUzIDAgMCAxLTUuMTktNi41MiA1MiA1MiAwIDAgMCA4LjkgNy4ycS4xMi0uMzEuMjItLjY2Yy43LTIuNTktLjEtNS41NS0xLjktOCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SwiftLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Swift, brand colour #F05138. */
export function SwiftLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Swift", style, ...props }: SwiftLogoProps) {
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

export default SwiftLogo;
