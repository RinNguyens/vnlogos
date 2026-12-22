// Ethereum Classic logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjQ5IDIgMTUwIDI0NSI+PHBhdGggZmlsbD0iIzNjYmEzYyIgZD0iTTEyNSAyIDQ5IDExM2w3Ni0zOVoiLz48cGF0aCBmaWxsPSIjMGM4NDEyIiBkPSJNMTI1IDJ2NzJsNzQgMzlaIi8+PHBhdGggZmlsbD0iIzNjYmEzYyIgZD0ibTEyNSA4Ni03MyAzOSA3MyA1WiIvPjxwYXRoIGZpbGw9IiMwYzg0MTIiIGQ9Ik0xMjUgODZ2NDRsNzMtNVoiLz48cGF0aCBmaWxsPSIjMTY2ODE2IiBkPSJtNTIgMTI1IDczIDV2MzNaIi8+PHBhdGggZmlsbD0iIzAzNGMwMyIgZD0ibTEyNSAxMzAgNzMtNS03MyAzOFoiLz48cGF0aCBmaWxsPSIjM2NiYTNjIiBkPSJtNDkgMTM1IDc2IDQwdjcyWiIvPjxwYXRoIGZpbGw9IiMwYzg0MTIiIGQ9Im0xOTkgMTM1LTc0IDQwdjcyWiIvPjwvc3ZnPgo=";

export type EthereumClassicLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Ethereum Classic, brand colour #3CBA3C. */
export function EthereumClassicLogo({ size = 48, alt = "Ethereum Classic", style, ...props }: EthereumClassicLogoProps) {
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

export default EthereumClassicLogo;
