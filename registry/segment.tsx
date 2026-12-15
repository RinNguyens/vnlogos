// Segment logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2NSI+PHBhdGggZmlsbD0iIzRmYjU4YiIgZD0ibTIzMy41NiAxNDEuOTMuMTcuMDEgMTcuOSAxLjg3YTUgNSAwIDAgMSAzLjIyIDEuN2wuMTMuMTctLjE3LjA5YTUgNSAwIDAgMSAxLjAyIDMuNzQgMTMzLjMgMTMzLjMgMCAwIDEtNDEuNiA4MS4wOCAxMjkgMTI5IDAgMCAxLTg3LjYzIDM0LjM4IDEyOCAxMjggMCAwIDEtNDYuMTYtOC41N2wtLjgtLjMxYTQuNyA0LjcgMCAwIDEtMi42OS0yLjU0bC0uMDctLjE4YTUgNSAwIDAgMS0uMDktMy42Nmw3LjA3LTE3LjIzYTQuODUgNC44NSAwIDAgMSA2LjExLTIuOGwuMTcuMDZhMTAxLjMgMTAxLjMgMCAwIDAgMTA1LjM1LTIwLjIzIDEwNC41IDEwNC41IDAgMCAwIDMyLjg5LTYzLjMyIDQuOTMgNC45MyAwIDAgMSA1LTQuMjd6bS0xOTAuMDggNjQuM2guNWM4LjEyLjEgMTQuNjYgNi42NyAxNC43NSAxNC43NnYuNWExNSAxNSAwIDEgMS0xNS4yNS0xNS4yNU00LjkzIDE0Ny4wOGgxNDYuMzJhNC45NyA0Ljk3IDAgMCAxIDQuOTIgNC44NXYxOC40OGE0Ljk3IDQuOTcgMCAwIDEtNC43NSA1LjAxSDQuOTNBNC45NyA0Ljk3IDAgMCAxIDAgMTcwLjU5di0xOC42NmE0Ljk3IDQuOTcgMCAwIDEgNC43Ni00Ljgzek0xNjkuNTYgNy4zMWE1IDUgMCAwIDEgMi44NSAyLjY0IDUgNSAwIDAgMSAwIDMuODZsLTYuMzggMTdhNC44NSA0Ljg1IDAgMCAxLTYuMTYgMi45OCAxMDEuMiAxMDEuMiAwIDAgMC05Ny43NCAxNy40NiAxMDUuMyAxMDUuMyAwIDAgMC0zNC41IDU1IDQuOSA0LjkgMCAwIDEtNC43NyAzLjY5aC0xLjFsLTE3LjUxLTQuMmE1IDUgMCAwIDEtMy4xLTIuM2gtLjA5YTUgNSAwIDAgMS0uNTUtMy44NyAxMzMuNCAxMzMuNCAwIDAgMSA0NC40MS03MC4yQTEyOC44IDEyOC44IDAgMCAxIDE2OS41NiA3LjNtLTY0LjggNzMuNDRoMTQ2LjMxYTQuOTcgNC45NyAwIDAgMSA0LjkyIDQuNjdsLjAxLjE3djE4LjMyYTQuOTcgNC45NyAwIDAgMS00Ljc2IDVsLS4xNy4wMUgxMDQuNzVhNC45NyA0Ljk3IDAgMCAxLTQuODgtNC44NFY4NS43NmE0Ljk3IDQuOTcgMCAwIDEgNC43MS01em0xMDEuNTctNTUuODloLjVjOC4xMi4xIDE0LjY2IDYuNjYgMTQuNzUgMTQuNzV2LjUxYTE1IDE1IDAgMSAxLTE1LjI2LTE1LjI2Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2NSI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMjMzLjYgMTQyIDE4IDEuOGE1IDUgMCAwIDEgMy4xIDEuN2wuMi4yaC0uMmE1IDUgMCAwIDEgMSAzLjggMTMzIDEzMyAwIDAgMS00MS42IDgxIDEyOSAxMjkgMCAwIDEtODcuNiAzNC41IDEyOCAxMjggMCAwIDEtNDYuMi04LjZsLS44LS4zYTUgNSAwIDAgMS0yLjYtMi41bC0uMS0uMmE1IDUgMCAwIDEtLjEtMy43bDctMTcuMmE1IDUgMCAwIDEgNi4yLTIuOGguMWMzNi4xIDE0IDc3IDYuMSAxMDUuNC0yMC4yYTEwNSAxMDUgMCAwIDAgMzIuOS02My4zIDUgNSAwIDAgMSA1LTQuM3pNNDMuNSAyMDYuMWguNUExNSAxNSAwIDAgMSA1OC43IDIyMXYuNWExNSAxNSAwIDEgMS0xNS4yLTE1LjNNNC45IDE0Ny4xaDE0Ni4zYTUgNSAwIDAgMSA1IDQuOHYxOC41YTUgNSAwIDAgMS00LjggNUg1YTUgNSAwIDAgMS00LjktNC44di0xOC43YTUgNSAwIDAgMSA0LjgtNC44TTE2OS42IDcuM2E1IDUgMCAwIDEgMi44IDIuNiA1IDUgMCAwIDEgMCA0bC02LjQgMTdhNSA1IDAgMCAxLTYuMSAyLjlBMTAxIDEwMSAwIDAgMCA2MiA1MS4zYTEwNSAxMDUgMCAwIDAtMzQuNSA1NSA1IDUgMCAwIDEtNC43IDMuNmgtMS4xbC0xNy41LTQuMmE1IDUgMCAwIDEtMy4yLTIuMyA1IDUgMCAwIDEtLjYtMy44QTEzMyAxMzMgMCAwIDEgNDUgMjkuNGMzNC43LTI4LjcgODItMzcgMTI0LjYtMjJtLTY0LjggNzMuM0gyNTFhNSA1IDAgMCAxIDQuOSA0LjdWMTA0YTUgNSAwIDAgMS00LjggNUgxMDQuOGE1IDUgMCAwIDEtNS00LjhWODUuOGE1IDUgMCAwIDEgNC44LTV6TTIwNi4zIDI1aC41YTE1IDE1IDAgMCAxIDE0LjggMTQuN3YuNUExNSAxNSAwIDEgMSAyMDYuMyAyNSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SegmentLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Segment, brand colour #4FB58B. */
export function SegmentLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Segment", style, ...props }: SegmentLogoProps) {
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

export default SegmentLogo;
