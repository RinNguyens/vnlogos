// LottieFiles logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMGRkYjMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE3LjkzIDBINi4wN0E2LjEgNi4xIDAgMCAwIDAgNi4wN3YxMS44NkE2LjEgNi4xIDAgMCAwIDYuMDcgMjRoMTEuODZBNi4xIDYuMSAwIDAgMCAyNCAxNy45M1Y2LjA3QTYuMSA2LjEgMCAwIDAgMTcuOTMgMG0xLjQyIDcuMDFhMSAxIDAgMCAxLS4yNi40IDEuMiAxLjIgMCAwIDEtLjg0LjM0Yy0yLjUxIDAtMy40OSAxLjUzLTQuOCA0LjA0bC0uOCAxLjUxYy0xLjIzIDIuMzktMi43NiA1LjMzLTYuODkgNS4zMy0uMyAwLS42Mi0uMTItLjg0LS4zNWExLjE5IDEuMTkgMCAwIDEgLjg0LTIuMDNjMi41MSAwIDMuNDgtMS41MyA0LjgtNC4wNGwuOC0xLjUyYzEuMjItMi4zOCAyLjc2LTUuMzIgNi44OS01LjMycS4yNCAwIC40NS4xLjIxLjA4LjM5LjI1LjE2LjE2LjI2LjRhMS4yIDEuMiAwIDAgMSAwIC45Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuOTMgMEg2LjA3QTYuMSA2LjEgMCAwIDAgMCA2LjA3djExLjg2QTYuMSA2LjEgMCAwIDAgNi4wNyAyNGgxMS44NkE2LjEgNi4xIDAgMCAwIDI0IDE3LjkzVjYuMDdBNi4xIDYuMSAwIDAgMCAxNy45MyAwbTEuNDIgNy4wMWExIDEgMCAwIDEtLjI2LjQgMS4yIDEuMiAwIDAgMS0uODQuMzRjLTIuNTEgMC0zLjQ5IDEuNTMtNC44IDQuMDRsLS44IDEuNTFjLTEuMjMgMi4zOS0yLjc2IDUuMzMtNi44OSA1LjMzLS4zIDAtLjYyLS4xMi0uODQtLjM1YTEuMTkgMS4xOSAwIDAgMSAuODQtMi4wM2MyLjUxIDAgMy40OC0xLjUzIDQuOC00LjA0bC44LTEuNTJjMS4yMi0yLjM4IDIuNzYtNS4zMiA2Ljg5LTUuMzJxLjI0IDAgLjQ1LjEuMjEuMDguMzkuMjUuMTYuMTYuMjYuNGExLjIgMS4yIDAgMCAxIDAgLjkiLz48L3N2Zz4K\") center / contain no-repeat";

export type LottieLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** LottieFiles, brand colour #00DDB3. */
export function LottieLogo({ size = 48, variant = "icon", color = "currentColor", alt = "LottieFiles", style, ...props }: LottieLogoProps) {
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

export default LottieLogo;
