// Mattermost logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzAwNThjYyIgZD0iTTYuOCA4N0ExMjggMTI4IDAgMCAxIDEzMS40IDBMMTE0IDIwLjdhOTIgOTIgMCAwIDAtNzEuNCA2MC41Yy0xNi40IDQ4LjQgMTEgMTAxLjMgNjEuMyAxMTguM3MxMDQuMi04LjQgMTIwLjUtNTYuN2E5MiA5MiAwIDAgMC0xOS43LTkxLjJsLTEuNC0yNy4yQTEyOCAxMjggMCAxIDEgNi44IDg3bTE1OC40LTc1YTMgMyAwIDAgMSAyLjEtLjIgMyAzIDAgMCAxIDEuNiAxLjRoLjF2LjJsLjUgMS4yLjIgNXY2LjJsLjUgMTkgLjcgMjEuOCAxIDM4di4yYzAgMi4yLS41IDE4LTExLjggMjkuMWEzNSAzNSAwIDAgMS0zNi42IDcuNSAzNSAzNSAwIDAgMS0yNC42LTI4LjIgNDMgNDMgMCAwIDEgNy44LTI5LjVsLjItLjMuNS0uNiAyMy44LTI5LjYgMTMuOS0xN0wxNTcgMjEuNmwzLjUtNC42LjQtLjUgMS43LTIuMS4zLS40IDEtMS4yIDEtLjZ6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNDAgMTQwIj48ZGVmcz48c3R5bGU+Lm1hdHRlcm1vc3QtZGFyay1je2ZpbGw6I2ZmZjtmaWxsLXJ1bGU6ZXZlbm9kZH08L3N0eWxlPjwvZGVmcz48cGF0aCBkPSJtMTExLjExIDEzLjM2Ljc0IDE0Ljg2YzEyLjA0IDEzLjMgMTYuOCAzMi4xNSAxMC44MSA0OS44Ni04Ljk1IDI2LjQ0LTM4LjQ2IDQwLjMzLTY1LjkyIDMxLjA0cy00Mi40NS0zOC4yNi0zMy41LTY0LjdjNi4wMS0xNy43NyAyMS4zMi0yOS44NyAzOS4wNS0zMy4wN0w3MS44Ny4wM2E2OS45OSA2OS45OSAwIDEgMCAzOS4yOSAxMy4zM2gtLjAzWiIgY2xhc3M9Im1hdHRlcm1vc3QtZGFyay1jIi8+PHBhdGggZD0ibTkzLjk1IDU3LjIxLS41MS0yMC43Ny0uNDEtMTEuOTUtLjI4LTEwLjM1cy4wNy00Ljk5LS4xMS02LjE2YTIgMiAwIDAgMC0uMjEtLjYycTAtLjA0LS4wMy0uMDdsLS4wMy0uMDdxLS4zLS41MS0uODktLjcyYy0uNTktLjIxLS44LS4xLTEuMTcuMDVoLS4wMnMtLjA4LjAzLS4xMy4wN3EtLjI1LjEyLS41MS4zNmMtLjg1LjgyLTMuODQgNC44My0zLjg0IDQuODNsLTYuNSA4LjA2LTcuNTkgOS4yNUw1OC43IDQ1LjMxcy01Ljk4IDcuNDYtNC42NSAxNi42NGMxLjMxIDkuMTggOC4xNSAxMy42NSAxMy40MyAxNS40NCA1LjI5IDEuNzkgMTMuNDMgMi4zOCAyMC4wNS00LjExczYuNC0xNi4wNCA2LjQtMTYuMDR6IiBjbGFzcz0ibWF0dGVybW9zdC1kYXJrLWMiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDggMGExMiAxMiAwIDEgMCA2Ljk3IDIuMjlsLjEzIDIuNTVhOC42IDguNiAwIDAgMSAxLjg1IDguNTVjLTEuNTMgNC41My02LjYgNi45MS0xMS4zIDUuMzItNC43LTEuNi03LjI4LTYuNTYtNS43NC0xMS4xYTguNiA4LjYgMCAwIDEgNi42OS01LjY2TDEyLjMyIDB6bTMuNTMgMS4xLS4xMi4wMi0uMTIuMDdjLS4xNC4xNC0uNjUuODMtLjY1LjgzTDEzLjYgMy40bC0xLjMgMS41OS0yLjIzIDIuNzdzLTEuMDMgMS4yOC0uOCAyLjg1YTMuMyAzLjMgMCAwIDAgMi4zIDIuNjVjLjkxLjMgMi4zLjQgMy40NC0uNyAxLjE0LTEuMTIgMS4xLTIuNzUgMS4xLTIuNzVsLS4wOS0zLjU2LS4wNy0yLjA1LS4wNC0xLjc4czAtLjg2LS4wMi0xLjA2bC0uMDQtLjF2LS4wMmgtLjAxYS4zLjMgMCAwIDAtLjIzLS4xNSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MattermostLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mattermost, brand colour #0058CC. */
export function MattermostLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mattermost", style, ...props }: MattermostLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default MattermostLogo;
