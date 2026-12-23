// World Liberty Financial logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9IndvcmxkLWxpYmVydHktZmluYW5jaWFsLWMiPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiIGZpbGw9IiMxNzE0MTIiLz48ZyBjbGlwLXBhdGg9InVybCgjd29ybGQtbGliZXJ0eS1maW5hbmNpYWwtYykiPjxwYXRoIGZpbGw9IiNlYWFjMDgiIGQ9Ik0zMS42IDk4Yy0uMy41IDQuNCA0LjggNi4zIDUuOCAyLjggMS40IDMuMyAxLjUgMjUuMSA1LjYgMTEuNCAyIDIxIDQgMjEuMiA0LjFxLjYuOC0uMiAxLjZjLS40LjItNC4zLS40LTE2LjItMi42LTguNi0xLjctMTUuOC0yLjktMTUuOS0yLjgtLjMuMyAxLjcgMi42IDMuMSAzLjdxMi40IDEuOCA0LjggMi42Yy42LjIgMzggNyAzOC42IDcgLjMgMCAuNiAxIC4zIDEuNS0uNC43LS40LjctMTQuMi0xLjdsLTEyLjktMi4zYy0xLjggMCAzLjcgNS4yIDcuNyA3LjEgMi4zIDEuMiAyLjUgMS4yIDE4LjMgNC4zcTE1LjkgMy4xIDE1LjggMy40YzAgLjItOC43IDUuNC0xOS40IDExLjdhNTMyIDUzMiAwIDAgMC0xOS4yIDExLjdjMCAxIDYuNiAxLjcgOS40IDEgMi42LS43IDQtMS41IDEyLjMtNy42IDgtNS44IDguOC02LjIgOS4zLTUuMy41LjYgMCAxLTcuOSA2LjctNCAyLjgtNy4yIDUuMy03LjIgNS40IDAgLjUgMi42IDEuMiA0LjcgMS4yIDQuMSAwIDUuMi0uNyAxMy40LTggMy4zLTMgNi4xLTUuMyA2LjMtNS4zLjUgMCAxIC44LjggMS4zbC01LjkgNS40LTUuNiA1LjNjMCAuNSA0IC4zIDUuOC0uMiAzLjYtLjkgNC45LTEuNyAxMC4yLTYuN2w2LjYtNmM0LjgtMy41IDguOC00LjQgMTMuNy0zIDEuMi4zIDMgLjcgNC4yLjggMi41LjEgMy44LjYgNSAxLjhzMS4zIDEuMyAxLjMtLjNhNiA2IDAgMCAwLTItNC41cS0uOS0uNy0xLTEuMnQtLjYtMS4yYy0uOS0xLTQxLjUtMjQuMi00NS4xLTI1LjgtNi0yLjctNS40LTIuNi00MC42LTkuMmwtMjkuNS01LjVxLS42IDAtLjguMm0xNTYuNCA1LjYtMzIgNi40YTc3IDc3IDAgMCAwLTE1LjIgNy41Yy0xMy42IDcuNy0xMi41IDctMTEuOSA3LjVsNy44IDQuNiA3LjQgNC4xIDUuNS0xIDEyLjUtMi40YzEwLjctMiAxMi0yLjUgMTUuMS01LjRhMTcgMTcgMCAwIDAgMy42LTQuNWMwLS4zLTEuNSAwLTE0LjQgMi4zYTgxIDgxIDAgMCAxLTEzLjYgMi4zYy0uNC0uNC0uNC0xLjMgMC0xLjcuMi0uMSA4LjUtMS44IDE4LjYtMy43IDE4LjYtMy41IDIwLjQtMy45IDIzLjItNS41IDEuNy0xIDUtNCA0LjctNC40bC0xNiAyLjgtMTYgM3EtLjQgMC0uNi0uNmMtLjYtMS40LS45LTEuMyAyMS41LTUuNSAyMS43LTQuMSAyMS45LTQuMiAyNC4zLTUuNSAyLjgtMS40IDcuMi02LjMgNS42LTYuMXoiLz48L2c+PC9zdmc+Cg==";

export type WorldLibertyFinancialLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** World Liberty Financial, brand colour #171412. */
export function WorldLibertyFinancialLogo({ size = 48, alt = "World Liberty Financial", style, ...props }: WorldLibertyFinancialLogoProps) {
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

export default WorldLibertyFinancialLogo;
