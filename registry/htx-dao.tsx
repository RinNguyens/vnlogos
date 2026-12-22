// HTX DAO logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjxwYXRoIGZpbGw9IiNmOTI2MjYiIGQ9Ik0xMjEgNDguNGMtLjUuNS0uNiAxLS43IDQuM2E4OSA4OSAwIDAgMS0xLjQgMTEuNyA3MyA3MyAwIDAgMS0xOS40IDM4bC03LjIgNy44YTQ4IDQ4IDAgMCAwLTQuNyA1LjMgNzkgNzkgMCAwIDAtOCAxMiA1MS4zIDUxLjMgMCAwIDAgMzQgNzMuM3ExLjYgMCAxLjctMS41YzAtLjYtLjQtMS4zLTEuNS0zLjMtMy41LTYtNi41LTEzLjEtOC0xOC42YTM4IDM4IDAgMCAxIDMuNC0yOS4yIDEyNiAxMjYgMCAwIDEgMTQuNy0yMS4zIDEyMSAxMjEgMCAwIDAgMTIuMi0xNy42IDQ3IDQ3IDAgMCAwIDMuNy0xMC41IDU3IDU3IDAgMCAwLTEtMTkuM2MtLjgtNC4zLTQtMTMuMi02LjItMTcuNC0yLjYtNS01LjctOS42LTguNC0xMi4zLTEuNi0xLjctMi40LTItMy4yLTEuNCIvPjxwYXRoIGZpbGw9IiMyNWE5ZjAiIGQ9Ik0xNTQuMyAxMTFxLS4zLjMtLjcgMS4zYTk4IDk4IDAgMCAxLTEyLjMgMjMuM2MtNC4yIDYuMi01IDcuNi03LjYgMTIuM2E0OSA0OSAwIDAgMC03LjYgMjguNSAyNSAyNSAwIDAgMCAxIDYgNDMgNDMgMCAwIDAgOS40IDE2YzIuOCAzLjIgMy40IDMuMyA2IC43YTE4IDE4IDAgMCAxIDUuNi00LjFxNy0zLjYgMTIuNy05LjZhNDcgNDcgMCAwIDAgMTQtMzUuNSA1NSA1NSAwIDAgMC0xOC4zLTM5cS0xLjQtLjktMi4yIDAiLz48L3N2Zz4K";

export type HtxDaoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** HTX DAO, brand colour #000000. */
export function HtxDaoLogo({ size = 48, alt = "HTX DAO", style, ...props }: HtxDaoLogoProps) {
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

export default HtxDaoLogo;
