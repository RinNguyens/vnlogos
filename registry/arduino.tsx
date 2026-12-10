// Arduino logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDg3OGYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE4LjA4NyA2LjE0NmMtLjMgMC0uNjA3LjAxNy0uOTA3LjA2OS0yLjUzMi4zNjctNC4yMyAyLjIzOS01LjE4IDMuNjc0LS45NS0xLjQzNS0yLjY0OC0zLjMwNy01LjE4LTMuNjc0YTYuNSA2LjUgMCAwIDAtLjkwNy0uMDY5QzIuNjQ4IDYuMTQ2IDAgOC43NyAwIDEyczIuNjU2IDUuODU0IDUuOTEzIDUuODU0Yy4zIDAgLjYwNy0uMDE3LjkxNi0uMDY5IDIuNTMxLS4zNzYgNC4yMy0yLjI0NyA1LjE4LTMuNjgzLjk0OSAxLjQzNiAyLjY0NyAzLjMwNyA1LjE4IDMuNjgzLjI5OS4wNDMuNjA3LjA2OS45MTUuMDY5QzIxLjM0NCAxNy44NTQgMjQgMTUuMjMgMjQgMTJzLTIuNjU2LTUuODU0LTUuOTEzLTUuODU0TTYuNTMgMTUuNzM0YTQgNCAwIDAgMS0uNjI1LjA0M2MtMi4xNDggMC0zLjg4OS0xLjctMy44ODktMy43NzcgMC0yLjA4NSAxLjc0OS0zLjc3NyAzLjg5OC0zLjc3N3EuMzEyLjAwMi42MjQuMDQzYzIuMzkuMzUgMy44NDcgMi43NjggNC4zNDcgMy43MzQtLjUwOC45NzQtMS45NzQgMy4zODQtNC4zNTUgMy43MzRtMTEuNTU4LjA0M3EtLjMxMi0uMDAyLS42MjQtLjA0M2MtMi4zOS0uMzUtMy44NTYtMi43NjgtNC4zNDctMy43MzQuNDkxLS45NjYgMS45NTctMy4zODQgNC4zNDctMy43MzRxLjMxMi0uMDQxLjYyNC0uMDQzYzIuMTQ5IDAgMy44OSAxLjcgMy44OSAzLjc3NyAwIDIuMDg1LTEuNzUgMy43NzctMy44OSAzLjc3N20xLjY1LTQuNDA0djEuMTM0aC0xLjIwNXYxLjE4MmgtMS4xNTZ2LTEuMTgySDE2LjE3di0xLjEzNGgxLjIwNlYxMC4xOWgxLjE1NnYxLjE4M3pNNC4yNDYgMTIuNDk4SDcuODJ2LTEuMTI1SDQuMjQ1djEuMTI1eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguMDg3IDYuMTQ2Yy0uMyAwLS42MDcuMDE3LS45MDcuMDY5LTIuNTMyLjM2Ny00LjIzIDIuMjM5LTUuMTggMy42NzQtLjk1LTEuNDM1LTIuNjQ4LTMuMzA3LTUuMTgtMy42NzRhNi41IDYuNSAwIDAgMC0uOTA3LS4wNjlDMi42NDggNi4xNDYgMCA4Ljc3IDAgMTJzMi42NTYgNS44NTQgNS45MTMgNS44NTRjLjMgMCAuNjA3LS4wMTcuOTE2LS4wNjkgMi41MzEtLjM3NiA0LjIzLTIuMjQ3IDUuMTgtMy42ODMuOTQ5IDEuNDM2IDIuNjQ3IDMuMzA3IDUuMTggMy42ODMuMjk5LjA0My42MDcuMDY5LjkxNS4wNjlDMjEuMzQ0IDE3Ljg1NCAyNCAxNS4yMyAyNCAxMnMtMi42NTYtNS44NTQtNS45MTMtNS44NTRNNi41MyAxNS43MzRhNCA0IDAgMCAxLS42MjUuMDQzYy0yLjE0OCAwLTMuODg5LTEuNy0zLjg4OS0zLjc3NyAwLTIuMDg1IDEuNzQ5LTMuNzc3IDMuODk4LTMuNzc3cS4zMTIuMDAyLjYyNC4wNDNjMi4zOS4zNSAzLjg0NyAyLjc2OCA0LjM0NyAzLjczNC0uNTA4Ljk3NC0xLjk3NCAzLjM4NC00LjM1NSAzLjczNG0xMS41NTguMDQzcS0uMzEyLS4wMDItLjYyNC0uMDQzYy0yLjM5LS4zNS0zLjg1Ni0yLjc2OC00LjM0Ny0zLjczNC40OTEtLjk2NiAxLjk1Ny0zLjM4NCA0LjM0Ny0zLjczNHEuMzEyLS4wNDEuNjI0LS4wNDNjMi4xNDkgMCAzLjg5IDEuNyAzLjg5IDMuNzc3IDAgMi4wODUtMS43NSAzLjc3Ny0zLjg5IDMuNzc3bTEuNjUtNC40MDR2MS4xMzRoLTEuMjA1djEuMTgyaC0xLjE1NnYtMS4xODJIMTYuMTd2LTEuMTM0aDEuMjA2VjEwLjE5aDEuMTU2djEuMTgzek00LjI0NiAxMi40OThINy44MnYtMS4xMjVINC4yNDV2MS4xMjV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
