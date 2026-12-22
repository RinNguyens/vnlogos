// MemeCore logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAzMjAgMzIwIj48cGF0aCBmaWxsPSIjMzcxZDcwIiBkPSJNMjcxLjQgOTUuMVY3Ni42SDI1M1Y1OGgtMzcuMnYxOC42aC0zNy4xVjU4aC0zNy4ydjE4LjZoLTM3LjFWNThINjd2MTguNkg0OC42Vjk1SDMwdjE2Ny4yaDI2MFY5NXoiLz48cGF0aCBmaWxsPSIjY2JiYmZiIiBkPSJNMjUyLjkgOTUuMVY3Ni42aC0xOC42Vjk1aC0xOC42djE4LjZoLTE4LjZWOTUuMWgtMTguNVY3Ni42SDE2MFY5NWgtMTguNnYxOC42SDEyM1Y5NS4xaC0xOC42Vjc2LjZIODUuN1Y5NUg2Ny4xdjE0OC42aDIwNC4zVjk1LjF6Ii8+PHBhdGggZmlsbD0iIzlmN2FmOCIgZD0iTTg1LjcgMTEzLjd2MTExLjRoMTY3LjF2LTEzMGgtMTguNXYxOC42aC0xOC42djE4LjZoLTE4LjZ2LTE4LjZoLTE4LjVWOTUuMUgxNjB2MTguNmgtMTguNnYxOC42aC0xOC42di0xOC42aC0xOC41Vjk1LjFIODUuN3oiLz48cGF0aCBmaWxsPSIjMzcxZDcwIiBkPSJNMTYwIDIwNi42aDM3VjE4OGgtMzd2LTE4LjZoMzdWMTUxaC01NS43djU1Ljd6Ii8+PC9zdmc+Cg==";

export type MemecoreLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** MemeCore, brand colour #371D70. */
export function MemecoreLogo({ size = 48, alt = "MemeCore", style, ...props }: MemecoreLogoProps) {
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

export default MemecoreLogo;
