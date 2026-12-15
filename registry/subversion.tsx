// Subversion logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4NiI+PHBhdGggZmlsbD0iIzgwOWNjOCIgZD0iTTAgMHY2Ny4xNWMzNC42LTE0LjQgODAuODMtMjguODkgMTM5LjAxLTQzLjVBMTc3MiAxNzcyIDAgMCAxIDI0Ny4xMiAwem0yNTYgMTQuMzJjLTMzLjc0IDUuMDEtNjQgMTAuOTEtOTAuNjIgMTcuNThRMTE5LjY1IDQzLjM2IDkxLjggNTUuMTlDNzMuMiA2Mi45NCA2NC41OCA2OS4yIDY1Ljc5IDc0LjA0cTEuNjMgNi40IDIzLjM4IDUuOCAxMS4xOS0uMjMgMzYuMzQtMi40NWMyNS4xNS0yLjIyIDM4LjQ1LTMuNjMgNjQuOTctNi40NGExNjEzIDE2MTMgMCAwIDEgNjUuNTItNS42ek0xODEuMDYgOTkuNWMtNy40Ny4xLTE3Ljc1LjY3LTMwLjkgMS42My0xMy4yIDEtMjkuNTQgMi40Mi00OS4xMiA0LjQ0QTMyNDYgMzI0NiAwIDAgMSAyNS4yOCAxMTNjLTkuNjMuODEtMTggMS4zMi0yNS4yOCAxLjcydjU0LjQ3YzM5Ljg4LTUuODMgNzUuOTUtMTIuNzggMTA4LjEtMjAuODUgMzEuNi03LjkxIDU1LjktMTUuNjQgNzIuOTYtMjMuMSAxNy4wOS03LjQ3IDI1LjA3LTEzLjggMjMuNzQtMTguOTQtMS4xMS00LjQzLTkuMTItNi42OC0yMy43NC02LjhNMjU2IDExOC42MmMtMzUuMDQgMTMuNzMtNzguNTMgMjcuMTktMTMwLjUgNDAuMjQtNDguMzcgMTIuMTMtOTAuMTYgMjAuOC0xMjUuNSAyNi4xOHYuNDZoMjU2ek0xMC43IDEzMC4wNGguMzZjLjY2LjAyIDEuMzYuMjMgMS44LjczYTIuNSAyLjUgMCAxIDEtNC4zNCAxLjUzYy4wMy0xLjE2IDEuMDItMi4xMiAyLjE3LTIuMjZtOS4wNyAwYy41Ny4wMiAxLjExLjE0IDEuNTQuNTRhMi41IDIuNSAwIDAgMSAuNzIgMi44MSAyLjUgMi41IDAgMCAxLTIuNDUgMS42MyAyLjUgMi41IDAgMCAxLTIuMTctMS40NWMtLjUtMS4xLS4xLTIuNTcgMS0zLjE3YTIuNiAyLjYgMCAwIDEgMS4zNi0uMzZtLTguNyAxNi4wNGEyLjQ1IDIuNDUgMCAwIDEgMi4zNSAxLjcyYy4zMyAxLjExLS4yIDIuNS0xLjI3IDMtMS4wNy41My0yLjUuMTktMy4xNy0uODItLjY5LTEtLjYtMi40OS4zNi0zLjI3YTIuNSAyLjUgMCAwIDEgMS43My0uNjNtOC43IDBjLjg2LS4wNSAxLjYyLjUgMi4wOCAxLjE4YTIuNDYgMi40NiAwIDAgMS0uNjMgMy4yNiAyLjU1IDIuNTUgMCAwIDEtMy40NS0uMzZjLS44NC0xLS43OS0yLjcyLjI3LTMuNTRhMi43IDIuNyAwIDAgMSAxLjczLS41NCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMjAuNzV2LTYuM3EtNC45MyAxLjk0LTEyLjIzIDMuNzhRNC45NyAxOS45NSAwIDIwLjcxdi4wNHpNMCAxNC4wOHY1LjEzcTUuNi0uODIgMTAuMTMtMS45NyA0LjQ0LTEuMTIgNi44NS0yLjE4IDIuNC0xLjA1IDIuMjItMS43OC0uMTYtLjYzLTIuMjItLjY0LTEuMDUuMDEtMi45LjE1LTEuODYuMTQtNC42MS40My00LjI4LjQ1LTcuMS42OS0xLjM1LjExLTIuMzcuMTdtMS4wMyAyLjk1cS4xIDAgLjE2LjA3YS4yMy4yMyAwIDAgMS0uMjUuMzhsLS4wOC0uMDVxLS4wMy0uMDItLjA1LS4wN2wtLjAxLS4xcTAtLjA4LjA3LS4xNmMuMDctLjA4LjEtLjA2LjE4LS4wNnptLjgyIDBxLjA5IDAgLjE2LjA3YS4yLjIgMCAwIDEgLjA3LjE2cTAgLjEtLjA3LjE3YS4zLjMgMCAwIDEtLjI3LjA1bC0uMDgtLjA1cS0uMDQtLjAyLS4wNi0uMDdsLS4wMS0uMXEwLS4wOC4wNi0uMTZjLjA2LS4wOC4xLS4wNi4xNi0uMDZ6bS0uODItMS41MXEuMSAwIC4xNi4wNy4wNy4wNi4wNy4xNnQtLjA3LjE3cS0uMDkuMDktLjE2LjA3YS4yLjIgMCAwIDEtLjE3LS4wNy4yLjIgMCAwIDEtLjA3LS4xN3EwLS4xLjA2LS4xN2MuMDYtLjA3LjExLS4wNi4xNy0uMDZ6bS44MiAwcS4wOSAwIC4xNi4wNy4wNy4wNi4wNy4xNnQtLjA3LjE3cS0uMDguMDYtLjE4LjA3Yy0uMSAwLS4xMi0uMDMtLjE3LS4wN2EuMi4yIDAgMCAxLS4wNy0uMTdxMC0uMS4wNi0uMTdjLjA2LS4wNy4xLS4wNi4xNi0uMDZ6TTI0IDQuNnY0LjhxLTIuNDUuMTUtNi4xNC41My0zLjczLjQtNi4xLjYyYTUxIDUxIDAgMCAxLTMuNC4yNHEtMi4wNC4wNS0yLjItLjU1UTYgOS41NyA4LjYxIDguNDhhNDkgNDkgMCAwIDEgNi45LTIuMkE4NyA4NyAwIDAgMSAyNCA0LjY1em0tLjg1LTEuMzVxLTQuODkuOS0xMC4xMiAyLjIzUTQuODcgNy41NCAwIDkuNThWMy4yNHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type SubversionLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Subversion, brand colour #809CC9. */
export function SubversionLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Subversion", style, ...props }: SubversionLogoProps) {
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

export default SubversionLogo;
