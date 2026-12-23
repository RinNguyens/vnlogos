// TAGGER logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjM2IzYjNiIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjYTdjYzJmIiBkPSJtMTI1LjYgNDUuOC0xLjkgMi4yYTY3IDY3IDAgMCAxLTYuMiA2LjlsLTguOSA5LjctNCA0LjVhMTY5IDE2OSAwIDAgMC04IDguOGwtNC4zIDQuOC04LjcgOS40LTIuNCAyLjhhMzI0IDMyNCAwIDAgMC0xNS43IDE3IDk5IDk5IDAgMCAwLTcuNyA4LjZsLTMuNCAzLjZjLTMuMiAzLjItMy44IDQuMi0zIDUgLjUuNS44LjUgMjEuNy40IDEzLjYgMCAyMS40LS4xIDIxLjktLjNhNDUgNDUgMCAwIDAgOC42LTguOXEuNC0uMSA5LjktMTAuM2w2LjQtNi45IDQtNC40cTMuMi0zLjkgNS44LS40bDQuMiA0LjZhMTI2IDEyNiAwIDAgMSA3LjQgOC4xYzQuMSA0LjIgMTAuOCAxMS41IDExLjUgMTIuNCAxIDEuMyA1IDUuNCA1LjcgNS43LjcuNCA0Mi45LjcgNDMuNS4zcTEuOC0xLjEtMi40LTUuNGEzMTkgMzE5IDAgMCAxLTEzLTEzLjlsLTEuOC0yLjEtMy4yLTMuNS01LjYtNi4xLTcuMy04YTE0NiAxNDYgMCAwIDAtOS4yLTEwbC00LjEtNC43TDE1MCA3MGwtMy45LTQuMy04LjctOS42YTczIDczIDAgMCAxLTYuOC03LjdjLTMtMy4xLTQtMy42LTUtMi41TTc5LjkgMTUzLjZxLS42LjctLjUgMSAxIDMuMSAyIDMuMmMuMiAwIDEuNSAxLjMgMyAyLjlsNi43IDcuMiA0LjEgNC41YzIuOCAyLjggNi4yIDYuNSAxMS4zIDEyLjFhNzA0IDcwNCAwIDAgMCAxNy41IDE4LjhjMS4xIDEuNSAxLjcgMiAyLjQgMi4zLjguMiAyLjItLjQgMi45LTEuMmEzNTUgMzU1IDAgMCAxIDE3LjgtMTkuNiA5MjUgOTI1IDAgMCAwIDIzLjQtMjVjNC40LTQuNiA0LjYtNSAzLjMtNi4yLS41LS42LS43LS43LTEuNy0uNC0xLjYuMy04OC45LjMtOTAuNCAwLTEtLjItMS4yLS4yLTEuOC40Ii8+PHBhdGggZmlsbD0iIzhkYTczOCIgZD0iTTM4IDEzOS44Yy0xLjIgMS4yLS4xIDMgMiAzIDExMy41LjEgMTc0LjkgMCAxNzUuNS0uNXExLjMtMS4yLjItMi41bC0uNS0uNmgtODguNGMtODggMC04OC4zIDAtODguOC42Ii8+PC9zdmc+Cg==";

export type TaggerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** TAGGER, brand colour #A7CC2F. */
export function TaggerLogo({ size = 48, alt = "TAGGER", style, ...props }: TaggerLogoProps) {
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

export default TaggerLogo;
