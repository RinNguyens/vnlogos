// Haxe logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2ZiYzcwNyIgZD0ibTEyNy45NSAzMS45OS03Mi44OC04LjA3TDAgMGg2My45N3ptMC0uMDEgNzQuNTQtNi40TDI1NS44OSAwaC02My45N3oiLz48cGF0aCBmaWxsPSIjZjY4NzEyIiBkPSJtMTI3Ljk1IDIyMy45IDY5LjUzIDIuNSA1OC40MSAyOS41aC02My45N3oiLz48cGF0aCBmaWxsPSIjZjI1YzE5IiBkPSJNMTI3Ljk1IDIyMy45aC03MC4xTDAgMjU1LjloNjMuOTd6Ii8+PHBhdGggZmlsbD0iI2ZmZjIwMCIgZD0iTTMxLjk5IDEyNy45NXY2Ny4zTDAgMjU1Ljl2LTYzLjk3em0wIDBMMjYuNyA2MS4xOSAwIDB2NjMuOTd6Ii8+PHBhdGggZmlsbD0iI2YxNDcxZCIgZD0ibTIyMy45IDEyNy45NSA2Ljk2LTcwLjFMMjU1Ljg5IDB2NjMuOTd6bTAgMCA1Ljg1IDc1LjEgMjYuMTQgNTIuODR2LTYzLjk3eiIvPjxwYXRoIGZpbGw9IiNmYWIyMGIiIGQ9Im0wIDAgMTI3Ljk1IDMyLTIwLjU5IDgxLjVMMzIgMTI3Ljk0eiIvPjxwYXRoIGZpbGw9IiNmNDcyMTYiIGQ9Im0yNTUuOSAwLTMyIDEyNy45NS04NS45NC0xNS41OUwxMjcuOTUgMzIgMjU1Ljg5IDAiLz48cGF0aCBmaWxsPSIjZjI1YzE5IiBkPSJtMjU1LjkgMjU1LjktMTI3Ljk1LTMyIDE0LjQ2LTg0LjgyIDgxLjUtMTEuMTMgMzEuOTggMTI3LjkzIi8+PHBhdGggZmlsbD0iI2Y4OWMwZSIgZD0ibTAgMjU1LjkgMzEuOTktMTI3Ljk1IDc3LjA0IDE3LjI0IDE4LjkyIDc4LjcyTDAgMjU1Ljg4Ii8+PHBhdGggZmlsbD0iI2Y2ODcxMiIgZD0ibTEyNy45NSAzMS45OS05NS45NiA5NS45NiA5NS45NiA5NS45NiA5NS45NS05NS45NnoiLz48L3N2Zz4K";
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
