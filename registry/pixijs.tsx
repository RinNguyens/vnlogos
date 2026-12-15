// PixiJS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE4MCI+PHBhdGggZmlsbD0iI2VhMWU2MyIgZD0iTTQ2Mi4yMSA0LjI2YzE5LjE4IDAgMzMuMiAzLjk2IDQzLjI0IDguNTNsLTguMzcgMzAuOWMtNi44NS0zLjM1LTE4Ljg4LTguMDYtMzUuNDgtOC4wNnMtMjQuNjYgNy40NS0yNC42NiAxNi4yOGMwIDEwLjgyIDkuNDQgMTUuNjkgMzEuMzYgMjMuOSAyOS44NCAxMS4xMiA0NCAyNi42NSA0My43IDUwLjU1IDAgMjguNDctMjEuOTMgNTIuNTMtNjguMzYgNTIuNTMtMTkuMzQgMC0zOC4zNy01LjAzLTQ3Ljk2LTEwLjM2bDcuNzctMzEuNjZjMTAuMzUgNS4xNyAyNi4xOCAxMC41IDQyLjQ3IDEwLjUgMTcuNjYgMCAyNi45NS03LjE1IDI2Ljk1LTE4LjI3IDAtMTAuNjUtNy45Mi0xNi42LTI4LjMyLTIzLjktMjQuMzYtOC41Mi00MS4yNi0yMS4xNi00NS41Mi00MC4zNHY0OS4xN2MwIDQ4LjExLTIzLjE0IDY1LTYwLjI5IDY1LTguODMgMC0yMC4yNS0xLjUxLTI3Ljg2LTMuOTVsNC4yNi0zMC45YTYxIDYxIDAgMCAwIDE5LjY0IDMuMDRjMTYuMTQgMCAyNi4xOS03LjMgMjYuMTktMzMuNjVWN2gzOC4yMXYzOC4yMmM1LjAzLTIzLjc1IDI3Ljg2LTQwLjk2IDYzLjAzLTQwLjk2TTUxLjc2IDUuOGMyMy42IDAgNDAuNSA0LjU2IDUxLjc3IDEzLjU1IDkuNTkgNy42IDE2LjQ0IDE5Ljc5IDE3LjggMzQuMWg2OS43NGwxMi4wMiAyMC40YzMuNSA2LjI0IDYuODUgMTIuNDggMTAuMDUgMTguMjdoLjQ2YzMuMzUtNi41NSA2LjQtMTIuOCA5LjU5LTE4Ljg4TDIzNCA1My40M2g3Mi42MnYxMjMuMDJoLTczLjg0bC0xMi4zMy0yMi4wN2MtMy41LTYuMS02LjU1LTEyLjM0LTkuNi0xOC41OGgtLjc1Yy0zLjA1IDYuNTUtNi4yNSAxMi40OC05LjMgMTguNTdsLTExLjU2IDIyLjA4aC03Mi4xN1Y4Mi4yMWE0NiA0NiAwIDAgMS0xMS4xIDE2LjZDOTMuMDEgMTExLjE0IDczLjY4IDExNi42IDUxIDExNi42Yy01LjAyIDAtOS41OS0uMy0xMy4xLS43NXY2MC40NEgwdi0xNjdjMTEuODgtMS45OCAyOC40Ny0zLjUgNTEuNzYtMy41bTIxNi42NSA1OC0zMy4zNCA0OC4yNiAzMy4zNCA1Mi41M3ptLTExMy4xMiAwdjEwMC42M2wzMy44LTUwLjU0ek01My43NCAzNC43MWMtNy43NiAwLTEzLjEuNzYtMTUuODMgMS41MnY0OS43OWMzLjIuNzYgNy4zIDEuMDYgMTIuNzkgMS4wNiAyMC40IDAgMzIuODgtMTAuMiAzMi44OC0yNy41NSAwLTE1LjUzLTEwLjgtMjQuODItMjkuODQtMjQuODJNMTM2LjI2IDBjMTIuMzMgMCAyMC4xIDguMjIgMjAuMjUgMTkuMzQgMCAxMC41LTcuOTIgMTkuMDMtMjAuNTYgMTkuMDMtMTIuMDIgMC0yMC4xLTguNTMtMTkuNzktMTkuMDNDMTE1Ljg2IDguMjIgMTIzLjkzIDAgMTM2LjI2IDBtMTUxLjMzIDBjMTIuMzMgMCAyMC4xIDguMjIgMjAuMjUgMTkuMzQgMCAxMC41LTcuOTIgMTkuMDMtMjAuNTYgMTkuMDMtMTIuMDIgMC0yMC4xLTguNTMtMTkuNzktMTkuMDNDMjY3LjIgOC4yMiAyNzUuMjYgMCAyODcuNiAwIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE4MCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNDYyLjIgNC4zYzE5LjIgMCAzMy4yIDQgNDMuMiA4LjVsLTguMyAzMC45Yy02LjktMy40LTE4LjktOC0zNS41LThzLTI0LjcgNy40LTI0LjcgMTYuMmMwIDEwLjggOS41IDE1LjcgMzEuNCAyNCAyOS44IDExIDQ0IDI2LjYgNDMuNyA1MC41IDAgMjguNC0yMiA1Mi41LTY4LjQgNTIuNWExMTAgMTEwIDAgMCAxLTQ4LTEwLjRsNy44LTMxLjZhMTAwIDEwMCAwIDAgMCA0Mi41IDEwLjVjMTcuNyAwIDI3LTcuMiAyNy0xOC4zIDAtMTAuNy04LTE2LjYtMjguMy0yMy45LTI0LjQtOC41LTQxLjMtMjEuMi00NS42LTQwLjNWMTE0YzAgNDguMS0yMy4xIDY1LTYwLjMgNjUtOC44IDAtMjAuMi0xLjUtMjcuOC00bDQuMi0zMC44cTguMSAyLjkgMTkuNyAzYzE2LjEgMCAyNi4yLTcuMyAyNi4yLTMzLjZWN2gzOC4ydjM4LjJjNS0yMy43IDI3LjgtNDEgNjMtNDFNNTEuOCA1LjljMjMuNiAwIDQwLjUgNC42IDUxLjcgMTMuNWE0OSA0OSAwIDAgMSAxNy44IDM0LjFoNjkuOGwxMiAyMC40IDEwIDE4LjNoLjVsOS42LTE4LjlMMjM0IDUzLjRoNzIuNnYxMjNoLTczLjhsLTEyLjQtMjJxLTUuMS05LjItOS41LTE4LjZoLS44cS00LjYgOS42LTkuMyAxOC42bC0xMS42IDIyaC03Mi4xVjgyLjJRMTEzLjIgOTIgMTA2IDk4LjhjLTEzIDEyLjMtMzIuMyAxNy44LTU1IDE3LjhxLTcuNyAwLTEzLS43djYwLjRIMFY5LjNhMzE3IDMxNyAwIDAgMSA1MS44LTMuNW0yMTYuNiA1OEwyMzUuMSAxMTJsMzMuMyA1Mi41em0tMTEzLjEgMHYxMDAuNkwxODkgMTE0em0tMTAxLjYtMjlRNDIuMSAzNSAzOCAzNi4xVjg2cTQuNyAxLjEgMTIuOCAxYzIwLjMgMCAzMi44LTEwIDMyLjgtMjcuNCAwLTE1LjUtMTAuOC0yNC44LTI5LjktMjQuOE0xMzYuMyAwYzEyLjMgMCAyMCA4LjIgMjAuMiAxOS4zIDAgMTAuNS04IDE5LTIwLjUgMTktMTIgMC0yMC4xLTguNS0xOS44LTE5LS4zLTExIDcuNy0xOS4zIDIwLTE5LjNtMTUxLjQgMGMxMi4zIDAgMjAgOC4yIDIwLjIgMTkuMyAwIDEwLjUtNy45IDE5LTIwLjUgMTktMTIgMC0yMC4xLTguNS0xOS44LTE5LS4zLTExIDcuOC0xOS4zIDIwLTE5LjMiLz48L3N2Zz4K\") center / contain no-repeat";

export type PixijsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** PixiJS, brand colour #EA1E63. */
export function PixijsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "PixiJS", style, ...props }: PixijsLogoProps) {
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

export default PixijsLogo;
