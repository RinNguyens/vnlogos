// Rain logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTEwIiBmaWxsPSIjZTVmZTAwIi8+PHBhdGggZD0iTTUyIDI1LjFjLTIuNy40LTQuMiAxLjMtOS4xIDUuOGwtNCAzLjZhMjYgMjYgMCAwIDAtOC42IDExYy0uNCAxLjMtLjQgMTggMCAxOS4ycTEgMy44IDQuNC4ybDIuOC0zLjdBOTYgOTYgMCAwIDEgNjIuMyAzOWM0LTIuNyA1LjItMy40IDEzLjctNy42IDcuMS0zLjUgOC4yLTUuMiA0LTYuMS0xLS4yLTI2LjMtLjQtMjcuOS0uMm0xMTYgMHEtOS42LjkgMi44IDYuMmE0OSA0OSAwIDAgMSA3LjggNHE1LjIgMi45IDExLjMgNy44bDUuMiA0YzQuMyAzLjUgNy43IDcgMTMuOSAxNC43bDUuMyA3LjFxNC40IDYuNCA1LjQgMS42Yy40LTEuNS40LTIzLjcgMC0yNS4xcS0xLTQuNy0xMC40LTEyLjVsLTQuMy0zLjdjLTIuOS0yLjYtNC4xLTMuNC02LTQtLjktLjItMjguNS0uMy0zMSAwbS00NS42IDcuMnEtLjkuNS0xLjggMy41bC0xLjUgNC40LTEuNiA0LjdhMjAgMjAgMCAwIDEtMi4xIDUuM2wtMi4xIDMuOGE3MyA3MyAwIDAgMS0yMC4xIDIyLjUgMTIzIDEyMyAwIDAgMS0yNC4yIDE0bC03LjcgMy45LTguMSA0YTcwIDcwIDAgMCAwLTEyIDYuNyAyNiAyNiAwIDAgMC05LjQgMTAuNiAyOSAyOSAwIDAgMCAuNSAxNy4xIDQwIDQwIDAgMCAwIDE0LjkgMTYuNSA1MSA1MSAwIDAgMCAxNi40IDcuOCAzNiAzNiAwIDAgMCA5LjUgMy4xYzMuNi43IDUgMSA3LjUgMS44IDMuOCAxLjIgNS4zIDEuNCA5LjggMS44bDYgLjUgNi4yLjVhMTU1IDE1NSAwIDAgMCA0MC42IDBjMS41IDAgNC0uMyA1LjQtLjRhNjggNjggMCAwIDAgMTYuOS0yLjVjMy43LTEgNC0xLjIgNy4yLTEuNyAzLjctLjYgNS0xIDgtMi4zbDMuNy0xLjNjMS43LS42IDMuMi0xLjMgNS43LTIuNmw0LjgtMi40YzQuNC0yIDctNCAxMS4xLTggNi45LTcgOS40LTEyLjIgOS40LTE5LjkgMC04LTIuNC0xMi4zLTEwLjItMTguNGE2NSA2NSAwIDAgMC0xNS4zLTkgMzkgMzkgMCAwIDAtNi0yLjZjLTEuMS0uNS0zLTEuMy00LjItMmwtOC00LTYuNy0zLjYtMy40LTJBNjYgNjYgMCAwIDEgMTQ2IDcwLjZhNzIgNzIgMCAwIDEtMTIuNy0xNS4yIDUwIDUwIDAgMCAxLTYtMTMuOGwtMS41LTQuNWMtMS4zLTQuNy0yLTUuOC0zLjQtNC44Ii8+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMDYuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTVmZTAwIiBzdHJva2Utd2lkdGg9IjciLz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjExNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjE2Ii8+PC9zdmc+Cg==";

export type RainTokenLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Rain, brand colour #E5FE00. */
export function RainTokenLogo({ size = 48, alt = "Rain", style, ...props }: RainTokenLogoProps) {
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

export default RainTokenLogo;
