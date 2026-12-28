// Jumper.Exchange logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCI+PGNpcmNsZSBjeD0iMjQiIGN5PSIyNCIgcj0iMjQiIGZpbGw9IiNmNmYwZmYiLz48cGF0aCBmaWxsPSIjODcwMGI4IiBkPSJtMjEgMTguMyA0LjktNC44LTEuMi0xLjJxLTMuNi0zLjYtNy4yIDBsLTEuMiAxLjJ6Ii8+PHBhdGggZmlsbD0iIzMxMDA3YSIgZD0iTTI1LjkgMjUuNCAxNi4zIDM1bDEuMiAxLjJjMS4yIDEuMSA0LjggMi4zIDcuMiAwbDkuNS05LjZhMy42IDMuNiAwIDAgMCAwLTQuOGwtNi02LTQuNyA0LjggMi40IDIuNGMuNi42LjUgMS45IDAgMi40Ii8+PC9zdmc+Cg==";

export type JumperExchangeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Jumper.Exchange, brand colour #31007A. */
export function JumperExchangeLogo({ size = 48, alt = "Jumper.Exchange", style, ...props }: JumperExchangeLogoProps) {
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

export default JumperExchangeLogo;
