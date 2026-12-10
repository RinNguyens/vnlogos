// LottieFiles logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMGRkYjMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE3LjkyOCAwSDYuMDcyQTYuMDc2IDYuMDc2IDAgMCAwIDAgNi4wNzN2MTEuODU0QTYuMDc2IDYuMDc2IDAgMCAwIDYuMDczIDI0aDExLjg1NEE2LjA3NiA2LjA3NiAwIDAgMCAyNCAxNy45MjdWNi4wNzNBNi4wNzYgNi4wNzYgMCAwIDAgMTcuOTI3IDBtMS40MiA3LjAxM2ExLjQgMS40IDAgMCAxLS4yNi4zOWMtLjExLjExLS4yNC4yLS4zOS4yNi0uMTQuMDYtLjMuMDktLjQ1LjA5LTIuNTExIDAtMy40ODIgMS41My00Ljc5MiA0LjA0MmwtLjggMS41MWMtMS4yMzEgMi4zODItMi43NjIgNS4zMjMtNi44OTQgNS4zMjMtLjMxIDAtLjYyLS4xMi0uODQtLjM1YTEuMTg4IDEuMTg4IDAgMCAxIC44NC0yLjAzMWMyLjUxMSAwIDMuNDgyLTEuNTMgNC43OTItNC4wNDJsLjgtMS41MWMxLjIzMS0yLjM4MiAyLjc2Mi01LjMyMyA2Ljg5NC01LjMyM3EuMjQgMCAuNDUuMDljLjE0LjA2LjI3LjE1LjM5LjI2LjExLjExLjIuMjQuMjYuMzlhMS4xNyAxLjE3IDAgMCAxIDAgLjkiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuOTI4IDBINi4wNzJBNi4wNzYgNi4wNzYgMCAwIDAgMCA2LjA3M3YxMS44NTRBNi4wNzYgNi4wNzYgMCAwIDAgNi4wNzMgMjRoMTEuODU0QTYuMDc2IDYuMDc2IDAgMCAwIDI0IDE3LjkyN1Y2LjA3M0E2LjA3NiA2LjA3NiAwIDAgMCAxNy45MjcgMG0xLjQyIDcuMDEzYTEuNCAxLjQgMCAwIDEtLjI2LjM5Yy0uMTEuMTEtLjI0LjItLjM5LjI2LS4xNC4wNi0uMy4wOS0uNDUuMDktMi41MTEgMC0zLjQ4MiAxLjUzLTQuNzkyIDQuMDQybC0uOCAxLjUxYy0xLjIzMSAyLjM4Mi0yLjc2MiA1LjMyMy02Ljg5NCA1LjMyMy0uMzEgMC0uNjItLjEyLS44NC0uMzVhMS4xODggMS4xODggMCAwIDEgLjg0LTIuMDMxYzIuNTExIDAgMy40ODItMS41MyA0Ljc5Mi00LjA0MmwuOC0xLjUxYzEuMjMxLTIuMzgyIDIuNzYyLTUuMzIzIDYuODk0LTUuMzIzcS4yNCAwIC40NS4wOWMuMTQuMDYuMjcuMTUuMzkuMjYuMTEuMTEuMi4yNC4yNi4zOWExLjE3IDEuMTcgMCAwIDEgMCAuOSIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
