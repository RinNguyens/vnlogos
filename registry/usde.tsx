// Ethena USDe logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjUuNiAyLjUzIDI2Ljk0IDI2Ljk0Ij48Y2lyY2xlIGN4PSIxOS4wNyIgY3k9IjE2IiByPSIxMy40NyIgZmlsbD0iIzExMSIvPjxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTE2Ljg3NSA0LjcxM2MtNS4yOTggMS4wMi05LjMgNS42ODItOS4zIDExLjI3OCAwIDUuNTk1IDQuMDAyIDEwLjI1NyA5LjMgMTEuMjc3di0xLjA3NmMtNC43MTEtMS4wMDUtOC4yNDUtNS4xOS04LjI0NS0xMC4yMDFzMy41MzQtOS4xOTcgOC4yNDUtMTAuMjAyem00LjM5IDEuMDhWNC43MThjNS4yODggMS4wMjggOS4yOCA1LjY4NSA5LjI4IDExLjI3NHMtMy45OTIgMTAuMjQ1LTkuMjggMTEuMjczdi0xLjA3NmM0LjcwMi0xLjAxMiA4LjIyNi01LjE5MyA4LjIyNi0xMC4xOTcgMC01LjAwNS0zLjUyNC05LjE4Ni04LjIyNi0xMC4xOTciLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjAuNjk3IDE1LjYwN3ExLjMxNC4yNSAyLjAzOS45NjYuNzI1LjY5OC43MjUgMS43OXYxLjE0NXEwIDEuMzA1LS45NDQgMi4xMTEtLjk0NC43ODgtMi40NzcuNzg4aC0uMzU0djEuODI1aC0xLjIxNHYtMS44MjVoLS4zN3EtMS4wMTIgMC0xLjc4Ny0uNDQ4YTMuMjUgMy4yNSAwIDAgMS0xLjIxMy0xLjI4OHEtLjQyLS44NDEtLjQyMS0xLjkzM2gxLjIxM3EwIDEuMTEuNjA3IDEuODA3LjYyMy42OCAxLjYzNC42OGgxLjg3cS45OTYgMCAxLjYwMi0uNDY1LjYwNy0uNDgzLjYwNy0xLjI1MnYtMS4xNDZxMC0uNjA4LS40NTUtMS4wMzctLjQzOS0uNDMtMS4yMTQtLjU1NWwtMy4wMzMtLjUzN3EtMS4yODEtLjIzMy0xLjk4OS0uOTY2LS43MDctLjczNS0uNzA3LTEuODQzdi0uOTY3cTAtMS4zMDUuOTEtMi4wNzUuOTI2LS43ODggMi40NDMtLjc4OGguMzAzVjcuNzdoMS4yMTR2MS44MjVoLjM4N3ExLjQzMyAwIDIuMzEuOTMuODc1LjkxNC44NzUgMi40MTZoLTEuMjEzcTAtLjk4My0uNTQtMS41NzQtLjUzOC0uNTktMS40MzItLjU5SDE4LjE3cS0uOTYgMC0xLjUzMy40NjUtLjU3NC40NDctLjU3MyAxLjIxNnYuOTY3cTAgLjYyNi40MiAxLjA1NS40NC40MyAxLjE5Ny41NzN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjUuNiAyLjUzIDI2Ljk0IDI2Ljk0Ij48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTE5LjA3IDIuNTNhMTMuNDcgMTMuNDcgMCAxIDEgMCAyNi45NCAxMy40NyAxMy40NyAwIDEgMSAwLTI2Ljk0bS0yLjE5NSAyLjE4M2MtNS4yOTggMS4wMi05LjMgNS42ODItOS4zIDExLjI3OCAwIDUuNTk1IDQuMDAyIDEwLjI1NyA5LjMgMTEuMjc3di0xLjA3NmMtNC43MTEtMS4wMDUtOC4yNDUtNS4xOS04LjI0NS0xMC4yMDFzMy41MzQtOS4xOTcgOC4yNDUtMTAuMjAyem00LjM5IDEuMDhWNC43MThjNS4yODggMS4wMjggOS4yOCA1LjY4NSA5LjI4IDExLjI3NHMtMy45OTIgMTAuMjQ1LTkuMjggMTEuMjczdi0xLjA3NmM0LjcwMi0xLjAxMiA4LjIyNi01LjE5MyA4LjIyNi0xMC4xOTcgMC01LjAwNS0zLjUyNC05LjE4Ni04LjIyNi0xMC4xOTdtLS41NjggOS44MTRxMS4zMTQuMjUgMi4wMzkuOTY2LjcyNS42OTguNzI1IDEuNzl2MS4xNDVxMCAxLjMwNS0uOTQ0IDIuMTExLS45NDQuNzg4LTIuNDc3Ljc4OGgtLjM1NHYxLjgyNWgtMS4yMTR2LTEuODI1aC0uMzdxLTEuMDEyIDAtMS43ODctLjQ0OGEzLjI1IDMuMjUgMCAwIDEtMS4yMTMtMS4yODhxLS40Mi0uODQxLS40MjEtMS45MzNoMS4yMTNxMCAxLjExLjYwNyAxLjgwNy42MjMuNjggMS42MzQuNjhoMS44N3EuOTk2IDAgMS42MDItLjQ2NS42MDctLjQ4My42MDctMS4yNTJ2LTEuMTQ2cTAtLjYwOC0uNDU1LTEuMDM3LS40MzktLjQzLTEuMjE0LS41NTVsLTMuMDMzLS41MzdxLTEuMjgxLS4yMzMtMS45ODktLjk2Ni0uNzA3LS43MzUtLjcwNy0xLjg0M3YtLjk2N3EwLTEuMzA1LjkxLTIuMDc1LjkyNi0uNzg4IDIuNDQzLS43ODhoLjMwM1Y3Ljc3aDEuMjE0djEuODI1aC4zODdxMS40MzMgMCAyLjMxLjkzLjg3NS45MTQuODc1IDIuNDE2aC0xLjIxM3EwLS45ODMtLjU0LTEuNTc0LS41MzgtLjU5LTEuNDMyLS41OUgxOC4xN3EtLjk2IDAtMS41MzMuNDY1LS41NzQuNDQ3LS41NzMgMS4yMTZ2Ljk2N3EwIC42MjYuNDIgMS4wNTUuNDQuNDMgMS4xOTcuNTczeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type UsdeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Ethena USDe, brand colour #111111. */
export function UsdeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Ethena USDe", style, ...props }: UsdeLogoProps) {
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

export default UsdeLogo;
