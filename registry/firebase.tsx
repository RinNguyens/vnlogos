// Firebase logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyMiI+PHRpdGxlPkZpcmViYXNlPC90aXRsZT48cGF0aCBmaWxsPSIjZmY5MTAwIiBkPSJNODAuMiAzMTIuM3EyMC4yIDguMiA0My40IDkuMmExMjggMTI4IDAgMCAwIDU4LTExLjggMTgxIDE4MSAwIDAgMS01Ni42LTM1LjUgOTcgOTcgMCAwIDEtNDQuOCAzOC4xIi8+PHBhdGggZmlsbD0iI2ZmYzQwMCIgZD0iTTEyNSAyNzQuMmExODEgMTgxIDAgMCAxLTU3LjctMTQ0LjYgOTcgOTcgMCAwIDAtNTAuNS42IDEyOCAxMjggMCAwIDAgNjMuNCAxODIuMSA5NyA5NyAwIDAgMCA0NC44LTM4LjEiLz48cGF0aCBmaWxsPSIjZmY5MTAwIiBkPSJNMTI1IDI3NC4yYTk2LjYgOTYuNiAwIDAgMC01Ny44LTE0NC42TDY3IDEzNWExODEgMTgxIDAgMCAwIDU4IDEzOS4yIi8+PHBhdGggZmlsbD0iI2RkMmMwMCIgZD0iTTEzNC44IDBhMTgxIDE4MSAwIDAgMC01NS41IDc1LjEgMTgxIDE4MSAwIDAgMC0xMiA1NC42QTk2LjYgOTYuNiAwIDAgMSAxMjUgMjc0LjJhMTgxIDE4MSAwIDAgMCA1Ni42IDM1LjZBMTI4IDEyOCAwIDAgMCAyNTYgMTk4YzEuMi0zMi40LTExLjMtNjEuMi0yOC44LTg1LjVDMjA4LjUgODYuNyAxMzQuOCAwIDEzNC44IDAiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTkuNDUgOC4zN3EtLjgtMS4xNC0zLjY4LTQuNTdMMTMuOSAxLjU2bC0uNS0uNTktLjItLjI1LS4xMi0uMTMtLjAyLS4wM2gtLjAxTDEyLjU3IDBsLS42LjQ5YTEzIDEzIDAgMCAwLTMuNjkgNC42NEExMSAxMSAwIDAgMCA3LjI0IDguM2wtLjEyLjc0LS42NC0uMDNoLS4wNWE4IDggMCAwIDAtMi4yOC4yN2wtLjMyLjA5LS4xNi4yOWE5LjYgOS42IDAgMCAwLTEuMjYgNC40MUE5LjUgOS41IDAgMCAwIDQgMTkuN2E5LjYgOS42IDAgMCAwIDQuNDIgMy42bC4yMy4xLjA3LjAzYTEwIDEwIDAgMCAwIDIuOTUuNTZMMTIgMjRhMTAgMTAgMCAwIDAgMy42OS0uNzRsLjMyLS4xNGE5LjYgOS42IDAgMCAwIDMuOTMtMy4zNCA5LjYgOS42IDAgMCAwIDEuNjQtNS4wNCAxMC4yIDEwLjIgMCAwIDAtMi4xMy02LjM3bS03LjA5IDYuN2E1LjUgNS41IDAgMCAxLS4xOSAzLjU1IDEwLjUgMTAuNSAwIDAgMS0yLjQ3LTMuNjYgMTUgMTUgMCAwIDEtLjk4LTMuOThxLjcyLjI0IDEuMzIuNjJhNS43IDUuNyAwIDAgMSAyLjMyIDMuNDdtLjIgNi4wMnEuNzUuNTQgMS41MiAxLjAyYTggOCAwIDAgMS0yLjM3LjI4bC0uMzctLjAzYTkgOSAwIDAgMCAxLjIzLTEuMjdtMS4zNi02LjQ0YTcuMiA3LjIgMCAwIDAtMy00LjQgNyA3IDAgMCAwLTIuMi0uOTRsLjA5LS43MmExMiAxMiAwIDAgMSAuOS0yLjc2aC4wMXEuMjctLjU1LjYxLTEuMTFsLjEtLjE2YTEyIDEyIDAgMCAxIDEuOTMtMi4zbC4zLjMzIDEuODcgMi4yNGMxLjMgMS41NSAyLjk3IDMuNTggMy42MSA0LjQ4YTguNiA4LjYgMCAwIDEgMS44MyA1LjM3IDggOCAwIDAgMS00IDYuNjUgMTYgMTYgMCAwIDEtMi41My0xLjYgNyA3IDAgMCAwIC40OC01LjA3em0tMi41OCA1LjRhOCA4IDAgMCAxLTIuMDkgMS44NmwtLjI0LS4xLS4wNy0uMDJhOCA4IDAgMCAxLTMuNjMtMy4wMSA4IDggMCAwIDEtMS4zLTQuNjUgOCA4IDAgMCAxIC44OC0zLjM4cS40OC0uMS45Ni0uMTNoLjU2cS4zNS4wMS42OC4wNi4xMiAyLjI5IDEuMSA0Ljg2Ljk3IDIuNDcgMy4xNSA0LjUxIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type FirebaseLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Firebase, brand colour #DD2C00. */
export function FirebaseLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Firebase", style, ...props }: FirebaseLogoProps) {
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

export default FirebaseLogo;
