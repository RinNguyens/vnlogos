// Flickr logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjEuNDcgOC40NyAyNy4wNSAxMi42NyI+PHRpdGxlPkZsaWNrcjwvdGl0bGU+PGNpcmNsZSBjeD0iNy44MTExMSIgY3k9IjE0LjgxMTgiIHI9IjUuODExMTEiIGZpbGw9IiMwOTY3RTciLz48Y2lyY2xlIGN4PSIyMi4xODg5IiBjeT0iMTQuODExMiIgcj0iNS44MTExMSIgZmlsbD0iI0ZGMDA4NCIvPjwvc3ZnPg==";

export type FlickrLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Flickr, brand colour #FF0084. */
export function FlickrLogo({ size = 48, alt = "Flickr", style, ...props }: FlickrLogoProps) {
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

export default FlickrLogo;
