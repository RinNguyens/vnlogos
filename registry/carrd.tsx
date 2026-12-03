// Carrd logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM1OTZjYWYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIxLjI1NCAxOC40MiA5Ljc0NiAyMy45NDhhLjUuNSAwIDAgMS0uMjMuMDUzLjU1LjU1IDAgMCAxLS4yODQtLjA4LjUzLjUzIDAgMCAxLS4yNDctLjQ1di01LjQ3NGwtNi4yMTctMi42MDJhLjUzLjUzIDAgMCAxLS4zMjctLjQ5Vi41MzFjMC0uMTgxLjA5My0uMzU0LjI0OC0uNDVBLjU0LjU0IDAgMCAxIDMuMjAyLjA1bDExLjk2NCA1Ljc0MyA1LjYzMi0yLjcwM2EuNTMuNTMgMCAwIDEgLjUxMy4wMy41My41MyAwIDAgMSAuMjQ4LjQ1MnYxNC4zN2EuNTQuNTQgMCAwIDEtLjMwNS40NzlNMy41MDMgMS4zNzhWMTQuNTVsNS40ODIgMi4yOTdWMTQuMmwtMy40NDctMS4zOWEuNTM3LjUzNyAwIDAgMS0uMjk2LS42OS41MzMuNTMzIDAgMCAxIC42OS0uMjk2bDMuMDUzIDEuMjNWMTAuODhMNS41MzggOS40OTJhLjUzNy41MzcgMCAwIDEtLjI5Ni0uNjkuNTM0LjUzNCAwIDAgMSAuNjktLjI5N2wzLjA1MyAxLjIzdi0uNjMyYzAtLjIwNC4xMTUtLjM5LjMtLjQ3OGwuNzg4LS4zOC00LjU2Mi0yLjA3NmEuNTM0LjUzNCAwIDAgMS0uMjY1LS43MDMuNTM2LjUzNiAwIDAgMSAuNzA0LS4yNjZsNS4zNjcgMi40NDdMMTMuOTMgNi4zOXptMTYuOTkgMy4wNEwxMC4wNDcgOS40MzV2MTMuMTkzbDEwLjQ0Ni01LjAyMnptLTguNDUgNi44NjcgNS45ODUtMi44OTRhLjUzLjUzIDAgMCAxIC43MDguMjQ4LjUyNy41MjcgMCAwIDEtLjI0Ny43MDhsLTUuOTg3IDIuODk0YS41NS41NSAwIDAgMS0uMjMuMDUzLjUzLjUzIDAgMCAxLS4yMy0xLjAxbTAgMy4zMTggNS45ODUtMi44OTNhLjUzLjUzIDAgMCAxIC43MDguMjQ4LjUyNy41MjcgMCAwIDEtLjI0Ny43MDdsLTUuOTg3IDIuODk0YS41NS41NSAwIDAgMS0uMjMuMDUzLjUzLjUzIDAgMCAxLS4yMy0xLjAwOW0wIDMuMzE0IDUuOTg1LTIuODkzYS41My41MyAwIDAgMSAuNzA4LjI0Ny41MjcuNTI3IDAgMCAxLS4yNDcuNzA4TDEyLjUgMTguODcyYS41NS41NSAwIDAgMS0uMjMuMDUzLjUzLjUzIDAgMCAxLS4yMy0xLjAwOSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuMjU0IDE4LjQyIDkuNzQ2IDIzLjk0OGEuNS41IDAgMCAxLS4yMy4wNTMuNTUuNTUgMCAwIDEtLjI4NC0uMDguNTMuNTMgMCAwIDEtLjI0Ny0uNDV2LTUuNDc0bC02LjIxNy0yLjYwMmEuNTMuNTMgMCAwIDEtLjMyNy0uNDlWLjUzMWMwLS4xODEuMDkzLS4zNTQuMjQ4LS40NUEuNTQuNTQgMCAwIDEgMy4yMDIuMDVsMTEuOTY0IDUuNzQzIDUuNjMyLTIuNzAzYS41My41MyAwIDAgMSAuNTEzLjAzLjUzLjUzIDAgMCAxIC4yNDguNDUydjE0LjM3YS41NC41NCAwIDAgMS0uMzA1LjQ3OU0zLjUwMyAxLjM3OFYxNC41NWw1LjQ4MiAyLjI5N1YxNC4ybC0zLjQ0Ny0xLjM5YS41MzcuNTM3IDAgMCAxLS4yOTYtLjY5LjUzMy41MzMgMCAwIDEgLjY5LS4yOTZsMy4wNTMgMS4yM1YxMC44OEw1LjUzOCA5LjQ5MmEuNTM3LjUzNyAwIDAgMS0uMjk2LS42OS41MzQuNTM0IDAgMCAxIC42OS0uMjk3bDMuMDUzIDEuMjN2LS42MzJjMC0uMjA0LjExNS0uMzkuMy0uNDc4bC43ODgtLjM4LTQuNTYyLTIuMDc2YS41MzQuNTM0IDAgMCAxLS4yNjUtLjcwMy41MzYuNTM2IDAgMCAxIC43MDQtLjI2Nmw1LjM2NyAyLjQ0N0wxMy45MyA2LjM5em0xNi45OSAzLjA0TDEwLjA0NyA5LjQzNXYxMy4xOTNsMTAuNDQ2LTUuMDIyem0tOC40NSA2Ljg2NyA1Ljk4NS0yLjg5NGEuNTMuNTMgMCAwIDEgLjcwOC4yNDguNTI3LjUyNyAwIDAgMS0uMjQ3LjcwOGwtNS45ODcgMi44OTRhLjU1LjU1IDAgMCAxLS4yMy4wNTMuNTMuNTMgMCAwIDEtLjIzLTEuMDFtMCAzLjMxOCA1Ljk4NS0yLjg5M2EuNTMuNTMgMCAwIDEgLjcwOC4yNDguNTI3LjUyNyAwIDAgMS0uMjQ3LjcwN2wtNS45ODcgMi44OTRhLjU1LjU1IDAgMCAxLS4yMy4wNTMuNTMuNTMgMCAwIDEtLjIzLTEuMDA5bTAgMy4zMTQgNS45ODUtMi44OTNhLjUzLjUzIDAgMCAxIC43MDguMjQ3LjUyNy41MjcgMCAwIDEtLjI0Ny43MDhMMTIuNSAxOC44NzJhLjU1LjU1IDAgMCAxLS4yMy4wNTMuNTMuNTMgMCAwIDEtLjIzLTEuMDA5Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CarrdLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Carrd, brand colour #596CAF. */
export function CarrdLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Carrd", style, ...props }: CarrdLogoProps) {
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

export default CarrdLogo;
