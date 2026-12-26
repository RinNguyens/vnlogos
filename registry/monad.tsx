// Monad logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0ODAgNDgwIj48Y2lyY2xlIGN4PSIyNDAiIGN5PSIyNDAiIHI9IjI0MCIgZmlsbD0iIzZlNTRmZiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yNDAuMSA5MEMxOTYuOCA5MCA5MCAxOTYuNyA5MCAyNDBzMTA2LjggMTUwIDE1MC4xIDE1MGM0My40IDAgMTUwLjItMTA2LjcgMTUwLjItMTUwUzI4My41IDkwIDI0MCA5MG0tMjMuNCAyMzUuOGMtMTguMi01LTY3LjQtOTEtNjIuNC0xMDkuMnM5MS02Ny40IDEwOS4yLTYyLjQgNjcuNSA5MSA2Mi41IDEwOS4yLTkxIDY3LjQtMTA5LjMgNjIuNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjkwIDkwIDMwMC4zIDMwMCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjQwLjEgOTBDMTk2LjggOTAgOTAgMTk2LjcgOTAgMjQwczEwNi44IDE1MCAxNTAuMSAxNTBjNDMuNCAwIDE1MC4yLTEwNi43IDE1MC4yLTE1MFMyODMuNSA5MCAyNDAgOTBtLTIzLjQgMjM1LjhjLTE4LjItNS02Ny40LTkxLTYyLjQtMTA5LjJzOTEtNjcuNCAxMDkuMi02Mi40IDY3LjUgOTEgNjIuNSAxMDkuMi05MSA2Ny40LTEwOS4zIDYyLjQiLz48L3N2Zz4K\") center / contain no-repeat";

export type MonadLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Monad, brand colour #6E54FF. */
export function MonadLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Monad", style, ...props }: MonadLogoProps) {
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

export default MonadLogo;
