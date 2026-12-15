// Railway logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJhaWx3YXk8L3RpdGxlPjxwYXRoIGZpbGw9IiMxMDBmMTMiIGQ9Ik0xMS4zIDE4MWgyMzNBMTI4IDEyOCAwIDAgMSAxMjggMjU2Yy04Ni43LTEuMy0xMTYuNi03NS0xMTYuNi03NU0xMjcuOSAwQTEyOCAxMjggMCAwIDEgMjU2IDEyOGExMjggMTI4IDAgMCAxLTYuNSA0MC4ySDYuOGwtMi42LTkuNGgxNzcuN2MxMS40IDAgMjAuOC01LjggMjUuMS0xNS42YTMxIDMxIDAgMCAwLTQuMi0zMS4zYy03LjUtMTAuNC0yMC4yLTI1LTI5LTMxLjYtMTYtMTIuMi0zNi41LTE0LTUzLjItMTQuNWwtNC44LS4yYy03LjctLjMtOS4yLS41LTQ4LjgtLjVIMTYuM0ExMjggMTI4IDAgMCAxIDEyOCAwTTAgMTM1LjRoMTk2Yy0xLjUgNS43LTYgMTAuMy0xNCAxMC4zSDFhMTMxIDEzMSAwIDAgMS0uOS0xMC4zTTY3IDc4YzM0IDAgMzkuNy4yIDQ4LjIuNSAyNS42IDEuMSA0My41LTIuNiA3Ni43IDQwLjNxMS42IDEuOCAyLjUgMy43SDBxLjMtNi40IDEuMi0xMi45aDEwMi4ydi0xM0gzLjhjMS4xLTUuMiAzLjUtMTEuNyA2LTE4LjV6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJhaWx3YXk8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMS4yNSAxODEuMDhoMjMzLjFDMjI0LjEyIDIyNS4yNSAxNzkuNjQgMjU2IDEyNy44NiAyNTZjLTg2LjYzLTEuMy0xMTYuNjEtNzQuOTItMTE2LjYxLTc0LjkyTTEyNy44NSAwQzE5OC42MyAwIDI1NiA1Ny4zNCAyNTYgMTI4LjA1YTEyOCAxMjggMCAwIDEtNi41MiA0MC4xN0g2LjgyYTE0MSAxNDEgMCAwIDEtMi42NS05LjQ0aDE3Ny43N2MxMS4zNiAwIDIwLjc0LTUuODEgMjUuMS0xNS41NSA0LjczLTEwLjYgMi43My0yMS42Ny00LjI0LTMxLjMtNy41My0xMC40LTIwLjE3LTI1LTI4LjkzLTMxLjYyLTE2LjEyLTEyLjItMzYuNjItMTQtNTMuMy0xNC41NWwtNC43OC0uMThjLTcuNzMtLjMyLTkuMi0uNS00OC43OC0uNXYuMDJzLTMzLjQ5LjAyLTUwLjY4LjA1QzM4LjMzIDI2LjMgNzkuOTkgMCAxMjcuODYgME0uMSAxMzUuNDJoMTk1Ljg4Yy0xLjQ2IDUuNjgtNS45OCAxMC4yNS0xNC4wNCAxMC4yNUgxLjFhMTMxIDEzMSAwIDAgMS0uOTktMTAuMjVtNjYuODgtNTcuNDljMzMuOTQgMCAzOS43Mi4xNCA0OC4yNS41IDI1LjU4IDEuMDkgNDMuNDctMi42NCA3Ni43IDQwLjMxYTIzIDIzIDAgMCAxIDIuNTIgMy43SDBxLjI3LTYuNDggMS4xOS0xMi45aDEwMi4yVjk2LjU3SDMuNzdjMS4xNy01LjMgMy41Ny0xMS44MiA2LjA2LTE4LjU0IDE5LjIzLS4wNSAzOC45OS0uMSA1Ny4xNi0uMSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjExIDEwLjI3QTEzIDEzIDAgMCAwIDAgMTEuNDhoMTguMjNsLS4yMy0uMzVjLTMuMTItNC4wMi00LjgtMy42Ny03LjItMy43OC0uOC0uMDMtMS4zNC0uMDQtNC41Mi0uMDRILjkyQy43IDcuOTYuNDYgOC41Ny4zNiA5LjA2SDkuN3YxLjIyem0xOC4yNiAyLjQzSC4wMXEuMDMuNDguMS45NmgxNi45NWMuNzUgMCAxLjE4LS40MyAxLjMxLS45Nk0xLjA1IDE2Ljk4czIuODEgNi45IDEwLjkzIDcuMDJhMTIgMTIgMCAwIDAgMTAuOTMtNy4wMnpNMTIgMEExMiAxMiAwIDAgMCAxLjUzIDYuMWg0Ljc1YzMuNzEgMCAzLjg1LjAyIDQuNTcuMDVsLjQ1LjAxYzEuNTcuMDYgMy40OS4yMiA1IDEuMzcuODIuNjIgMiAxLjk5IDIuNzEgMi45Ni42NS45Ljg0IDEuOTQuNCAyLjk0YTIuNSAyLjUgMCAwIDEtMi4zNiAxLjQ1SC40cy4xLjQyLjI1LjlIMjMuNEExMiAxMiAwIDAgMCAyNCAxMmMwLTYuNjItNS4zOC0xMi0xMi4wMS0xMiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type RailwayLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Railway, brand colour #0B0D0E. */
export function RailwayLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Railway", style, ...props }: RailwayLogoProps) {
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

export default RailwayLogo;
