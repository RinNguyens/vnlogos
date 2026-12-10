// NativeScript logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzNjNWFmZCIgZD0iTTIzNy4yNDggMTguNzUycTE4LjA2MSAxOC4wNiAxOC43NDggNDUuMjQ3VjE5MmMtLjQ1NyAxOC4xMi02LjcwNyAzMy4yMDctMTguNzQ4IDQ1LjI0Ny0xMi4wNCAxMi4wNC0yNy4xMjcgMTguMjkxLTQ1LjI1MSAxOC43NTJINjMuOTk5cS0yNy4xODctLjY5LTQ1LjI0Ny0xOC43NTJDNi43MTIgMjI1LjIwOC40NiAyMTAuMTIxIDAgMTkyLjAwMVY2NHEuNjktMjcuMTg3IDE4Ljc1Mi00NS4yNDdRMzYuODEyLjY5MiA2My45OTkgMGgxMjcuOTk4YzE4LjEyNC40NiAzMy4yMTEgNi43MTEgNDUuMjUxIDE4Ljc1Mm0tMTcuNjU1IDEwM3EtNi4wMzMtNi4wMDMtNi4yOC0xNS4wNjZWNjRxLS4xOTItOS4wNjMtNi4yMjEtMTUuMDkxYy00LjAyLTQuMDIzLTkuMDU0LTYuMDkzLTE1LjA5NS02LjIyaC0yMS4zMTJ2MTA2LjYyNkw4NS4zMTUgNDIuNjg3SDYzLjk5OWMtNi4wNDIuMTI4LTExLjA3MiAyLjE5OC0xNS4wOTEgNi4yMjEtNC4wMjMgNC4wMi02LjA5MyA5LjA1LTYuMjIgMTUuMDl2NDIuNjg4cS0uMjQ5IDkuMDYzLTYuMjgxIDE1LjA2Ni02LjAzIDUuOTk2LTE1LjA5MSA2LjI0NiA5LjA2Mi4yNTUgMTUuMDkgNi4yNWM0LjAyNCA0LjAwMiA2LjExNSA5LjAyNCA2LjI4MSAxNS4wNjZWMTkyYy4xMjggNi4wMzcgMi4xOTggMTEuMDcyIDYuMjIxIDE1LjA5MXE2LjAzIDYuMDMgMTUuMDkgNi4yMmgyMS4zMTdWMTA2LjY4N2w4NS4zNyAxMDYuNjI3aDIxLjMxMmM2LjA0MS0uMTI4IDExLjA3Ni0yLjIwMiAxNS4wOTUtNi4yMjFzNi4wOTMtOS4wNTQgNi4yMi0xNS4wOXYtNDIuNjg4cS4yNDktOS4wNjMgNi4yODEtMTUuMDY2IDYuMDMtNS45OTUgMTUuMDkxLTYuMjUtOS4wNjItLjI1LTE1LjA5LTYuMjQ2Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS43NyAxLjc2QTUuNjggNS42OCAwIDAgMSA1LjggMGgxMi42YzEuMzcgMCAyLjY1LjYgMy44MyAxLjc2QTUuNDMgNS40MyAwIDAgMSAyNCA1Ljd2MTIuNzdjMCAxLjM0LS41NiAyLjU4LTEuNjggMy43M2E1Ljc3IDUuNzcgMCAwIDEtNC4wNyAxLjhINS44N2E2LjMgNi4zIDAgMCAxLTQuMS0xLjU3Qy42OSAyMS40NS4xIDIwLjAzIDAgMTguMTNWNS43M2E1LjIxIDUuMjEgMCAwIDEgMS43Ny0zLjk3bTYuMjUgOC4zIDcuOTMgMTAuMDZoMi4xMmMuNDktLjA2Ljg4LS4yIDEuMTctLjQzLjMtLjIzLjUtLjU2LjY0LTF2LTQuOTRjLjA4LS45NS42Ny0xLjU0IDEuNzctMS43NXEtMS42NS0uNi0xLjc3LTEuODZWNS40MmMtLjEyLS40NC0uMzMtLjgtLjY0LTEuMDdhMS44MyAxLjgzIDAgMCAwLTEuMDktLjQ3SDE2djEwLjJMOC4wMiAzLjg3SDUuNzljLS41Ni4xLS45Ny4zLTEuMjUuNlM0LjA4IDUuMjUgNCA1Ljl2NC44NWMtLjM1LjY5LS45IDEuMS0xLjY1IDEuMjUuODUuMTYgMS40LjYxIDEuNjUgMS4zNnY0Ljc3Yy4wMi41NS4yIDEgLjU0IDEuMzcuMzMuMzYuNy41MyAxLjEuNUg4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type NativescriptLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** NativeScript, brand colour #65ADF1. */
export function NativescriptLogo({ size = 48, variant = "icon", color = "currentColor", alt = "NativeScript", style, ...props }: NativescriptLogoProps) {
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

export default NativescriptLogo;
