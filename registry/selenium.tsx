// Selenium logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2OSI+PHBhdGggZmlsbD0iIzJjYjEzNCIgZD0iTTIzNC4yIDBhMS43IDEuNyAwIDAgMSAxLjUgMi43bC02Ni4zIDkwYTIuNiAyLjYgMCAwIDEtMy44IDBsLTIzLjQtMjZhMi43IDIuNyAwIDAgMC00LjIuNGwtMTQuMiAxOGEzIDMgMCAwIDAgLjQgM2w0Mi4xIDQzLjdhMi42IDIuNiAwIDAgMCAzLjkgMGw4Mi43LTkzYTEuOCAxLjggMCAwIDEgMy4xIDF2MjI2LjVhMS44IDEuOCAwIDAgMS0yIDJIMmExLjggMS44IDAgMCAxLTItMlYyYTIgMiAwIDAgMSAyLTJaTTE2OSAxNTNhNDIgNDIgMCAwIDAtNDIuNSA0Mi44YzAgMjYuNSAxOS4xIDQzLjMgNDQgNDMuM2E1MyA1MyAwIDAgMCAzMi4yLTEwIDIuNCAyLjQgMCAwIDAgLjQtM2wtNi45LTEwLjNhMi4zIDIuMyAwIDAgMC0zLS40IDM4IDM4IDAgMCAxLTIwLjQgNi41Yy0xMy40IDAtMjEuOC04LjQtMjMuMy0xOC40YTEgMSAwIDAgMSAuNy0uOGg1Ny45YTIuNSAyLjUgMCAwIDAgMi4zLTIuM3YtMi4zYzAtMjYuOC0xNi45LTQ1LjItNDEuNC00NS4ybS01Ny0xNC42YTYxIDYxIDAgMCAwLTQxLjQtMTMuOGMtMjYgMC00Mi4xIDE1LjQtNDIuMSAzMy44IDAgNDEuNyA2My42IDI4LjMgNjMuNiA0Ny45IDAgNi4xLTYuMiAxMi4yLTE5LjIgMTIuMmE0OCA0OCAwIDAgMS0zMy4zLTEzIDIuNiAyLjYgMCAwIDAtMy45LjRsLTEwIDEzLjhhMi40IDIuNCAwIDAgMCAuNSAzIDY0IDY0IDAgMCAwIDQ1LjIgMTYuMmMyOS45IDAgNDQuNC0xNS40IDQ1LjItMzUuMyAwLTQxLjQtNjMuNi0yOS41LTYzLjYtNDcuMSAwLTYuNiA1LjctMTEuMiAxNS43LTExLjJBNDggNDggMCAwIDEgOTkgMTU1LjZhMi40IDIuNCAwIDAgMCAzLjQtLjRsMTAtMTMuNGEyLjQgMi40IDAgMCAwLS40LTMuNW01Ny41IDMxLjVhMTkuMyAxOS4zIDAgMCAxIDIwLjMgMTcuNiAxIDEgMCAwIDEtLjguOGgtMzlhMSAxIDAgMCAxLS44LS44IDIwIDIwIDAgMCAxIDIwLjMtMTcuNiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjMuMTcgMy40Ny03LjQxIDguMzJhLjIzLjIzIDAgMCAxLS4zMyAwbC0zLjc5LTMuOWEuMi4yIDAgMCAxIDAtLjI4TDEyLjg3IDZhLjIzLjIzIDAgMCAxIC4zNyAwbDIuMSAyLjM1YS4yMy4yMyAwIDAgMCAuMzUgMGw1Ljk0LTguMUEuMTYuMTYgMCAwIDAgMjEuNSAwSC43MmEuMTcuMTcgMCAwIDAtLjE4LjE3djIzLjY2YS4xNy4xNyAwIDAgMCAuMTguMTdoMjIuNTZhLjE3LjE3IDAgMCAwIC4xOC0uMTdWMy42YS4xNi4xNiAwIDAgMC0uMjktLjEzTTYuOTMgMjEuMzdhNS43IDUuNyAwIDAgMS00LjA1LTEuNDQuMi4yIDAgMCAxIDAtLjNsLjg4LTEuMjNhLjIyLjIyIDAgMCAxIC4zMy0uMDMgNC4zIDQuMyAwIDAgMCAyLjk3IDEuMTVjMS4xNiAwIDEuNzItLjUzIDEuNzItMS4xIDAtMS43NS01LjctLjU1LTUuNy00LjI3IDAtMS42NSAxLjQzLTMgMy43Ni0zYTUuNiA1LjYgMCAwIDEgMy43IDEuMjQuMi4yIDAgMCAxIDAgLjNsLS45IDEuMmEuMjIuMjIgMCAwIDEtLjMyLjA0IDQuMyA0LjMgMCAwIDAtMi43LS45NGMtLjkxIDAtMS40Mi40LTEuNDIgMSAwIDEuNTcgNS43LjUyIDUuNyA0LjIgMCAxLjgtMS4zIDMuMTgtMy45NyAzLjE4bTEyLjQ0LTMuNDRhLjIuMiAwIDAgMS0uMi4yaC01LjJsLS4wNS4wNmEyIDIgMCAwIDAgMi4xIDEuNjQgMy4zIDMuMyAwIDAgMCAxLjgtLjYuMi4yIDAgMCAxIC4yOC4wNGwuNjMuOTNhLjIuMiAwIDAgMS0uMDQuMjcgNC43IDQuNyAwIDAgMS0yLjg5LjkgMy43MyAzLjczIDAgMCAxLTMuOTMtMy44NyAzLjc0IDMuNzQgMCAwIDEgMy44MS0zLjg2YzIuMiAwIDMuNjggMS42NSAzLjY4IDQuMDV6bS0zLjY4LTIuNzRhMS43NiAxLjc2IDAgMCAwLTEuOCAxLjU2bC4wNi4wNmgzLjQ5bC4wNi0uMDZhMS43IDEuNyAwIDAgMC0xLjgxLTEuNTYiLz48L3N2Zz4K\") center / contain no-repeat";

export type SeleniumLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Selenium, brand colour #43B02A. */
export function SeleniumLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Selenium", style, ...props }: SeleniumLogoProps) {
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

export default SeleniumLogo;
