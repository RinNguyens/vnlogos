// Gitea logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2MDk5MjYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTQuMiA0LjZxLS4zNi0uMDEtLjgzLjFBNCA0IDAgMCAwIDEuMyA1LjcxQy0uNCA3LjI1LjAzIDkuNjkuMSAxMC4wNWMuMDYuNDUuMjYgMS42OSAxLjIgMi43NyAxLjc2IDIuMTQgNS41MiAyLjEgNS41MiAyLjFzLjQ2IDEuMSAxLjE3IDIuMTFjLjk1IDEuMjYgMS45NCAyLjI1IDIuODkgMi4zN2g3LjIxcy40NiAwIDEuMDgtLjRjLjU0LS4zMiAxLjAxLS45IDEuMDEtLjlzLjUtLjUyIDEuMTgtMS43MnEuMzEtLjU2LjU0LTEuMDdTMjQgMTAuODQgMjQgNi40OWMtLjA0LTEuMzItLjM3LTEuNTUtLjQ0LTEuNjMtLjE2LS4xNi0uMzctLjE1LS4zNy0uMTVzLTQuNDcuMjUtNi44LjNsLTEuNS4wM1Y5LjVsLS42NC0uM1Y1LjA0Yy0xLjEuMDItMy40LS4wOC0zLjQtLjA4cy01LjQtLjI3LTYtLjMzem0uMzYgMS44NGguMTFzLjI3IDIuMjYuNiAzLjZjLjI4IDEuMS45NSAyLjk2Ljk1IDIuOTZzLTEtLjEyLTEuNjQtLjM1Yy0xLS4zMi0xLjQxLS43MS0xLjQxLS43MXMtLjczLS41MS0xLjEtMS41MmMtLjYzLTEuNjktLjA1LTIuNzItLjA1LTIuNzJzLjMyLS44NiAxLjQ3LTEuMTRjLjQtLjExLjg2LS4xMiAxLjA3LS4xMm04LjMzIDIuNTVjLjI2IDAgLjUxLjEzLjUxLjEzbC44Ny40Mi0uNTMgMS4wN2EuNy43IDAgMCAwLS42MS4zNi43LjcgMCAwIDAgLjA3Ljc2bC0uOTQgMS45MmEuNy43IDAgMCAwLS42Ni41My43LjcgMCAwIDAgLjM1Ljc2LjcuNyAwIDAgMCAuODYtLjIuNy43IDAgMCAwLS4wNy0uODlsLjkyLTEuODcuMjQtLjAyYTEgMSAwIDAgMCAuMjctLjE0IDkgOSAwIDAgMSAxLjAyLjUxIDEgMSAwIDAgMSAuMjguMjljLjA3LjItLjA3LjU3LS4wNy41Ny0uMDkuMjktLjcgMS41NS0uNyAxLjU1YS43LjcgMCAwIDAtLjY4LjQ3LjY4LjY4IDAgMSAwIDEuMTYtLjI1bC4yMS0uNDNjLjItLjQuNTItMS4xNi41Mi0xLjE2LjAzLS4wNy4yMS0uNC4xLS44MS0uMS0uNDQtLjQ4LS42NC0uNDgtLjY0LS40Ny0uMy0xLjEyLS41OC0xLjEyLS41OHMwLS4xNi0uMDQtLjI3YTEgMSAwIDAgMC0uMTUtLjI0bC41Mi0xLjA2IDIuODkgMS40cy40OC4yMS41OC42MmMuMDcuMjgtLjAyLjUzLS4wNy42NS0uMjQuNTktMi4xIDQuMzItMi4xIDQuMzJzLS4yMy41NS0uNzQuNTlhMSAxIDAgMCAxLS40LS4wNWwtLjItLjA4LTQuMzEtMi4xcy0uNDItLjIyLS40OS0uNmMtLjA4LS4zLjEtLjY4LjEtLjY4bDIuMDgtNC4yOHMuMTgtLjM3LjQ2LS41QTEgMSAwIDAgMSAxMi45IDkiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNC4yIDQuNnEtLjM2LS4wMS0uODMuMUE0IDQgMCAwIDAgMS4zIDUuNzFDLS40IDcuMjUuMDMgOS42OS4xIDEwLjA1Yy4wNi40NS4yNiAxLjY5IDEuMiAyLjc3IDEuNzYgMi4xNCA1LjUyIDIuMSA1LjUyIDIuMXMuNDYgMS4xIDEuMTcgMi4xMWMuOTUgMS4yNiAxLjk0IDIuMjUgMi44OSAyLjM3aDcuMjFzLjQ2IDAgMS4wOC0uNGMuNTQtLjMyIDEuMDEtLjkgMS4wMS0uOXMuNS0uNTIgMS4xOC0xLjcycS4zMS0uNTYuNTQtMS4wN1MyNCAxMC44NCAyNCA2LjQ5Yy0uMDQtMS4zMi0uMzctMS41NS0uNDQtMS42My0uMTYtLjE2LS4zNy0uMTUtLjM3LS4xNXMtNC40Ny4yNS02LjguM2wtMS41LjAzVjkuNWwtLjY0LS4zVjUuMDRjLTEuMS4wMi0zLjQtLjA4LTMuNC0uMDhzLTUuNC0uMjctNi0uMzN6bS4zNiAxLjg0aC4xMXMuMjcgMi4yNi42IDMuNmMuMjggMS4xLjk1IDIuOTYuOTUgMi45NnMtMS0uMTItMS42NC0uMzVjLTEtLjMyLTEuNDEtLjcxLTEuNDEtLjcxcy0uNzMtLjUxLTEuMS0xLjUyYy0uNjMtMS42OS0uMDUtMi43Mi0uMDUtMi43MnMuMzItLjg2IDEuNDctMS4xNGMuNC0uMTEuODYtLjEyIDEuMDctLjEybTguMzMgMi41NWMuMjYgMCAuNTEuMTMuNTEuMTNsLjg3LjQyLS41MyAxLjA3YS43LjcgMCAwIDAtLjYxLjM2LjcuNyAwIDAgMCAuMDcuNzZsLS45NCAxLjkyYS43LjcgMCAwIDAtLjY2LjUzLjcuNyAwIDAgMCAuMzUuNzYuNy43IDAgMCAwIC44Ni0uMi43LjcgMCAwIDAtLjA3LS44OWwuOTItMS44Ny4yNC0uMDJhMSAxIDAgMCAwIC4yNy0uMTQgOSA5IDAgMCAxIDEuMDIuNTEgMSAxIDAgMCAxIC4yOC4yOWMuMDcuMi0uMDcuNTctLjA3LjU3LS4wOS4yOS0uNyAxLjU1LS43IDEuNTVhLjcuNyAwIDAgMC0uNjguNDcuNjguNjggMCAxIDAgMS4xNi0uMjVsLjIxLS40M2MuMi0uNC41Mi0xLjE2LjUyLTEuMTYuMDMtLjA3LjIxLS40LjEtLjgxLS4xLS40NC0uNDgtLjY0LS40OC0uNjQtLjQ3LS4zLTEuMTItLjU4LTEuMTItLjU4czAtLjE2LS4wNC0uMjdhMSAxIDAgMCAwLS4xNS0uMjRsLjUyLTEuMDYgMi44OSAxLjRzLjQ4LjIxLjU4LjYyYy4wNy4yOC0uMDIuNTMtLjA3LjY1LS4yNC41OS0yLjEgNC4zMi0yLjEgNC4zMnMtLjIzLjU1LS43NC41OWExIDEgMCAwIDEtLjQtLjA1bC0uMi0uMDgtNC4zMS0yLjFzLS40Mi0uMjItLjQ5LS42Yy0uMDgtLjMuMS0uNjguMS0uNjhsMi4wOC00LjI4cy4xOC0uMzcuNDYtLjVBMSAxIDAgMCAxIDEyLjkgOSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GiteaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Gitea, brand colour #609926. */
export function GiteaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Gitea", style, ...props }: GiteaLogoProps) {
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

export default GiteaLogo;
