// Weights & Biases logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0zLjM1IC0zLjMyIDE3Mi4yMyAxNzEuNzMiPjx0aXRsZT5XZWlnaHRzICZhbXA7IEJpYXNlczwvdGl0bGU+PHBhdGggZmlsbD0iIzFjOTlmZiIgZD0iTTE3LjI3IDIxLjRjNiAwIDEwLjgtNC44IDEwLjgtMTAuN1MyMy4xNyAwIDE3LjI3IDAgNi40NyA0LjcgNi40NyAxMC43czQuOCAxMC43IDEwLjggMTAuN20zLjggNDguNmM5LjItMi4yIDE1LTExLjMgMTIuOC0yMC41YTE3LjIgMTcuMiAwIDAgMC0yMC42LTEyLjdjLTkuMiAyLjEtMTUgMTEuMy0xMi44IDIwLjQgMi4yIDkuMyAxMS40IDE0LjkgMjAuNiAxMi43em0wIDg1LjJjOS4yLTIuMiAxNS0xMS4zIDEyLjgtMjAuNWExNy4yIDE3LjIgMCAwIDAtMjAuNi0xMi43Yy05LjIgMi4yLTE1IDExLjMtMTIuOCAyMC41IDIuMiA5LjEgMTEuNCAxNC45IDIwLjYgMTIuN202LjgtNTkuMmMwLTYtNC44LTEwLjctMTAuOC0xMC43UzYuMjcgOTAuMSA2LjI3IDk2czQuOCAxMC43IDEwLjggMTAuNyAxMC44LTQuOCAxMC44LTEwLjdtNTUuMS0xLjJjLTkuNCAwLTE3LjIgNy42LTE3LjIgMTcuMXM3LjYgMTcuMSAxNy4yIDE3LjEgMTcuMi03LjYgMTcuMi0xNy4xYTE3LjMgMTcuMyAwIDAgMC0xNy4yLTE3LjFtMCA0OC45Yy02IDAtMTAuOCA0LjgtMTAuOCAxMC43czQuOCAxMC43IDEwLjggMTAuNyAxMC44LTQuOCAxMC44LTEwLjdjLS4yLTYtNS0xMC43LTEwLjgtMTAuN20wLTYzLjhjNiAwIDEwLjgtNC44IDEwLjgtMTAuN3MtNC44LTEwLjctMTAuOC0xMC43LTEwLjggNC44LTEwLjggMTAuNyA0LjggMTAuNyAxMC44IDEwLjdtMS42LTQyLjhjNS44LTEgOS44LTYuNCA4LjgtMTIuMS0xLTUuOC02LjQtOS43LTEyLjItOC43cy05LjggNi40LTguOCAxMi4xYzEgNS44IDYuNCA5LjUgMTIuMiA4LjdtNzYgMjguM2M2LjYtNi42IDYuNi0xNy41IDAtMjQuMXMtMTcuNi02LjYtMjQuMiAwLTYuNiAxNy41IDAgMjQuMWExNi45IDE2LjkgMCAwIDAgMjQuMiAwbS0xMS45LTQ0YzYgMCAxMC44LTQuOCAxMC44LTEwLjdTMTU0LjY3IDAgMTQ4LjY3IDBzLTEwLjggNC44LTEwLjggMTAuNyA0LjggMTAuNyAxMC44IDEwLjdtMCA2NGMtNiAwLTEwLjggNC44LTEwLjggMTAuN3M0LjggMTAuNyAxMC44IDEwLjcgMTAuOC00LjggMTAuOC0xMC43Yy0uMi02LTUtMTAuNy0xMC44LTEwLjdtMCA0Mi42Yy02IDAtMTAuOCA0LjgtMTAuOCAxMC43czQuOCAxMC43IDEwLjggMTAuNyAxMC44LTQuOCAxMC44LTEwLjdjLS4yLTYtNS0xMC43LTEwLjgtMTAuNyIvPjwvc3ZnPgo=";

export type WeightsAndBiasesLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Weights & Biases, brand colour #1C99FF. */
export function WeightsAndBiasesLogo({ size = 48, alt = "Weights & Biases", style, ...props }: WeightsAndBiasesLogoProps) {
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

export default WeightsAndBiasesLogo;
