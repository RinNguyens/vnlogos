// Herd logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iI2ZmMDAzZCIgZD0ibTAgMTIgMy4zNC0zLjM2djYuNjh6bTEyLjg4LjRoLTEuNTZ2NS4yNmwtMy45NCAxLjY4IDQuNyA0LjY2IDQuNjYtNC43LTMuODYtMS42NHptLTEuNTYtLjg2aDEuNTZWNi40MmwzLjYyLTEuODdMMTEuOTMgMCA3LjUgNC40NWwzLjggMS45N3ptOS41NS0yLjY2djYuMjdMMjQgMTJ6bS02Ljg1LTEuNzZ2OS43OGwzLjYgMS41MyAyLjEuOVY0LjE2TDE3LjM2IDUuNHptLTMuODQgMEw2LjY2IDUuMyA0LjQ4IDQuMTZ2MTUuMTdsMi4wMi0uODcgMy42OC0xLjU2eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMCAxMiAzLjM0LTMuMzZ2Ni42OHptMTIuODguNGgtMS41NnY1LjI2bC0zLjk0IDEuNjggNC43IDQuNjYgNC42Ni00LjctMy44Ni0xLjY0em0tMS41Ni0uODZoMS41NlY2LjQybDMuNjItMS44N0wxMS45MyAwIDcuNSA0LjQ1bDMuOCAxLjk3em05LjU1LTIuNjZ2Ni4yN0wyNCAxMnptLTYuODUtMS43NnY5Ljc4bDMuNiAxLjUzIDIuMS45VjQuMTZMMTcuMzYgNS40em0tMy44NCAwTDYuNjYgNS4zIDQuNDggNC4xNnYxNS4xN2wyLjAyLS44NyAzLjY4LTEuNTZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type HerdLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Herd, brand colour #FF003D. */
export function HerdLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Herd", style, ...props }: HerdLogoProps) {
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

export default HerdLogo;
