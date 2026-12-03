// Uptime Kuma logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM1Y2RkOGIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjc1OS45NTVjLTQuMDcxIDAtNy45MyAyLjI2NS0xMC4wNiA1Ljc3NGwtLjE2LjI2My0uMTE2LjI4NGMtMS44MSA0LjQ0LTIuMTg4IDkuMTE4LjYyMSAxMi40NTkgMi42NyAzLjE3NCA2LjIyMSAzLjMyOCA5LjQ3NyAzLjMwOHM2LjMyMy0uNDgyIDguOTk1LTIuMDMyQzIyLjc1IDE5LjcxNCAyNCAxNi45MTcgMjQgMTQuNTNjMC0yLjM4OC0uNzI0LTQuNjk4LTEuODgyLTcuMzQzbC0uMTEyLS4yNTctLjE0OC0uMjM4QzE5LjY4MyAzLjIgMTUuODMuOTU1IDExLjc1OC45NTVabTAgMy44NjhxNC4zNzggMCA2LjgxNiAzLjkxNCAzLjExNCA3LjEyMSAwIDguOTI5Yy0zLjExNiAxLjgwOC0xMS4yMzQgMi4zNTktMTMuNTctLjQycS0yLjMzNy0yLjc4IDAtOC41MSAyLjM3Ni0zLjkxMyA2Ljc1NC0zLjkxMyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNzU5Ljk1NWMtNC4wNzEgMC03LjkzIDIuMjY1LTEwLjA2IDUuNzc0bC0uMTYuMjYzLS4xMTYuMjg0Yy0xLjgxIDQuNDQtMi4xODggOS4xMTguNjIxIDEyLjQ1OSAyLjY3IDMuMTc0IDYuMjIxIDMuMzI4IDkuNDc3IDMuMzA4czYuMzIzLS40ODIgOC45OTUtMi4wMzJDMjIuNzUgMTkuNzE0IDI0IDE2LjkxNyAyNCAxNC41M2MwLTIuMzg4LS43MjQtNC42OTgtMS44ODItNy4zNDNsLS4xMTItLjI1Ny0uMTQ4LS4yMzhDMTkuNjgzIDMuMiAxNS44My45NTUgMTEuNzU4Ljk1NVptMCAzLjg2OHE0LjM3OCAwIDYuODE2IDMuOTE0IDMuMTE0IDcuMTIxIDAgOC45MjljLTMuMTE2IDEuODA4LTExLjIzNCAyLjM1OS0xMy41Ny0uNDJxLTIuMzM3LTIuNzggMC04LjUxIDIuMzc2LTMuOTEzIDYuNzU0LTMuOTEzIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type UptimeKumaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Uptime Kuma, brand colour #5CDD8B. */
export function UptimeKumaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Uptime Kuma", style, ...props }: UptimeKumaLogoProps) {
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

export default UptimeKumaLogo;
