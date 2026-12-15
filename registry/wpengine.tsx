// WP Engine logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzQwYmFjOCIgZD0iTTg2LjggMjU2aDgyLjR2LTYyLjJMMTQ5IDE3My43aC00Mi43bC0xOS42IDIwek0xOTMuMyA4Ni44bC0xOS42IDE5LjZ2NDMuMmwxOS42IDE5LjZIMjU2Vjg2Ljh6TTE2OS4yIDBIODYuOHY2Mi43bDE5LjYgMTkuNmg0Mi43bDIwLTE5LjZ6TTI1NiAyNTZ2LTYyLjJsLTE5LjYtMjAuMWgtNjIuN1YyNTZ6TTE5LjYgMCAwIDE5LjZ2NjIuN2g4Mi4zVjB6bTE1NCAwdjYyLjdsMTkuNyAxOS42SDI1NlYwek0xMjggMTQwYy02LjUgMC0xMS41LTUuNS0xMS41LTExLjUgMC02LjUgNS41LTExLjUgMTEuNS0xMS41IDYuNSAwIDExLjUgNS41IDExLjUgMTEuNXMtNSAxMS41LTExLjUgMTEuNU04Mi4zIDg2LjhIMHY4Mi40aDYyLjJsMjAuMS0xOS42em0wIDEwNy0yMC0yMC4xSDBWMjU2aDYyLjJsMjAuMS0xOS42eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC4xNSAwdjUuODdMOS45OSA3LjdoNC4wMmwxLjg1LTEuODRWMHptOC4xNCAwdjUuODdsMS44NSAxLjg0SDI0Vi4wMXpNMS44NSAwIDAgMS44NVY3LjdoNy43MVYwek0wIDguMTV2Ny43aDUuODdsMS44NC0xLjg0VjguMTV6bTE4LjEzIDBMMTYuMyA5Ljk5VjE0bDEuODUgMS44NUgyNHYtNy43ek0xMiAxMC45YTEuMSAxLjEgMCAwIDAgLjAxIDIuMiAxLjEgMS4xIDAgMCAwIDEuMS0xLjFBMS4xIDEuMSAwIDAgMCAxMiAxMC45TTAgMTYuMjlWMjRoNS44N2wxLjg0LTEuODR2LTQuMDJsLTEuODQtMS44NXptOS45OSAwLTEuODUgMS44NVYyNGg3Ljcxdi01Ljg3bC0xLjg0LTEuODR6bTYuMyAwVjI0SDI0di01Ljg2bC0xLjg0LTEuODV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type WpengineLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** WP Engine, brand colour #0ECAD4. */
export function WpengineLogo({ size = 48, variant = "icon", color = "currentColor", alt = "WP Engine", style, ...props }: WpengineLogoProps) {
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

export default WpengineLogo;
