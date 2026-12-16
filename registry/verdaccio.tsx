// Verdaccio logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjE2Ij48cGF0aCBmaWxsPSIjNDA1MjM2IiBkPSJtMjE3LjYgNzYuOC02OS41IDEzOUgxMDhMMCAwaDY5LjVMMTI4IDExN2wyMC4xLTQwLjJ6Ii8+PHBhdGggZmlsbD0iI2NkNDAwMCIgZD0iTTEyOCA1MS4ydi0xMWgzOC40bDUuNS0xMWgtMjUuNnYtMTFoMzFMMTgxIDExaC0xNi40VjBIMjU2bC0yNS42IDUxLjJ6Ii8+PHBhdGggZmlsbD0iIzRhNWUzZiIgZD0ibTYyLjcgMTEgODcuNyAxNzUuOS05IDE3LjloLTI2LjdMMTcuNyAxMXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuMzc2IDkuODRMMTguNzIgNy4yaC00Ljh2LjU2NmguODY0bC0uMTkyLjM3N0gxMi45NnYuNTY2aDEuMzQ0bC0uMjg4LjU2NUgxMnYuNTY2aDEuNzI4em0tNC4yNTUgOC42NGwzLjY4LTcuMjY1aC0zLjY4bC0xLjA2NCAyLjEwM0w4Ljk1OSA3LjJINS4yOGw1LjcxMiAxMS4yOHpNOC44OCAwaDYuMjRBOC44NiA4Ljg2IDAgMDEyNCA4Ljg4djYuMjRBOC44NiA4Ljg2IDAgMDExNS4xMiAyNEg4Ljg4QTguODYgOC44NiAwIDAxMCAxNS4xMlY4Ljg4QTguODYgOC44NiAwIDAxOC44OCAweiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type VerdaccioLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Verdaccio, brand colour #4B5E40. */
export function VerdaccioLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Verdaccio", style, ...props }: VerdaccioLogoProps) {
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

export default VerdaccioLogo;
