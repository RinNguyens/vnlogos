// TON logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDk4ZWEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBDNS4zNzMgMCAwIDUuMzczIDAgMTJzNS4zNzMgMTIgMTIgMTIgMTItNS4zNzMgMTItMTJTMTguNjI3IDAgMTIgME03LjkwMiA2LjY5N2g4LjE5NmMxLjUwNSAwIDIuNDYyIDEuNjI4IDEuNzA1IDIuOTRsLTUuMDU5IDguNzY1YS44Ni44NiAwIDAgMS0xLjQ4OCAwTDYuMTk5IDkuNjM3Yy0uNzU4LTEuMzE0LjE5Ny0yLjk0IDEuNzAzLTIuOTRtNC44NDQgMS40OTZ2Ny41OGwxLjEwMi0yLjEyOCAyLjY1Ni00Ljc1NmEuNDY1LjQ2NSAwIDAgMC0uNDA4LS42OTZ6TTcuOSA4LjE5NWEuNDY0LjQ2NCAwIDAgMC0uNDA4LjY5NGwyLjY1OCA0Ljc1NCAxLjEwMiAyLjEzVjguMTk1eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjM3MyAwIDAgNS4zNzMgMCAxMnM1LjM3MyAxMiAxMiAxMiAxMi01LjM3MyAxMi0xMlMxOC42MjcgMCAxMiAwTTcuOTAyIDYuNjk3aDguMTk2YzEuNTA1IDAgMi40NjIgMS42MjggMS43MDUgMi45NGwtNS4wNTkgOC43NjVhLjg2Ljg2IDAgMCAxLTEuNDg4IDBMNi4xOTkgOS42MzdjLS43NTgtMS4zMTQuMTk3LTIuOTQgMS43MDMtMi45NG00Ljg0NCAxLjQ5NnY3LjU4bDEuMTAyLTIuMTI4IDIuNjU2LTQuNzU2YS40NjUuNDY1IDAgMCAwLS40MDgtLjY5NnpNNy45IDguMTk1YS40NjQuNDY0IDAgMCAwLS40MDguNjk0bDIuNjU4IDQuNzU0IDEuMTAyIDIuMTNWOC4xOTV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
