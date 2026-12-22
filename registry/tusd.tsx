// TrueUSD logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MCA0MCI+PHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjMWE1YWZmIiByeD0iMjAiLz48cGF0aCBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMCAxMWg2LjY3QTYuNjcgNi42NyAwIDAgMSAxMCAxNy42N3ptNi42NyA2LjY3QTYuNjcgNi42NyAwIDAgMSAyMy4zMyAxMUgzMHY2LjY3aC02LjY3VjMxaC02LjY2eiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+Cg==";

export type TusdLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** TrueUSD, brand colour #1A5AFF. */
export function TusdLogo({ size = 48, alt = "TrueUSD", style, ...props }: TusdLogoProps) {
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

export default TusdLogo;
