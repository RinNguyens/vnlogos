// Loops logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmYzUyMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjYwOCAxLjYyMmgtMy4yMzFBMTAuMzkgMTAuMzkgMCAwIDAgMCAxMi4wMDJhMTAuMzkgMTAuMzkgMCAwIDAgMTAuMzc3IDEwLjM3NmgzLjI0M0ExMC4zOSAxMC4zOSAwIDAgMCAyNCAxMi4wMDEgMTAuMzkgMTAuMzkgMCAwIDAgMTMuNjA4IDEuNjIyTTEuMjg0IDEyYTkuMDg1IDkuMDg1IDAgMCAxIDEwLjYtOC45NiA5LjA0NCA5LjA0NCAwIDAgMSA3LjU2OCA4Ljk1NSA1Ljg1IDUuODUgMCAwIDEtNC44NyA1Ljc1NiA3LjEyIDcuMTIgMCAwIDAgMi45MjMtNS43NTYgNy4xMjEgNy4xMjEgMCAwIDAtMTIuMTctNS4wMzggNy4xNCA3LjE0IDAgMCAwLTIuMDg3IDUuMDM4IDEwLjM1IDEwLjM1IDAgMCAwIDQuODMgOC43ODNBOS4xIDkuMSAwIDAgMSAxLjI5MSAxMnptMTAuNzA0LTUuNjA2QTUuODMgNS44MyAwIDAgMSAxNi4yMDQgMTJhNS44MyA1LjgzIDAgMCAxLTQuMjE2IDUuNjAzQTUuODMgNS44MyAwIDAgMSA3Ljc3MiAxMmE1LjgzIDUuODMgMCAwIDEgNC4yMTYtNS42MDZtMS42MiAxNC42ODZoLS4wMzZhOSA5IDAgMCAxLTEuNDc0LS4xMjUgOS4wNCA5LjA0IDAgMCAxLTcuNTU4LTguNjUxVjEyYTUuODQ0IDUuODQ0IDAgMCAxIDQuODctNS43NTZBNy4xMiA3LjEyIDAgMCAwIDYuNDg1IDEyYTcuMTIgNy4xMiAwIDAgMCA1LjM1IDYuOTA3QTcuMTQzIDcuMTQzIDAgMCAwIDIwLjc1NiAxMmExMC4zNCAxMC4zNCAwIDAgMC00LjgyOC04Ljc4NEE5LjA4NiA5LjA4NiAwIDAgMSAyMi43MDIgMTJhOS4wODYgOS4wODYgMCAwIDEtOS4wOTIgOS4wOCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuNjA4IDEuNjIyaC0zLjIzMUExMC4zOSAxMC4zOSAwIDAgMCAwIDEyLjAwMmExMC4zOSAxMC4zOSAwIDAgMCAxMC4zNzcgMTAuMzc2aDMuMjQzQTEwLjM5IDEwLjM5IDAgMCAwIDI0IDEyLjAwMSAxMC4zOSAxMC4zOSAwIDAgMCAxMy42MDggMS42MjJNMS4yODQgMTJhOS4wODUgOS4wODUgMCAwIDEgMTAuNi04Ljk2IDkuMDQ0IDkuMDQ0IDAgMCAxIDcuNTY4IDguOTU1IDUuODUgNS44NSAwIDAgMS00Ljg3IDUuNzU2IDcuMTIgNy4xMiAwIDAgMCAyLjkyMy01Ljc1NiA3LjEyMSA3LjEyMSAwIDAgMC0xMi4xNy01LjAzOCA3LjE0IDcuMTQgMCAwIDAtMi4wODcgNS4wMzggMTAuMzUgMTAuMzUgMCAwIDAgNC44MyA4Ljc4M0E5LjEgOS4xIDAgMCAxIDEuMjkxIDEyem0xMC43MDQtNS42MDZBNS44MyA1LjgzIDAgMCAxIDE2LjIwNCAxMmE1LjgzIDUuODMgMCAwIDEtNC4yMTYgNS42MDNBNS44MyA1LjgzIDAgMCAxIDcuNzcyIDEyYTUuODMgNS44MyAwIDAgMSA0LjIxNi01LjYwNm0xLjYyIDE0LjY4NmgtLjAzNmE5IDkgMCAwIDEtMS40NzQtLjEyNSA5LjA0IDkuMDQgMCAwIDEtNy41NTgtOC42NTFWMTJhNS44NDQgNS44NDQgMCAwIDEgNC44Ny01Ljc1NkE3LjEyIDcuMTIgMCAwIDAgNi40ODUgMTJhNy4xMiA3LjEyIDAgMCAwIDUuMzUgNi45MDdBNy4xNDMgNy4xNDMgMCAwIDAgMjAuNzU2IDEyYTEwLjM0IDEwLjM0IDAgMCAwLTQuODI4LTguNzg0QTkuMDg2IDkuMDg2IDAgMCAxIDIyLjcwMiAxMmE5LjA4NiA5LjA4NiAwIDAgMS05LjA5MiA5LjA4Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
