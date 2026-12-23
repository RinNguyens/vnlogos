// Succinct logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iI2ZlMTFjNSIvPjxnIGZpbGw9IiNmZmYiIHN0eWxlPSJkaXNwbGF5OmJsb2NrIj48cGF0aCBkPSJNMTg3LjMgNTN2MzZsLTMxLjEgMThWNzFMMTI1IDg5djM2bC0zMS4yLTE4VjcxbDYyLjQtMzZ6Ii8+PHBhdGggZD0ibTEyNSAxMjUtMzEuMiAxOC0zMS4xLTE4IDMxLjEtMTh6IiBvcGFjaXR5PSIuNCIvPjxwYXRoIGQ9Ik0xNTYuMiAxNDN2MzZsLTYyLjQgMzYtMzEuMS0xOHYtMzZsMzEuMS0xOHYzNmwzMS4yLTE4di0zNnoiLz48cGF0aCBkPSJtMTg3LjMgMTI1LTMxLjEgMTgtMzEuMi0xOCAzMS4yLTE4eiIgb3BhY2l0eT0iLjQiLz48L2c+PC9zdmc+Cg==";

export type SuccinctLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Succinct, brand colour #FE11C5. */
export function SuccinctLogo({ size = 48, alt = "Succinct", style, ...props }: SuccinctLogoProps) {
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

export default SuccinctLogo;
