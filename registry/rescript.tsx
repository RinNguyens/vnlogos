// ReScript logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPnJlc2NyaXB0PC90aXRsZT48cGF0aCBmaWxsPSIjZDQ0MTQwIiBkPSJNMjQ3LjMgMTguOGE0NiA0NiAwIDAgMC0xMC4xLTEwQzIyNS4yIDAgMjA4LjIgMCAxNzQgMEg4MkM0Ny44IDAgMzAuNyAwIDE4LjggOC43YTQ1IDQ1IDAgMCAwLTEwIDEwQzAgMzAuOCAwIDQ3LjkgMCA4MnY5MmMwIDM0LjEgMCA1MS4yIDguNyA2My4yYTQ2IDQ2IDAgMCAwIDEwIDEwYzEyIDguOCAyOS4xIDguOCA2My4zIDguOGg5MmMzNC4xIDAgNTEuMiAwIDYzLjItOC43YTQ3IDQ3IDAgMCAwIDEwLTEwLjFjOC44LTEyIDguOC0yOSA4LjgtNjMuMlY4MmMwLTM0LjIgMC01MS4zLTguNy02My4yTTExOC42IDE3NGMwIDggMCAxMi0xLjMgMTUuMmExNyAxNyAwIDAgMS05LjQgOS4zYy0zLjEgMS40LTcuMSAxLjQtMTUuMiAxLjRzLTEyIDAtMTUuMi0xLjRhMTcgMTcgMCAwIDEtOS4zLTkuM2MtMS4zLTMuMS0xLjMtNy4yLTEuMy0xNS4yVjg5LjdjMC05LjcgMC0xNC41IDEuOS0xOC4yYTE3IDE3IDAgMCAxIDcuNS03LjVjMy43LTIgOC41LTIgMTguMS0yaDI0LjJ6bTU0LjktNTAuMmEzMC40IDMwLjQgMCAxIDEgMzAuNC0zMC40IDMwLjQgMzAuNCAwIDAgMS0zMC40IDMwLjQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuMjkgMS44cS0uNDUtLjYtLjktLjljLTEuMy0uOS0yLjg5OS0uOS02LjA5OC0uOUg3LjY5NkM0LjQ5OCAwIDIuOSAwIDEuOC44Yy0uNC4zLS43LjYtMSAxQzAgMi45IDAgNC41IDAgNy43djguNmMwIDMuMiAwIDQuOC44IDUuOXEuNDUuNi45LjljMS4xOTkuOSAyLjc5OC45IDUuOTk2LjloOC41OTZjMy4xOTkgMCA0Ljc5OCAwIDUuODk4LS44cS42LS40NS45LS45Yy43OTktMS4xLjc5OS0yLjcuNzk5LTUuOVY3LjdjLjItMy4yLjItNC44LS42LTUuOVpNMTEuMTk0IDE2LjVjMCAuMiAwIC41LS4xLjggMCAuMi0uMS4zLS4xLjUtLjEuMS0uMi4zLS40LjVzLS40LjMtLjYuNGMtLjMuMS0uNy4xLTEuMzk5LjEtLjggMC0xLjEgMC0xLjQtLjFxLS42LS4zLS44OTktLjljLS4xLS4zLS4xLS43LS4xLTEuNHYtOGMwLS45IDAtMS40LjItMS43cy40LS41LjgtLjdjLjMtLjIuOC0uMiAxLjY5OS0uMmgyLjI5OXptNS4wOTctNC45YTIuNzk0IDIuNzk0IDAgMCAxLTIuNzk4LTIuOGMwLTEuNiAxLjMtMi44IDIuNzk4LTIuOCAxLjUgMCAyLjggMS4zIDIuOCAyLjhzLTEuMyAyLjgtMi44IDIuOCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type RescriptLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** ReScript, brand colour #E6484F. */
export function RescriptLogo({ size = 48, variant = "icon", color = "currentColor", alt = "ReScript", style, ...props }: RescriptLogoProps) {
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

export default RescriptLogo;
