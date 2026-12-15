// Wix logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwYzZlZmMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTAgNy4zNSAyLjExIDkuM2guOGExLjU0IDEuNTQgMCAwIDAgMS41MS0xLjIybDEuMzUtNi4zNGEuMi4yIDAgMCAxIC4xNy0uMTRxLjEzLjAxLjE2LjE0bDEuMzYgNi4zNGExLjU0IDEuNTQgMCAwIDAgMS41IDEuMjJoLjhsMi4xMi05LjNoLS41NmMtLjYyIDAtMS4xNi40My0xLjMgMS4wNGwtMS4yNiA1LjU0LTEuMS01LjE3YTEuNzYgMS43NiAwIDAgMC0yLjItMS4zM2MtLjYzLjE4LTEuMS43Mi0xLjI1IDEuMzdsLTEuMSA1LjEzLTEuMjUtNS41NGExLjMgMS4zIDAgMCAwLTEuMy0xLjA0em0xNCAwYS45NS45NSAwIDAgMC0uOTYuOTV2OC4zNWguNjRhLjk1Ljk1IDAgMCAwIC45NS0uOTVWNy4zNXptMS43NyAwIDMuMTYgNC42Ni0zLjE0IDQuNjRoMS4zMmMuMzcgMCAuNzItLjE4LjkyLS40OWwxLjc2LTIuNTlhLjEyLjEyIDAgMCAxIC4yIDBsMS43NSAyLjU5Yy4yLjMuNTUuNDkuOTIuNDloMS4zMkwyMC44NCAxMiAyNCA3LjM1aC0xLjMzYy0uMzYgMC0uNy4xOS0uOTEuNDlsLTEuNzggMi42MmEuMTIuMTIgMCAwIDEtLjIgMGwtMS43Ny0yLjYyYTEuMSAxLjEgMCAwIDAtLjkxLS40OXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMCA3LjM1IDIuMTEgOS4zaC44YTEuNTQgMS41NCAwIDAgMCAxLjUxLTEuMjJsMS4zNS02LjM0YS4yLjIgMCAwIDEgLjE3LS4xNHEuMTMuMDEuMTYuMTRsMS4zNiA2LjM0YTEuNTQgMS41NCAwIDAgMCAxLjUgMS4yMmguOGwyLjEyLTkuM2gtLjU2Yy0uNjIgMC0xLjE2LjQzLTEuMyAxLjA0bC0xLjI2IDUuNTQtMS4xLTUuMTdhMS43NiAxLjc2IDAgMCAwLTIuMi0xLjMzYy0uNjMuMTgtMS4xLjcyLTEuMjUgMS4zN2wtMS4xIDUuMTMtMS4yNS01LjU0YTEuMyAxLjMgMCAwIDAtMS4zLTEuMDR6bTE0IDBhLjk1Ljk1IDAgMCAwLS45Ni45NXY4LjM1aC42NGEuOTUuOTUgMCAwIDAgLjk1LS45NVY3LjM1em0xLjc3IDAgMy4xNiA0LjY2LTMuMTQgNC42NGgxLjMyYy4zNyAwIC43Mi0uMTguOTItLjQ5bDEuNzYtMi41OWEuMTIuMTIgMCAwIDEgLjIgMGwxLjc1IDIuNTljLjIuMy41NS40OS45Mi40OWgxLjMyTDIwLjg0IDEyIDI0IDcuMzVoLTEuMzNjLS4zNiAwLS43LjE5LS45MS40OWwtMS43OCAyLjYyYS4xMi4xMiAwIDAgMS0uMiAwbC0xLjc3LTIuNjJhMS4xIDEuMSAwIDAgMC0uOTEtLjQ5eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type WixLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Wix, brand colour #0C6EFC. */
export function WixLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Wix", style, ...props }: WixLogoProps) {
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

export default WixLogo;
