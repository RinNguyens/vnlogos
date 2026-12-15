// OpenSea logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyMDgxZTIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBhMTIgMTIgMCAxIDAgMCAyNCAxMiAxMiAwIDAgMCAwLTI0TTUuOTIgMTIuNGwuMDUtLjA4TDkuMSA3LjQ0YS4xLjEgMCAwIDEgLjIuMDFjLjUxIDEuMTcuOTYgMi42My43NSAzLjUzLS4wOS4zNy0uMzMuODgtLjYxIDEuMzRsLS4xMi4yYS4xLjEgMCAwIDEtLjA5LjA1aC0zLjJhLjEuMSAwIDAgMS0uMS0uMTd6bTEzLjkxIDEuNjhhLjEuMSAwIDAgMS0uMDYuMSA0IDQgMCAwIDAtMS40Mi45N2MtLjg3IDEuMjItMS41NCAyLjk3LTMuMDQgMi45N0g5LjA1YTQgNCAwIDAgMS00LjAxLTQuMDN2LS4wN3EuMDEtLjEuMS0uMTFoMy41cS4xLjAxLjEuMTMtLjAyLjM1LjEzLjY3Yy4yLjQyLjY0LjY4IDEuMS42OGgxLjczdi0xLjM0SDkuOTlhLjExLjExIDAgMCAxLS4wOS0uMThsLjA2LS4wOWExMyAxMyAwIDAgMCAxLjA1LTEuODVsLjA3LS4xNi4xLS4yNy4wNi0uMjJhNCA0IDAgMCAwIC4wNi0xLjExbC0uMDMtLjM2LS4wNS0uMy0uMS0uNDgtLjAxLS4wNi0uMS0uMzFhMTIgMTIgMCAwIDAtLjMyLS45OGwtLjE0LS4zNS0uMjEtLjQ5LS4xLS4yLS4xLS4yMS0uMDctLjE1LS4yMS0uMzljLS4wMy0uMDUuMDItLjEyLjA3LS4xbDEuMzIuMzZoLjAxbC4xOC4wNS4xOS4wNS4wNy4wMnYtLjc4YzAtLjM4LjMtLjY5LjY4LS42OWEuNy43IDAgMCAxIC40Ny4yLjcuNyAwIDAgMSAuMi40OXYxLjE2bC4xNS4wNC4wMy4wMi4xNC4xLjE3LjE0LjU3LjVhMTAgMTAgMCAwIDEgLjg4LjkybC4xOS4yNHEuMTIuMTQuMjMuMzIuMDYuMDcuMS4xNmE1IDUgMCAwIDEgLjM2LjY1cS4xNC4zLjIuNmwuMDMuMTMuMDMuMmEyIDIgMCAwIDEtLjExLjg3bC0uMS4yNS0uMjYuNS0uMTIuMTktLjEyLjE4LS4xOC4yMi0uMTYuMnEtLjEyLjE1LS4yNS4yOGwtLjE1LjE3LS4xNi4xNi0uMi4yLS4xNC4xMy0uMDguMDNoLTEuMDV2MS4zNGgxLjMzcS40NSAwIC44LS4zYTggOCAwIDAgMCAuODItLjhsLjA1LS4wMyAzLjY1LTEuMDVhLjEuMSAwIDAgMSAuMTMuMXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDEgMCAwIDI0IDEyIDEyIDAgMCAwIDAtMjRNNS45MiAxMi40bC4wNS0uMDhMOS4xIDcuNDRhLjEuMSAwIDAgMSAuMi4wMWMuNTEgMS4xNy45NiAyLjYzLjc1IDMuNTMtLjA5LjM3LS4zMy44OC0uNjEgMS4zNGwtLjEyLjJhLjEuMSAwIDAgMS0uMDkuMDVoLTMuMmEuMS4xIDAgMCAxLS4xLS4xN3ptMTMuOTEgMS42OGEuMS4xIDAgMCAxLS4wNi4xIDQgNCAwIDAgMC0xLjQyLjk3Yy0uODcgMS4yMi0xLjU0IDIuOTctMy4wNCAyLjk3SDkuMDVhNCA0IDAgMCAxLTQuMDEtNC4wM3YtLjA3cS4wMS0uMS4xLS4xMWgzLjVxLjEuMDEuMS4xMy0uMDIuMzUuMTMuNjdjLjIuNDIuNjQuNjggMS4xLjY4aDEuNzN2LTEuMzRIOS45OWEuMTEuMTEgMCAwIDEtLjA5LS4xOGwuMDYtLjA5YTEzIDEzIDAgMCAwIDEuMDUtMS44NWwuMDctLjE2LjEtLjI3LjA2LS4yMmE0IDQgMCAwIDAgLjA2LTEuMTFsLS4wMy0uMzYtLjA1LS4zLS4xLS40OC0uMDEtLjA2LS4xLS4zMWExMiAxMiAwIDAgMC0uMzItLjk4bC0uMTQtLjM1LS4yMS0uNDktLjEtLjItLjEtLjIxLS4wNy0uMTUtLjIxLS4zOWMtLjAzLS4wNS4wMi0uMTIuMDctLjFsMS4zMi4zNmguMDFsLjE4LjA1LjE5LjA1LjA3LjAydi0uNzhjMC0uMzguMy0uNjkuNjgtLjY5YS43LjcgMCAwIDEgLjQ3LjIuNy43IDAgMCAxIC4yLjQ5djEuMTZsLjE1LjA0LjAzLjAyLjE0LjEuMTcuMTQuNTcuNWExMCAxMCAwIDAgMSAuODguOTJsLjE5LjI0cS4xMi4xNC4yMy4zMi4wNi4wNy4xLjE2YTUgNSAwIDAgMSAuMzYuNjVxLjE0LjMuMi42bC4wMy4xMy4wMy4yYTIgMiAwIDAgMS0uMTEuODdsLS4xLjI1LS4yNi41LS4xMi4xOS0uMTIuMTgtLjE4LjIyLS4xNi4ycS0uMTIuMTUtLjI1LjI4bC0uMTUuMTctLjE2LjE2LS4yLjItLjE0LjEzLS4wOC4wM2gtMS4wNXYxLjM0aDEuMzNxLjQ1IDAgLjgtLjNhOCA4IDAgMCAwIC44Mi0uOGwuMDUtLjAzIDMuNjUtMS4wNWEuMS4xIDAgMCAxIC4xMy4xeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type OpenseaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** OpenSea, brand colour #2081E2. */
export function OpenseaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "OpenSea", style, ...props }: OpenseaLogoProps) {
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

export default OpenseaLogo;
