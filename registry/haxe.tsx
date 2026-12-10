// Haxe logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2ZiYzcwNyIgZD0ibTEyNy45NDYgMzEuOTktNzIuODc0LTguMDdMMCAuMDA0aDYzLjk3bDYzLjk3NiAzMS45OW0wLS4wMDQgNzQuNTQyLTYuNDAxTDI1NS44OTIuMDA0aC02My45NzVsLTYzLjk3MSAzMS45OSIvPjxwYXRoIGZpbGw9IiNmNjg3MTIiIGQ9Im0xMjcuOTQ2IDIyMy45MDUgNjkuNTM2IDIuNTAzIDU4LjQxIDI5LjQ4M2gtNjMuOTc1TDEyNy45NDYgMjIzLjkiLz48cGF0aCBmaWxsPSIjZjI1YzE5IiBkPSJNMTI3Ljk0NiAyMjMuOTA1SDU3Ljg1NEwwIDI1NS44OWg2My45N2w2My45NzYtMzEuOTkyIi8+PHBhdGggZmlsbD0iI2ZmZjIwMCIgZD0iTTMxLjk4NSAxMjcuOTQ5djY3LjMwN0wwIDI1NS44OXYtNjMuOTdsMzEuOTg1LTYzLjk3NCIvPjxwYXRoIGZpbGw9IiNmZmYyMDAiIGQ9Ik0zMS45ODUgMTI3Ljk0OSAyNi43MDIgNjEuMTkgMCAuMDA0djYzLjk3bDMxLjk4NSA2My45NzMiLz48cGF0aCBmaWxsPSIjZjE0NzFkIiBkPSJtMjIzLjkgMTI3Ljk0OSA2Ljk1OS03MC4wOTZMMjU1Ljg5Mi4wMDN2NjMuOTcxTDIyMy45IDEyNy45NDciLz48cGF0aCBmaWxsPSIjZjE0NzFkIiBkPSJtMjIzLjkgMTI3Ljk0OSA1Ljg0NiA3NS4wOTUgMjYuMTQ2IDUyLjg0N3YtNjMuOTdMMjIzLjkgMTI3Ljk0NiIvPjxwYXRoIGZpbGw9IiNmYWIyMGIiIGQ9Ik0wIC4wMDQgMTI3Ljk0NiAzMS45OWwtMjAuNTgzIDgxLjQ5Mi03NS4zNzggMTQuNDY3TDAgLjAxIi8+PHBhdGggZmlsbD0iI2Y0NzIxNiIgZD0iTTI1NS44OTIuMDA0IDIyMy45IDEyNy45NDlsLTg1Ljk0Mi0xNS41ODQtMTAuMDEzLTgwLjM3OUwyNTUuODkyLjAxIi8+PHBhdGggZmlsbD0iI2YyNWMxOSIgZD0ibTI1NS44OTIgMjU1Ljg5MS0xMjcuOTQ2LTMxLjk4NiAxNC40NjMtODQuODI4IDgxLjQ5Mi0xMS4xMjIgMzEuOTkgMTI3LjkyOCIvPjxwYXRoIGZpbGw9IiNmODljMGUiIGQ9Ik0wIDI1NS44OTEgMzEuOTg1IDEyNy45NWw3Ny4wNDcgMTcuMjQxIDE4LjkxNCA3OC43MTVMMCAyNTUuODgzIi8+PHBhdGggZmlsbD0iI2Y2ODcxMiIgZD0ibTEyNy45NDYgMzEuOTktOTUuOTYgOTUuOTU5IDk1Ljk2IDk1Ljk1NiA5NS45NTUtOTUuOTU2LTk1Ljk1NS05NS45NTQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuNzg0IDBhLjIuMiAwIDAgMC0uMDQzLjAwM2gtNS44NTNhLjIuMiAwIDAgMC0uMS4wMjNMMTIgMi45MTggNi4yMS4wMjZhLjIuMiAwIDAgMC0uMDk4LS4wMjNoLTUuOWEuMjIuMjIgMCAwIDAtLjIxLjI1NnY1Ljg1M2EuMi4yIDAgMCAwIC4wMjQuMWwyLjg5NCA1Ljc4NUwuMDI2IDE3Ljc5YS4yLjIgMCAwIDAtLjAyNC4wOTl2NS44NGEuMi4yIDAgMCAwIC4wMDIuMDc4LjIyLjIyIDAgMCAwIC4yNTMuMTloNS44NTVhLjIuMiAwIDAgMCAuMDk5LS4wMjNMMTIgMjEuMDc2bDUuNzg5IDIuODk4YS4yLjIgMCAwIDAgLjA5OS4wMjNoNS44NzdhLjIyLjIyIDAgMCAwIC4yMzItLjI1N3YtNS44NWEuMi4yIDAgMCAwLS4wMjMtLjFsLTIuODk1LTUuNzkyIDIuODk1LTUuNzg2YS4yLjIgMCAwIDAgLjAyMy0uMDk5Vi4yNjdhLjIuMiAwIDAgMC0uMDA1LS4wOTguMjIuMjIgMCAwIDAtLjIwOC0uMTY5TTIuMDIyLjQ0NUg2LjA2bDQuMDM4IDIuMDE3em0xNS45MTggMGg0LjAzOGwtOC4wNzUgMi4wMTd6TS41MjguNTI4bDExLjAzOSAyLjc2LTguMjggOC4yNzUtLjIzOC0uOTUzek0yMy40Ny41MzVsLTIuNzYgMTEuMDMxLTguMjc3LTguMjc5em0uMDg0IDEuNDg3VjYuMDZsLTIuMDE5IDQuMDM1em0tMjMuMTEuMDAzTDIuMjkgOS4zOThsLjE3NS43TC40NDUgNi4wNnpNMTIgMy40OCAyMC41MiAxMmwtOC41MTcgOC41MTYtOC4yNDEtOC4yMzRMMy40OCAxMnptOC43MTIgOC45NTIuMDg4LjM1MSAyLjY3MiAxMC42ODgtMTEuMDQtMi43NnptLTE3LjQyNCAwIDguMjc0IDguMjc0TC41MzEgMjMuNDZsLjI2Ni0xLjA2NXptMTguMjQ3IDEuNDY2IDIuMDIgNC4wNDJ2NC4wMjd6bS0xOS4wNyAwLTIuMDIgOC4wOFYxNy45NHptNy42MjYgNy42MzgtNC4wMzIgMi4wMThIMi4wMnptMy44MTggMCA4LjA3MSAyLjAxOGgtNC4wNHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type HaxeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Haxe, brand colour #EA8220. */
export function HaxeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Haxe", style, ...props }: HaxeLogoProps) {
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

export default HaxeLogo;
