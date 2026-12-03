// Monero logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2Y2MCIgZD0iTTEyNy45OTggMEM1Ny4zMTggMCAwIDU3LjMxNyAwIDEyNy45OTljMCAxNC4xMjcgMi4yOSAyNy43MTYgNi41MTggNDAuNDNINDQuOFY2MC43MzRsODMuMiA4My4yIDgzLjE5OC04My4ydjEwNy42OTRoMzguMjgyYzQuMjMxLTEyLjcxNCA2LjUyMS0yNi4zMDMgNi41MjEtNDAuNDNDMjU2IDU3LjMxNiAxOTguNjgxIDAgMTI3Ljk5OCAwIi8+PHBhdGggZmlsbD0iIzRjNGM0YyIgZD0ibTEwOC44NjcgMTYzLjA2Mi0zNi4zMS0zNi4zMTF2NjcuNzY1SDE4LjYyM2MyMi40NyAzNi44NjMgNjMuMDUxIDYxLjQ4IDEwOS4zNzMgNjEuNDhzODYuOTA3LTI0LjYxNyAxMDkuMzc0LTYxLjQ4aC01My45MzNWMTI2Ljc1bC0zNi4zMSAzNi4zMS0xOS4xMyAxOS4xMjktMTkuMTI4LTE5LjEyOHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2Y2MCIgZD0iTTEyNy45OTggMEM1Ny4zMTggMCAwIDU3LjMxNyAwIDEyNy45OTljMCAxNC4xMjcgMi4yOSAyNy43MTYgNi41MTggNDAuNDNINDQuOFY2MC43MzRsODMuMiA4My4yIDgzLjE5OC04My4ydjEwNy42OTRoMzguMjgyYzQuMjMxLTEyLjcxNCA2LjUyMS0yNi4zMDMgNi41MjEtNDAuNDNDMjU2IDU3LjMxNiAxOTguNjgxIDAgMTI3Ljk5OCAwIi8+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0ibTEwOC44NjcgMTYzLjA2Mi0zNi4zMS0zNi4zMTF2NjcuNzY1SDE4LjYyM2MyMi40NyAzNi44NjMgNjMuMDUxIDYxLjQ4IDEwOS4zNzMgNjEuNDhzODYuOTA3LTI0LjYxNyAxMDkuMzc0LTYxLjQ4aC01My45MzNWMTI2Ljc1bC0zNi4zMSAzNi4zMS0xOS4xMyAxOS4xMjktMTkuMTI4LTE5LjEyOHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0ibW9uZXJvLW1vbm8tY3V0IiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiI+PGcgZmlsbD0iIzAwMCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyNy45OTggMEM1Ny4zMTggMCAwIDU3LjMxNyAwIDEyNy45OTljMCAxNC4xMjcgMi4yOSAyNy43MTYgNi41MTggNDAuNDNINDQuOFY2MC43MzRsODMuMiA4My4yIDgzLjE5OC04My4ydjEwNy42OTRoMzguMjgyYzQuMjMxLTEyLjcxNCA2LjUyMS0yNi4zMDMgNi41MjEtNDAuNDNDMjU2IDU3LjMxNiAxOTguNjgxIDAgMTI3Ljk5OCAwIi8+PHBhdGggZmlsbD0iIzAwMCIgZD0ibTEwOC44NjcgMTYzLjA2Mi0zNi4zMS0zNi4zMTF2NjcuNzY1SDE4LjYyM2MyMi40NyAzNi44NjMgNjMuMDUxIDYxLjQ4IDEwOS4zNzMgNjEuNDhzODYuOTA3LTI0LjYxNyAxMDkuMzc0LTYxLjQ4aC01My45MzNWMTI2Ljc1bC0zNi4zMSAzNi4zMS0xOS4xMyAxOS4xMjktMTkuMTI4LTE5LjEyOHoiLz48L2c+PC9tYXNrPjwvZGVmcz48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgZmlsbD0iY3VycmVudENvbG9yIiBtYXNrPSJ1cmwoI21vbmVyby1tb25vLWN1dCkiLz48L3N2Zz4K\") center / contain no-repeat";

export type MoneroLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Monero, brand colour #FF6600. */
export function MoneroLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Monero", style, ...props }: MoneroLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default MoneroLogo;
