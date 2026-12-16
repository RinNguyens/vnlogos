// AppImage logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3MzlmYjkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEuNjQgMEMuNzQgMCAwIC43NCAwIDEuNjR2MjAuNzJDMCAyMy4yNi43NCAyNCAxLjY0IDI0aDIwLjcyYy45IDAgMS42NC0uNzQgMS42NC0xLjY0VjEuNjRDMjQgLjc0IDIzLjI2IDAgMjIuMzYgMFptOC41NiAyLjQyaDMuNnYzLjZoMS45MUwxMiAxMC4yMmwtMy43MS00LjJoMS45MVptMS4zMyA4LjRoMS4zMWMuMSAwIC4xNy4xOC4xNy40djEuMzZxLjYzLjE1IDEuMTcuNDlsLjk3LS45N2MuMTUtLjE2LjMyLS4yMy40LS4xNWwuOTEuOTFjLjA4LjA4IDAgLjI0LS4xNS40bC0uOTcuOTdxLjMzLjUzLjQ5IDEuMTdoMS4zNmMuMjIgMCAuNC4wNi40LjE2djEuMzJjMCAuMS0uMTguMTctLjQuMTdoLTEuMzZhNCA0IDAgMCAxLS41IDEuMTZsLjk4Ljk3cS4yNS4yNi4xNS40bC0uOTIuOTJjLS4wNy4wNy0uMjQgMC0uMzktLjE1bC0uOTctLjk4YTQgNCAwIDAgMS0xLjE3LjQ5djEuMzdjMCAuMjEtLjA2LjM5LS4xNy4zOWgtMS4zMWMtLjEgMC0uMTctLjE4LS4xNy0uNHYtMS4zNmE0IDQgMCAwIDEtMS4xNi0uNDlsLS45OC45OGMtLjE1LjE1LS4zMi4yMi0uMzkuMTVsLS45Mi0uOTJxLS4wOS0uMTQuMTUtLjRsLjk4LS45N2E0IDQgMCAwIDEtLjUtMS4xNkg3LjE5Yy0uMjIgMC0uNC0uMDctLjQtLjE3di0xLjMyYzAtLjEuMTgtLjE3LjQtLjE3aDEuMzdhNCA0IDAgMCAxIC40OS0xLjE2bC0uOTgtLjk3cS0uMjQtLjI2LS4xNS0uNGwuOTItLjkyYy4wNy0uMDcuMjQgMCAuNC4xNWwuOTcuOThhNCA0IDAgMCAxIDEuMTYtLjQ5di0xLjM3YzAtLjIxLjA3LS4zOS4xNy0uMzltLjY2IDMuNzNhMS42NyAxLjY3IDAgMSAwIDEuNjcgMS42N2MwLS45Mi0uNzUtMS42Ny0xLjY3LTEuNjciLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS42NCAwQy43NCAwIDAgLjc0IDAgMS42NHYyMC43MkMwIDIzLjI2Ljc0IDI0IDEuNjQgMjRoMjAuNzJjLjkgMCAxLjY0LS43NCAxLjY0LTEuNjRWMS42NEMyNCAuNzQgMjMuMjYgMCAyMi4zNiAwWm04LjU2IDIuNDJoMy42djMuNmgxLjkxTDEyIDEwLjIybC0zLjcxLTQuMmgxLjkxWm0xLjMzIDguNGgxLjMxYy4xIDAgLjE3LjE4LjE3LjR2MS4zNnEuNjMuMTUgMS4xNy40OWwuOTctLjk3Yy4xNS0uMTYuMzItLjIzLjQtLjE1bC45MS45MWMuMDguMDggMCAuMjQtLjE1LjRsLS45Ny45N3EuMzMuNTMuNDkgMS4xN2gxLjM2Yy4yMiAwIC40LjA2LjQuMTZ2MS4zMmMwIC4xLS4xOC4xNy0uNC4xN2gtMS4zNmE0IDQgMCAwIDEtLjUgMS4xNmwuOTguOTdxLjI1LjI2LjE1LjRsLS45Mi45MmMtLjA3LjA3LS4yNCAwLS4zOS0uMTVsLS45Ny0uOThhNCA0IDAgMCAxLTEuMTcuNDl2MS4zN2MwIC4yMS0uMDYuMzktLjE3LjM5aC0xLjMxYy0uMSAwLS4xNy0uMTgtLjE3LS40di0xLjM2YTQgNCAwIDAgMS0xLjE2LS40OWwtLjk4Ljk4Yy0uMTUuMTUtLjMyLjIyLS4zOS4xNWwtLjkyLS45MnEtLjA5LS4xNC4xNS0uNGwuOTgtLjk3YTQgNCAwIDAgMS0uNS0xLjE2SDcuMTljLS4yMiAwLS40LS4wNy0uNC0uMTd2LTEuMzJjMC0uMS4xOC0uMTcuNC0uMTdoMS4zN2E0IDQgMCAwIDEgLjQ5LTEuMTZsLS45OC0uOTdxLS4yNC0uMjYtLjE1LS40bC45Mi0uOTJjLjA3LS4wNy4yNCAwIC40LjE1bC45Ny45OGE0IDQgMCAwIDEgMS4xNi0uNDl2LTEuMzdjMC0uMjEuMDctLjM5LjE3LS4zOW0uNjYgMy43M2ExLjY3IDEuNjcgMCAxIDAgMS42NyAxLjY3YzAtLjkyLS43NS0xLjY3LTEuNjctMS42NyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AppimageLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AppImage, brand colour #739FB9. */
export function AppimageLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AppImage", style, ...props }: AppimageLogoProps) {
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

export default AppimageLogo;
