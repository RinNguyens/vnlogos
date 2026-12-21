// Google Fonts logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOTIgMTkyIj48dGl0bGU+R29vZ2xlIEZvbnRzPC90aXRsZT48cGF0aCBmaWxsPSJub25lIiBkPSJNMCAwaDE5MnYxOTJIMHoiLz48cGF0aCBmaWxsPSIjZmJiYzA0IiBkPSJNOTUuMyAzNiA5MiAzMiA4IDE2MGg1OGwyNi4xLTM5LjcgMy4yLTcuMXoiLz48cGF0aCBmaWxsPSIjMWE3M2U4IiBkPSJNOTIgMzJoNTJ2MTI4SDkyeiIvPjxjaXJjbGUgY3g9IjM2IiBjeT0iNTYiIHI9IjI0IiBmaWxsPSIjZWE0MzM1Ii8+PHBhdGggZmlsbD0iIzBkNjUyZCIgZD0ibTE0OCAxMjQtNCAzNmEzNiAzNiAwIDAgMSAwLTcyeiIvPjxwYXRoIGZpbGw9IiMxNzRlYTYiIGQ9Ik0xMTYgNjBhMjggMjggMCAwIDEgMjgtMjhsNSAyOC01IDI4YTI4IDI4IDAgMCAxLTI4LTI4Ii8+PHBhdGggZmlsbD0iIzFhNzNlOCIgZD0iTTE0NCAzMmEyOCAyOCAwIDAgMSAwIDU2Ii8+PHBhdGggZmlsbD0iIzM0YTg1MyIgZD0iTTE0NCA4OGEzNiAzNiAwIDAgMSAwIDcyIi8+PC9zdmc+Cg==";

export type GoogleFontsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Google Fonts, brand colour #1A73E8. */
export function GoogleFontsLogo({ size = 48, alt = "Google Fonts", style, ...props }: GoogleFontsLogoProps) {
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

export default GoogleFontsLogo;
