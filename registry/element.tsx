// Element logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MyI+PHBhdGggZmlsbD0iIzQwOWVmZiIgZD0iTTI1NS45NSAyMDkuMjhjLS4wOCAxMi4xMy02LjM3IDE0LjgzLTYuMzcgMTQuODNzLTEwOC43IDYyLjgtMTE1Ljc2IDY2Ljc1Yy03IDMtMTEuNjkgMC0xMS42OSAwUzguNCAyMjQuODkgNC4yNSAyMjEuOTkgMCAyMTQuNTkgMCAyMTQuNTkuMTIgODMuOTcgMCA3Ny45MnM3LjQzLTEwLjYgNy40My0xMC42TDEyMS4wNyAxLjY0YzctMy43IDEzLjggMCAxMy44IDBTMjM1LjI4IDYwIDI0Ni40IDY2LjI2YzEwLjkgNS4xOSA5LjU2IDE1LjkgOS41NiAxNS45cy4wNiAxMTUuODUgMCAxMjcuMTJNMjEwLjU4IDc4LjJDMTg3LjMgNjQuOCAxMzIuNSAzMy4wNCAxMzIuNSAzMy4wNHMtNS4zNS0yLjg5LTEwLjg0IDBsLTg5LjIyIDUxLjRzLTUuOTMgMy41Ni01Ljg0IDguM2MuMSA0LjczIDAgMTA2Ljk1IDAgMTA2Ljk1cy4wOCAzLjUzIDMuMzQgNS44IDkyLjU1IDUzLjkgOTIuNTUgNTMuOSAzLjY4IDIuMzQgOS4xNyAwYzUuNTUtMy4wOSA5MC44OS01Mi4yNCA5MC44OS01Mi4yNHM0Ljk1LTIuMTIgNS0xMS42Yy4wMi0yLjc0LjAyLTEzLjM3LjAzLTI2LjcxTDEyNy4xIDIyOS43MnYtMjMuM2MwLTkuNTYgNy40MS0xNS44NyA3LjQxLTE1Ljg3TDIyMy4zOCAxMzdjMy4zNS0zLjUgNC4wNC05LjEyIDQuMTktMTEuMjRsLS4wMS0yMy42LTEwMC40NiA2MC44NnYtMjQuMzVjMC05LjU3IDYuMzUtMTMuNzYgNi4zNS0xMy43NnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDEgMCAwIDI0IDEyIDEyIDAgMCAwIDAtMjRtLTEuMzEgNC43MmE1Ljk1IDUuOTUgMCAwIDEgNS45NSA1Ljk0Ljg4Ljg4IDAgMCAxLTEuNzYgMCA0LjIgNC4yIDAgMCAwLTQuMi00LjIuODguODggMCAxIDEgMC0xLjc1bS01LjA5IDkuNWEuOS45IDAgMCAxLS44Ny0uODcgNS45NSA1Ljk1IDAgMCAxIDUuOTUtNS45NC44OC44OCAwIDEgMSAwIDEuNzUgNC4yIDQuMiAwIDAgMC00LjIgNC4yLjkuOSAwIDAgMS0uODguODdtNy43NCA1LjA3YTUuOTUgNS45NSAwIDAgMS01Ljk2LTUuOTUuODguODggMCAwIDEgMS43NiAwIDQuMiA0LjIgMCAwIDAgNC4yIDQuMi44OC44OCAwIDEgMSAwIDEuNzVtMC0yLjY5YS45LjkgMCAwIDEtLjg4LS44Ny45LjkgMCAwIDEgLjg4LS44OCA0LjIgNC4yIDAgMCAwIDQuMi00LjIuODguODggMCAwIDEgMS43NiAwIDUuOTUgNS45NSAwIDAgMS01Ljk2IDUuOTUiLz48L3N2Zz4K\") center / contain no-repeat";

export type ElementLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Element, brand colour #0DBD8B. */
export function ElementLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Element", style, ...props }: ElementLogoProps) {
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

export default ElementLogo;
