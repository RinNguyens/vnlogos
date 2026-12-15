// Fathom logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM5MTg3ZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE0LjE5IDBxLTIuNTMuMDItNi4wNyAxLjMzYy04IDIuOTEtOS43IDYuNTUtNi43OSAxNC41NXM2LjU1IDkuNyAxNC41NSA2Ljc5IDkuNy02LjU1IDYuNzktMTQuNTVDMjAuNjIgMi40OSAxOC4yLS4wMiAxNC4xOCAwbTIuNzggNi41N2gxLjI1YS4zLjMgMCAwIDEgLjIuMS4zLjMgMCAwIDEgLjA0LjIybC0yLjc4IDEwLjMzYS4yNS4yNSAwIDAgMS0uMjQuMTloLTEuMjVhLjI1LjI1IDAgMCAxLS4yNC0uMzJsLjE2LS42My4xMy0uNDUgMi40OC05LjI2YS4zLjMgMCAwIDEgLjI0LS4xOHptLTkuMTkuOGguNWEuMjUuMjUgMCAwIDEgLjI2LjI2di44NGEuMjUuMjUgMCAwIDEtLjI1LjI1aC0uNDNsLS4yNi4wMS0uMTIuMDUtLjA1LjA4YTEgMSAwIDAgMC0uMDQuMzJ2LjY0aC45YS4yNS4yNSAwIDAgMSAuMjUuMjV2Ljg0YS4yNS4yNSAwIDAgMS0uMjUuMjVoLS45djUuMWEuMjUuMjUgMCAwIDEtLjI1LjI0aC0uOTlhLjI1LjI1IDAgMCAxLS4yNS0uMjVWOS4wMmEyIDIgMCAwIDEgLjE3LS43OCAxLjQgMS40IDAgMCAxIC40NS0uNTIgMi4yIDIuMiAwIDAgMSAxLjI2LS4zNG0zLjg1IDIuMzRxMS4xNy4wMSAxLjg4LjYyYy40Ny40LjczIDEgLjczIDEuNjd2MS42OGwtLjc2IDIuODFIMTNhLjI1LjI1IDAgMCAxLS4yNS0uMjV2LS4xOGwtLjIyLjE2cS0uNS4zNS0xLjQuMzZhMyAzIDAgMCAxLTEuMzMtLjMgMiAyIDAgMCAxLS44OC0uOSAyIDIgMCAwIDEtLjE5LS45MiAyIDIgMCAwIDEgLjI1LS45OSAyIDIgMCAwIDEgLjY0LS42MmMuNTItLjI5IDEuMTYtLjQgMS44LS40OGgtLjAxbC44My0uMWEyIDIgMCAwIDAgLjQzLS4wOWwuMDYtLjA0LjAxLS4wMi4wMS0uMDhWMTJhLjguOCAwIDAgMC0uMjctLjY0IDEuMyAxLjMgMCAwIDAtLjg1LS4yNnEtLjU3IDAtLjg5LjI3YS44LjggMCAwIDAtLjM0LjU4LjI1LjI1IDAgMCAxLS4yNS4yM0g5LjFhLjI1LjI1IDAgMCAxLS4yNS0uMjYgMi4xIDIuMSAwIDAgMSAuODMtMS42IDMgMyAwIDAgMSAxLjk0LS42bTEuMTIgMy43Ny0uMy4wNy0xLjAyLjE3YTMgMyAwIDAgMC0uNy4xN3EtLjI5LjEyLS40LjNhMSAxIDAgMCAwLS4wOC4zMSAxIDEgMCAwIDAgLjA2LjI4bC4xOC4ycS4yNS4xOS43OS4yYy41NiAwIC45Mi0uMTcgMS4xNC0uNHEuMzMtLjM1LjMzLS44OXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTQuMTkgMHEtMi41My4wMi02LjA3IDEuMzNjLTggMi45MS05LjcgNi41NS02Ljc5IDE0LjU1czYuNTUgOS43IDE0LjU1IDYuNzkgOS43LTYuNTUgNi43OS0xNC41NUMyMC42MiAyLjQ5IDE4LjItLjAyIDE0LjE4IDBtMi43OCA2LjU3aDEuMjVhLjMuMyAwIDAgMSAuMi4xLjMuMyAwIDAgMSAuMDQuMjJsLTIuNzggMTAuMzNhLjI1LjI1IDAgMCAxLS4yNC4xOWgtMS4yNWEuMjUuMjUgMCAwIDEtLjI0LS4zMmwuMTYtLjYzLjEzLS40NSAyLjQ4LTkuMjZhLjMuMyAwIDAgMSAuMjQtLjE4em0tOS4xOS44aC41YS4yNS4yNSAwIDAgMSAuMjYuMjZ2Ljg0YS4yNS4yNSAwIDAgMS0uMjUuMjVoLS40M2wtLjI2LjAxLS4xMi4wNS0uMDUuMDhhMSAxIDAgMCAwLS4wNC4zMnYuNjRoLjlhLjI1LjI1IDAgMCAxIC4yNS4yNXYuODRhLjI1LjI1IDAgMCAxLS4yNS4yNWgtLjl2NS4xYS4yNS4yNSAwIDAgMS0uMjUuMjRoLS45OWEuMjUuMjUgMCAwIDEtLjI1LS4yNVY5LjAyYTIgMiAwIDAgMSAuMTctLjc4IDEuNCAxLjQgMCAwIDEgLjQ1LS41MiAyLjIgMi4yIDAgMCAxIDEuMjYtLjM0bTMuODUgMi4zNHExLjE3LjAxIDEuODguNjJjLjQ3LjQuNzMgMSAuNzMgMS42N3YxLjY4bC0uNzYgMi44MUgxM2EuMjUuMjUgMCAwIDEtLjI1LS4yNXYtLjE4bC0uMjIuMTZxLS41LjM1LTEuNC4zNmEzIDMgMCAwIDEtMS4zMy0uMyAyIDIgMCAwIDEtLjg4LS45IDIgMiAwIDAgMS0uMTktLjkyIDIgMiAwIDAgMSAuMjUtLjk5IDIgMiAwIDAgMSAuNjQtLjYyYy41Mi0uMjkgMS4xNi0uNCAxLjgtLjQ4aC0uMDFsLjgzLS4xYTIgMiAwIDAgMCAuNDMtLjA5bC4wNi0uMDQuMDEtLjAyLjAxLS4wOFYxMmEuOC44IDAgMCAwLS4yNy0uNjQgMS4zIDEuMyAwIDAgMC0uODUtLjI2cS0uNTcgMC0uODkuMjdhLjguOCAwIDAgMC0uMzQuNTguMjUuMjUgMCAwIDEtLjI1LjIzSDkuMWEuMjUuMjUgMCAwIDEtLjI1LS4yNiAyLjEgMi4xIDAgMCAxIC44My0xLjYgMyAzIDAgMCAxIDEuOTQtLjZtMS4xMiAzLjc3LS4zLjA3LTEuMDIuMTdhMyAzIDAgMCAwLS43LjE3cS0uMjkuMTItLjQuM2ExIDEgMCAwIDAtLjA4LjMxIDEgMSAwIDAgMCAuMDYuMjhsLjE4LjJxLjI1LjE5Ljc5LjJjLjU2IDAgLjkyLS4xNyAxLjE0LS40cS4zMy0uMzUuMzMtLjg5eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type FathomLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Fathom, brand colour #9187FF. */
export function FathomLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Fathom", style, ...props }: FathomLogoProps) {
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

export default FathomLogo;
