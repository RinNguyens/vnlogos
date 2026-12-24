// Tavily logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0xLjExIC0xLjExIDU3LjIzIDU3LjIzIj48dGl0bGU+VGF2aWx5PC90aXRsZT48cGF0aCBmaWxsPSIjMWYxZTFlIiBkPSJNMzguOCAwYzUuNjggMCA4LjUxIDAgMTAuNjcgMS4xIDEuOS45NyAzLjQ2IDIuNTIgNC40MyA0LjQzIDEuMSAyLjE2IDEuMSA1IDEuMSAxMC42NnYyMi42MmMwIDUuNjcgMCA4LjUtMS4xIDEwLjY2YTEwIDEwIDAgMCAxLTQuNDMgNC40M2MtMi4xNiAxLjEtNSAxLjEtMTAuNjYgMS4xSDE2LjE5Yy01LjY3IDAtOC41IDAtMTAuNjYtMS4xYTEwIDEwIDAgMCAxLTQuNDMtNC40M0MwIDQ3LjMxIDAgNDQuNDcgMCAzOC44MVYxNi4xOWMwLTUuNjcgMC04LjUgMS4xLTEwLjY2Ljk3LTEuOSAyLjUyLTMuNDYgNC40My00LjQzQzcuNjkgMCAxMC41MyAwIDE2LjE5IDB6Ii8+PHBhdGggZmlsbD0iI2ZmZmNmNiIgZD0iTTIzLjM5IDMwLjRhMi4zIDIuMyAwIDAgMC0xLjYuNjdsLTQuMzQgNC4zNS0xLjE1LTEuMTZhMS41MiAxLjUyIDAgMCAwLTIuNTUuNzVsLTEuNjQgNy4zYTEuNSAxLjUgMCAwIDAgLjQgMS40IDEuNSAxLjUgMCAwIDAgMS40LjQxbDcuMjgtMS42NGExLjUzIDEuNTMgMCAwIDAgLjc0LTIuNTdsLTEuMTUtMS4xNSA0LjMzLTQuMzVhMi4zIDIuMyAwIDAgMCAwLTMuMjJsLS4wNi0uMDYtLjA2LS4wNmEyLjMgMi4zIDAgMCAwLTEuNi0uNjZNMzkgMjcuNjhhMS41MiAxLjUyIDAgMCAwLTIuMzMgMS4yOXYxLjYzSDI3LjRhNC4zIDQuMyAwIDAgMS0uNSA0LjcyaDkuNzh2MS42M2MwIDEuMiAxLjMxIDEuOTMgMi4zMyAxLjNsNi4zLTRjLjQ3LS4zLjctLjguNy0xLjMgMC0uNDktLjIzLS45OC0uNy0xLjI4ek0yMy42IDEwLjIyYTEuNSAxLjUgMCAwIDAtMS4yOC43MWwtMy45OCA2LjMyYTEuNTIgMS41MiAwIDAgMCAxLjI4IDIuMzRoMS42M1YyOWE0LjMgNC4zIDAgMCAxIDQuNyAwdi05LjRoMS42M2MxLjIgMCAxLjkyLTEuMzIgMS4yOC0yLjM0bC0zLjk4LTYuMzJhMS41IDEuNSAwIDAgMC0xLjI4LS43Ii8+PC9zdmc+Cg==";

export type TavilyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Tavily, brand colour #1F1E1E. */
export function TavilyLogo({ size = 48, alt = "Tavily", style, ...props }: TavilyLogoProps) {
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

export default TavilyLogo;
