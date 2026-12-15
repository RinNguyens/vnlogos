// Wails logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNkZjAwMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTE5LjY3IDUuMjUtNy44NiA1LjA0LS4zNi0uNDYtOC43LS4yOCAxLjkgMS45IDUuMjIuMSAxLjYzIDEuNjctNS44OC42NiAxLjc3IDEuNzggNS4zNC0xLjE4di0uMDFsMSAxLjE3LTMuMDggMy4xaDcuNGwtMS41OS01IDIuMjEgMy4xNUgyNGwtNS4zOC0yLjQyaDQuMTJsLTUuMzktMi40Mmg0LjEyTDE2LjMgOS43M2wxLjA5LTEuNDQgNC4wOS0xLjA4LTMuNDcuMjV6bS0zLjYzIDIuMzJMMTAgOGwxLjQ1IDEuODMgMS44MS0uNDh6bS0uMjYgMi44NC0uODYgMS4xNS4xNi0uMnpNMCAxMi4ybDUuNjIgMS4wMy0xLjAyLTEuMDJ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTkuNjcgNS4yNS03Ljg2IDUuMDQtLjM2LS40Ni04LjctLjI4IDEuOSAxLjkgNS4yMi4xIDEuNjMgMS42Ny01Ljg4LjY2IDEuNzcgMS43OCA1LjM0LTEuMTh2LS4wMWwxIDEuMTctMy4wOCAzLjFoNy40bC0xLjU5LTUgMi4yMSAzLjE1SDI0bC01LjM4LTIuNDJoNC4xMmwtNS4zOS0yLjQyaDQuMTJMMTYuMyA5LjczbDEuMDktMS40NCA0LjA5LTEuMDgtMy40Ny4yNXptLTMuNjMgMi4zMkwxMCA4bDEuNDUgMS44MyAxLjgxLS40OHptLS4yNiAyLjg0LS44NiAxLjE1LjE2LS4yek0wIDEyLjJsNS42MiAxLjAzLTEuMDItMS4wMnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type WailsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Wails, brand colour #DF0000. */
export function WailsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Wails", style, ...props }: WailsLogoProps) {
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

export default WailsLogo;
