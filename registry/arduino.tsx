// Arduino logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDg3OGYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE4LjA4NyA2LjE0NmMtLjMgMC0uNjA3LjAxNy0uOTA3LjA2OS0yLjUzMi4zNjctNC4yMyAyLjIzOS01LjE4IDMuNjc0LS45NS0xLjQzNS0yLjY0OC0zLjMwNy01LjE4LTMuNjc0YTYuNSA2LjUgMCAwIDAtLjkwNy0uMDY5QzIuNjQ4IDYuMTQ2IDAgOC43NyAwIDEyczIuNjU2IDUuODU0IDUuOTEzIDUuODU0Yy4zIDAgLjYwNy0uMDE3LjkxNi0uMDY5IDIuNTMxLS4zNzYgNC4yMy0yLjI0NyA1LjE4LTMuNjgzLjk0OSAxLjQzNiAyLjY0NyAzLjMwNyA1LjE4IDMuNjgzLjI5OS4wNDMuNjA3LjA2OS45MTUuMDY5QzIxLjM0NCAxNy44NTQgMjQgMTUuMjMgMjQgMTJzLTIuNjU2LTUuODU0LTUuOTEzLTUuODU0TTYuNTMgMTUuNzM0YTQgNCAwIDAgMS0uNjI1LjA0M2MtMi4xNDggMC0zLjg4OS0xLjctMy44ODktMy43NzcgMC0yLjA4NSAxLjc0OS0zLjc3NyAzLjg5OC0zLjc3N3EuMzEyLjAwMi42MjQuMDQzYzIuMzkuMzUgMy44NDcgMi43NjggNC4zNDcgMy43MzQtLjUwOC45NzQtMS45NzQgMy4zODQtNC4zNTUgMy43MzRtMTEuNTU4LjA0M3EtLjMxMi0uMDAyLS42MjQtLjA0M2MtMi4zOS0uMzUtMy44NTYtMi43NjgtNC4zNDctMy43MzQuNDkxLS45NjYgMS45NTctMy4zODQgNC4zNDctMy43MzRxLjMxMi0uMDQxLjYyNC0uMDQzYzIuMTQ5IDAgMy44OSAxLjcgMy44OSAzLjc3NyAwIDIuMDg1LTEuNzUgMy43NzctMy44OSAzLjc3N20xLjY1LTQuNDA0djEuMTM0aC0xLjIwNXYxLjE4MmgtMS4xNTZ2LTEuMTgySDE2LjE3di0xLjEzNGgxLjIwNlYxMC4xOWgxLjE1NnYxLjE4M3pNNC4yNDYgMTIuNDk4SDcuODJ2LTEuMTI1SDQuMjQ1djEuMTI1eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguMDkgNi4xNXEtLjQ2IDAtLjkxLjA2Yy0yLjUzLjM3LTQuMjMgMi4yNC01LjE4IDMuNjgtLjk1LTEuNDQtMi42NS0zLjMtNS4xOC0zLjY4YTcgNyAwIDAgMC0uOS0uMDZBNS45IDUuOSAwIDAgMCAwIDEyYTUuOSA1LjkgMCAwIDAgNi44MyA1Ljc5YzIuNTMtLjM4IDQuMjMtMi4yNSA1LjE4LTMuNjkuOTUgMS40NCAyLjY1IDMuMyA1LjE4IDMuNjlxLjQ1LjA2LjkxLjA2YzMuMjQgMCA1LjktMi42MiA1LjktNS44NXMtMi42Ni01Ljg1LTUuOTEtNS44NU02LjUzIDE1LjczYTQgNCAwIDAgMS0uNjIuMDVBMy44NCAzLjg0IDAgMCAxIDIgMTJhMy44NCAzLjg0IDAgMCAxIDMuOS0zLjc4cS4zMiAwIC42My4wNWMyLjM5LjM1IDMuODUgMi43NiA0LjM1IDMuNzMtLjUxLjk3LTEuOTggMy4zOC00LjM2IDMuNzNtMTEuNTYuMDVxLS4zMSAwLS42My0uMDVjLTIuMzktLjM1LTMuODUtMi43Ni00LjM0LTMuNzMuNDktLjk3IDEuOTUtMy4zOCA0LjM0LTMuNzNxLjMyLS4wNS42My0uMDVjMi4xNSAwIDMuODkgMS43IDMuODkgMy43OGEzLjg0IDMuODQgMCAwIDEtMy45IDMuNzhtMS42Ni00LjR2MS4xM2gtMS4ydjEuMThoLTEuMTZWMTIuNWgtMS4yMXYtMS4xNGgxLjJWMTAuMmgxLjE2djEuMTh6TTQuMjQgMTIuNWgzLjU4di0xLjEzSDQuMjV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ArduinoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Arduino, brand colour #00878F. */
export function ArduinoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Arduino", style, ...props }: ArduinoLogoProps) {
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

export default ArduinoLogo;
