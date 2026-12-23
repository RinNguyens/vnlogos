// Bio Protocol logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMzI0MjI1IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZDdmOGJmIiBkPSJNNjguMSA1NS41Yy00LjUuNi05LjIgNC0xMS40IDguMS00LjggOS4zLS42IDE5LjggOS42IDI0IDEuNi42IDMgMSA3LjcgMiA0LjUuOSA5LjUgMy44IDExLjYgNi42IDIuMSAyLjkgMi44IDUuNSAyLjYgOXEtLjUgOC05LjMgMTEuMmMtNyAyLjQtOC45IDMuNy05LjkgNi41cy0uMyA1LjYgMS44IDcuNWMxLjUgMS4zIDIuMiAxLjYgOCAzLjggNC43IDEuOSA2LjggMy43IDguNCA3IDEgMiAxIDIgMSA1LjN2My40bC0xIDJhMTcgMTcgMCAwIDEtOS40IDhjLS41LjMtMS43LjctMi43IDEtOC43IDItMTAuNCAyLjUtMTMuNSA0LjdhMTcgMTcgMCAwIDAtNi45IDEzLjdBMTYuMiAxNi4yIDAgMCAwIDc2IDE5NC41YzctMi4yIDExLTcuNyAxMi45LTE3LjIgMi4zLTEyLjQgMTItMTguNyAyMS4xLTEzLjkgMyAxLjYgNS43IDUuNiA3LjIgMTAuOC4zIDEuNCAxLjkgNC4yIDIuOCA1LjJhNyA3IDAgMCAwIDUuNSAyYzMuNC0uMiA1LjMtMiA3LjEtNi43IDIuNy03IDQtOS4xIDYuNS0xMC44IDQuNC0zIDEwLjYtMi43IDE1IC41IDMuOCAyLjkgNS43IDYuNiA3LjQgMTQuNXExLjMgNi4yIDQgOS43YzYuOSA5IDIxIDguOCAyNy4xLS41IDMuNC01IDMuNi0xMi4yLjQtMTcuNS0zLTUtNy4zLTcuNS0xNi4zLTkuNC01LjItMS4yLTgtMi41LTEwLjgtNS4zYTEyIDEyIDAgMCAxLTQtMTEuM2MuNy01LjUgMy44LTguNSAxMS4yLTExLjFxMTAuNy0zLjcgNy45LTEwLjZjLTEtMi43LTIuNy0zLjktOC01LjgtNy4yLTIuNy0xMC4yLTUuNS0xMS0xMC40cS0xLjQtMTAuMiA4LjQtMTUuMmMxLjgtMSA0LTEuNiA4LjEtMi41IDExLjEtMi40IDE3LjEtOSAxNi43LTE4LjJxLS42LTEwLjYtMTAuNS0xNC42Yy0yLjgtMS04LTEuMi0xMC43LS4yLTYuNyAyLjMtMTAuNiA3LjMtMTIuNSAxNS45cS0yLjggMTMuNC0xMSAxNi4yYy0yIC43LTYuMy43LTguMiAwLTQuNi0xLjUtNi41LTMuOC05LTEwLjctMi40LTYuMy00LjMtOC4yLTguNC04LjItNCAwLTUuNyAxLjctNy45IDcuNy0zLjQgOS02LjMgMTEuNy0xMy40IDExLjdoLTNsLTIuMS0xcS02LjMtMy04LjUtMTAuM0w4OSA3NGMwLS44LTEuMy01LjgtMi03LjNhMTggMTggMCAwIDAtMTAuOS0xMC44Yy0yLS42LTUuNi0uOC04LS41Ii8+PC9zdmc+Cg==";

export type BioProtocolLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Bio Protocol, brand colour #D7F8BF. */
export function BioProtocolLogo({ size = 48, alt = "Bio Protocol", style, ...props }: BioProtocolLogoProps) {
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

export default BioProtocolLogo;
