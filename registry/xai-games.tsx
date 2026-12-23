// Xai logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InhhaS1nYW1lcy1jIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSIjZmYwMDMwIi8+PGcgY2xpcC1wYXRoPSJ1cmwoI3hhaS1nYW1lcy1jKSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyMy41IDQ0LjFjLS43IDEuMS0xLjIgMi4yLTEuMiAyLjNsLTEuNSAyLjYtNi4zIDEwLjgtNCA2LjljLTEuMSAxLjgtMS40IDEuMSA0IDEwLjNsMi41IDQuNSAxMC42IDE4LjMgNS4yIDguOSAxLjggMy4xIDIuNyA0LjcgMy4xIDUuNSA3LjIgMTIuNCA0LjggOC4yIDIuOCA0LjlhOSA5IDAgMCAxIDEuMiAyLjVjLS4zLjQtNjIuOS4zLTYyLjkgMHEwLS40LjctMS41bDEuNy0yLjkgNS44LTEwLjIgMS4yLTIuMSAxMS40LTE5LjZjMS43LTMgMS44LTIuNC0uOC02LjdhMzYgMzYgMCAwIDEtMi43LTQuOCAxODMgMTgzIDAgMCAxLTYuNy0xMS41bC0zLjYtNS45Yy0uNSAwLS41IDAtMy40IDVMOTMgOTcuNGwtMy40IDUuNy0yLjUgNC40LTEuMiAyLjItMSAxLjctNC42IDcuOC05LjggMTcuMS0zLjIgNS42LTEwIDE3LjMtNCA2LjgtMi45IDUtMSAxLjktMS4yIDItMSAyYy4yLjIgMTU1LjUuMyAxNTUuNyAwbC0uNi0xLjQtMi4yLTMuOC0zLjMtNS43YTI0NzAgMjQ3MCAwIDAgMS0yMy0zOS44IDcyIDcyIDAgMCAwLTMuOS02LjcgMTQ2IDE0NiAwIDAgMC01LjQtOS40bC0zLjItNS41LTMuNS02LjEtNC4zLTcuNS0xMS42LTIwLTEyLTIxLTMuNS01LjlMMTI1IDQyeiIvPjwvZz48L3N2Zz4K";

export type XaiGamesLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Xai, brand colour #FF0030. */
export function XaiGamesLogo({ size = 48, alt = "Xai", style, ...props }: XaiGamesLogoProps) {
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

export default XaiGamesLogo;
