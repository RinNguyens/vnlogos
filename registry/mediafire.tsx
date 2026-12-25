// MediaFire logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjIyIC0wLjU0IDc2LjU5IDQzLjA4Ij48dGl0bGU+TWVkaWFGaXJlPC90aXRsZT48cGF0aCBmaWxsPSIjMDdmIiBkPSJNMjIgOS4yNmE1MiA1MiAwIDAgMSA5LjMyLjk1YzIuOS41NCA1Ljg1IDEuNTUgOC44MyAxLjU0IDIuMjcgMCA0LjExLTEuNTkgNC4xLTMuNTNTNDIuNCA0LjcgNDAuMTQgNC43YTEzIDEzIDAgMCAwLTMuOS42NXEuNS0uMzcgMS0uN2EyNiAyNiAwIDAgMSAxNS4wNC0zLjYzYzUuNjIuMjQgMTEuNDYgMS45OCAxNS43NiA1LjdhMTkuOSAxOS45IDAgMCAxIDYuNjIgMTcuODIgMTkuOCAxOS44IDAgMCAxLTEyLjEzIDE1LjA4IDI0IDI0IDAgMCAxLTE0LjQ1LjUyYy02LjIxLTEuNTctMTEuNjQtNS4wNC0xNy40OC03LjUzYTQ3IDQ3IDAgMCAwLTEwLjU3LTIuNjhoLjA1YTkgOSAwIDAgMCA0LjEyLS43YzEuNzItLjgzIDEuNzItMi44My44Mi00LjI5LTEuMDctMS43NC0zLjIzLTIuNDUtNS4xLTIuOTVhMjQgMjQgMCAwIDAtOS45NS0uNDkgMTUgMTUgMCAwIDAtNi44NSAyLjQ0IDYgNiAwIDAgMC0xLjg0IDIuMjJjMy4wOS04LjU0IDkuMi03LjU4IDEyLjk3LTkuOTJhMi4xNiAyLjE2IDAgMCAwLTEuNTctMy45MyA3IDcgMCAwIDAtMi45MiAxLjQ2bC0uODYuNjVTMTEuOTggOS4yNiAyMiA5LjI2Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTY1LjE2IDIwLjM1YTggOCAwIDAgMS02LjIzIDkuNDRjLTcuOTUgMS42My0xNy00Ljk3LTIzLjk4LTguMiAxMS44NC43MyAxNS4yOC02LjM2IDIwLjc3LTcuNDdhOCA4IDAgMCAxIDkuNDQgNi4yMyIvPjwvc3ZnPgo=";

export type MediafireLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** MediaFire, brand colour #0077FF. */
export function MediafireLogo({ size = 48, alt = "MediaFire", style, ...props }: MediafireLogoProps) {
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

export default MediafireLogo;
