// Strata logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA2NCA2NCI+PHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiBmaWxsPSIjMmM2ZWZmIiByeD0iMTQiLz48cGF0aCBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik00Ni4zIDI2LjhjMCAxOC4zIDAgMTguMi0xNy4yIDI0LjFsLTEwLjkgMy43di0xMGwxOC02LjJ2LTguMXptMC04LjEtMTggNi4ydjhsLTEwLjEgMy42YzAtMTguMyAwLTE4LjIgMTcuMi0yNC4xbDEwLjktMy44eiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+Cg==";

export type StrataLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Strata, brand colour #2C6EFF. */
export function StrataLogo({ size = 48, alt = "Strata", style, ...props }: StrataLogoProps) {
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

export default StrataLogo;
