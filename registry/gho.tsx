// GHO logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzI4ZDM1OCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMTguOCAyNS44YTk3IDk3IDAgMCAwLTc0IDQzLjUgMTAwIDEwMCAwIDAgMC0xMC43IDg3LjYgOTcgOTcgMCAwIDAgOTEgNjUuMiA3OCA3OCAwIDAgMCA2OC41LTM1LjhjMi0yLjkgMi4xLTMgMi43LTMgMSAwIC45LTEuOCAxIDIxLjIgMCAyMC42IDAgMjAuNi4zIDIxIC43LjYgMS4zLjQgNC0xLjggNS0zLjggOC02LjYgMTIuNS0xMS4yIDUtNSA2LjktNy4zIDcuMi04LjZ2LTM0YzAtMzMuNSAwLTMzLjUtLjItMzMuOS0uNy0uOS40LS44LTEyLjgtLjhhNjUgNjUgMCAwIDAtMTIuMi4yYy0uNy40LTEgLjgtMS42IDRhNzAuNSA3MC41IDAgMCAxLTg0IDU0LjhBNzEgNzEgMCAwIDEgNjIuNiAxNjBhNzQgNzQgMCAwIDEtNC4zLTYzLjYgNzEgNzEgMCAwIDEgMzQuOC0zNy42IDczIDczIDAgMCAxIDcwLjEgMy42IDcxIDcxIDAgMCAxIDMxIDQyYy44IDMgMSAzLjYgMS43IDRzLjYuMyAxMi4yLjNjMTMgMCAxMi4yIDAgMTIuNi0uOS43LTEuMy0xLjUtMTAuNy00LjMtMTguMmE5OSA5OSAwIDAgMC03OS44LTYzLjRjLTMuNi0uNC0xMy44LS43LTE3LjktLjRtMzAuNCA2Mi42YTIwLjMgMjAuMyAwIDEgMCAyLjkgNDAuNSAyMC4zIDIwLjMgMCAwIDAtMi45LTQwLjVtLTUzLjEuMnEtOC43IDEuNi0xMy40IDguNkEyMC4zIDIwLjMgMCAxIDAgOTYgODguNiIvPjwvc3ZnPgo=";

export type GhoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** GHO, brand colour #28D358. */
export function GhoLogo({ size = 48, alt = "GHO", style, ...props }: GhoLogoProps) {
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

export default GhoLogo;
