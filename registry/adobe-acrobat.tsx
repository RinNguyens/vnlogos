// Adobe Acrobat logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MCAzOSI+PHRpdGxlPkFkb2JlIEFjcm9iYXQ8L3RpdGxlPjxwYXRoIGZpbGw9IiNiMzBiMDAiIGQ9Ik03LjEgMGgyNS44QTcuMSA3LjEgMCAwIDEgNDAgNy4xdjI0LjhhNy4xIDcuMSAwIDAgMS03LjEgNy4xSDcuMUE3LjEgNy4xIDAgMCAxIDAgMzEuOVY3LjFBNyA3IDAgMCAxIDcuMSAwIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTMxLjk3IDIyLjU0Yy0xLjg3LTEuOTktNi45OC0xLjEyLTguMjMtMWEyOCAyOCAwIDAgMS0zLjQ5LTQuNDYgMTkgMTkgMCAwIDAgMS4xMi01Ljk1YzAtMS44Ni0uNzUtMy43Mi0yLjc1LTMuNzJhMiAyIDAgMCAwLTEuNzQuOTljLS44NyAxLjQ5LS41IDQuNDYuODcgNy41NmE0OSA0OSAwIDAgMS0zLjQ5IDguMTljLTIgLjc0LTYuMzYgMi43My02LjczIDQuOTZhMS44IDEuOCAwIDAgMCAuNjIgMS43NCAyLjMgMi4zIDAgMCAwIDEuNzUuNjJjMi42MiAwIDUuMjMtMy42IDcuMS02LjgyYTQxIDQxIDAgMCAxIDYuMjQtMS42MiA5LjggOS44IDAgMCAwIDYuNDkgMi44NmMxLjc0IDAgMi4zNi0uNzUgMi42MS0xLjM3YTEuNyAxLjcgMCAwIDAtLjM3LTEuOThtLTEuNzUgMS4yNGMtLjEyLjUtLjc0IDEtMS44Ny43NGE5IDkgMCAwIDEtMy42MS0xLjg2IDE3IDE3IDAgMCAxIDQuNDktLjEyIDEuMTMgMS4xMyAwIDAgMSAxIDEuMjRNMTguMTMgOC44OWEuNy43IDAgMCAxIC42My0uMzdjLjYyIDAgLjc1Ljc1Ljc1IDEuMzdhMTggMTggMCAwIDEtLjg4IDQuNDZjLS45OS0yLjczLS44Ni00LjcxLS41LTUuNDZNMTggMjIuOTFhMzAgMzAgMCAwIDAgMS42My0zLjk3IDIzIDIzIDAgMCAwIDIuMjQgMi45OCAxOCAxOCAwIDAgMC0zLjg3Ljk5bS00LjIzIDIuODVjLTEuNzUgMi43My0zLjM3IDQuNDYtNC4zNyA0LjQ2YTEgMSAwIDAgMS0uNS0uMTIuOC44IDAgMCAxLS4xMi0uNzRjLjEyLTEgMi4xMi0yLjM1IDQuOTktMy42Ii8+PC9zdmc+Cg==";

export type AdobeAcrobatLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Adobe Acrobat, brand colour #B30B00. */
export function AdobeAcrobatLogo({ size = 48, alt = "Adobe Acrobat", style, ...props }: AdobeAcrobatLogoProps) {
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

export default AdobeAcrobatLogo;
