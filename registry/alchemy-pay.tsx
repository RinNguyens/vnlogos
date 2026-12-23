// Alchemy Pay logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjIzIDIxLjggMjA0IDIwNCI+PHBhdGggZmlsbD0iIzAyMDA0MSIgZD0ibTEyMS41IDQxLTkuNyAxNy4xLTEwIDE3LjUtMS4zIDIuM2E2NCA2NCAwIDAgMS0zLjcgNi40bC0xIDEuOXYzNC4zYzAgMzAuMSAwIDM0LjMuMyAzNC40cS41IDAgMi41LTEuMmE2MyA2MyAwIDAgMSA1Mi45LTguM2MyLjMuOCAyLjcuOCAyLjkgMHYtNjFsLTYuOC0xMS45TDEyOSA0MC4yYTI3IDI3IDAgMCAwLTMuNS01LjUgMzcgMzcgMCAwIDAtNCA2LjNtLTQ4IDgzLS43IDEuNWE4MCA4MCAwIDAgMS00IDdsLTEuNiAyLjYtNS4xIDguOS01LjIgOS0xOS4xIDMzLTEgMS44Yy0uMi4xLTIuOCA0LjgtNiAxMC4ybC02LjcgMTEuNy0xIDJjLjMuMyA1MC43LjQgNTEuMi4yLjEtLjEuMi0xNi45LjItNDQuMiAwLTQ1LjggMC00NC44LTEtNDMuNm0xMDIuMiAwYy0uMy4yLS4yIDg3LjMgMCA4Ny43LjIuMyAzMSAuNSA1MC45LjNxLjctLjEgMC0xLjRsLTItMy4yLTIuNi00LjctMS4yLTItMS0xLjctMTAtMTcuMi0yLjgtNS0yLTMuNS0xMy44LTIzLjctMi0zLjUtMi41LTQuMy01LjUtOS42Yy01LjEtOS01LTguOC01LjUtOC4zbS00NSAzOC43LTIuNy4zYTM4IDM4IDAgMCAwLTMyIDM3LjFjMCA1LjEgMS4yIDExLjUgMi4yIDEyLjMuMy4zIDYuMy4zIDI4LjEuMyAyNy4xIDAgMjcuNyAwIDI4LS40cS4yLS42LjItMjEuN3YtMjEuMmwtLjctLjZhMzcgMzcgMCAwIDAtMjMtNi4yIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjIzIDIxLjggMjA0IDIwNCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTIxLjUgNDEtOS43IDE3LjEtMTAgMTcuNS0xLjMgMi4zYTY0IDY0IDAgMCAxLTMuNyA2LjRsLTEgMS45djM0LjNjMCAzMC4xIDAgMzQuMy4zIDM0LjRxLjUgMCAyLjUtMS4yYTYzIDYzIDAgMCAxIDUyLjktOC4zYzIuMy44IDIuNy44IDIuOSAwdi02MWwtNi44LTExLjlMMTI5IDQwLjJhMjcgMjcgMCAwIDAtMy41LTUuNSAzNyAzNyAwIDAgMC00IDYuM20tNDggODMtLjcgMS41YTgwIDgwIDAgMCAxLTQgN2wtMS42IDIuNi01LjEgOC45LTUuMiA5LTE5LjEgMzMtMSAxLjhjLS4yLjEtMi44IDQuOC02IDEwLjJsLTYuNyAxMS43LTEgMmMuMy4zIDUwLjcuNCA1MS4yLjIuMS0uMS4yLTE2LjkuMi00NC4yIDAtNDUuOCAwLTQ0LjgtMS00My42bTEwMi4yIDBjLS4zLjItLjIgODcuMyAwIDg3LjcuMi4zIDMxIC41IDUwLjkuM3EuNy0uMSAwLTEuNGwtMi0zLjItMi42LTQuNy0xLjItMi0xLTEuNy0xMC0xNy4yLTIuOC01LTItMy41LTEzLjgtMjMuNy0yLTMuNS0yLjUtNC4zLTUuNS05LjZjLTUuMS05LTUtOC44LTUuNS04LjNtLTQ1IDM4LjctMi43LjNhMzggMzggMCAwIDAtMzIgMzcuMWMwIDUuMSAxLjIgMTEuNSAyLjIgMTIuMy4zLjMgNi4zLjMgMjguMS4zIDI3LjEgMCAyNy43IDAgMjgtLjRxLjItLjYuMi0yMS43di0yMS4ybC0uNy0uNmEzNyAzNyAwIDAgMC0yMy02LjIiLz48L3N2Zz4K\") center / contain no-repeat";

export type AlchemyPayLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Alchemy Pay, brand colour #020041. */
export function AlchemyPayLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Alchemy Pay", style, ...props }: AlchemyPayLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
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

export default AlchemyPayLogo;
