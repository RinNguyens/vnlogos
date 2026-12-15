// Arch Linux logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzE3OTNkMSIgZD0iTTEyOCAwYy0xMS40IDI4LTE4LjMgNDYuMi0zMSA3My4zIDcuOCA4LjMgMTcuMyAxNy45IDMyLjkgMjguNy0xNi43LTYuOS0yOC0xMy43LTM2LjYtMjAuOUM3Ny4xIDExNSA1MS42IDE2My4zIDAgMjU2YzQwLjYtMjMuNCA3Mi0zNy45IDEwMS40LTQzLjRhNzQgNzQgMCAwIDEtMi0xNy40VjE5NGMuNy0yNiAxNC4yLTQ2IDMwLjMtNDQuNiAxNiAxLjQgMjguNCAyMy42IDI3LjggNDkuNnEtLjIgNy40LTEuNiAxNGMyOSA1LjYgNjAgMjAgMTAwLjEgNDMuMUwyMzQuMyAyMTZjLTEwLjYtOC4yLTIxLjYtMTguOS00NC4yLTMwLjUgMTUuNSA0IDI2LjYgOC43IDM1LjMgMTMuOUMxNTcgNzIgMTUxLjQgNTUgMTI4IDAiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuMzkuNmMtMS4wMSAyLjUtMS42MyA0LjEyLTIuNzYgNi41My43Ljc0IDEuNTUgMS42IDIuOTMgMi41NkExMiAxMiAwIDAgMSA4LjMgNy44MyAzMTAgMzEwIDAgMCAxIDAgMjMuMzljMy42MS0yLjA4IDYuNDEtMy4zNyA5LjAyLTMuODZBNyA3IDAgMCAxIDguODUgMTh2LS4xMmMuMDYtMi4zMSAxLjI2LTQuMSAyLjY5LTMuOTdzMi41MyAyLjEgMi40OCA0LjRhNyA3IDAgMCAxLS4xNSAxLjI1YzIuNTguNSA1LjM1IDEuNzkgOC45MiAzLjg0bC0xLjkzLTMuNTdjLS45NS0uNzMtMS45My0xLjY4LTMuOTQtMi43IDEuMzguMzUgMi4zNy43NiAzLjE0IDEuMjJDMTMuOTcgNy4wMSAxMy40OCA1LjUxIDExLjQuNjF6bTExLjUgMjAuNzZ2LS42MmgtLjIzdi0uMDloLjU3di4wOWgtLjI0di42MmguMzN2LS43aC4xNGwuMTcuNS4wNC4xLjAzLS4xMS4xNy0uNUgyNHYuNzFoLS4xdi0uNmwtLjIuNmgtLjA4bC0uMi0uNnYuNmgtLjEiLz48L3N2Zz4K\") center / contain no-repeat";

export type ArchlinuxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Arch Linux, brand colour #1793D1. */
export function ArchlinuxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Arch Linux", style, ...props }: ArchlinuxLogoProps) {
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

export default ArchlinuxLogo;
