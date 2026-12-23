// Conflux logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjMxLjMgMzEuMyAxODcuNSAxODcuNSI+PHBhdGggZmlsbD0iIzFhMWExYSIgZD0ibTEyMi44IDMzLjItMTYuMyAxNi40TDU3IDk5LjdsLTcgN3YxNy43YzAgMTUuMiAwIDE3LjYuNCAxNy44cS40IDAgOC44LTguNWw2NC41LTY1LjFxLjUtLjguOS0uOGMuMiAwIDQuNiA0LjMgOS44IDkuNWw2NSA2NS4xYy40IDAgLjUtLjcuNS0xOGwuMS0xOC0xMS44LTExLjlMMTUwLjkgNTdjLTE0LTE0LjEtMjUuNy0yNS42LTI1LjktMjUuNmE5IDkgMCAwIDAtMi4yIDEuOW0tNC4yIDc1LjYtNDMgNDMuNmE2OCA2OCAwIDAgMC04IDguNmMwIC41IDU2LjUgNTcuNiA1NyA1Ny43YTE3MDMgMTcwMyAwIDAgMCA1Ny43LTU4bC0xLjktMi0xNS44LTE2YTgxNiA4MTYgMCAwIDEtNDAgMzkuNiA0MjAgNDIwIDAgMCAwLTEzLjQtMTMuNWMtNC4yLTQuMi03LjctNy44LTcuNy04czEuMi0xLjUgMi42LTNjMjAtMTkuOSAzNi40LTM2LjcgMzYuNC0zNy4yUzEyNS4zIDEwMyAxMjQuOCAxMDNjLS4yIDAtMyAyLjctNi4yIDUuOCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjMxLjMgMzEuMyAxODcuNSAxODcuNSI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTIyLjggMzMuMi0xNi4zIDE2LjRMNTcgOTkuN2wtNyA3djE3LjdjMCAxNS4yIDAgMTcuNi40IDE3LjhxLjQgMCA4LjgtOC41bDY0LjUtNjUuMXEuNS0uOC45LS44Yy4yIDAgNC42IDQuMyA5LjggOS41bDY1IDY1LjFjLjQgMCAuNS0uNy41LTE4bC4xLTE4LTExLjgtMTEuOUwxNTAuOSA1N2MtMTQtMTQuMS0yNS43LTI1LjYtMjUuOS0yNS42YTkgOSAwIDAgMC0yLjIgMS45bS00LjIgNzUuNi00MyA0My42YTY4IDY4IDAgMCAwLTggOC42YzAgLjUgNTYuNSA1Ny42IDU3IDU3LjdhMTcwMyAxNzAzIDAgMCAwIDU3LjctNThsLTEuOS0yLTE1LjgtMTZhODE2IDgxNiAwIDAgMS00MCAzOS42IDQyMCA0MjAgMCAwIDAtMTMuNC0xMy41Yy00LjItNC4yLTcuNy03LjgtNy43LThzMS4yLTEuNSAyLjYtM2MyMC0xOS45IDM2LjQtMzYuNyAzNi40LTM3LjJTMTI1LjMgMTAzIDEyNC44IDEwM2MtLjIgMC0zIDIuNy02LjIgNS44Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ConfluxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Conflux, brand colour #1A1A1A. */
export function ConfluxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Conflux", style, ...props }: ConfluxLogoProps) {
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

export default ConfluxLogo;
