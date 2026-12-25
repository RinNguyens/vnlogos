// Alchemy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0xLjIgLTEuNSA3NyA3NyI+PHRpdGxlPkFsY2hlbXk8L3RpdGxlPjxwYXRoIGZpbGw9IiMzNjNmZjkiIGQ9Ik03NC4zIDM3YTM3IDM3IDAgMSAxLTc0IDAgMzcgMzcgMCAwIDEgNzQgMCIvPjxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjkiIGQ9Ik01MSAzOC4yIDM4IDE2bC0uNy0uNC0uNi40LTQgNi43YTEgMSAwIDAgMCAwIDEuNGw4LjYgMTQuNWEyIDIgMCAwIDAgMS4yLjdoNy45bC42LS4zek0xNi43IDQ5LjlsMTMtMjIuMy43LS4zLjYuMyA0IDYuN2ExIDEgMCAwIDEgMCAxLjRsLTguNiAxNC41YTEgMSAwIDAgMS0xLjIuN2gtNy45bC0uNi0uM3pNMzEgNTFoMjYuM2wuNi0uNHYtLjdsLTQtNi43YTIgMiAwIDAgMC0xLjItLjdoLTE3YTIgMiAwIDAgMC0xLjQuN2wtMy45IDYuN2ExIDEgMCAwIDAgLjMgMXoiLz48L3N2Zz4K";

export type AlchemyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Alchemy, brand colour #363FF9. */
export function AlchemyLogo({ size = 48, alt = "Alchemy", style, ...props }: AlchemyLogoProps) {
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

export default AlchemyLogo;
