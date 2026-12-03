// Docker logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4NSI+PHBhdGggZmlsbD0iIzIzOTZlZCIgZD0iTTI1MC43MTYgNzAuNDk3Yy01Ljc2NS00LTE4Ljk3Ni01LjUtMjkuMzA0LTMuNS0xLjItMTAtNi43MjUtMTguNzQ5LTE2LjMzMy0yNi40OTlsLTUuNTI0LTQtMy44NDQgNS43NWMtNC44MDMgNy41LTcuMjA1IDE4LTYuNDg1IDI4IC4yNCAzLjQ5OSAxLjQ0MSA5Ljc0OSA1LjA0NCAxNS4yNDktMy4zNjIgMi0xMC4zMjggNC41LTE5LjQ1NSA0LjVIMS4xNTVsLS40OCAyYy0xLjY4MiA5Ljk5OS0xLjY4MiA0MS4yNDggMTguMDE0IDY1LjI0NyAxNC44OTIgMTguMjQ5IDM2Ljk5IDI3LjQ5OSA2Ni4wNTMgMjcuNDk5IDYyLjkzIDAgMTA5LjUyOC0zMC4yNSAxMzEuMzg2LTg0Ljk5NyA4LjY0Ny4yNSAyNy4xNDIgMCAzNi41MS0xOC43NS4yNC0uNS43Mi0xLjUgMi40MDEtNS4yNDlsLjk2MS0yek0xMzkuOTg2IDBoLTI2LjQydjI0Ljk5OWgyNi40MnptMCAyOS45OTloLTI2LjQydjI0Ljk5OWgyNi40MnptLTMxLjIyNSAwaC0yNi40MnYyNC45OTloMjYuNDJ6bS0zMS4yMjUgMEg1MS4xMTV2MjQuOTk5aDI2LjQyMXpNNDYuMzExIDU5Ljk5OEgxOS44OXYyNC45OTloMjYuNDJ6bTMxLjIyNSAwSDUxLjExNXYyNC45OTloMjYuNDIxem0zMS4yMjUgMGgtMjYuNDJ2MjQuOTk5aDI2LjQyem0zMS4yMjYgMGgtMjYuNDIydjI0Ljk5OWgyNi40MjJ6bTMxLjIyNSAwSDE0NC43OXYyNC45OTloMjYuNDIyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuOTgzIDExLjA3OGgyLjExOWEuMTg2LjE4NiAwIDAgMCAuMTg2LS4xODVWOS4wMDZhLjE4Ni4xODYgMCAwIDAtLjE4Ni0uMTg2aC0yLjExOWEuMTg1LjE4NSAwIDAgMC0uMTg1LjE4NXYxLjg4OGMwIC4xMDIuMDgzLjE4NS4xODUuMTg1bS0yLjk1NC01LjQzaDIuMTE4YS4xODYuMTg2IDAgMCAwIC4xODYtLjE4NlYzLjU3NGEuMTg2LjE4NiAwIDAgMC0uMTg2LS4xODVoLTIuMTE4YS4xODUuMTg1IDAgMCAwLS4xODUuMTg1djEuODg4YzAgLjEwMi4wODIuMTg1LjE4NS4xODVtMCAyLjcxNmgyLjExOGEuMTg3LjE4NyAwIDAgMCAuMTg2LS4xODZWNi4yOWEuMTg2LjE4NiAwIDAgMC0uMTg2LS4xODVoLTIuMTE4YS4xODUuMTg1IDAgMCAwLS4xODUuMTg1djEuODg3YzAgLjEwMi4wODIuMTg1LjE4NS4xODZtLTIuOTMgMGgyLjEyYS4xODYuMTg2IDAgMCAwIC4xODQtLjE4NlY2LjI5YS4xODUuMTg1IDAgMCAwLS4xODUtLjE4NUg4LjFhLjE4NS4xODUgMCAwIDAtLjE4NS4xODV2MS44ODdjMCAuMTAyLjA4My4xODUuMTg1LjE4Nm0tMi45NjQgMGgyLjExOWEuMTg2LjE4NiAwIDAgMCAuMTg1LS4xODZWNi4yOWEuMTg1LjE4NSAwIDAgMC0uMTg1LS4xODVINS4xMzZhLjE4Ni4xODYgMCAwIDAtLjE4Ni4xODV2MS44ODdjMCAuMTAyLjA4NC4xODUuMTg2LjE4Nm01Ljg5MyAyLjcxNWgyLjExOGEuMTg2LjE4NiAwIDAgMCAuMTg2LS4xODVWOS4wMDZhLjE4Ni4xODYgMCAwIDAtLjE4Ni0uMTg2aC0yLjExOGEuMTg1LjE4NSAwIDAgMC0uMTg1LjE4NXYxLjg4OGMwIC4xMDIuMDgyLjE4NS4xODUuMTg1bS0yLjkzIDBoMi4xMmEuMTg1LjE4NSAwIDAgMCAuMTg0LS4xODVWOS4wMDZhLjE4NS4xODUgMCAwIDAtLjE4NC0uMTg2aC0yLjEyYS4xODUuMTg1IDAgMCAwLS4xODQuMTg1djEuODg4YzAgLjEwMi4wODMuMTg1LjE4NS4xODVtLTIuOTY0IDBoMi4xMTlhLjE4NS4xODUgMCAwIDAgLjE4NS0uMTg1VjkuMDA2YS4xODUuMTg1IDAgMCAwLS4xODQtLjE4NmgtMi4xMmEuMTg2LjE4NiAwIDAgMC0uMTg2LjE4NnYxLjg4N2MwIC4xMDIuMDg0LjE4NS4xODYuMTg1bS0yLjkyIDBoMi4xMmEuMTg1LjE4NSAwIDAgMCAuMTg0LS4xODVWOS4wMDZhLjE4NS4xODUgMCAwIDAtLjE4NC0uMTg2aC0yLjEyYS4xODUuMTg1IDAgMCAwLS4xODQuMTg1djEuODg4YzAgLjEwMi4wODIuMTg1LjE4NS4xODVNMjMuNzYzIDkuODljLS4wNjUtLjA1MS0uNjcyLS41MS0xLjk1NC0uNTFxLS41MDguMDAxLTEuMDEuMDg3Yy0uMjQ4LTEuNy0xLjY1My0yLjUzLTEuNzE2LTIuNTY2bC0uMzQ0LS4xOTktLjIyNi4zMjdjLS4yODQuNDM4LS40OS45MjItLjYxMiAxLjQzLS4yMy45Ny0uMDkgMS44ODIuNDAzIDIuNjYxLS41OTUuMzMyLTEuNTUuNDEzLTEuNzQ0LjQySC43NTFhLjc1Ljc1IDAgMCAwLS43NS43NDggMTEuNCAxMS40IDAgMCAwIC42OTIgNC4wNjJjLjU0NSAxLjQyOCAxLjM1NSAyLjQ4IDIuNDEgMy4xMjQgMS4xOC43MjMgMy4xIDEuMTM3IDUuMjc1IDEuMTM3YTE1LjcgMTUuNyAwIDAgMCAyLjkzLS4yNjYgMTIuMyAxMi4zIDAgMCAwIDMuODIzLTEuMzg5IDEwLjUgMTAuNSAwIDAgMCAyLjYxLTIuMTM2YzEuMjUyLTEuNDE4IDEuOTk4LTIuOTk3IDIuNTUzLTQuNGguMjIxYzEuMzcyIDAgMi4yMTUtLjU0OSAyLjY4LTEuMDA5LjMwOS0uMjkzLjU1LS42NS43MDctMS4wNDZsLjA5OC0uMjg4WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type DockerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Docker, brand colour #2496ED. */
export function DockerLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Docker", style, ...props }: DockerLogoProps) {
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

export default DockerLogo;
