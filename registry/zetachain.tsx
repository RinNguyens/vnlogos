// ZetaChain logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InpldGFjaGFpbi1jIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSIjMDA1NzQxIi8+PGcgY2xpcC1wYXRoPSJ1cmwoI3pldGFjaGFpbi1jKSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTY4LjggNjEuOGMtLjUuNS0uNCAzNSAuMSAzNS42LjUuNSAxNy44LjUgMTguMyAwIC4yLS4yLjMtMi40LjMtOC4zIDAtNi41IDAtOC4xLjMtOC4zLjUtLjQgNTYtLjMgNTYuMS4xIDAgLjEtMi44IDIuOC02LjUgNS45TDEyMyA5OWwtMjQuNyAyMS4xYy0xOSAxNi4yLTI1LjkgMjYuMy0yOC43IDQyLjItMSA1LjYtMS42IDI1LS44IDI1LjguNC40IDEwNyAuNCAxMDcuNCAwcy40LTM0LjgtLjEtMzUuMy0xNy44LS42LTE4LjMtLjFjLS4yLjItLjMgMi40LS4zIDguMnMwIDgtLjMgOC4yYy0uNC40LTY4LjUuNC02OC45IDAtMS0xIDEtOS41IDMuNS0xNC4yIDMuNC02LjMgNy4xLTEwLjQgMTguMi0xOS45bDE0LjUtMTIuMyAyOC4zLTI0LjJxMy45LTMuMiA0LjMtMy4yYy4zIDAgLjQgMi43LjQgMTkgMCAxNC40IDAgMTkgLjMgMTkuMy40LjQgMTggLjQgMTguNCAwcy40LTcxLjUgMC03MS45LTEwNy0uNC0xMDcuNCAwIi8+PC9nPjwvc3ZnPgo=";

export type ZetachainLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** ZetaChain, brand colour #005741. */
export function ZetachainLogo({ size = 48, alt = "ZetaChain", style, ...props }: ZetachainLogoProps) {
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

export default ZetachainLogo;
