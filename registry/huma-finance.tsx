// Huma Finance logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Imh1bWEtZmluYW5jZS1nMCIgeDE9IjgwIiB4Mj0iMjE0LjYiIHkxPSI0Ni4yIiB5Mj0iMTIzLjkiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNkMjU0ZDEiLz48c3RvcCBvZmZzZXQ9Ii4yIiBzdG9wLWNvbG9yPSIjYzU0ZmUyIi8+PHN0b3Agb2Zmc2V0PSIuNCIgc3RvcC1jb2xvcj0iI2JjNGFmMSIvPjxzdG9wIG9mZnNldD0iLjYiIHN0b3AtY29sb3I9IiNiOTQ5ZjYiLz48c3RvcCBvZmZzZXQ9Ii44IiBzdG9wLWNvbG9yPSIjYzg1MGRlIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZDI1NGQwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZD0iTTAgMGgyNTB2MjUwSDB6Ii8+PHBhdGggZmlsbD0idXJsKCNodW1hLWZpbmFuY2UtZzApIiBkPSJtMTIwIDQ1LjQtMy43LjRhODIgODIgMCAwIDAtNzMgNjYuMmwtLjUgMy42YTgyIDgyIDAgMCAwIDMwIDc1LjdjNC45IDMuOSA1LjQgNCA2LjkuN2wyLjctNS43IDEuOC00IDguNS0xOC4yIDgtMTcuMWMxLjgtNCAyLjQtNSAzLTUuNCAxLS41IDI1LS41IDI1LjUgMHMuNCAxLTIuMyA2LjdsLTMuNyA3LjctMi40IDUuMy00IDguNi0zLjQgNy4yLTkuNiAyMC41Yy0yLjQgNS0yLjUgNS4zLTEuNyA2IDEuNiAxLjcgMTYuNyAzLjcgMjQuNyAzLjNhODUgODUgMCAwIDAgMzktMTEuNkE4MS43IDgxLjcgMCAwIDAgMTczLjUgNjBjLTMuNi0yLjctNC4zLTIuOC01LjQtLjJhMjEyIDIxMiAwIDAgMS02LjggMTQuOGwtNCA4LjdhMTA3IDEwNyAwIDAgMS00LjggMTAgMTgyIDE4MiAwIDAgMS02LjIgMTMuNWwtMyA2LjRjLTEuMiAyLjQtLjQgMi4zLTE0LjIgMi4zcS0xMS43IDAtMTIuNC0uMi0uOS0uNyAwLTIuN2wyLjEtNC4zYTYxIDYxIDAgMCAxIDMuMi02LjhsNy41LTE2LjEgMy41LTcuNiA2LjgtMTQuMyA0LjQtOS42YzEuNy0zLjUgMi00LjUgMS41LTUuMS0xLjYtMS44LTE5LjQtNC4xLTI1LjctMy40Ii8+PC9zdmc+Cg==";

export type HumaFinanceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Huma Finance, brand colour #000000. */
export function HumaFinanceLogo({ size = 48, alt = "Huma Finance", style, ...props }: HumaFinanceLogoProps) {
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

export default HumaFinanceLogo;
