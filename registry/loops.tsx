// Loops logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmYzUyMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjYwOCAxLjYyMmgtMy4yMzFBMTAuMzkgMTAuMzkgMCAwIDAgMCAxMi4wMDJhMTAuMzkgMTAuMzkgMCAwIDAgMTAuMzc3IDEwLjM3NmgzLjI0M0ExMC4zOSAxMC4zOSAwIDAgMCAyNCAxMi4wMDEgMTAuMzkgMTAuMzkgMCAwIDAgMTMuNjA4IDEuNjIyTTEuMjg0IDEyYTkuMDg1IDkuMDg1IDAgMCAxIDEwLjYtOC45NiA5LjA0NCA5LjA0NCAwIDAgMSA3LjU2OCA4Ljk1NSA1Ljg1IDUuODUgMCAwIDEtNC44NyA1Ljc1NiA3LjEyIDcuMTIgMCAwIDAgMi45MjMtNS43NTYgNy4xMjEgNy4xMjEgMCAwIDAtMTIuMTctNS4wMzggNy4xNCA3LjE0IDAgMCAwLTIuMDg3IDUuMDM4IDEwLjM1IDEwLjM1IDAgMCAwIDQuODMgOC43ODNBOS4xIDkuMSAwIDAgMSAxLjI5MSAxMnptMTAuNzA0LTUuNjA2QTUuODMgNS44MyAwIDAgMSAxNi4yMDQgMTJhNS44MyA1LjgzIDAgMCAxLTQuMjE2IDUuNjAzQTUuODMgNS44MyAwIDAgMSA3Ljc3MiAxMmE1LjgzIDUuODMgMCAwIDEgNC4yMTYtNS42MDZtMS42MiAxNC42ODZoLS4wMzZhOSA5IDAgMCAxLTEuNDc0LS4xMjUgOS4wNCA5LjA0IDAgMCAxLTcuNTU4LTguNjUxVjEyYTUuODQ0IDUuODQ0IDAgMCAxIDQuODctNS43NTZBNy4xMiA3LjEyIDAgMCAwIDYuNDg1IDEyYTcuMTIgNy4xMiAwIDAgMCA1LjM1IDYuOTA3QTcuMTQzIDcuMTQzIDAgMCAwIDIwLjc1NiAxMmExMC4zNCAxMC4zNCAwIDAgMC00LjgyOC04Ljc4NEE5LjA4NiA5LjA4NiAwIDAgMSAyMi43MDIgMTJhOS4wODYgOS4wODYgMCAwIDEtOS4wOTIgOS4wOCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuNiAxLjYyaC0zLjIyQTEwLjQgMTAuNCAwIDAgMCAwIDEyYTEwLjQgMTAuNCAwIDAgMCAxMC4zOCAxMC4zOGgzLjI0QTEwLjQgMTAuNCAwIDAgMCAyNCAxMiAxMC40IDEwLjQgMCAwIDAgMTMuNiAxLjYyTTEuMjkgMTJhOS4xIDkuMSAwIDAgMSAxMC42LTguOTYgOS4wNCA5LjA0IDAgMCAxIDcuNTcgOC45NSA1Ljg1IDUuODUgMCAwIDEtNC44NyA1Ljc2QTcuMSA3LjEgMCAwIDAgMTcuNSAxMiA3LjEyIDcuMTIgMCAwIDAgNS4zMyA2Ljk2YTcgNyAwIDAgMC0yLjA4IDUuMDMgMTAuNCAxMC40IDAgMCAwIDQuODMgOC43OUE5LjEgOS4xIDAgMCAxIDEuMjkgMTJtMTAuNy01LjZBNS44IDUuOCAwIDAgMSAxNi4yIDEyYTUuOCA1LjggMCAwIDEtNC4yIDUuNkE1LjggNS44IDAgMCAxIDcuNzcgMTIgNS44IDUuOCAwIDAgMSAxMiA2LjRtMS42MiAxNC42OGgtLjA0YTkgOSAwIDAgMS0xLjQ3LS4xMiA5LjA0IDkuMDQgMCAwIDEtNy41Ni04LjY2VjEyYTUuODQgNS44NCAwIDAgMSA0Ljg3LTUuNzZBNy4xIDcuMSAwIDAgMCA2LjQ5IDEyYTcuMSA3LjEgMCAwIDAgNS4zNSA2LjkgNy4xNCA3LjE0IDAgMCAwIDguOTItNi45IDEwLjMgMTAuMyAwIDAgMC00LjgzLTguNzhBOS4xIDkuMSAwIDAgMSAyMi43IDEyYTkuMSA5LjEgMCAwIDEtOS4wOSA5LjA4Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type LoopsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Loops, brand colour #FC5200. */
export function LoopsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Loops", style, ...props }: LoopsLogoProps) {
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

export default LoopsLogo;
