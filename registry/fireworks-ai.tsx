// Fireworks AI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjY1IC0wLjY1IDMzLjMgMzMuMyI+PHRpdGxlPkZpcmV3b3JrcyBBSTwvdGl0bGU+PHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiBmaWxsPSIjZjlmN2Y1IiByeD0iNyIvPjxwYXRoIGZpbGw9IiMyODAwMTYiIGQ9Ik0yNy44IDE5LjUyYy0uOTUuMTMtNy45MS43OC03LjkxLjc4czUuNDYtNC41IDYuMTYtNS4wNGwtMS0yLjQtNS44IDUuOGMtMS44IDEuOC0xLjIgMy4yNiAxLjM0IDMuMjZoOC4yMXpNNi45NiAxMi44NmwtMSAyLjRjLjcuNTMgNi4xNiA1LjA0IDYuMTYgNS4wNHMtNi45Ni0uNjUtNy45Mi0uNzhsLS45OSAyLjRoOC4yMWMyLjUzIDAgMy4xNC0xLjQ3IDEuMzUtMy4yNnptMTMuOTUtMi43OC0zLjE0IDcuNTljLS45NyAyLjM0LTIuNTUgMi4zNC0zLjUyIDBsLTMuMTQtNy41OWgyLjZjLjIyLjg1IDIuMyA3LjYyIDIuMyA3LjYyczIuMDUtNi42OCAyLjMtNy42MnoiLz48L3N2Zz4K";

export type FireworksAiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Fireworks AI, brand colour #280016. */
export function FireworksAiLogo({ size = 48, alt = "Fireworks AI", style, ...props }: FireworksAiLogoProps) {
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

export default FireworksAiLogo;
