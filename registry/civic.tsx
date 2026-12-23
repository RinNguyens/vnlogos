// Civic logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjI3LjM4IDI4LjUgMTk0LjI1IDE5NC4yNSI+PHBhdGggZD0iTTEwMS44OCAyOC42N0M2NS43NSAzMS43MiAzNi4zNSA1Ny41NSAyOS4yNSA5Mi41Yy0xLjYzIDcuOTItMS42MyA4LjEtMS42MyAzMy4xMiAwIDI1LjAzIDAgMjUuMTUgMS42MyAzMy4xM0MzNS40OCAxODkuNiA2MC4xIDIxNC40NSA5MSAyMjFjNy44NSAxLjY4IDYuOSAxLjYyIDMzLjg4IDEuNjIgMjcuMTUgMCAyNi4yLjA2IDM0LjI0LTEuNzRhODAuNCA4MC40IDAgMCAwIDYwLjMzLTU4Ljc4Yy44NS0zLjM4IDIuMDUtMTAuMDggMi4wNS0xMS40NSAwLS4zOC0uOS0uNC0xMC4wNS0uMzVsLTEwLjAyLjA4LS40OCAyLjc0Yy00LjI3IDI1LjgxLTI2LjQyIDQ2LjUtNTIuNzUgNDkuMzUtMy4yNS4zOC00My4yNS4zOC00Ni43Mi4wMy0yOC40LTIuODgtNTEuMjUtMjYuMjMtNTMuNy01NC44OC0uMzUtMy45NC0uMzUtNDAuMDUgMC00NGE2MC4zIDYwLjMgMCAwIDEgNTMuMTctNTQuNzRjNC42LS41NiA0Mi45NS0uNTYgNDcuNTUgMCAyNi4yMyAzLjA3IDQ3Ljg4IDIzLjE3IDUyLjMgNDguNS4yOCAxLjY1LjU1IDMuMTUuNiAzLjI5LjE1LjU1IDIwLjEuNDUgMjAuMS0uMDcgMC0xLjQ1LTEuMi04LjE1LTIuMTItMTEuNzVhODAuOCA4MC44IDAgMCAwLTMzLjM1LTQ2Ljk1IDgwIDgwIDAgMCAwLTM3LjY1LTEzLjE1Yy0yLjctLjIzLTQzLjg4LS4zLTQ2LjUtLjA4bTE4LjcyIDYzLjIxYy0zLjguODItNi43IDIuNDctOS43NyA1LjU0LTguNzEgOC42OC03LjEzIDIzLjA4IDMuMjUgMzAgMS4yMi44IDEuNjUgMS4yNiAxLjU3IDEuNTUtLjA3LjIzLTEuNjcgNy4wMy0zLjUzIDE1LjE1LTEuODcgOC4xLTMuNDQgMTQuOTUtMy41MiAxNS4xOC0uMTIuNDIuNzUuNDUgMTYuMTUuNDVzMTYuMjgtLjAzIDE2LjE1LS40NWMtLjA3LS4yMy0uOTMtMy44NS0xLjg3LTguMDUtLjk4LTQuMi0yLjQ4LTEwLjgyLTMuNDEtMTQuNzVsLTEuNzQtNy42MmMtLjA4LS40MS4xNS0uNjYgMS4wNy0xLjEzLjY1LS4zMyAyLjI1LTEuNjggMy41OC0zIDEyLjQtMTIuMyAzLjU3LTMzLjMzLTEzLjkxLTMzLjIzLTEuMzcgMC0zLjE5LjE4LTQuMDIuMzYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjI3LjM4IDI4LjUgMTk0LjI1IDE5NC4yNSI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTAxLjg4IDI4LjY3QzY1Ljc1IDMxLjcyIDM2LjM1IDU3LjU1IDI5LjI1IDkyLjVjLTEuNjMgNy45Mi0xLjYzIDguMS0xLjYzIDMzLjEyIDAgMjUuMDMgMCAyNS4xNSAxLjYzIDMzLjEzQzM1LjQ4IDE4OS42IDYwLjEgMjE0LjQ1IDkxIDIyMWM3Ljg1IDEuNjggNi45IDEuNjIgMzMuODggMS42MiAyNy4xNSAwIDI2LjIuMDYgMzQuMjQtMS43NGE4MC40IDgwLjQgMCAwIDAgNjAuMzMtNTguNzhjLjg1LTMuMzggMi4wNS0xMC4wOCAyLjA1LTExLjQ1IDAtLjM4LS45LS40LTEwLjA1LS4zNWwtMTAuMDIuMDgtLjQ4IDIuNzRjLTQuMjcgMjUuODEtMjYuNDIgNDYuNS01Mi43NSA0OS4zNS0zLjI1LjM4LTQzLjI1LjM4LTQ2LjcyLjAzLTI4LjQtMi44OC01MS4yNS0yNi4yMy01My43LTU0Ljg4LS4zNS0zLjk0LS4zNS00MC4wNSAwLTQ0YTYwLjMgNjAuMyAwIDAgMSA1My4xNy01NC43NGM0LjYtLjU2IDQyLjk1LS41NiA0Ny41NSAwIDI2LjIzIDMuMDcgNDcuODggMjMuMTcgNTIuMyA0OC41LjI4IDEuNjUuNTUgMy4xNS42IDMuMjkuMTUuNTUgMjAuMS40NSAyMC4xLS4wNyAwLTEuNDUtMS4yLTguMTUtMi4xMi0xMS43NWE4MC44IDgwLjggMCAwIDAtMzMuMzUtNDYuOTUgODAgODAgMCAwIDAtMzcuNjUtMTMuMTVjLTIuNy0uMjMtNDMuODgtLjMtNDYuNS0uMDhtMTguNzIgNjMuMjFjLTMuOC44Mi02LjcgMi40Ny05Ljc3IDUuNTQtOC43MSA4LjY4LTcuMTMgMjMuMDggMy4yNSAzMCAxLjIyLjggMS42NSAxLjI2IDEuNTcgMS41NS0uMDcuMjMtMS42NyA3LjAzLTMuNTMgMTUuMTUtMS44NyA4LjEtMy40NCAxNC45NS0zLjUyIDE1LjE4LS4xMi40Mi43NS40NSAxNi4xNS40NXMxNi4yOC0uMDMgMTYuMTUtLjQ1Yy0uMDctLjIzLS45My0zLjg1LTEuODctOC4wNS0uOTgtNC4yLTIuNDgtMTAuODItMy40MS0xNC43NWwtMS43NC03LjYyYy0uMDgtLjQxLjE1LS42NiAxLjA3LTEuMTMuNjUtLjMzIDIuMjUtMS42OCAzLjU4LTMgMTIuNC0xMi4zIDMuNTctMzMuMzMtMTMuOTEtMzMuMjMtMS4zNyAwLTMuMTkuMTgtNC4wMi4zNiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CivicLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Civic, brand colour #000000. */
export function CivicLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Civic", style, ...props }: CivicLogoProps) {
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

export default CivicLogo;
