// Carrd logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM1OTZjYWYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIxLjI1NCAxOC40MiA5Ljc0NiAyMy45NDhhLjUuNSAwIDAgMS0uMjMuMDUzLjU1LjU1IDAgMCAxLS4yODQtLjA4LjUzLjUzIDAgMCAxLS4yNDctLjQ1di01LjQ3NGwtNi4yMTctMi42MDJhLjUzLjUzIDAgMCAxLS4zMjctLjQ5Vi41MzFjMC0uMTgxLjA5My0uMzU0LjI0OC0uNDVBLjU0LjU0IDAgMCAxIDMuMjAyLjA1bDExLjk2NCA1Ljc0MyA1LjYzMi0yLjcwM2EuNTMuNTMgMCAwIDEgLjUxMy4wMy41My41MyAwIDAgMSAuMjQ4LjQ1MnYxNC4zN2EuNTQuNTQgMCAwIDEtLjMwNS40NzlNMy41MDMgMS4zNzhWMTQuNTVsNS40ODIgMi4yOTdWMTQuMmwtMy40NDctMS4zOWEuNTM3LjUzNyAwIDAgMS0uMjk2LS42OS41MzMuNTMzIDAgMCAxIC42OS0uMjk2bDMuMDUzIDEuMjNWMTAuODhMNS41MzggOS40OTJhLjUzNy41MzcgMCAwIDEtLjI5Ni0uNjkuNTM0LjUzNCAwIDAgMSAuNjktLjI5N2wzLjA1MyAxLjIzdi0uNjMyYzAtLjIwNC4xMTUtLjM5LjMtLjQ3OGwuNzg4LS4zOC00LjU2Mi0yLjA3NmEuNTM0LjUzNCAwIDAgMS0uMjY1LS43MDMuNTM2LjUzNiAwIDAgMSAuNzA0LS4yNjZsNS4zNjcgMi40NDdMMTMuOTMgNi4zOXptMTYuOTkgMy4wNEwxMC4wNDcgOS40MzV2MTMuMTkzbDEwLjQ0Ni01LjAyMnptLTguNDUgNi44NjcgNS45ODUtMi44OTRhLjUzLjUzIDAgMCAxIC43MDguMjQ4LjUyNy41MjcgMCAwIDEtLjI0Ny43MDhsLTUuOTg3IDIuODk0YS41NS41NSAwIDAgMS0uMjMuMDUzLjUzLjUzIDAgMCAxLS4yMy0xLjAxbTAgMy4zMTggNS45ODUtMi44OTNhLjUzLjUzIDAgMCAxIC43MDguMjQ4LjUyNy41MjcgMCAwIDEtLjI0Ny43MDdsLTUuOTg3IDIuODk0YS41NS41NSAwIDAgMS0uMjMuMDUzLjUzLjUzIDAgMCAxLS4yMy0xLjAwOW0wIDMuMzE0IDUuOTg1LTIuODkzYS41My41MyAwIDAgMSAuNzA4LjI0Ny41MjcuNTI3IDAgMCAxLS4yNDcuNzA4TDEyLjUgMTguODcyYS41NS41NSAwIDAgMS0uMjMuMDUzLjUzLjUzIDAgMCAxLS4yMy0xLjAwOSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjEuMjUgMTguNDItMTEuNSA1LjUzLS4yMy4wNWExIDEgMCAwIDEtLjI5LS4wOC41LjUgMCAwIDEtLjI1LS40NVYxOGwtNi4yMS0yLjZhLjUuNSAwIDAgMS0uMzMtLjVWLjU0cS4wMS0uMjguMjUtLjQ1QS41LjUgMCAwIDEgMy4yLjA1bDExLjk3IDUuNzQgNS42My0yLjdhLjUuNSAwIDAgMSAuNTEuMDMuNS41IDAgMCAxIC4yNS40NXYxNC4zN2EuNS41IDAgMCAxLS4zLjQ4TTMuNSAxLjM4djEzLjE3bDUuNSAyLjNWMTQuMmwtMy40NS0xLjM5YS41NC41NCAwIDAgMS0uMy0uNjkuNTMuNTMgMCAwIDEgLjctLjNsMy4wNCAxLjIzdi0yLjE3TDUuNTUgOS40OWEuNTQuNTQgMCAwIDEtLjMtLjY5LjUzLjUzIDAgMCAxIC43LS4zTDkgOS43NFY5LjFjMC0uMi4xMS0uMzkuMy0uNDdsLjc4LS4zOC00LjU2LTIuMDhhLjUzLjUzIDAgMCAxLS4yNi0uNy41NC41NCAwIDAgMSAuNy0uMjdsNS4zNyAyLjQ1IDIuNjEtMS4yNnptMTcgMy4wNEwxMC4wNCA5LjQ0djEzLjE5bDEwLjQ0LTUuMDJ6bS04LjQ2IDYuODcgNS45OS0yLjlhLjUzLjUzIDAgMCAxIC43LjI1LjUzLjUzIDAgMCAxLS4yNC43bC01Ljk5IDIuOS0uMjMuMDVhLjUzLjUzIDAgMCAxLS4yMy0xbTAgMy4zMSA1Ljk5LTIuOWEuNTMuNTMgMCAwIDEgLjcuMjYuNTMuNTMgMCAwIDEtLjI0LjdsLTUuOTkgMi45LS4yMy4wNWEuNTMuNTMgMCAwIDEtLjIzLTFtMCAzLjMgNS45OS0yLjg5YS41My41MyAwIDAgMSAuNy4yNS41My41MyAwIDAgMS0uMjQuN2wtNS45OSAyLjktLjIzLjA1YS41My41MyAwIDAgMS0uMjMtMSIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
