// Infinity Ground logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNjAuOSA1OS4xNWMtLjM1LjMyLS40IDEuMjctLjQgNi42cy4wNSA2LjI3LjQgNi42Yy4zNS4zNSAyLjU1LjQgMjAuNS40aDIwLjEzbC41OS42My42My41OXY2LjEzYzAgMy4zNS0uMDcgNi4yOC0uMTUgNi41LS4xNS4zNS0yLjIuNC0yMC44Mi40LTE1Ljc1IDAtMjAuNzUuMDctMjAuOTguMy0uMjIuMjItLjMgNS4xNS0uMyAyMC41OCAwIDE5LjM0LjAzIDIwLjMyLjQ1IDIwLjY5LjY3LjYzIDQwLjEzLjY1IDQxIC4wMy41NS0uMzguNTUtLjQ1LjU1LTYuNTggMC01LjY3LjA1LTYuMjIuNDUtNi42LjQzLS4zOSAyLjIzLS40MiAyMC44My0uNDIgMTUuNTIgMCAyMC40NC0uMDggMjAuNjctLjMuMzUtLjM1LjQzLTEyLjYuMDgtMTMuMTUtLjE1LS4yNy00LjA4LS4zNS0yMC41OC0uMzgtMTkuNjctLjA1LTIwLjQyLS4wNy0yMC45Mi0uNTJzLS41My0uNy0uNTMtNi41OGMwLTMuNzIuMS02LjMuMjUtNi42LjI1LS40Ny43NS0uNDcgMjAuNzUtLjQ3IDE4LjI4IDAgMjAuNS4wNSAyMC44NS40LjM1LjMyLjQgMS4yNy40IDYuNTcgMCA0LjQ4LjA4IDYuMjUuMyA2LjQ4LjQ1LjQ1IDQxLjAzLjQzIDQxLjQtLjAzLjQzLS41LjQ1LTQwLjgyLjA1LTQxLjMtLjQ3LS41Ny0xMjUuMDItLjU1LTEyNS42LjAzbTg0LjI1IDU2LjI1Yy0uMzUuMzItLjQgMS4zLS40IDYuNzJzLS4wNSA2LjQtLjQgNi43M2MtLjM1LjM1LTIuNTcuNC0yMC43LjQtMTUuNDUgMC0yMC4zNy4wNy0yMC42LjMtLjQzLjQyLS40MyAxMi43MiAwIDEzLjE1LjIzLjIzIDUuMS4zIDIwLjQ1LjMgMTcuODMgMCAyMC4yLjA1IDIwLjcuNC41NS4zNy41NS40NS41NSA2LjcgMCA0Ljk1LjA4IDYuNC4zMyA2LjYuMzkuMzUgNDEuMTIuNDUgNDEuNDUuMTIuMzUtLjM1LjMtNDEuMDQtLjA1LTQxLjQ3LS40NS0uNTUtNDAuNzgtLjUzLTQxLjMzLjA1bS04NC4zIDI4LjEyYy0uNjIuNjgtLjUyIDQxIC4xIDQxLjU1LjcuNjMgMTI0Ljc4LjY1IDEyNS40LjAzLjUzLS41LjYtMTMuMDUuMS0xMy41NS0uMjItLjIzLTUuMTUtLjMtMjAuNTctLjMtMTkuMzUgMC0yMC4zMy0uMDMtMjAuNy0uNDUtLjM4LS40LS40My0xLjI1LS40My02LjcgMC00LjUzLS4wNy02LjMzLS4zLTYuNTUtLjIzLS4yMy01LjEyLS4zLTIwLjUtLjNoLTIwLjIybC0uNjEtLjYzLS42Mi0uNnYtNi4wOWMwLTQuOTEtLjA3LTYuMTgtLjM1LTYuNDEtLjYtLjUtNDAuODItLjUtNDEuMyAwIi8+PC9zdmc+Cg==";

export type InfinityGroundLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Infinity Ground, brand colour #000000. */
export function InfinityGroundLogo({ size = 48, alt = "Infinity Ground", style, ...props }: InfinityGroundLogoProps) {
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

export default InfinityGroundLogo;
