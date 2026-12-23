// ETHGas logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImV0aGdhcy1jIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSIjMDVhMmMyIi8+PGcgY2xpcC1wYXRoPSJ1cmwoI2V0aGdhcy1jKSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTEyOS4zIDQwLjktOC4zIDQuOGEzNiAzNiAwIDAgMC01IDMuMmwtMSAxdjE1NmwuNi44Yy44IDEgOC42IDUuNiA5LjQgNS42YTU1IDU1IDAgMCAwIDkuNC01LjVsLjYtLjZ2LTgzLjdjMC02NC43IDAtODMuNy0uMy04NC0uNS0uNS0xLS4zLTUuNCAyLjRNODkgNjguMmMtLjMuNC0uMyA1LS4zIDYxLjcgMCA2MSAwIDYxLjQuNiA2MS44bDMuMyAyLjIgMTQgOCAxIC42LjUtLjUuNS0uNVY3OS4zbC0uNy0uNi0yLjgtMkw5MSA2OC41Yy0xLjMtLjktMS4zLS45LTEuOC0uM202OC41IDEuMS0xMS44IDcuNS0zLjggMi42Yy0uNyAxLS44IDEyMi40IDAgMTIyLjguNS4zLjMuNCA0LjgtMi4ybDQtMi4zYTg5IDg5IDAgMCAwIDEwLTYuMWMuNy0xIC44LTEyMi43IDAtMTIzLjQtLjYtLjYtLjQtLjctMy4yIDEuMW0yNi4yIDM2LTEwLjggNi4yYTI5IDI5IDAgMCAwLTQuMyAyLjhsLTEgLjkuMSAzNS44YzAgMzQgLjEgMzUuOC41IDM2LjFxLjMuMyAxLjMtLjJjMS41LTEgNi41LTMuOCAxMS4zLTYuNiA2LTMuNSA2LTMuNCA2LjMtNC4yLjItLjQuMy05LjguMy0zNiAwLTM0LjEgMC0zNS41LS40LTM2LS43LS41LS4zLS42LTMuMyAxLjJtLTEyMS0xYy0uMi4yLS4zIDguNi0uMyAzNlYxNzZsLjcuN2EzMyAzMyAwIDAgMCA0LjUgM2wxMyA3LjNxLjUuNCAxIC4xYy40LS4zLjQtMi4zLjUtMzYgMC0zNS43IDAtMzUuOC0uNS0zNi40LS4yLS40LTEuNS0xLjItMi44LTJsLTUuMi0zYy0xMC44LTYuMi0xMC4zLTYtMTAuOS01LjQiLz48L2c+PC9zdmc+Cg==";

export type EthgasLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** ETHGas, brand colour #05A2C2. */
export function EthgasLogo({ size = 48, alt = "ETHGas", style, ...props }: EthgasLogoProps) {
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

export default EthgasLogo;
