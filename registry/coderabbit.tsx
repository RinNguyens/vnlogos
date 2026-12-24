// CodeRabbit logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkNvZGVSYWJiaXQ8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZjU3MGEiIGQ9Ik0xMjggMGM3MC43IDAgMTI4IDU3LjMgMTI4IDEyOHMtNTcuMyAxMjgtMTI4IDEyOFMwIDE5OC43IDAgMTI4IDU3LjMgMCAxMjggMG0tMjMuMyAzNC40NmM1LjU0IDQwLjkgMjguNDQgMzAuMjUgNDEuOTIgNTguNDQgMCAwLTIyLjc1LTMxLjc0LTYwLjE2LTIwLjA2LjE1LjM0IDEzLjg3IDI5LjQgNTMuOTcgMzUuMzggMCAwIDMuMjIgMTEuMzYgNC4yIDEzLjM3LS40LS4yMi02Mi4xNy0zMy4wNC04MC45NyAzMC41NS0xNC4wNC0zLjI2LTE4Ljc0IDEyLjM3LTIuNjEgMjMuMDYuMDUtLjIyIDIuOC0xMS4yMiA5LjQzLTE0LjUxIDAgMC0xNC4zNSAxNi40MiAyLjUyIDM2LjA4aDYwLjU0YzEuNDYtMi40OSA3Ljk0LTE1LjU3LTguMDctMjUuNDcgMTEuMy0uMTcgMjAuNSAyMS43IDMwLjQgMjUuNjJoMTQuMzljLjQ5LTEuMjIgMS41LTQuODUtLjg4LTguMTMtMy43LTQuMzMtMTEuNzYtMy43NS0xMS42OS0xMS43NyAyLjgtMzcuMzMgNTcuMzQtMjUuODcgNTUuNi03MC44bC0uNzktMWMtMy42Ny00LjQ0LTE5LjU0LTIyLjIyLTM4Ljg3LTIzLjM4LTE0LjI1LS44Ni0xNy43IDEuMS0xOC4zMyAyLjU1LS44OS03LjU2LTcuMTgtNDIuNTItNTAuNi00OS45MyIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjAxIiBoZWlnaHQ9IjEyMDEiIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAxMjAxIDEyMDEiPjxwYXRoIGZpbGw9IiNmZWZlZmUiIGQ9Ik02MDAuOSAxMjAwLjVhNjAwIDYwMCAwIDEgMCAwLTEyMDAgNjAwIDYwMCAwIDAgMCAwIDEyMDAiLz48cGF0aCBmaWxsPSIjMTcxNzE3IiBkPSJNMTAwOC4zIDUwMS4xcy04My42LTEwNi45LTE4OC43LTExM2MtNjcuOC00LTg0LjIgNS4xLTg3LjIgMTEuOC00LjItMzUtMzQtMTk3LTI0MC43LTIzMS40QzUxOC4xIDM1OC4xIDYyNyAzMDguNyA2OTEuMiA0MzkuNGMwIDAtMTA4LjMtMTQ3LjItMjg2LjItOTMgMCAwIDY0LjggMTM2LjIgMjU2LjcgMTY0IDAgMCAxNS4zIDUyLjcgMjAgNjIgMCAwLTI5NS41LTE1NC4xLTM4NS4yIDE0MS42LTY2LjgtMTUuMS04OS4xIDU3LjQtMTIuNCAxMDYuOSAwIDAgMTMtNTEuOSA0NC44LTY3LjMgMCAwLTY4LjIgNzYuMSAxMiAxNjcuM2gyODhjNy0xMS42IDM3LjgtNzIuMi0zOC40LTExOC4xIDUzLjgtLjggOTcuNSAxMDAuNiAxNDQuNiAxMTguOGg2OC41YTM5IDM5IDAgMCAwLTQuMi0zNy43Yy0xNy41LTIwLjEtNTYtMTcuNC01NS42LTU0LjYgMTMuMy0xNzMgMjcyLjgtMTIwIDI2NC41LTMyOC4yIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMTMuMDVhMTIgMTIgMCAxIDAtMjEuNzYgNy40NCA0LjcgNC43IDAgMCAwIDMuNDMgMS45N2MtMi4wMS0yLjI5LS4zLTQuMi0uMy00LjItLjguMzktMS4xMiAxLjY5LTEuMTIgMS42OS0xLjUyLS45My0xLjE3LTIuMDQtMS4xNy0yLjA0LjEtLjIzLjMxLS44NyAxLjQ4LS42NCAyLjI1LTcuNDIgOS42Ny0zLjU1IDkuNjctMy41NWEyMiAyMiAwIDAgMS0uNS0xLjU2Yy00LjgyLS43LTYuNDUtNC4xMS02LjQ1LTQuMTEgNC40Ny0xLjM2IDcuMTkgMi4zMyA3LjE5IDIuMzMtMS4yNS0zLjAzLTQuMjQtMS44Mi01LjAxLTYuOCA1LjE4Ljg3IDUuOTQgNC45MyA2LjA0IDUuODEuMDgtLjE3LjQ5LS40IDIuMTktLjMgMi42NC4xNiA0Ljc0IDIuODQgNC43NCAyLjg0IDAgNS40My02LjY0IDQuMTItNi42NCA4LjIzIDAgLjk2IDEuMDQuOSAxLjQgMS4zNy4yOC4zOC4xNi44LjEuOTRoLjYzYzEuNDkgMCAyLjktLjY5IDMuNzgtMS45YTEyIDEyIDAgMCAwIDIuMy03LjUzem0tOC40IDkuNDNjLTEuMTYtLjM4LTIuMjctMi45OS0zLjY2LTIuOTkgMS45NCAxLjE3IDEuMTIgMi43Mi45NiAyLjk5eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CoderabbitLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** CodeRabbit, brand colour #FF570A. */
export function CoderabbitLogo({ size = 48, variant = "icon", color = "currentColor", alt = "CodeRabbit", style, ...props }: CoderabbitLogoProps) {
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

export default CoderabbitLogo;
