// Vimeo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMyI+PHBhdGggZmlsbD0iIzMyYjhlOCIgZD0iTTI1NS45IDUxLjdRMjU0IDg5IDIwMy43IDE1NC4ycS01Mi4yIDY4LTg4LjQgNjgtMjIuNCAwLTM3LjgtNDEuNGwtMjAuNy03NlE0NS4zIDYzLjUgMzIuMSA2My41cS0yLjkgMC0yMCAxMkwwIDYwbDM3LjQtMzMuNHEyNS4zLTIxLjggMzcuOS0yMyAyOS45LTIuOSAzNi44IDQxIDcuNSA0Ny4xIDEwLjMgNTguNyA4LjYgMzkuMyAxOSAzOS4yIDggMCAyNC4xLTI1LjQgMTYuMS0yNS41IDE3LjMtMzguOCAyLjMtMjItMTcuMy0yMi05IDAtMTkgNC4zIDE5LTYyIDcyLjItNjAuMiAzOS41IDEuMSAzNy4yIDUxLjMiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuOTggNi40MnEtLjE1IDMuNTEtNC45IDkuNi00Ljg5IDYuMzgtOC4yOSA2LjM4LTIuMDkgMC0zLjU1LTMuODhMNS4zMiAxMS40UTQuMjQgNy41MiAzLjAxIDcuNTJxLS4yNyAwLTEuODggMS4xNEwwIDcuMmwzLjUtMy4xM3EyLjM3LTIuMDUgMy41Ni0yLjE2IDIuOC0uMjcgMy40NCAzLjg0LjcgNC40My45NyA1LjUuODEgMy42OCAxLjc4IDMuNjguNzUgMCAyLjI2LTIuMzggMS41LTIuMzkgMS42Mi0zLjYzLjIxLTIuMDYtMS42Mi0yLjA2LS44NiAwLTEuNzguMzkgMS43OC01LjgxIDYuNzctNS42NCAzLjcuMDkgMy40OSA0Ljh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type VimeoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Vimeo, brand colour #1AB7EA. */
export function VimeoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Vimeo", style, ...props }: VimeoLogoProps) {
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

export default VimeoLogo;
