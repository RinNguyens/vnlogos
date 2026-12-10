// WezTerm logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0ZTQ5ZWUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTMuMjcgOC41MjRjMC0uNjIzLjYyLTEuMDA3IDIuMTIzLTEuMDA3bC0uNSAyLjc1N2MtLjkzMS0uNjIzLTEuNjI0LTEuMTk5LTEuNjI0LTEuNzV6bTQuMDA4IDYuODA3YzAgLjY0Ny0uNjQ0IDEuMDc5LTIuMTIzIDEuMTVsLjUyNC0yLjkyNGMuOTMxLjYyNCAxLjYgMS4xNzUgMS42IDEuNzc0em0tMi42MjUgNS45OTIuNDU0LTIuNzA4YzMuNjAzLS4zMzYgNS4wMS0xLjc5OCA1LjAxLTMuNDA0IDAtMS42NTMtMi4wMDQtMi45NDgtMy44NDEtNC4wNzRsLjY2OC0zLjU0OGMuNzY0LjA3MiAxLjY3LjIxNiAyLjc0NC40MzJsLjMxLTIuNDY5Yy0uODEtLjEyLTEuNTc1LS4xNjgtMi4yOS0uMjE2TDguMjU3IDIuN2wtMi4zNjMtLjAyNC0uNDUzIDIuNjg0QzEuODM4IDUuNjQ4LjQzIDcuMTU4LjQzIDguNzY0YzAgMS42MyAyLjAwNCAyLjg3NiAzLjg0MSAzLjk1NGwtLjY2OCAzLjcxNmMtLjg1OS0uMDQ4LTEuOTA4LS4xOTItMy4xMjUtLjQwOEwwIDE4LjQ5NWMxLjAyNi4xMiAxLjk4LjE5MiAyLjg0LjIxNmwtLjUyNSAyLjU4OHptMTUuNTUzLTEuODk0aDIuNjczYy4zMzQtMi44MDQuODEtOC40NiAxLjEyMS0xNC44NmgtMi41NTNjLS4wNzEgMS41MS0uMzM0IDEwLjQ5OC0uNDMgMTEuMjQxaC0uMDcxYy0uNjQ0LTIuNDItMS4xNjktNC4zODYtMS44MTMtNi43ODJoLTEuNDU2Yy0uNjIgMi4zOTYtMS4wNSA0LjE5NC0xLjY5NCA2Ljc4MmgtLjA5NmMtLjA3MS0uNzQzLS40NzctOS43My0uNTI1LTExLjI0aC0yLjY0OGMuMzEgNi4zOTkuNzYzIDEyLjA1NSAxLjA5NyAxNC44NmgyLjYyNWwxLjgzOC03LjEyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMy4yNyA4LjUyNGMwLS42MjMuNjItMS4wMDcgMi4xMjMtMS4wMDdsLS41IDIuNzU3Yy0uOTMxLS42MjMtMS42MjQtMS4xOTktMS42MjQtMS43NXptNC4wMDggNi44MDdjMCAuNjQ3LS42NDQgMS4wNzktMi4xMjMgMS4xNWwuNTI0LTIuOTI0Yy45MzEuNjI0IDEuNiAxLjE3NSAxLjYgMS43NzR6bS0yLjYyNSA1Ljk5Mi40NTQtMi43MDhjMy42MDMtLjMzNiA1LjAxLTEuNzk4IDUuMDEtMy40MDQgMC0xLjY1My0yLjAwNC0yLjk0OC0zLjg0MS00LjA3NGwuNjY4LTMuNTQ4Yy43NjQuMDcyIDEuNjcuMjE2IDIuNzQ0LjQzMmwuMzEtMi40NjljLS44MS0uMTItMS41NzUtLjE2OC0yLjI5LS4yMTZMOC4yNTcgMi43bC0yLjM2My0uMDI0LS40NTMgMi42ODRDMS44MzggNS42NDguNDMgNy4xNTguNDMgOC43NjRjMCAxLjYzIDIuMDA0IDIuODc2IDMuODQxIDMuOTU0bC0uNjY4IDMuNzE2Yy0uODU5LS4wNDgtMS45MDgtLjE5Mi0zLjEyNS0uNDA4TDAgMTguNDk1YzEuMDI2LjEyIDEuOTguMTkyIDIuODQuMjE2bC0uNTI1IDIuNTg4em0xNS41NTMtMS44OTRoMi42NzNjLjMzNC0yLjgwNC44MS04LjQ2IDEuMTIxLTE0Ljg2aC0yLjU1M2MtLjA3MSAxLjUxLS4zMzQgMTAuNDk4LS40MyAxMS4yNDFoLS4wNzFjLS42NDQtMi40Mi0xLjE2OS00LjM4Ni0xLjgxMy02Ljc4MmgtMS40NTZjLS42MiAyLjM5Ni0xLjA1IDQuMTk0LTEuNjk0IDYuNzgyaC0uMDk2Yy0uMDcxLS43NDMtLjQ3Ny05LjczLS41MjUtMTEuMjRoLTIuNjQ4Yy4zMSA2LjM5OS43NjMgMTIuMDU1IDEuMDk3IDE0Ljg2aDIuNjI1bDEuODM4LTcuMTJ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type WeztermLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** WezTerm, brand colour #4E49EE. */
export function WeztermLogo({ size = 48, variant = "icon", color = "currentColor", alt = "WezTerm", style, ...props }: WeztermLogoProps) {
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

export default WeztermLogo;
