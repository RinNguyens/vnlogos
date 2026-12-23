// Biconomy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNODkuNSA1Ni43YTE2IDE2IDAgMCAwLTkuNiA3LjhjLTEuOCAzLjQtMS43LTEuNC0xLjcgNjAuNCAwIDMwLjguMSA1NiAuMiA1Ni4xLjMuNCA1Ny45LjMgNjAuNC0uMWEzOSAzOSAwIDAgMCAxMy45LTcyLjRjLTMtMS44LTIuOC0xLjYtMi40LTIuMnEuMy0uNi0uMy0uNXQtMy4xIDIuNGEyOSAyOSAwIDAgMS0xNC44IDguM2wtMyAuOC05LjEuMmgtOS4ybC0uMS0yNC4zVjY4LjlsLS43LTEuN2MtMS44LTUtOC4xLTExLjYtMTAuNC0xMC43cS0uNy4zLTEuNiAwYTI3IDI3IDAgMCAwLTguNS4yIi8+PHBhdGggZmlsbD0iI2VhNDMwMCIgZD0iTTk5LjcgNTYuNHEtMS4zLjIgMS4zIDEuNWExNyAxNyAwIDAgMSA3LjggOS40bC41IDEuNi4yIDI0LjdjLjEgMjEuNi4yIDI0LjcuNSAyNWgxOS4xbDMtLjhhMzAgMzAgMCAwIDAgMTQuOS04LjRsMi42LTIuNGMuOC0uMyA0LTYuNSA1LjEtOS43IDMuOC0xMS42LjgtMjMuNi04LTMyLjItNS00LjgtOS41LTcuMi0xNi4zLTguNWE0NTAgNDUwIDAgMCAwLTMwLjctLjIiLz48L3N2Zz4K";

export type BiconomyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Biconomy, brand colour #000000. */
export function BiconomyLogo({ size = 48, alt = "Biconomy", style, ...props }: BiconomyLogoProps) {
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

export default BiconomyLogo;
