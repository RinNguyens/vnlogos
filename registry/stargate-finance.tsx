// Stargate Finance logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMy4zMjUgMzMuMzIzIj48cGF0aCBmaWxsPSIjOTk5IiBkPSJtMTkuOTY4IDEuMzI2Ljg4NyAyLjA3N2ExNy4yIDE3LjIgMCAwIDAgOS4wNjcgOS4wNjdsMi4wNzcuODg3YTMuNiAzLjYgMCAwIDEgMS4zMjYuOTZDMzIuMjkxIDYuOSAyNi40MjUgMS4wMzQgMTkuMDA4IDBjLjM5NS4zNC43MjguNzgyLjk2IDEuMzI2TTEuMzI2IDEzLjM1N2wyLjA3Ny0uODg3YTE3LjIgMTcuMiAwIDAgMCA5LjA2OC05LjA2N2wuODg2LTIuMDc3QTMuNiAzLjYgMCAwIDEgMTQuMzE3IDBDNi45IDEuMDM0IDEuMDM0IDYuOSAwIDE0LjMxN2MuMzQtLjM5Ni43ODItLjcyOCAxLjMyNi0uOTZNMzIgMTkuOTY1bC0yLjA3OC44ODdhMTcuMiAxNy4yIDAgMCAwLTkuMDY3IDkuMDY4bC0uODg3IDIuMDc2YTMuNiAzLjYgMCAwIDEtLjk2IDEuMzI3YzcuNDE3LTEuMDM1IDEzLjI4My02LjkwMSAxNC4zMTctMTQuMzE4LS4zNC4zOTYtLjc4Mi43MjgtMS4zMjYuOTZNMTMuMzU3IDMxLjk5N2wtLjg4Ni0yLjA3N2ExNy4yIDE3LjIgMCAwIDAtOS4wNjgtOS4wNjhsLTIuMDc3LS44ODdBMy42IDMuNiAwIDAgMSAwIDE5LjAwNWMxLjAzNCA3LjQxNyA2LjkgMTMuMjg0IDE0LjMxNyAxNC4zMThhMy42IDMuNiAwIDAgMS0uOTYtMS4zMjYiLz48cGF0aCBkPSJtOS4xMDMgMTUuMDMzIDEuMDIzLS40MzdhOC40OCA4LjQ4IDAgMCAwIDQuNDY5LTQuNDY4bC40MzYtMS4wMjNjLjYxMi0xLjQzNCAyLjY0NS0xLjQzNCAzLjI1NyAwbC40MzYgMS4wMjNhOC40OCA4LjQ4IDAgMCAwIDQuNDY5IDQuNDY4bDEuMDI0LjQzN2MxLjQzMy42MTIgMS40MzMgMi42NDQgMCAzLjI1NmwtMS4wMjQuNDM3YTguNDggOC40OCAwIDAgMC00LjQ2OSA0LjQ2OWwtLjQzNiAxLjAyM2MtLjYxMiAxLjQzMy0yLjY0NSAxLjQzMy0zLjI1NyAwbC0uNDM2LTEuMDIzYTguNDggOC40OCAwIDAgMC00LjQ2OS00LjQ2OWwtMS4wMjMtLjQzN2MtMS40MzQtLjYxMi0xLjQzNC0yLjY0NCAwLTMuMjU2Ii8+PC9zdmc+Cg==";

export type StargateFinanceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Stargate Finance, brand colour #999999. */
export function StargateFinanceLogo({ size = 48, alt = "Stargate Finance", style, ...props }: StargateFinanceLogoProps) {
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

export default StargateFinanceLogo;
