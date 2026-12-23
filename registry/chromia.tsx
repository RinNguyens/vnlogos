// Chromia logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMWYxYTIzIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZiMGMyIiBkPSJNMTI0IDYzLjNxLS4xLjItMS42LjJhNjQgNjQgMCAwIDAtNTAuNyAzMSA2Mi43IDYyLjcgMCAxIDAgMTE1IDQ2LjhjLS4yLS4yLTYtLjMtMTYuNC0uM0gxNTRsLTEuNyAyLjZhMzEuNiAzMS42IDAgMSAxIC44LTMzLjVsLjggMS4zaDE2LjNjMTQuNy4xIDE2LjMgMCAxNi41LS4zYTYyIDYyIDAgMCAwLTEwLjgtMjMuNXEuNS0xLjItMi40LjhhMzEuMyAzMS4zIDAgMCAxLTQyLjUtNi43IDMyIDMyIDAgMCAxLTUuNy0xNi4ycTAtMS4zLS41LTItLjYtLjktLjgtLjIiLz48cGF0aCBmaWxsPSIjY2I4ZWU5IiBkPSJNMTUwIDMyLjRhMzEuNSAzMS41IDAgMCAwLTI1LjcgMjguNWMtLjMgMy42LS40IDMuNiAzLjQgMy42IDE3LjEgMCAzNC4yIDguMyA0Ni4yIDIyLjRsMS4zIDEuNSAyLjYtMi43YTMwIDMwIDAgMCAwIDkuMy0yMi4yIDMxLjQgMzEuNCAwIDAgMC0zNy0zMS4xIi8+PHBhdGggZmlsbD0iI2NiNjViNyIgZD0iTTEyNC4yIDY1YTMxLjYgMzEuNiAwIDAgMCA1MS41IDIyLjkgNjIgNjIgMCAwIDAtNDgtMjQuNGMtMS43IDAtMy0uMS0zLS4ycS0uOC0xLS41IDEuNiIvPjwvc3ZnPgo=";

export type ChromiaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Chromia, brand colour #FFB0C2. */
export function ChromiaLogo({ size = 48, alt = "Chromia", style, ...props }: ChromiaLogoProps) {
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

export default ChromiaLogo;
