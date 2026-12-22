// USDS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InVzZHMtYSIgeDE9IjAiIHgyPSIwIiB5MT0iMCIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmOGY1OCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmYzIzYyIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSJ1cmwoI3VzZHMtYSkiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTIxLjEgMzcuOS0xMSAxLjNhNDEgNDEgMCAwIDAtMTkuNiA1LjcgNTEgNTEgMCAwIDAtMTQgOUE1NiA1NiAwIDAgMCA2NiA2N2E1MCA1MCAwIDAgMCAxLjMgNDYuN0E1OSA1OSAwIDAgMCA5MCAxMzMuNGw1LjcgMy4zYTUzIDUzIDAgMCAwIDggMy43YzMuMiAxLjMgNC4xIDEuNyAxMCA0LjhsNC43IDIuMmM0LjggMiA2IDIuNiA4LjYgNC40IDExLjQgNy41IDE1IDEyLjcgMTUgMjEuNnMtMyAxMy4zLTExLjYgMTYuN2EyNSAyNSAwIDAgMS0xNy41IDEgNDkgNDkgMCAwIDEtMTguNy03LjIgNDkgNDkgMCAwIDEtMTUuNC0xOWMtMy01LjctNi4zLTcuOS0xMS03LjNxLTkgMS40LTYuNCAxMS44YTQzIDQzIDAgMCAwIDEyLjQgMjEuOEE0OCA0OCAwIDAgMCA5MC45IDIwM2w1LjQgMi40YzguNyA0IDEzLjEgNC42IDI5LjYgNC42IDE1LjIgMCAxOS43LS42IDI4LjItNGw1LjktMi40YzQuOC0yIDYuNy0yLjggOS4zLTQuNmE1OSA1OSAwIDAgMCAxNi4yLTE1LjhjMS42LTIuNSA0LjgtOS4yIDYtMTNhNDAgNDAgMCAwIDAtLjMtMjUuMyA1NSA1NSAwIDAgMC0yNC44LTI5LjZjLTUuNy0zLjctNi00LTEyLjItN2wtNy43LTQtNC43LTJhNjMgNjMgMCAwIDEtMTAtNC45Yy0xLjQtLjgtMy43LTItNS4xLTNhMzkgMzkgMCAwIDEtMTIuMi05LjljLTcuNC05LjItNS4yLTE4LjYgNi4xLTI2LjFxOS44LTYuNyAyNC4yLS4yYzExLjcgNS4yIDE1LjggOC41IDIxLjIgMTcuNCAyLjYgNC4zIDMuOCA1LjggNS43IDcuMiA1LjkgNC40IDEzLjYgMi45IDE1LTMuMSAyLjEtOS0xMC44LTI2LjMtMjQuNi0zMy4yYTQ4IDQ4IDAgMCAwLTIyLjctNy40bC03LjQtLjhjLTUtLjctNy42LS44LTEwLjktLjVNODkuMiA3Mi42YzEuNS43IDIgMi4yIDIuNiA2LjNhMzMgMzMgMCAwIDAgMTMuOSAyNC43IDU1IDU1IDAgMCAwIDkuMiA1LjlsNS42IDNhNTYgNTYgMCAwIDAgMTEuMiA1cTIuNyAxIDcgMy41bDYuNiAzLjJxMjQgMTEuMiAyNy4yIDI3LjRjMi41IDEyLjQtMS4yIDIzLjgtNyAyMS4yLTEuOC0uOC0yLjYtMi41LTMuNy03LjZhMzAgMzAgMCAwIDAtNS41LTEyLjhBNjQgNjQgMCAwIDAgMTMwIDEzM2wtNS42LTIuN2MtNS4xLTIuNi02LjEtMy05LjMtNC4zYTU5IDU5IDAgMCAxLTkuMy00LjZsLTUuMS0zQTQwIDQwIDAgMCAxIDgyLjQgMTAwYy0yLjYtNS4xLTMuNi05LTMuMi0xMi45LjgtNy43IDYuNi0xNi4xIDEwLTE0LjQiLz48L3N2Zz4K";

export type UsdsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** USDS, brand colour #FFA753. */
export function UsdsLogo({ size = 48, alt = "USDS", style, ...props }: UsdsLogoProps) {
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

export default UsdsLogo;
