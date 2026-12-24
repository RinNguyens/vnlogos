// Grammarly logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0zLjgzIC0zLjYyIDE4OC4yNSAxODguMjUiPjx0aXRsZT5HcmFtbWFybHk8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMjdlNmYiIGQ9Ik0wIDkwLjM1QTkwLjM0IDkwLjM0IDAgMCAxIDkwLjM1IDBhOTAuMzQgOTAuMzQgMCAwIDEgOTAuMzUgOTAuMzUgOTAuNCA5MC40IDAgMCAxLTcyLjEzIDg4LjUxIDkxIDkxIDAgMCAxLTE4LjIgMS44M0gweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNTIuODcgODEuNzloLTQwLjcxbC05LjU5IDE2LjZoMzMuNTdjLTUuMjYgMjguOS0zNy4zOCA0OC41Ni02OS40OCAzMS45MmEzOCAzOCAwIDAgMS0xNi4xNi0xNmMtMTguNDctMzUuMTYgNi43Ni03MC41MyA0MC4wNS03MC41M2E0Ni4yIDQ2LjIgMCAwIDEgMzQuNTggMTUuNTRsOC42LTE0LjlhNjIuNiA2Mi42IDAgMCAwLTQ3LjYyLTE3LjA2Yy0zMS40IDIuMTYtNTYuODcgMjguMi01OC40IDU5LjYzYTYyLjk1IDYyLjk1IDAgMCAwIDYyLjgyIDY2YzM1LjcxIDAgNjIuOS0yOC4yMyA2Mi45LTYyLjkxcS0uMDEtNC4yMy0uNTYtOC4zIi8+PC9zdmc+Cg==";

export type GrammarlyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Grammarly, brand colour #027E6F. */
export function GrammarlyLogo({ size = 48, alt = "Grammarly", style, ...props }: GrammarlyLogoProps) {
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

export default GrammarlyLogo;
