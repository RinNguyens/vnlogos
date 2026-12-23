// Doppler Finance logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImRvcHBsZXItZmluYW5jZS1nMCIgeDE9IjY5LjgiIHgyPSItNDYuNCIgeTE9Ii01OC41IiB5Mj0iMzkiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM2NzY3NjciLz48c3RvcCBvZmZzZXQ9Ii4yIiBzdG9wLWNvbG9yPSIjOGU4ZThlIi8+PHN0b3Agb2Zmc2V0PSIuNCIgc3RvcC1jb2xvcj0iI2NjYyIvPjxzdG9wIG9mZnNldD0iLjYiIHN0b3AtY29sb3I9IiNjYWNhY2EiLz48c3RvcCBvZmZzZXQ9Ii44IiBzdG9wLWNvbG9yPSIjOGM4YzhjIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNjg2ODY4Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZD0iTTAgMGgyNTB2MjUwSDB6Ii8+PHBhdGggZmlsbD0idXJsKCNkb3BwbGVyLWZpbmFuY2UtZzApIiBkPSJNMTE5LjYyIDMyLjc1YTM3LjI3IDM3LjI3IDAgMCAwLTMxLjU5IDM5LjU3YzEuOTIgMjUuOSAyOS4xMiA0MS44IDUyLjggMzAuODUgMTEuODktNS41IDIwLjE3LTE3LjU1IDIxLjE1LTMwLjgyIDEuNC0xOC41My0xMC44LTM0Ljg1LTI5LjItMzkuMTUtMi40OC0uNTUtMTAuNTUtLjg1LTEzLjE2LS40NU02Ni4zNSA4OC4wMmMtMTYuMTUgMS4yMy0yOS42NyAxMy4zMy0zMy4yNSAyOS43My0uNjcgMy4wNS0uNjcgMTEuNDUgMCAxNC41YTM2LjMgMzYuMyAwIDAgMCAxMC4yNSAxOC45YzIxLjI3IDIxLjI1IDU3LjEgMTAuMDMgNjIuOC0xOS42NS42OC0zLjUzLjYzLTkuNzUtLjEtMTMuMzgtMi45NS0xNC44Mi0xNC4wMi0yNi4yMi0yOC42LTI5LjQtMS44LS40LTcuOS0xLjA3LTguNDUtLjkyek0xNzcuNSA4OGEzNi45MyAzNi45MyAwIDAgMC0zNC4xIDM3Yy0uMDIgMzMuMjcgNDAuNTUgNDkuNyA2My42OCAyNS43NyA3LjEyLTcuMzcgMTAuMy0xNS4zMiAxMC4zLTI1Ljc3IDAtNS41OC0uMjYtNy4yOC0xLjY1LTExLjZhMzcuNCAzNy40IDAgMCAwLTI3LjExLTI0LjZjLTEuNzQtLjQtOC41OS0xLjItOC43Mi0xLjAzLS4wMi4wMy0xLjEuMTMtMi40LjIzbS01NS43NSA1NS40Yy0xMy41MiAxLjYyLTI0LjEzIDguODUtMjkuOTIgMjAuNDgtMTAuOTUgMjEuODQgMS43MiA0Ny43NCAyNS45MiA1My4wMiAzLjA1LjY3IDExLjQ1LjY3IDE0LjUgMGEzNi40IDM2LjQgMCAwIDAgMTguOS0xMC4yNWMyMS4wOC0yMS4xIDEwLjE1LTU2Ljg1LTE5LjEyLTYyLjY4LTIuMzEtLjQ1LTguNDEtLjc5LTEwLjI4LS41NyIvPjwvc3ZnPgo=";

export type DopplerFinanceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Doppler Finance, brand colour #000000. */
export function DopplerFinanceLogo({ size = 48, alt = "Doppler Finance", style, ...props }: DopplerFinanceLogoProps) {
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

export default DopplerFinanceLogo;
