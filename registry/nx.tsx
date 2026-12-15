// Nx logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxNDMwNTUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTExLjk5IDE0LjE0LTMuMTMgNC45Mi01LjItOC40My0uMDEgOC44M0gwVjQuNTRoMy43bDUuMjQgOC44NHYtNHptLjYtNS43NmMuMDItLjA1IDAtMy43OSAwLTMuODRIOC45NnYzLjg0em01LjYzIDQuMTNhMi4xIDIuMSAwIDAgMC0xLjk3IDEuMzQgMS45NiAxLjk2IDAgMCAxIDIuMzUtLjc0Yy40LjE2LjkxLjQyIDEuMzMuMjhhMi4xIDIuMSAwIDAgMC0xLjctLjg4bTMuMzggMS4wNmMtLjM3LS4xMy0uOC0uMjgtMS4xLS42OHEtLjEtLjEyLS4xOC0uMjZhMiAyIDAgMCAwLS41NC0uNjVxLS40My0uMzItMS4xOC0uMzJhMi41IDIuNSAwIDAgMC0yLjI5IDEuNTQgMi4zMyAyLjMzIDAgMCAxIDQgLjM5Ljc1Ljc1IDAgMCAwIC44NC4zM2MuNS0uMS40Ni4zNiAxLjIuNTJ2LS4xNGMwLS40NC0uMjUtLjU1LS43NS0uNzNtMi4wMyAxLjI3YS43LjcgMCAwIDAgLjM0LS42NCA1LjUgNS41IDAgMCAwLTUuMzctNS40OSA1LjQgNS40IDAgMCAwLTQuNDggMi40MmwtMS41NC0yLjQySDguOTRsMy40NyA1LjQzLTMuMzggNS4zMmgzLjU0bDEuNTQtMi4zNyAxLjU3IDIuMzdoMy41NEwxNiAxNC40YTEgMSAwIDAgMS0uMDktLjMyIDIuNyAyLjcgMCAwIDEgMi43LTIuNjljMS40OCAwIDEuNzMuOSAyLjA1IDEuMzEuNjMuODMgMS45LjQ2IDEuOSAxLjU0YS43LjcgMCAwIDAgMS4wNy42bS4zNS4xM2MtLjE4LjM3LS41Ni4zNC0uNzYuNjQtLjE4LjI3LjExLjQxLjExLjQxcy4zNC4xNi41NC0uM3EuMTYtLjM3LjEtLjc1Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyODYxYWMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTExLjk5IDE0LjE0LTMuMTMgNC45Mi01LjItOC40My0uMDEgOC44M0gwVjQuNTRoMy43bDUuMjQgOC44NHYtNHptLjYtNS43NmMuMDItLjA1IDAtMy43OSAwLTMuODRIOC45NnYzLjg0em01LjYzIDQuMTNhMi4xIDIuMSAwIDAgMC0xLjk3IDEuMzQgMS45NiAxLjk2IDAgMCAxIDIuMzUtLjc0Yy40LjE2LjkxLjQyIDEuMzMuMjhhMi4xIDIuMSAwIDAgMC0xLjctLjg4bTMuMzggMS4wNmMtLjM3LS4xMy0uOC0uMjgtMS4xLS42OHEtLjEtLjEyLS4xOC0uMjZhMiAyIDAgMCAwLS41NC0uNjVxLS40My0uMzItMS4xOC0uMzJhMi41IDIuNSAwIDAgMC0yLjI5IDEuNTQgMi4zMyAyLjMzIDAgMCAxIDQgLjM5Ljc1Ljc1IDAgMCAwIC44NC4zM2MuNS0uMS40Ni4zNiAxLjIuNTJ2LS4xNGMwLS40NC0uMjUtLjU1LS43NS0uNzNtMi4wMyAxLjI3YS43LjcgMCAwIDAgLjM0LS42NCA1LjUgNS41IDAgMCAwLTUuMzctNS40OSA1LjQgNS40IDAgMCAwLTQuNDggMi40MmwtMS41NC0yLjQySDguOTRsMy40NyA1LjQzLTMuMzggNS4zMmgzLjU0bDEuNTQtMi4zNyAxLjU3IDIuMzdoMy41NEwxNiAxNC40YTEgMSAwIDAgMS0uMDktLjMyIDIuNyAyLjcgMCAwIDEgMi43LTIuNjljMS40OCAwIDEuNzMuOSAyLjA1IDEuMzEuNjMuODMgMS45LjQ2IDEuOSAxLjU0YS43LjcgMCAwIDAgMS4wNy42bS4zNS4xM2MtLjE4LjM3LS41Ni4zNC0uNzYuNjQtLjE4LjI3LjExLjQxLjExLjQxcy4zNC4xNi41NC0uM3EuMTYtLjM3LjEtLjc1Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTEuOTkgMTQuMTQtMy4xMyA0LjkyLTUuMi04LjQzLS4wMSA4LjgzSDBWNC41NGgzLjdsNS4yNCA4Ljg0di00em0uNi01Ljc2Yy4wMi0uMDUgMC0zLjc5IDAtMy44NEg4Ljk2djMuODR6bTUuNjMgNC4xM2EyLjEgMi4xIDAgMCAwLTEuOTcgMS4zNCAxLjk2IDEuOTYgMCAwIDEgMi4zNS0uNzRjLjQuMTYuOTEuNDIgMS4zMy4yOGEyLjEgMi4xIDAgMCAwLTEuNy0uODhtMy4zOCAxLjA2Yy0uMzctLjEzLS44LS4yOC0xLjEtLjY4cS0uMS0uMTItLjE4LS4yNmEyIDIgMCAwIDAtLjU0LS42NXEtLjQzLS4zMi0xLjE4LS4zMmEyLjUgMi41IDAgMCAwLTIuMjkgMS41NCAyLjMzIDIuMzMgMCAwIDEgNCAuMzkuNzUuNzUgMCAwIDAgLjg0LjMzYy41LS4xLjQ2LjM2IDEuMi41MnYtLjE0YzAtLjQ0LS4yNS0uNTUtLjc1LS43M20yLjAzIDEuMjdhLjcuNyAwIDAgMCAuMzQtLjY0IDUuNSA1LjUgMCAwIDAtNS4zNy01LjQ5IDUuNCA1LjQgMCAwIDAtNC40OCAyLjQybC0xLjU0LTIuNDJIOC45NGwzLjQ3IDUuNDMtMy4zOCA1LjMyaDMuNTRsMS41NC0yLjM3IDEuNTcgMi4zN2gzLjU0TDE2IDE0LjRhMSAxIDAgMCAxLS4wOS0uMzIgMi43IDIuNyAwIDAgMSAyLjctMi42OWMxLjQ4IDAgMS43My45IDIuMDUgMS4zMS42My44MyAxLjkuNDYgMS45IDEuNTRhLjcuNyAwIDAgMCAxLjA3LjZtLjM1LjEzYy0uMTguMzctLjU2LjM0LS43Ni42NC0uMTguMjcuMTEuNDEuMTEuNDFzLjM0LjE2LjU0LS4zcS4xNi0uMzcuMS0uNzUiLz48L3N2Zz4K\") center / contain no-repeat";

export type NxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Nx, brand colour #143055. */
export function NxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Nx", style, ...props }: NxLogoProps) {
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

export default NxLogo;
