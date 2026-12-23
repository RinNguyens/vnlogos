// VeThor logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InZldGhvci1jIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSIjZWVmM2Y3Ii8+PGcgY2xpcC1wYXRoPSJ1cmwoI3ZldGhvci1jKSI+PHBhdGggZmlsbD0iIzYwNDJkZCIgZD0iTTExMC45IDU3LjRhMjAgMjAgMCAwIDAtMTUuNCAxMy40IDI3MTcgMjcxNyAwIDAgMC0xMy45IDUyLjVjLjEuMSAxMS45LjIgMzMgLjIgMjAuNyAwIDMyLjcuMSAzMi42LjNsLTEwIDEwLjhMMTIxIDE1MmMtNiA2LjQtNi45IDcuMi02LjkgNi43bDQuMi0xNmMyLjMtOC42IDQuMi0xNS44IDQuMS0xNS45IDAgMC0zLjgtLjItOC41LS4yaC04LjNsLS4yLjZjLS4yLjMtMSAzLjEtMS44IDYuMkw5NiAxNjEuNmExMTkyIDExOTIgMCAwIDAtMTAuMiAzOC43YzAgLjQuNC40IDYuMi40aDYuMmwuNy0uOCA0My43LTQ2LjcgNDIuOS00Ni4ycS4xLS4zLTQxLS4yYy0zNS4xIDAtNDEtLjEtNDEuMi0uNC0uMS0uNSA3LjktMzAuMyA4LjQtMzEuMSAxLTEuNSAxLTEuNSAxMS0xLjVsOS4xLjEtMy43IDE0LjVhMjc2IDI3NiAwIDAgMC0zLjcgMTQuNWMwIC4zIDEuOS4zIDguNS4zaDguNGwzLjMtMTIuNiA4LjctMzIuOHYtLjdIMTMzYy0xNiAwLTIwLjcgMC0yMi4xLjMiLz48L2c+PC9zdmc+Cg==";

export type VethorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** VeThor, brand colour #6042DD. */
export function VethorLogo({ size = 48, alt = "VeThor", style, ...props }: VethorLogoProps) {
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

export default VethorLogo;
