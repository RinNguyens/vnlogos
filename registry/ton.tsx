// TON logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDk4ZWEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBhMTIgMTIgMCAxIDAgMCAyNCAxMiAxMiAwIDAgMCAwLTI0TTcuOSA2LjdoOC4yYzEuNSAwIDIuNDYgMS42MiAxLjcgMi45NGwtNS4wNiA4Ljc2YS44Ni44NiAwIDAgMS0xLjQ4IDBMNi4yIDkuNjRBMS45NiAxLjk2IDAgMCAxIDcuOSA2LjdtNC44NSAxLjV2Ny41N2wxLjEtMi4xMiAyLjY1LTQuNzZhLjQ3LjQ3IDAgMCAwLS40LS43em0tNC44NSAwYS40Ni40NiAwIDAgMC0uNC42OWwyLjY1IDQuNzUgMS4xIDIuMTNWOC4yeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDEgMCAwIDI0IDEyIDEyIDAgMCAwIDAtMjRNNy45IDYuN2g4LjJjMS41IDAgMi40NiAxLjYyIDEuNyAyLjk0bC01LjA2IDguNzZhLjg2Ljg2IDAgMCAxLTEuNDggMEw2LjIgOS42NEExLjk2IDEuOTYgMCAwIDEgNy45IDYuN200Ljg1IDEuNXY3LjU3bDEuMS0yLjEyIDIuNjUtNC43NmEuNDcuNDcgMCAwIDAtLjQtLjd6bS00Ljg1IDBhLjQ2LjQ2IDAgMCAwLS40LjY5bDIuNjUgNC43NSAxLjEgMi4xM1Y4LjJ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type TonLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** TON, brand colour #0098EA. */
export function TonLogo({ size = 48, variant = "icon", color = "currentColor", alt = "TON", style, ...props }: TonLogoProps) {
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

export default TonLogo;
