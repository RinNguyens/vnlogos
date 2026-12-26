// Bungee logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iI2ZjYzgwMCIgcng9IjExMiIvPjxjaXJjbGUgY3g9IjEzNC4zIiBjeT0iMjU1LjgiIHI9IjM2LjciIGZpbGw9IiNmZjM0NzgiLz48Y2lyY2xlIGN4PSIzNzcuNyIgY3k9IjI1NS44IiByPSIzNi43IiBmaWxsPSIjMGFiNmExIi8+PHBhdGggZD0iTTI2Ny4zIDIzOC45Yy0uNy0xLjctLjcgMi4zLTEuMi0yLjNsLS4xLTIuOGMtLjEtNi40LjEtMTIuNi0uNy0xOC44SDI0MHY0MS40YzAgMTAuMy03LjQgMjYtMjAuMyAyMi4yLTguOS0yLjYtMTAuMS0xMy43LTEwLjEtMjEuNXYtNDEuOGMtNy42LS41LTE3LjktLjctMjUuNC4ydjQ4LjhjMCA2LjYgMyAxOC4xIDYuNSAyMy44IDguMyAxMy4yIDMyIDE1LjIgNDIgMy42IDQuMS00LjcgNS44LTEwLjQgNy44LTE2LjEgMi44LTggLjEtMS4xIDQuNS0zLjhWMjk3aDI1Ljd2LTQyLjFjMC04LjggNi4zLTIxLjcgMTYuNS0yMS45IDE2LjktLjQgMTUuMiAyMi4yIDE1LjIgMzMuNFYyOTdoMjUuNHYtNDcuNWMwLTEuOS0xLjQtMTAuMS0xLjgtMTIuMi0zLTEyLjktOS4zLTIyLjgtMjMuNS0yNC4zLTEzLjgtMS41LTI0LjEgMy4xLTI5LjggMTYtMS4zIDIuNy0yLjggOC4yLTMuMyA4LjgtMS43IDIuMy0xLjIuMy0yLjEgMS4xIi8+PC9zdmc+Cg==";

export type BungeeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Bungee, brand colour #FCC800. */
export function BungeeLogo({ size = 48, alt = "Bungee", style, ...props }: BungeeLogoProps) {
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

export default BungeeLogo;
