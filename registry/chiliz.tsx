// Chiliz logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAuNSAwLjUgMjQ5IDI0OSI+PGRlZnM+PGNsaXBQYXRoIGlkPSJjaGlsaXotYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjQuNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI0LjUiIGZpbGw9IiNmZjExNTYiLz48ZyBjbGlwLXBhdGg9InVybCgjY2hpbGl6LWMpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNODUuOCAyMy44Yy0yLjEgMi4yLTIuOCAzLjUtMyA1LjctLjIgMy41LjMgNC4zIDcuMSAxMC42IDUuNyA1LjMgNS42IDUuMSA1LjYgNi45IDAgMiAwIDEuOS04LjEgNi45LTUuOCAzLjUtNi45IDQuNC03LjcgNi4yLTEuNCAyLjgtMS4xIDUgLjkgOC4zcTEuNCAyLjUgMiAyLjNjLjYtLjIgMy42LTEuNyAxMS44LTYuOSAxOS43LTEyLjEgMTkuMy0xMS45IDE5LjktMTIuNy41LS45LjYtMi43LjItMy43QTUxMyA1MTMgMCAwIDAgODggMjJxLS41IDAtMi4zIDEuOG0zNi44IDM1LjVjLS41LjEtMS44LjktMyAxLjZsLTMuOCAyLjVjLTEgLjUtMi43IDEuNy00IDIuNUw5My40IDc3LjdhMjggMjggMCAwIDAtMTEuNSAxMS41IDI2IDI2IDAgMCAwIDIuMiAyNi42bDcuMyA4LjUgMTAuNCAxMS44YTM1IDM1IDAgMCAxIDEwLjIgMTguNmMuNSAyLjguNyA4LjQuMyAxMC43bC0uNyAzLjhhMzk3IDM5NyAwIDAgMS04LjQgNDAuNyAzMiAzMiAwIDAgMC0xLjIgNi45YzAgNy4yIDcgMTIuNiAxNCAxMC44IDQuMi0xIDE0LTYgMjAuMS0xMGE5MSA5MSAwIDAgMCAzOS40LTY5LjdjMS42LTIxLjMtOC4zLTQ0LTMwLjUtNjkuNmEyNDkgMjQ5IDAgMCAwLTE4LjUtMTguNmMtMS0uNi0yLjktLjctNC0uNG0uNiAxNy41Yy41LjMgMi41IDIuMiA0LjYgNC4zIDM2LjMgMzYuMiA0MS44IDcyLjUgMTUuNiAxMDMuNWE3NiA3NiAwIDAgMS0xMC4yIDkuOSA2IDYgMCAwIDEtNy4zLTFjLTIuMi0yLTIuNi00LTEuNi04LjYgMy40LTE0IDQtMTcuNiA0LTIzLjJxMC0xMi4yLTUuNS0yM2E2MiA2MiAwIDAgMC0xMS0xNWwtNi40LTcuNS01LjgtNi42Yy01LjgtNi44LTYuMi03LjQtNi0xMS4zLjEtMy45IDEuNC02IDUuMS04LjQgNC41LTMgMjAuMi0xMi45IDIxLTEzLjNhNCA0IDAgMCAxIDMuNS4yIi8+PC9nPjwvc3ZnPgo=";

export type ChilizLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Chiliz, brand colour #FF1156. */
export function ChilizLogo({ size = 48, alt = "Chiliz", style, ...props }: ChilizLogoProps) {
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

export default ChilizLogo;
