// Oripa logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjE5LjIgMTkuMiAyNDUuMSAyNDUuMSI+PHJlY3Qgd2lkdGg9IjI0NS4xIiBoZWlnaHQ9IjI0NS4xIiB4PSIxOS4yIiB5PSIxOS4yIiByeD0iNTYuOCIgcnk9IjU2LjgiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNTcuMiAxMDFxMC0xNiA4LjgtMjQuOHQyNC42LTguOGMxNS44IDAgMTkuMSAyLjkgMjUgOC43czguNyAxMy45IDguNyAyNC4zcTAgMTEuMy0zLjggMTguNi00IDcuMy0xMSAxMS4zYy03IDQtMTAuOSA0LTE4IDRzLTEzLjUtMS0xOC4zLTMuM3EtNy4yLTMuNi0xMS43LTExLTQuNC03LjYtNC40LTE5Wm0yMCAwcTAgOS45IDMuNiAxNC4xIDMuNyA0LjMgMTAgNC4zYzYuMyAwIDcuNi0xLjQgMTAtNC4ycTMuNS00LjIgMy41LTE1IDAtOS4yLTMuNy0xMy40dC0xMC00LjNjLTYuMyAwLTcuMyAxLjUtOS43IDQuM3EtMy43IDQuMy0zLjcgMTQuMm01OC4xIDMyLjNWNjguNWgzMy40cTkuMyAwIDE0LjIgMS42YzQuOSAxLjYgNS45IDMgNy45IDUuOXEzIDQuNCAzIDEwLjVhMTggMTggMCAwIDEtMi4zIDkuMyAxOCAxOCAwIDAgMS02LjMgNi4zIDI0IDI0IDAgMCAxLTcgMi42IDIwIDIwIDAgMCAxIDUuMSAyLjRxMS4yLjcgMy4yIDMuNCAyLjEgMi41IDIuOCA0bDkuNyAxOC44aC0yMi42bC0xMC43LTE5LjhhMTUgMTUgMCAwIDAtMy42LTVxLTItMS41LTUtMS41aC0xLjd2MjYuM3ptMjAuMS0zOC42aDguNXExLjMgMCA1LjMtLjggMi0uNSAzLjItMmE2IDYgMCAwIDAgMS4zLTMuOHEwLTMuMS0yLTQuOS0yLTEuNS03LjUtMS42aC04Ljh6bTUwLjgtMjYuMmgyMC4xdjY0LjhoLTIwek01OS42IDE1MS4zaDMzLjNxMTAuOCAwIDE2LjMgNS4yIDUuNCA1LjEgNS40IDE0LjdjMCA5LjYtMiAxMS42LTYgMTUuM3MtOS45IDUuNS0xOCA1LjVINzkuOHYyNEg1OS42ek03OS43IDE3OWg0LjlxNS45IDAgOC4xLTIgMi40LTIgMi40LTUuMWMwLTMuMS0uNy0zLjgtMi01LjJxLTIuMS0yLjEtNy43LTIuMWgtNS43em03Ny41IDI2LjRoLTIyLjhsLTMuMSAxMC43aC0yMC41bDI0LjQtNjQuOEgxNTdsMjQuMyA2NC44aC0yMXptLTQuMi0xNC03LTIzLjQtNy4xIDIzLjN6Ii8+PHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS13aWR0aD0iMTUiIGQ9Ik0yMDYuMiAyNjQuM3YtODUuNGg1OC4xIi8+PC9zdmc+Cg==";

export type OripaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Oripa, brand colour #000000. */
export function OripaLogo({ size = 48, alt = "Oripa", style, ...props }: OripaLogoProps) {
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

export default OripaLogo;
