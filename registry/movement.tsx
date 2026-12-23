// Movement logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9Im1vdmVtZW50LWMiPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiIGZpbGw9IiNmMmJiMTUiLz48ZyBjbGlwLXBhdGg9InVybCgjbW92ZW1lbnQtYykiPjxwYXRoIGQ9Im00MS45IDU4LjktLjEgMTAuOGMuMSAxMS42LjEgMTEuOCAyIDE1LjRxNCA4LjQgMTUuNSA5LjJjNS45LjQgOC4zIDEuMyAxMS4zIDQuMyA3IDcgNS4xIDE4LjgtMy42IDIzLjItMS44IDEtNCAxLjQtNy45IDEuN3MtNS42LjctOC40IDJjLTYuOCAzLjQtMTAuMyAxMS4zLTguNiAxOS43czcuMyAxMi41IDE4LjcgMTMuN2M1LjIuNSA5LjcgMy40IDExLjcgNy40IDEuNCAzIDEuNiA0LjUgMS43IDE1LjNsLjIgOS44aDM1LjJsLjEtMTBjMC0xMC43IDAtMTEuOC0xLjEtMTQuN2ExOSAxOSAwIDAgMC03LjctOSAxOSAxOSAwIDAgMC04LjQtMS43Yy02LjEtLjQtOC43LTEuMy0xMS43LTQuNWExNSAxNSAwIDAgMSAyLjgtMjMuMmM0LjMtMi42IDExLjktMyAxNi4zLTEgMy4yIDEuNSA1LjggNC43IDYuOCA4IC4yLjYuNCAyLjkuNSA1IC4zIDQuNi42IDYuMiAyLjMgOWExOCAxOCAwIDAgMCAyOS41IDIuMmMyLjYtMy4zIDMuOC02LjcgMy44LTExIDAtNSAxLTcuOSAzLjgtMTAuNyAzLjUtMy40IDktNC42IDE1LjQtMy4zYTE2IDE2IDAgMCAxIDEwIDcuOGM0IDguMyAwIDE4LTguNyAyMXEtMS4zLjQtNS43LjdjLTQuNC4zLTYgLjYtOC4yIDEuNmExOCAxOCAwIDAgMC04LjcgMTEuMmMtLjQgMS44LS40IDIuNS0uNCAxMi4ydjEwLjRoMzUuM2wuMi05LjhjLjEtMTAuNy4zLTEyLjMgMS44LTE1LjMgMi00IDYuNC02LjkgMTEuNy03LjQgMTIuNi0xLjMgMTguNC02LjUgMTguOS0xN2ExNiAxNiAwIDAgMC00LjgtMTMuM2MtMy41LTMuNC02LjUtNC42LTEzLjMtNS4yYTMwIDMwIDAgMCAxLTUuNC0uOSAxNC42IDE0LjYgMCAwIDEtOS4zLTE2LjRjMS41LTcuNCA3LjQtMTEuOCAxNS42LTExLjggNi40IDAgMTIuNi0zLjcgMTUuMy05LjIgMS45LTQgMi00LjUgMS45LTE2LjJWNTguNmgtMzUuM2wtLjIgMTAuOGMtLjEgMTEuOC0uMSAxMS44LTEuOCAxNS0uOCAxLjYtMyA0LTQuOSA1LjItMS4yLjktMS42LjktNiAuNS03LjUtLjgtMTMuNyAxLjctMTcuNiA3LjMtMi42IDMuNi0zLjIgNS41LTMuNCAxMS41LS4xIDQuNi0uMiA0LjgtLjkgNi4yLTEgMi4yLTQgNS02LjMgNi4yLTYuMSAzLTEyLjYgMi0xNy4zLTIuOC0zLTMtMy4zLTMuOC0zLjUtOS42LS4yLTYtLjgtNy45LTMuNC0xMS42QTE4IDE4IDAgMCAwIDkwLjEgOTBjLTQuNi41LTQuOC41LTYuMi0uNWExNyAxNyAwIDAgMS00LjgtNS4xYy0xLjctMy4yLTEuNy0zLjItMS44LTE1TDc3IDU4LjZINTkuNmMtMTUtLjEtMTcuNiAwLTE3LjcuMyIvPjwvZz48L3N2Zz4K";

export type MovementLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Movement, brand colour #F2BB15. */
export function MovementLogo({ size = 48, alt = "Movement", style, ...props }: MovementLogoProps) {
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

export default MovementLogo;
