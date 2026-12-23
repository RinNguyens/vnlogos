// Taiko logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iI2U4MTg5OSIvPjxwYXRoIGZpbGw9IiNmYWZhZmEiIGQ9Ik0xOTYuMSAxNTcuNyAxNzAuNyAxMjNjLTIuOC0zLjctNi45LTYtMTEuMi02LjVhMy4yIDMuMiAwIDAgMS0yLjYtNC40IDE2IDE2IDAgMCAwIDAtMTNMMTM5LjcgNjBhMTYgMTYgMCAwIDAtMjkuNCAwTDkzLjEgOTkuM2ExNiAxNiAwIDAgMCAwIDEzcS42IDEuMy0uMiAyLjgtLjggMS4zLTIuMyAxLjVjLTQuNC41LTguNSAyLjgtMTEuMyA2LjVMNTQgMTU3LjdBMTYgMTYgMCAwIDAgNjguNiAxODNsNDIuNi00LjdjNC43LS41IDguNy0zIDExLjMtNi41YTMuMiAzLjIgMCAwIDEgNSAwYzIuNyAzLjUgNi43IDYgMTEuMyA2LjVsNDIuNiA0LjdhMTYgMTYgMCAwIDAgMTQuNy0yNS40bS05MS45LTUzLjUgMTcuMy0zOS40YTMuOSAzLjkgMCAwIDEgNyAwbDE3LjMgMzkuNGE0IDQgMCAwIDEtMy43IDUuNkgxMDhhNCA0IDAgMCAxLTMuNy01LjZtOC45IDU5LjlhNCA0IDAgMCAxLTMuMiAyLjJMNjcuMyAxNzFxLTIuNS4yLTMuOC0xLjljLS44LTEuMy0uNy0zIC4yLTQuMmwyNS41LTM0LjZhNCA0IDAgMCAxIDYuNy40bDE3IDI5LjVhNCA0IDAgMCAxIC4yIDRtMTUuNC0xMy40YTQgNCAwIDAgMS03IDBsLTEzLTIyLjZhNCA0IDAgMCAxIDMuNS02bDI2LjEtLjFhNCA0IDAgMCAxIDMuNSA2em01OCAxOC40YTQgNCAwIDAgMS0zLjcgMmwtNDIuNy00LjhhNCA0IDAgMCAxLTMtNmwxNy0yOS42YTQgNCAwIDAgMSA2LjgtLjRsMjUuNCAzNC42YzEgMS4yIDEgMi45LjMgNC4yIi8+PC9zdmc+Cg==";

export type TaikoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Taiko, brand colour #E81899. */
export function TaikoLogo({ size = 48, alt = "Taiko", style, ...props }: TaikoLogoProps) {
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

export default TaikoLogo;
