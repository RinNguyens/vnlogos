// ARPA logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48ZyBmaWxsPSJub25lIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzMC43IDM5KXNjYWxlKC45MjI0KSI+PHBhdGggZmlsbD0idXJsKCNhcnBhLWIpIiBkPSJNMTQ3LjkgMTUwLjdIMzUuM0wxMTIuNyAxN0g5MS42TDQgMTY4LjhoMTU0LjR6Ii8+PHBhdGggZmlsbD0idXJsKCNhcnBhLWEpIiBkPSJtMTEyLjcgMTcgODcuNyAxNTEuNy0xMC42IDE4LjMtNzcuMi0xMzMuNlYxNy4yem0tLjEgMzYuNFYxNy4ybC4xLS4yLTc3LjQgMTMzLjdoMjF6Ii8+PHBhdGggZmlsbD0iIzViNWE2OCIgZD0iTTQgMTY4LjggMTQuNSAxODdoMTc1LjNMMTI4LjUgODAuOGwtMTUuOS0yNy40LTEwLjQgMTggNTYuMiA5Ny40eiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYXJwYS1iIiB4MT0iMTI4LjUiIHgyPSIyMy41IiB5MT0iOTAuMSIgeTI9IjE3My4yIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZGVlZGY5Ii8+PHN0b3Agb2Zmc2V0PSIuMSIgc3RvcC1jb2xvcj0iI2RlZWRmOSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2JiYzhjZSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJhcnBhLWEiIHgxPSI3Ny40IiB4Mj0iMTM1LjUiIHkxPSI1OS43IiB5Mj0iMjAzLjMiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNjY2NkY2UiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM5MzkyOTIiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48L2c+PC9zdmc+Cg==";

export type ArpaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** ARPA, brand colour #FFFFFF. */
export function ArpaLogo({ size = 48, alt = "ARPA", style, ...props }: ArpaLogoProps) {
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

export default ArpaLogo;
